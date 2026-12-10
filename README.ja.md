# Code for Deaf

[English](README.md) | **日本語**

ろう者の未来を、オープンソースでつくる。

Code for Deaf（CfD）は、ろう者の生活に役立つ技術を、みんなで作り、共有し、育てていくためのオープンな場です。このリポジトリで、活動の趣旨・プロジェクト・参加方法を紹介する公式サイトを共同開発します。

Code for Deafはろう者が主体のオープンソースコミュニティです。アイデア、デザイン、翻訳、テスト、コードなど、さまざまな形で参加できます。

## ローカル開発

Node.js 24.19.0 と npm を使用します。nvm を使う場合は、リポジトリ直下で `nvm install` と `nvm use` を実行してください。

```sh
git clone https://github.com/codefordeaf/website.git
cd website
npm ci
npm run dev
```

開発サーバーのURLはターミナルに表示されます。本番用の静的ファイルは次のコマンドで生成・確認できます。

```sh
npm run build
npm run preview
```

## 技術構成とファイル

AstroとTypeScriptでHTMLを静的生成します。ProjectsはAstro Content Collectionsで読み込み、見出しのM PLUS 1 CodeはFontsourceから同梱します。初期ページはJavaScriptを無効にしたブラウザでも利用できます。

スタイルにはTailwind CSS v4を使います。各要素の余白や配置はAstroファイルのユーティリティクラスで、共通の配色・書体・ボタン・画面幅の切り替えは `src/styles/site.css` で調整できます。

`npm run build` は、Markdownを展開した後のHTMLから、見出しと `.font-code` のラベルで使う文字を集め、配信用のWOFF2を自動生成します。文言やProjectsを更新するたびに文字が反映されます。`npm run dev` では編集した文字をすぐ表示できるよう、Fontsourceの通常版を使用します。

| ファイル・ディレクトリ | 用途 |
| --- | --- |
| `src/pages/index.astro` | トップページとメタデータ |
| `src/pages/404.astro` | ページが見つからないときにCloudflare Pagesが表示する画面 |
| `src/pages/sitemap.xml.ts`、`src/pages/robots.txt.ts` | 公開URLの設定から静的生成するサイトマップとクロール設定 |
| `src/styles/site.css` | Tailwindのテーマ、共通スタイル、イラストの装飾 |
| `src/content/projects/*.md` | サイト掲載用。1プロジェクトにつき1ファイル |
| `src/content/projects/ja/`、`src/content/projects/en/` | 日本語・英語の掲載例 |
| `src/content.config.ts` | プロジェクト情報の検証 |
| `src/components/ProjectListing.astro` | Projects一覧の各項目 |
| [日本語テンプレート](templates/ja/project.md)・[英語テンプレート](templates/en/project.md) | プロジェクト掲載用の雛形 |
| `public/` | イラスト、共有用画像、フォントのライセンス |
| `dist/` | ビルド結果（Git管理外） |

## 参加する

Issues、Pull Requests、Discussionsには、日本語・英語のどちらでも参加できます。日本語だけでの投稿も歓迎します。

プロジェクトを掲載するには、テンプレートをコピーしてMarkdownを1件追加し、Pull Requestを送ります。Code for DeafのGitHub Organization以外で開発しているOSSも掲載できます。サイトのデザイン、文言、アクセシビリティの改善も歓迎します。[貢献方法](CONTRIBUTING.ja.md)・[GitHub Organization](https://github.com/codefordeaf)

## Cloudflare Pagesで公開する

1. Code for Deaf専用のCloudflareアカウントで **Workers & Pages → Create application → Pages** を選び、既存のGitリポジトリをインポートします。
2. GitHubのPublicリポジトリ `codefordeaf/website` を接続し、以下を設定します。リポジトリが公開されたら `PUBLIC_SOURCE_URL` にそのURLを指定すると、フッターにソースコードへのリンクが表示されます。
3. Pagesが割り当てるURLを確かめ、正式な公開URLをビルド環境変数 `SITE_URL` に指定します。設定後のデプロイで、canonical・OGP・Twitter Cardが同じ公開先を参照します。

| 項目 | 値 |
| --- | --- |
| プロジェクト名の候補 | `codefordeaf` |
| Production branch | `main` |
| Framework preset | Astro |
| Root directory | リポジトリ直下（空欄） |
| Build command | `npm run build` |
| Build output directory | `dist` |
| Node.js | `NODE_VERSION=24.19.0` |
| `SITE_URL` | 公開先の絶対URL。既定の候補は `https://codefordeaf.pages.dev/` |
| `PUBLIC_SOURCE_URL` | リポジトリ公開後に `https://github.com/codefordeaf/website` を指定。未設定時はリンクを非表示 |

[Cloudflare PagesのGit接続手順](https://developers.cloudflare.com/pages/get-started/git-integration/)・[ビルド設定](https://developers.cloudflare.com/pages/configuration/build-configuration/)

## ライセンス

- このサイトのソースコードには[MIT License](LICENSE)を適用します。
- 掲載文、イラスト、ワードマークなどの表現物はソースコードのMIT Licenseの対象外です。ヒーローと共有用画像には、このサイト用に生成したイラストを使っています。
- GitHubのアイコン（Invertocat）はGitHub, Inc.の商標です。GitHubへのリンクに[公式の配布素材](https://brand.github.com/foundations/logo)を使用しています。
- M PLUS 1 CodeはThe M+ FONTS Project Authorsによる書体です。サイトと一緒に[SIL Open Font License 1.1の全文と著作権表示](public/licenses/M-PLUS-1-Code.txt)を配布します。
- 掲載プロジェクトのソースコードやアイコンの権利は各権利者に帰属し、利用条件は各プロジェクトが定めます。
