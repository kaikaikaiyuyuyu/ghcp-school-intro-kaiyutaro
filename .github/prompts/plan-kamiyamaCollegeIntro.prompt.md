# Plan: 神山まるごと高専 紹介ページ（GitHub Pages）

森に包まれる自然でエモい雰囲気のLP。素のHTML/CSS/JSで構築し、main ブランチルートを GitHub Pages で公開する。ダーク/ライト切替、Noto Serif JP、スクロール連動フェードイン、パララックス背景、ダイナミックなオープニング演出を盛り込む。

## ファイル構成
- `index.html` — ページ本体（セクション: Hero / About / Curriculum / Campus Life / Access / Contact）
- `assets/css/style.css` — デザイン本体（CSS変数でダーク/ライトテーマ、パララックス、フォント）
- `assets/js/main.js` — テーマ切替、IntersectionObserver フェードイン、パララックス、オープニング演出
- `assets/img/` — 画像は Unsplash 直リンク（森・川・霧）をプレースホルダとして `<img>` に設定
- `README.md` — 公開URL・概要・ライセンス注記
- `.nojekyll` — Jekyll 処理無効化（静的配信）

## 実装ステップ

### フェーズ1: 土台構築
1. `index.html` を作成し、意味的なセクション（hero/about/curriculum/campus/access/contact）、ヘッダー（ロゴ + ナビ + テーマ切替ボタン）、フッターを配置
2. `assets/css/style.css` を作成：CSS変数でダーク/ライトのカラーパレット、Noto Serif JP 読込（Google Fonts）、レスポンシブグリッド、ヒーロー用フルビューポートレイアウト
3. `.nojekyll` を追加

### フェーズ2: コンテンツ
4. 神山まるごと高専 公式情報（ミッション「モノをつくる力で、コトを起こす人」、5年制私立高専、徳島県神山町、2023年開校、デザイン×テクノロジー×起業家精神）を各セクションへ引用・要約して記述
5. Unsplash の森/川/霧/山の写真URL（`https://images.unsplash.com/...`）をヒーロー背景・ギャラリー・パララックス層に配置
6. アクセス：Google Maps iframe（徳島県名西郡神山町）
7. お問い合わせ：公式サイト `https://kamiyama.ac.jp/` への外部リンク（target=_blank, rel=noopener）

### フェーズ3: 演出（並列可）
8. `main.js` にオープニング演出を実装：ロード直後、全画面黒幕からキャッチコピー（例「森に、学ぶ。」）を明朝でフェード → 上に抜けてヒーロー動画/画像を露出
9. パララックス：`scroll` イベント（`requestAnimationFrame` でスロットリング）で `translateY` を背景レイヤに適用
10. IntersectionObserver でセクション/要素に `.is-visible` 付与、CSS側で `opacity/translate` トランジション
11. テーマ切替：ボタンクリックで `data-theme` 属性を `<html>` に付与、`localStorage` 永続化、初期は `prefers-color-scheme` を尊重

### フェーズ4: 公開
12. `README.md` 更新（概要・公開URL `https://kaikaikaiyuyuyu.github.io/ghcp-school-intro-kaiyutaro/`・画像出典）
13. コミット → push → リポジトリ Settings > Pages で `main` / `/ (root)` を選択

## デザイン指針
- カラー（ダーク）：背景 `#0c1410`（深い森の夜）、文字 `#e8ece4`、アクセント `#8fae7a`（苔）
- カラー（ライト）：背景 `#f4f1ea`（和紙）、文字 `#1c2a20`、アクセント `#3a5a3a`
- 文字：見出し Noto Serif JP 300/600、本文 Noto Serif JP 400、行間広め（1.9）
- ヒーローキャッチ：縦書きor大判明朝で「森に、学ぶ。」＋英文サブコピー
- 余白を大きく、左右にアシンメトリックなレイアウト（参考画像の雰囲気）

## 検証
1. ローカル：`python3 -m http.server` で `localhost:8000` を開きレイアウト/アニメ確認
2. Lighthouse でパフォーマンス/アクセシビリティ確認（画像 `loading="lazy"`、alt 適切）
3. ダーク/ライト切替、リロード後も選択維持を確認
4. モバイル幅（375px）で崩れないか DevTools で確認
5. push 後、GitHub Pages URL で本番表示確認

## 決定事項
- 素の HTML/CSS/JS（ビルド不要）
- ダーク/ライト切替あり（初期はシステム設定準拠）
- 画像は Unsplash 直リンク（出典を README に明記）
- 公式サイトからの引用はOK（出典リンク付記）
- 環境音の自動再生はしない（UX配慮、任意）

## スコープ外
- CMS / 問い合わせフォームのバックエンド
- 多言語対応
- SEO 細部最適化（OGP 画像は暫定）

## 要確認（実装前に任意確認）
- キャッチコピー案：「森に、学ぶ。」／「自然と共に、未来を創る。」／「Deep in the forest, deep in thought.」などからお任せ/指定？
- 学校ロゴ：公式ロゴを使用するか、テキストロゴで良いか（推奨：テキストロゴで開始、後で差し替え）
