// アプリの画面をGASから受け取り、隔離した枠の中に表示する。
// GASの画面を直接開かないので、ブラウザのGoogleログイン状態に左右されない。
// 枠の中からはココカラのログイン情報に触れず、やり取りはこのファイルを通した呼び出しだけになる。
const AppFrame = {
  async post(url, q) {
    // credentials: "omit" … Google のログイン状態を送らない
    const res = await fetch(url, { method: "POST", body: JSON.stringify(q), credentials: "omit" });
    if (!res.ok) throw new Error("通信できませんでした（" + res.status + "）");
    return res.json();
  },

  /** @param {{key:string, title:string, url:string, ticket:string}} app */
  shim(saved) {
    return "<script>(" + this.inside.toString() + ")(" + JSON.stringify(saved).replace(/</g, "\\u003c") + "," + JSON.stringify(location.origin) + ")<\/script>";
  },

  // アプリの保存量に、全アプリの合計で上限を付け、ココカラのログイン情報の保存をじゃましないようにする
  store(prefix, key, value) {
    if (typeof key !== "string" || key.length > 200) return;
    const name = prefix + key;
    try {
      if (value === null) { localStorage.removeItem(name); return; }
      if (typeof value !== "string") return;
      // 名前の長さも数える（空の値を大量に書かれるのを防ぐ）。iPhone の上限は全体で約250万文字
      let used = name.length + value.length, count = 1;
      for (let i = 0; i < localStorage.length; i++) {
        const k = localStorage.key(i);
        if (!k.startsWith("app:") || k === name) continue;
        used += k.length + localStorage.getItem(k).length;
        if (k.startsWith(prefix)) count++;
      }
      if (used <= 1500000 && count <= 100) localStorage.setItem(name, value);
    } catch (x) { /* 容量不足など。表示は続けられる */ }
  },

  async open(app) {
    const r = await this.post(app.url, { action: "enter", t: app.ticket });
    if (!r.ok) return null;
    const prefix = "app:" + app.key + ":";
    const saved = {};
    for (let i = 0; i < localStorage.length; i++) {
      const k = localStorage.key(i);
      if (k.startsWith(prefix)) saved[k.slice(prefix.length)] = localStorage.getItem(k);
    }
    const f = document.createElement("iframe");
    f.title = app.title;
    f.referrerPolicy = "no-referrer";
    f.setAttribute("sandbox", "allow-scripts allow-forms allow-modals allow-downloads allow-popups allow-popups-to-escape-sandbox");
    // 最初に届いた専用の通信路だけを使う。枠がほかのページに移っても、通信路は元の画面とともに切れるので、
    // 移った先には結果が届かず、移った先からの要求も受け付けない
    let port = null;
    window.addEventListener("message", e => {
      if (port || e.source !== f.contentWindow || !e.data || e.data.type !== "hello" || !e.ports[0]) return;
      port = e.ports[0];
      port.onmessage = async ev => {
        const m = ev.data;
        if (!m) return;
        if (m.type === "home") location.href = "./"; // 行き先は枠の中からは選べない
        else if (m.type === "store") this.store(prefix, m.key, m.value);
        else if (m.type === "call") {
          let out;
          try { out = await this.post(app.url, { action: "call", fn: m.fn, args: m.args }); }
          catch (x) { out = { ok: false, error: "通信できませんでした。電波のよい所でもう一度お試しください" }; }
          port.postMessage({ type: "result", id: m.id, ok: out.ok, result: out.result, error: out.error });
        }
      };
    });
    const shim = this.shim(saved);
    // 必ずアプリのプログラムより先に動くよう、先頭に入れる（DOCTYPE は残す）
    const body = r.html.replace(/^\uFEFF?\s*<!doctype[^>]*>/i, "");
    f.srcdoc = "<!DOCTYPE html>" + shim + body;
    return f;
  },

  // ここだけ枠の中で動く。google.script.run と localStorage の代わりを用意する
  inside: function (saved, home) {
    const store = new Map(Object.entries(saved));
    const { port1: port, port2 } = new MessageChannel();
    parent.postMessage({ type: "hello" }, home, [port2]);
    const send = (key, value) => port.postMessage({ type: "store", key, value });
    Object.defineProperty(window, "localStorage", { value: {
      getItem: k => store.has(String(k)) ? store.get(String(k)) : null,
      setItem: (k, v) => { store.set(String(k), String(v)); send(String(k), String(v)); },
      removeItem: k => { store.delete(String(k)); send(String(k), null); },
    } });
    // 「ココカラから開き直す」は、枠から直接移動させず親に頼む
    document.addEventListener("click", e => {
      const a = e.target.closest && e.target.closest('a[target="_top"]');
      if (a) { e.preventDefault(); port.postMessage({ type: "home" }); }
    });
    const waiting = new Map();
    let seq = 0;
    port.onmessage = e => {
      if (!e.data || e.data.type !== "result") return;
      const w = waiting.get(e.data.id);
      if (!w) return;
      waiting.delete(e.data.id);
      e.data.ok ? w.ok(e.data.result) : w.ng(new Error(e.data.error || "エラーが発生しました"));
    };
    const runner = (ok, ng) => new Proxy({}, { get: (_, k) =>
      k === "withSuccessHandler" ? f => runner(f, ng) :
      k === "withFailureHandler" ? f => runner(ok, f) :
      (...args) => { const id = ++seq; waiting.set(id, { ok, ng }); port.postMessage({ type: "call", id, fn: k, args }); } });
    window.google = { script: { run: runner(() => {}, e => console.error(e)) } };
  },
};
