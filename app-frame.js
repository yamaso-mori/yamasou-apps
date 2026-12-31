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
    window.addEventListener("message", async e => {
      if (e.source !== f.contentWindow || !e.data) return;
      const m = e.data;
      if (m.type === "home") location.href = "./"; // 行き先は枠の中からは選べない
      else if (m.type === "store") {
        try { m.value === null ? localStorage.removeItem(prefix + m.key) : localStorage.setItem(prefix + m.key, m.value); } catch (x) { /* 容量不足など。表示は続けられる */ }
      } else if (m.type === "call") {
        let out;
        try { out = await this.post(app.url, { action: "call", fn: m.fn, args: m.args }); }
        catch (x) { out = { ok: false, error: "通信できませんでした。電波のよい所でもう一度お試しください" }; }
        // 枠は隔離されていて送り先の名前を持たない（"null"）ため "*" しか使えない。送る相手は contentWindow で決まる
        f.contentWindow?.postMessage({ type: "result", id: m.id, ok: out.ok, result: out.result, error: out.error }, "*");
      }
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
    const send = (key, value) => parent.postMessage({ type: "store", key, value }, home);
    Object.defineProperty(window, "localStorage", { value: {
      getItem: k => store.has(String(k)) ? store.get(String(k)) : null,
      setItem: (k, v) => { store.set(String(k), String(v)); send(String(k), String(v)); },
      removeItem: k => { store.delete(String(k)); send(String(k), null); },
    } });
    // 「ココカラから開き直す」は、枠から直接移動させず親に頼む
    document.addEventListener("click", e => {
      const a = e.target.closest && e.target.closest('a[target="_top"]');
      if (a) { e.preventDefault(); parent.postMessage({ type: "home" }, home); }
    });
    const waiting = new Map();
    let seq = 0;
    window.addEventListener("message", e => {
      if (e.source !== parent || !e.data || e.data.type !== "result") return;
      const w = waiting.get(e.data.id);
      if (!w) return;
      waiting.delete(e.data.id);
      e.data.ok ? w.ok(e.data.result) : w.ng(new Error(e.data.error || "エラーが発生しました"));
    });
    const runner = (ok, ng) => new Proxy({}, { get: (_, k) =>
      k === "withSuccessHandler" ? f => runner(f, ng) :
      k === "withFailureHandler" ? f => runner(ok, f) :
      (...args) => { const id = ++seq; waiting.set(id, { ok, ng }); parent.postMessage({ type: "call", id, fn: k, args }, home); } });
    window.google = { script: { run: runner(() => {}, e => console.error(e)) } };
  },
};
