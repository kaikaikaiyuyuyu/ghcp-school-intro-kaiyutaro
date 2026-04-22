---
name: github-pages-site
description: 'GitHub PagesでLP、ポートフォリオ、ドキュメントサイトを構築・公開するときに使うSkill。静的HTML/CSS/JS、docs配下公開、.nojekyll、GitHub Actions、カスタムドメイン、公開確認までを段階的に進める。Use when creating or deploying a GitHub Pages site.'
argument-hint: 'サイト種別、公開方式、必要ならカスタムドメインやREADME更新要否を指定'
user-invocable: true
---

# GitHub Pages Site

GitHub Pages向けのサイトを、最小構成の静的ページから公開確認まで一貫して進めるためのSkillです。

## いつ使うか

- GitHub PagesでLP、学校紹介ページ、ポートフォリオ、ドキュメントサイトを公開したいとき
- 既存リポジトリをGitHub Pages対応にしたいとき
- ルート公開、docs配下公開、GitHub Actionsデプロイのどれを選ぶべきか整理したいとき
- .nojekyll、404ページ、CNAME、README整備など公開周辺もまとめて進めたいとき

## 最初に確認すること

1. 公開対象は User/Organization Pages か Project Pages か
2. 出力物はそのまま静的配信できるか、それともビルド工程が必要か
3. 公開元は root、docs、ビルド成果物のどれか
4. カスタムドメイン、OGP、README更新が必要か

## 判断基準

### 1. 公開方式を選ぶ

- 単純なHTML/CSS/JSのみなら、branch deploy を優先する
- ビルド成果物が必要なフレームワークやツールチェーンを使うなら、GitHub Actions deploy を選ぶ
- Jekyllを使わず、先頭が _ のパスやそのままの静的ファイルを配信したいなら .nojekyll を追加する

### 2. リポジトリ種別を見分ける

- リポジトリ名が owner.github.io なら User/Organization Pages の可能性が高い
- それ以外は Project Pages とみなし、公開URLに /repo-name/ が付く前提でパス設計を確認する

### 3. パス設計を決める

- Project Pages では、絶対パス起点のリンクや画像参照が壊れやすい
- 迷ったら相対パスを優先する
- 生成物にベースパス設定がある場合は、公開URLに合わせて調整する

## 手順

### 1. 現状を調べる

- 既存ファイル構成を確認する
- エントリーポイントとなる index.html または生成先ディレクトリを確認する
- 既存READMEに公開手順や制約があるか確認する

### 2. サイトをGitHub Pages向けに整える

- 最低限、公開ディレクトリに index.html を置く
- CSS、JavaScript、画像の参照が相対パスで破綻しないようにする
- Jekyllを通したくない場合は .nojekyll を追加する
- 必要なら 404.html、favicon、OGPメタデータを追加する

### 3. 公開方法ごとに実装する

#### Branch deploy

- 公開対象を root または docs に揃える
- GitHubの Pages 設定で branch と folder を一致させる
- ドキュメント用途や既存コードとの分離が必要なら docs 配下を優先する

#### GitHub Actions deploy

- ビルドコマンドと出力先を確定する
- GitHub Pages公式Actionを使う
- Actionsで生成した成果物だけを公開対象にする

### 4. 公開後の導線を整える

- READMEに公開URL、ローカル確認方法、使用素材の注記を追記する
- カスタムドメインを使う場合は CNAME とDNS設定を合わせる
- 必要なら robots.txt や sitemap の要否を判断する

### 5. 動作確認する

- ローカルでは python3 -m http.server 8000 で静的確認する
- GitHub Pagesの公開URLでトップ、主要アンカー、画像、CSS、JSの読込を確認する
- モバイル幅でレイアウト崩れがないか確認する

## 完了条件

- GitHub Pagesの公開URLで index.html が表示される
- 主要導線、画像、スタイル、スクリプトが壊れていない
- Project Pages のパス問題が解消されている
- READMEに公開URLか公開手順が明記されている
- 必要に応じて .nojekyll か CNAME が正しく配置されている

## よくある失敗

- Project Pagesなのに / から始まる絶対パスを使ってしまう
- 公開設定は root なのに成果物を docs や dist に置いている
- Jekyll変換を避けたいのに .nojekyll を置いていない
- Actionsで生成した成果物ではなくソースディレクトリを公開している
- READMEに公開URLや更新手順が残っておらず、運用時に迷う

## 公式リファレンス

必要に応じて [official docs](./references/official-docs.md) を参照する。