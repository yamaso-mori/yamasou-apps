// =========================================================
//  ここを編集するだけで、アプリとお知らせを増やせます
// =========================================================

// ポータルの名前
const PORTAL_NAME = "ココカラ";

// アプリ一覧（上から順に表示）
//   url   : アプリのURL（自分の環境のURLに書き換えてください）
//   icon  : 絵文字、または画像のパス（例: "icons/morial.png"）
//   color : カードのアクセント色
const APPS = [
  {
    name: "モリアル",
    description: "写真を整理・管理する",
    sso: "morial", // 共通ログイン対応。open.html から開く
    url: "open.html?app=morial",
    icon: "icons/morial.png",
    color: "#2f6b5a",
  },
  {
    name: "アレドコ",
    description: "道具の置き場所を管理する",
    sso: "aredoko", // 共通ログイン対応。open.html から開く
    url: "open.html?app=aredoko",
    icon: "icons/aredoko.png",
    color: "#c8643c",
  },
  {
    name: "テマガエ",
    description: "人と現場の割り振り表",
    sso: "ninku", // 共通ログイン対応。open.html から開く
    url: "open.html?app=ninku",
    icon: "icons/temagae.png",
    color: "#17616b",
  },
  {
    name: "出荷希望表",
    description: "出荷の希望を入力・確認する",
    url: "https://g0uumt.notionapps.com",
    icon: "icons/shukka.png",
    color: "#b5543c",
  },
  {
    name: "現場進捗管理",
    description: "現場の進み具合を記録・共有する",
    url: "https://k0jv3p.notionapps.com",
    icon: "icons/genba.png",
    color: "#a0703c",
  },
  {
    name: "機械不具合報告書",
    description: "機械の故障・不具合を報告する",
    url: "https://kikaifuguai.notionapps.com",
    icon: "icons/kikai.png",
    color: "#d9b200",
  },
  // 新しいアプリはここに追加
  // {
  //   name: "新アプリ",
  //   description: "説明",
  //   url: "https://example.com/new/",
  //   icon: "✨",
  //   color: "#81b29a",
  // },
];

// お知らせ（新しいものを上に書く）
//   date  : "YYYY-MM-DD"
//   tag   : 任意（"モリアル" などアプリ名、"全体" など）
//   body  : 本文（改行は \n）
const NEWS = [
  {
    date: "2026-12-21",
    tag: "全体",
    title: "アプリを3つ追加しました",
    body: "出荷希望表・現場進捗管理・機械不具合報告書にも、ココカラから入れるようになりました。",
  },
  {
    date: "2026-12-21",
    tag: "全体",
    title: "ココカラを公開しました",
    body: "モリアルとアレドコにここから入れるようになりました。\nホーム画面に追加しておくと便利です。",
  },
];
