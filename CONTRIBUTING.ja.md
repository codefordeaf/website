# Code for Deafへの貢献

[English](CONTRIBUTING.md) | **日本語**

プロジェクトの掲載、サイトの改善、翻訳、アクセシビリティの確認など、得意な形で参加できます。アイデアや不具合はこのリポジトリのIssuesへ、具体的な変更はPull Requestでお寄せください。

Issues、Pull Requests、Discussionsには、日本語・英語のどちらでも参加できます。日本語だけでの投稿も歓迎します。

## プロジェクトを掲載する

1. このリポジトリをforkし、作業用ブランチを作ります。
2. [日本語](templates/ja/project.md)または[英語](templates/en/project.md)のテンプレートを `src/content/projects/<project-name>.md` にコピーし、本文冒頭の言語切り替えリンクを削除します。小文字の英数字とハイフンを使った固有のファイル名にしてください。
3. 先頭の `---` で囲まれたYAMLに次の情報を記入します。その下のMarkdown本文には、使い方や背景など一覧に表示する説明を書きます。
4. `npm ci` と `npm run build` を実行してから、`npm run preview` でProjectsの表示を確認します。内容をコミットし、`main` 宛てにPull Requestを送ってください。GitHubのWebエディタからMarkdownを追加してPRを送ることもできます。

| 項目 | 必須 | 内容 |
| --- | :---: | --- |
| `name` | ○ | 表示名 |
| `summary` | ○ | 誰のための、何ができるツールかを一文で |
| `platform` | ○ | 対応環境（例：macOS） |
| `category` | ○ | 分野（例：Accessibility） |
| `status` | ○ | 公開準備中は `coming-soon`、公開済みは `released` |
| `japaneseName` | | 日本語の別名 |
| `repository`、`website` | | 公開を確認できたリポジトリ・公式サイトのHTTP(S) URL |
| `license`、`maintainer` | | 確定しているライセンス名・掲載可能なメンテナー名 |
| `icon` | | Markdownからの相対パス。例：`./assets/my-tool.png`。掲載できる画像を同じPRに含めます |

任意項目は行ごと省略できます。未確認のリンクは空欄の項目として追加せず、公開が決まった時点で追記してください。他のOrganizationや個人が運営するOSSも掲載できます。掲載によってプロジェクトの所有権や運営方法が変わることはありません。

サイトは `src/content/projects/` 直下のファイルを名前順で一覧に表示し、個別ページは作成しません。`ja/` と `en/` はドキュメント用の掲載例です。項目名の誤りや必須項目の欠落などがあるとビルドが止まるので、エラーに表示されたファイルと項目を修正してください。[Otosataの掲載例](src/content/projects/ja/otosata.md)

## サイトを改善する

変更の目的と確認方法をPRに記載してください。レイアウトや操作を変更したときは、小さな画面での読みやすさ、Tabキーでの移動、フォーカス表示も確認してください。提案の段階であれば、Issueに背景や困りごとを書いて相談できます。
