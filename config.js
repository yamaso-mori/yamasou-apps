// =========================================================
//  ここを編集するだけで、アプリとお知らせを増やせます
// =========================================================

// ポータルの名前
const PORTAL_NAME = "おいでなして";

// アプリ一覧（上から順に表示）
//   url   : アプリのURL（自分の環境のURLに書き換えてください）
//   icon  : 絵文字、または画像のパス（例: "icons/morial.png"）
//   color : カードのアクセント色
const APPS = [
  {
    name: "モリアル",
    description: "写真を整理・管理する",
    url: "https://sites.google.com/view/yamasoumoriaru",
    icon: "icons/morial.png",
    color: "#2f6b5a",
  },
  {
    name: "アレドコ",
    description: "道具の置き場所を管理する",
    url: "https://sites.google.com/view/yamasoudougukanri",
    icon: "icons/aredoko.png",
    color: "#c8643c",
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
    title: "おいでなしてを公開しました",
    body: "モリアルとアレドコにここから入れるようになりました。\nホーム画面に追加しておくと便利です。",
  },
];
