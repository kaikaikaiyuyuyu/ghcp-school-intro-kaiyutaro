# Tasks — 神山まるごと高専 紹介LP

> 対応: [requirements.md](./requirements.md) / [design.md](./design.md)
> 凡例: `[ ]` 未着手 / `[~]` 進行中 / `[x]` 完了

## Phase 1: 基盤構築

### T-01 `.nojekyll` を作成
- **Done**: ルート直下に空の `.nojekyll` が存在する
- **依存**: なし
- **トレース**: REQ-13 / AC-13

### T-02 ディレクトリ雛形を作成
- **Done**: `assets/{css,js,img}/` が存在する
- **依存**: なし
- **トレース**: REQ-01

### T-03 `index.html` のベース構造を作成
- **Done**: `<meta>`, OGP, Google Fonts、Lenis/GSAP の CDN 読み込み、Nav / Hero / Concept / Learn / Kamiyama / Admission / Footer のセクション骨格が揃う
- **依存**: T-02
- **トレース**: REQ-01 / AC-1

### T-04 `style.css` デザイントークンと共通レイアウト
- **Done**: `:root` に CSS 変数（色・タイポ・余白）、共通 reset、コンテナ、見出しスタイル、ボタンスタイルを定義
- **依存**: T-02
- **トレース**: REQ-09 / AC-9

## Phase 2: ヒーロー

### T-05 山並み SVG 5層を作成
- **Done**: `assets/img/mountain-1.svg` 〜 `mountain-5.svg` が存在し、奥ほど淡色・手前ほど濃色のシルエットになっている
- **依存**: T-02
- **トレース**: REQ-02 / AC-2

### T-06 Hero HTML / CSS を実装
- **Done**: フルビューポートのヒーローに 5層を重ね、霧グラデーション、日本語タイトル + 英字サブ、スクロール誘導矢印が配置される
- **依存**: T-03, T-04, T-05
- **トレース**: REQ-02 / AC-2

### T-07 main.js で Lenis 初期化 + ヒーローパララックス
- **Done**: `new Lenis()` 初期化 + GSAP で山並み各層の差分パララックス + タイトル文字ステップ登場 + 矢印の微振動
- **依存**: T-06
- **トレース**: REQ-02, REQ-03 / AC-2, AC-3

## Phase 3: 各セクション実装

> T-08 と T-09 は並列可

### T-08 Concept + Learn セクション実装
- **Done**: Concept セクションにキャッチ + リード、Learn セクションに 3 カード（Tech / Design / Entrepreneurship）が配置される。ScrollTrigger でフェード + スタッガー登場
- **依存**: T-03, T-04
- **トレース**: REQ-04 / AC-4

### T-09 Kamiyama 横スクロール ピン留めギャラリー実装
- **Done**: Unsplash 画像 4〜6枚を横に並べた track を、ScrollTrigger の pin + x tween で流す
- **依存**: T-03, T-04, T-07
- **トレース**: REQ-05 / AC-5

### T-10 Admission / Access + Footer 実装
- **Done**: 公式サイトへの CTA（別タブ起動）、所在地、Google マップへのリンク、Footer に SNS リンク・素材クレジット・非公式表記
- **依存**: T-03, T-04
- **トレース**: REQ-07, REQ-08 / AC-7, AC-8

### T-11 Nav のスクロール連動
- **Done**: スクロール量に応じて Nav 背景が半透明化、アンカーリンクで Lenis scrollTo する
- **依存**: T-07
- **トレース**: REQ-06 / AC-6

## Phase 4: 仕上げ

### T-12 ScrollTrigger タイムライン統合
- **Done**: 各セクションの演出タイムラインが `main.js` に統合され、重複・競合がない
- **依存**: T-07, T-08, T-09, T-11
- **トレース**: REQ-04 / AC-4

### T-13 `prefers-reduced-motion` 対応
- **Done**: JS 側で matchMedia 検知、CSS 側で media クエリを設置し、演出が静穏化する
- **依存**: T-12
- **トレース**: REQ-10 / AC-10

### T-14 レスポンシブ調整
- **Done**: 375 / 768 / 1024 / 1440px で崩れなし。SP ではナビがハンバーガー化、横ギャラリーは縦スタックへフォールバック
- **依存**: T-10, T-12
- **トレース**: REQ-11, REQ-12 / AC-11, AC-12

### T-15 a11y / 異常系確認
- **Done**: 全画像に意味のある `alt`、Tab キーで主要導線に到達可能、コントラスト 4.5:1 以上、画像ブロック時もテキストで内容伝達、JS 無効でも静的閲覧可
- **依存**: T-14
- **トレース**: REQ-09, REQ-17, REQ-18 / AC-9, AC-17, AC-18

### T-16 `404.html` を作成
- **Done**: ルート配置のシンプルな 404 ページにトップへの戻るリンクがある
- **依存**: T-04
- **トレース**: REQ-19 / AC-19

## Phase 5: 公開

### T-17 ローカル確認
- **Done**: `python3 -m http.server 8000` で起動し、全 AC を目視確認
- **依存**: T-01 〜 T-16
- **トレース**: REQ-14 / AC-14

### T-18 `README.md` 更新
- **Done**: 公開 URL、ローカル確認手順、素材クレジット、非公式表記、使用 CDN 一覧を記載
- **依存**: T-17
- **トレース**: REQ-08, REQ-16 / AC-8, AC-16

### T-19 commit & push、Pages 設定
- **Done**: `main` ブランチに成果物が push され、Settings > Pages で Source: `main` / `/ (root)` を設定
- **依存**: T-18
- **トレース**: REQ-14 / AC-14

### T-20 公開 URL で最終確認 + Lighthouse 計測
- **Done**: 公開 URL で AC-1 〜 AC-19 を全件確認。Lighthouse で Performance 80+ / Accessibility 95+ を記録
- **依存**: T-19
- **トレース**: NFR / AC-9, AC-14

## トレーサビリティ マトリクス

| 要件 | 主担当タスク |
|---|---|
| REQ-01 | T-02, T-03 |
| REQ-02 | T-05, T-06, T-07 |
| REQ-03 | T-07 |
| REQ-04 | T-08, T-12 |
| REQ-05 | T-09 |
| REQ-06 | T-11 |
| REQ-07 | T-10 |
| REQ-08 | T-10, T-18 |
| REQ-09 | T-04, T-15 |
| REQ-10 | T-13 |
| REQ-11 | T-14 |
| REQ-12 | T-14 |
| REQ-13 | T-01 |
| REQ-14 | T-17, T-19, T-20 |
| REQ-15 | T-03 |
| REQ-16 | T-18 |
| REQ-17 | T-15 |
| REQ-18 | T-15 |
| REQ-19 | T-16 |

## 進捗サマリ

- Phase 1: [ ] T-01 / [ ] T-02 / [ ] T-03 / [ ] T-04
- Phase 2: [ ] T-05 / [ ] T-06 / [ ] T-07
- Phase 3: [ ] T-08 / [ ] T-09 / [ ] T-10 / [ ] T-11
- Phase 4: [ ] T-12 / [ ] T-13 / [ ] T-14 / [ ] T-15 / [ ] T-16
- Phase 5: [ ] T-17 / [ ] T-18 / [ ] T-19 / [ ] T-20
