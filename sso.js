// 共通ログイン（ココカラ側）。暗証番号は保存せず、ログイン情報だけを端末に覚える
const Sso = {
  KEY: "portal:sso",
  get() { try { const s = JSON.parse(localStorage.getItem(this.KEY)); return s && s.session ? s : null; } catch (e) { return null; } },
  set(r) {
    const s = JSON.stringify({ session: r.session, name: r.name, apps: r.apps });
    try { localStorage.setItem(this.KEY, s); }
    catch (e) { this.wipeApps(); localStorage.setItem(this.KEY, s); } // 端末の空きがないときは、アプリの控えを消して入れ直す
  },
  clear() { localStorage.removeItem(this.KEY); },
  // ログアウトしたとき、アプリが端末に覚えたデータも消す（共用の端末で次の人に見えないように）
  wipeApps() { Object.keys(localStorage).filter(k => k.startsWith("app:")).forEach(k => localStorage.removeItem(k)); },
  // Content-Type を付けないことで GAS に直接送れる（text/plain 扱い）
  async call(q) {
    const res = await fetch(AUTH_URL, { method: "POST", body: JSON.stringify(q), credentials: "omit" });
    return res.json();
  },
};
