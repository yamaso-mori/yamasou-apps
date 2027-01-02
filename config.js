// =========================================================
//  ここを編集するだけで、アプリを増やせます
// =========================================================

// ポータルの名前
const PORTAL_NAME = "ココカラ";

// アプリ一覧（上から順に表示）
//   url   : アプリのURL（自分の環境のURLに書き換えてください）
//   icon  : 絵文字、または画像のパス（例: "icons/morial.png"）
//   color : カードのアクセント色
//   membersOnly : true なら、使えない人には薄く出すのではなく、一覧に出さない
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
    name: "にんく〜",
    description: "人と現場の割り振り表",
    sso: "ninku", // 共通ログイン対応。open.html から開く
    url: "open.html?app=ninku",
    icon: "icons/ninku-4.png",
    color: "#17616b",
  },
  {
    name: "オラココ",
    description: "山に入ったときの自分の位置を知らせる",
    sso: "ichi", // 共通ログイン対応。ログインした人ごとの地図が開く
    membersOnly: true, // メンバーに登録されている人にだけ見せる
    url: "open.html?app=ichi",
    icon: "icons/oracoco-2.png",
    color: "#1c8a4a",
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
