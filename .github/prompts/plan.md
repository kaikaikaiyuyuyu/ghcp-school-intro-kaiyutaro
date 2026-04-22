# Plan: 神山まるごと高専 紹介LP（GitHub Pages）

## TL;DR
森の静けさをまとった1ページLPを、HTML/CSS/JS + Lenis + GSAP/ScrollTrigger（CDN）で構築。ヒーローはSVGの山並み多層パララックス、スクロール演出は映画的に。配色はデザイン原則（60-30-10 / 類似色＋補色アクセント / WCAG AA）に沿った「森＋霧＋木漏れ日」パレット。main の / (root) を GitHub Pages で公開。

## 配色（お任せ / デザイン原則ベース）
森 × 自然を「類似色スキーム + 小面積の補色アクセント」で構成し、60-30-10ルールに従う。本文コントラストは WCAG AA (4.5:1) を満たす。

- Base 60% `#F6F2E8`（霧・生成り / 背景）
- Secondary 30% `#1F3A2E`（深い森 / 見出し・ダーク帯）
- Accent 10% `#B38A49`（木漏れ日の琥珀 / CTA・区切り）
- 補助: `#0E1A14`（夜森 / ヒーロー深部）, `#7FA88B`（苔の光 / 区切り線）

ヒーローはダーク反転（#0E1A14 背景 × 霧色テキスト × 琥珀アクセント）で没入感を出し、以降のセクションはライトに切替。

## 技術スタック
- 純粋 HTML / CSS / JS
- Lenis 1.x（スムーススクロール / CDN）
- GSAP 3 + ScrollTrigger（CDN）
- フォント: Google Fonts「Shippori Mincho」＋「Cormorant Garamond」（和の落ち着き + 英字の品）
- 画像: Unsplash 直リンク（神山/森/霧系のキーワードで選定、`?auto=format&w=1600&q=80`で最適化）

## ページ構成（1ページ縦スクロール）
1. **Nav** — ロゴマーク（SVG木の葉） + メニュー（Concept / Learn / Kamiyama / Admission）、スクロールで背景半透明化
2. **Hero（ダイナミック自然）** — SVG多層パララックス山並み（5層）+ 霧のSVGフィルタ + 木漏れ日のぼんやり光点 + タイトル「森で、未来をつくる。」フェードイン、スクロール誘導矢印の微振動
3. **Concept** — 縦書き風キャッチ + リード文。スクロールでテキスト1文字ずつSplitText風フェード
4. **Learn（学びの特徴）** — 3–4カードグリッド（テクノロジー×デザイン×起業家精神）。ScrollTriggerで下からスタッガー出現、画像はマスク解除風
5. **Kamiyama（キャンパス / 神山町）** — 横スクロール ピン留めギャラリー（ScrollTrigger pin + horizontal scroll）、Unsplash神山/徳島/森画像 4–6枚
6. **Admission / Access** — 入学案内の要点 + 地図リンク + 主要CTA（公式サイトへ）
7. **Footer** — SNSリンク（公式サイト／Instagram 等プレースホルダー）、著作表示、素材クレジット

## アニメーション設計
- Lenisで全体スムーススクロール（慣性 0.1 目安）
- GSAPタイムライン:
  - ヒーロー: 山並み各層を `y` と `x` で差分移動（奥ほど動きが小さい）、タイトル文字のステップ登場
  - セクション見出しは `clip-path: inset()` のマスク解除
  - カードは `y:40, opacity:0 → 0, 1` をstagger 0.1
- 横スクロールギャラリー: ScrollTrigger pin + tween x
- `prefers-reduced-motion: reduce` を尊重して演出を弱めるフォールバック

## ファイル構成（新規）
- `index.html` — 本体マークアップ
- `assets/css/style.css` — デザイントークン（CSS変数）+ レイアウト + レスポンシブ
- `assets/js/main.js` — Lenis初期化、GSAPタイムライン、ScrollTrigger登録
- `assets/img/` — SVGの山並みレイヤー（`mountain-1.svg` ... `mountain-5.svg`）、木の葉ロゴ `logo.svg`
- `.nojekyll` — Jekyll変換回避
- `404.html` — シンプルな迷子ページ
- `README.md` — 公開URL / ローカル確認 / 素材クレジットを追記

## 実装ステップ
### フェーズ1: 基盤
1. `.nojekyll`、`README.md`更新、ディレクトリ雛形を作成
2. `index.html`のベース構造（meta, OGP, フォント読み込み, セクション骨格）
3. `style.css`にデザイントークン（色・タイポ・余白）と共通レイアウト

### フェーズ2: ヒーロー（最大のこだわりポイント）
4. SVG山並み 5層を作成（奥〜手前で彩度・明度差）
5. ヒーロー HTML/CSS（フルビューポート、グラデーション霧、タイトル）
6. JSで山並みパララックス + タイトル文字アニメ + 霧のゆらぎ（CSS keyframes併用）

### フェーズ3: 各セクション（並列可: 7と8）
7. Concept / Learn セクション実装（カード、画像、テキスト）
8. Kamiyama 横スクロールギャラリー実装（Unsplash画像差し込み）
9. Admission / Access + Footer
10. ナビゲーションのスクロール連動スタイル

### フェーズ4: 演出統合と仕上げ
11. GSAP ScrollTriggerタイムラインを統合し、全セクションに演出適用
12. `prefers-reduced-motion` 対応
13. レスポンシブ調整（SP: 横ギャラリーは縦スタックへフォールバック）
14. パフォーマンス/アクセシビリティ確認（画像lazy、alt、コントラスト）

### フェーズ5: 公開
15. ローカル確認（`python3 -m http.server 8000`）
16. コミット & push、Pages設定（main / root）
17. 公開URLで動作確認、READMEに公開URL記載

## 主な参照・変更ファイル
- `index.html`（新規） — 全セクションのマークアップ、`<link>`/`<script>`でCDN読込
- `assets/css/style.css`（新規） — `:root`にCSS変数、セクション別スタイル、media queries
- `assets/js/main.js`（新規） — `new Lenis()`、`gsap.registerPlugin(ScrollTrigger)`、各演出
- `assets/img/mountain-*.svg`（新規） — 5層の山シルエット
- `README.md`（更新） — 公開URL、ローカル確認、素材クレジット

## 検証
1. `python3 -m http.server 8000` でローカル表示、Chrome DevToolsで確認
2. モバイル幅（375px）と PC幅（1440px）でレイアウト崩れなし
3. Lighthouse: Performance 80+ / Accessibility 95+ を目安
4. `prefers-reduced-motion: reduce` 時にアニメが静穏化することを確認
5. GitHub Pages 公開URLでトップ、画像、CSS/JS読込、各アンカー遷移を確認

## 決定事項・スコープ
- **含む**: 1ページ構成、SVGパララックスヒーロー、GSAP/Lenis演出、Unsplash画像、main/root公開
- **含まない**: 多言語切替、CMS連携、お問い合わせフォーム、カスタムドメイン
- **方針**: 神山まるごと高専は実在校。公式情報は公式サイトへのリンクに留め、このページは雰囲気紹介（非公式ファンサイト的な位置付け）としてFooterに明記
