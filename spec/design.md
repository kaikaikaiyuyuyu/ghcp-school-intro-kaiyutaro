# Design — 神山まるごと高専 紹介LP

> 対応要件: [requirements.md](./requirements.md)

## 1. アーキテクチャ概要

**タイプ**: 静的サイト（HTML / CSS / JavaScript）。ビルド工程・サーバーサイド処理なし。
**配信**: GitHub Pages（`main` ブランチ `/` ルート公開）。
**依存（全て CDN）**:

- Lenis 1.x（慣性スムーススクロール）
- GSAP 3 + ScrollTrigger（演出・スクロール連動）
- Google Fonts: Shippori Mincho / Cormorant Garamond
- Unsplash（画像 CDN。`?auto=format&w=1600&q=80` 付与で最適化）

### 1.1 コンポーネント図

```mermaid
flowchart LR
    User[ユーザー<br/>ブラウザ] -->|HTTPS| Pages[GitHub Pages]
    Pages --> Index[index.html]
    Index --> CSS[assets/css/style.css]
    Index --> JS[assets/js/main.js]
    Index --> SVG[assets/img/mountain-*.svg]
    JS -.CDN.-> Lenis[Lenis]
    JS -.CDN.-> GSAP[GSAP + ScrollTrigger]
    Index -.CDN.-> Fonts[Google Fonts]
    Index -.CDN.-> Unsplash[Unsplash Images]
```

### 1.2 ディレクトリ構成

```
/
├─ index.html
├─ 404.html
├─ .nojekyll
├─ README.md
├─ assets/
│  ├─ css/
│  │  └─ style.css
│  ├─ js/
│  │  └─ main.js
│  └─ img/
│     ├─ logo.svg
│     ├─ mountain-1.svg  (最奥・最淡)
│     ├─ mountain-2.svg
│     ├─ mountain-3.svg
│     ├─ mountain-4.svg
│     └─ mountain-5.svg  (最前・最濃)
└─ spec/
   ├─ requirements.md
   ├─ design.md
   └─ tasks.md
```

## 2. ページ構成（1ページ縦スクロール）

```mermaid
flowchart TD
    Nav[① Nav<br/>sticky] --> Hero
    Hero[② Hero<br/>SVG5層パララックス] --> Concept
    Concept[③ Concept<br/>ミッション・コンセプト] --> Learn
    Learn[④ Learn<br/>学びの特徴カード] --> Kamiyama
    Kamiyama[⑤ Kamiyama<br/>横スクロールギャラリー] --> Admission
    Admission[⑥ Admission / Access<br/>CTA・地図] --> Footer
    Footer[⑦ Footer<br/>SNS・クレジット・非公式表記]
```

| # | セクション | 主な内容 | 対応要件 |
|---|---|---|---|
| ① | Nav | ロゴ（SVG葉） + メニュー（Concept / Learn / Kamiyama / Admission）。スクロールで半透明背景化 | REQ-06, REQ-11 |
| ② | Hero | 「森で、未来をつくる。」タイトル + 英字サブコピー + スクロール誘導矢印。SVG山並み5層パララックス | REQ-02 |
| ③ | Concept | 学校のコンセプト（テクノロジー × デザイン × 起業家精神）。縦書き風キャッチ + 本文 | REQ-04 |
| ④ | Learn | 3カード: 「Tech」「Design」「Entrepreneurship」。各カードに画像 + 見出し + 短文 | REQ-04 |
| ⑤ | Kamiyama | 神山町の景観・キャンパス写真 4〜6枚を横スクロールピン留めで見せる | REQ-05, REQ-11 |
| ⑥ | Admission | 公式サイトへのCTA + 所在地 + Googleマップ埋め込み or リンク | REQ-07 |
| ⑦ | Footer | 公式サイト／Instagram リンク、素材クレジット、非公式表記 | REQ-08 |

## 3. デザイントークン

### 3.1 配色（60-30-10 / 類似色 + アクセント）

| 役割 | Hex | 用途 | 割合 |
|---|---|---|---|
| `--color-bg` | `#F6F2E8` | 背景（霧・生成り） | 60% |
| `--color-forest` | `#1F3A2E` | 本文・見出し（深い森） | 30% |
| `--color-accent` | `#8A6A2E` | CTA・区切り（木漏れ日・琥珀） | 10% |
| `--color-night` | `#0E1A14` | ヒーロー深部 | 補助 |
| `--color-moss` | `#7FA88B` | 区切り線・サブ装飾 | 補助 |
| `--color-mist` | `#EFE9D9` | 霧のオーバーレイ | 補助 |

**コントラスト検証（WCAG AA = 4.5:1 以上）**:

| 組み合わせ | 比 | 判定 |
|---|---|---|
| `#1F3A2E` on `#F6F2E8` (本文) | 約 10.5:1 | ✅ AAA |
| `#F6F2E8` on `#1F3A2E` (反転) | 約 10.5:1 | ✅ AAA |
| `#FFFFFF` on `#8A6A2E` (CTA) | 約 5.0:1 | ✅ AA |
| `#1F3A2E` on `#EFE9D9` | 約 9.4:1 | ✅ AAA |

> 実装時に DevTools / axe で最終確認する（REQ-09 / AC-9）。

### 3.2 タイポグラフィ

- **見出し（和）**: `"Shippori Mincho", serif` / 500, 700 / `letter-spacing: 0.08em`
- **見出し（英装飾）**: `"Cormorant Garamond", serif` / 400 italic
- **本文**: `-apple-system, "Hiragino Sans", "Noto Sans JP", sans-serif` / 400 / `line-height: 1.9`
- **サイズ**: clamp で流動: `h1: clamp(2.5rem, 6vw, 5rem)` / `h2: clamp(1.75rem, 3.5vw, 2.5rem)` / `body: 1rem`

### 3.3 間隔・レイアウト

- セクション縦余白: `clamp(5rem, 10vw, 8rem)`
- コンテナ最大幅: `1200px`、左右 padding: `clamp(1.25rem, 4vw, 3rem)`
- ブレークポイント: `768px` (タブレット / モバイル切替)、`1024px`（デスクトップ判定）

## 4. 演出設計（GSAPタイムライン）

### 4.1 ヒーロー

- 5層の山並み SVG を `position: absolute` で重ね、背面ほど彩度・明度を下げる
- スクロール量 `y` に応じて各層を異なる速度で垂直移動（奥: 0.1倍、手前: 0.6倍）
- タイトル文字は `gsap.from()` でステップ登場（`stagger: 0.05, y: 20, opacity: 0`）
- 霧は CSS `@keyframes` の低速 `transform: translateX` で常時ゆらぎ
- スクロール誘導矢印は `yoyo: true, repeat: -1` で微振動

### 4.2 セクション登場

- 見出し: `clip-path: inset(0 100% 0 0)` → `inset(0 0 0 0)`（マスク解除、0.8s）
- カード: `y: 40, opacity: 0` → `y: 0, opacity: 1`（stagger 0.1）
- `ScrollTrigger.toggleActions: "play none none reverse"`

### 4.3 Kamiyama 横スクロール

- セクションを `pin: true` で画面固定
- 内側トラックを `x: -(trackWidth - viewportWidth)` で tween
- スクラブ: `scrub: 1` で滑らかに追従
- モバイル（<768px）では pin を無効化し、縦スクロールの通常グリッドへフォールバック

### 4.4 Reduced Motion

```js
if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  // ScrollTrigger を全て無効化し、Lenis も通常スクロールへ
  // GSAPアニメは duration: 0.01 にフォールバック
}
```

CSS側も `@media (prefers-reduced-motion: reduce)` で `animation`・`transition` を抑制。

## 5. データモデル

本サイトは静的なためDBなし。コンテンツは `index.html` に直接記述する。
画像URLのみ以下の形式で管理:

```html
<img
  src="https://images.unsplash.com/photo-XXXXXXXX?auto=format&w=1600&q=80"
  alt="神山町の深い森に霧がかかる朝の風景"
  loading="lazy"
  decoding="async"
/>
```

- `alt` は意味のある日本語説明（a11y）
- `loading="lazy"` で下部画像の遅延読み込み
- `decoding="async"` でメインスレッド負荷軽減

## 6. インターフェース / API 契約

### 6.1 ナビゲーション

- アンカーリンク: `#concept` / `#learn` / `#kamiyama` / `#admission`
- クリック時は `preventDefault` し、Lenis の `scrollTo(target, { offset: -navHeight })` で制御

### 6.2 公式サイト導線

```html
<a
  href="https://kamiyama.ac.jp/"
  target="_blank"
  rel="noopener noreferrer"
  class="btn btn--primary"
>
  公式サイトで詳しく見る
</a>
```

## 7. エラー処理マトリクス

| 事象 | 原因 | 挙動 / 対策 | 要件 |
|---|---|---|---|
| 画像404 | Unsplash URL失効 | `onerror` で `alt` テキスト + `--color-moss` 背景表示 | REQ-17 |
| JS無効 | ユーザー設定 / CSP | `noscript` 不要、静的HTMLで全コンテンツ閲覧可能 | REQ-18 |
| CDN失敗 | ネットワーク | GSAP未ロード時は `typeof gsap === 'undefined'` で早期return、静的表示を維持 | REQ-18 |
| reduced-motion | OS設定 | `matchMedia` 検知で演出抑制 | REQ-10 |
| 不明パス | 直リンク等 | `404.html` にトップへの戻るリンクを設置 | REQ-19 |
| 旧ブラウザ | IE等非対応 | `clip-path` 等はグレースフルに無効化 | — |

## 8. テスト戦略

### 8.1 手動テスト

| 観点 | 手順 | 期待 | 対応AC |
|---|---|---|---|
| 主要動作 | トップから最下部までスクロール | 全セクションが順に登場 | AC-1, AC-4 |
| ヒーロー | 画面をスクロール | 山並み各層が異なる速度で動く | AC-2 |
| 慣性 | マウスホイール軽く回す | スクロールが余韻を持って減速 | AC-3 |
| ピン | Kamiyamaセクションに入る | 縦がピン、横に流れる | AC-5 |
| ナビ | 各リンクをクリック | 対応セクションへ滑らか遷移 | AC-6 |
| CTA | 公式サイトボタン | 別タブで公式が開く | AC-7 |
| レスポンシブ | DevToolsで 375 / 768 / 1024 / 1440 | 崩れなし、SPでハンバーガー | AC-11, AC-12 |
| 画像失敗 | DevToolsで画像ブロック | alt表示で内容伝わる | AC-17 |
| JS無効 | DevToolsでJS無効化 | 全テキスト閲覧可 | AC-18 |

### 8.2 自動 / ツール

- **Lighthouse**: Performance 80+ / Accessibility 95+ を目標
- **axe DevTools**: 重大違反0
- **WebAIM Contrast Checker**: 本文 4.5:1 以上
- **キーボード操作**: Tab でナビ→CTA→Footer まで到達可能

### 8.3 公開確認

- `python3 -m http.server 8000` でローカル表示 → 目視
- push 後、GitHub Pages 公開URLで同チェックリストを再走

## 9. 設計上の決定事項（Decision Records）

### Decision - 2026-04-22

**Decision**: SVGパララックス方式をヒーローに採用（WebGL/動画ではなく）
**Context**: 「ダイナミックな自然」を軽量・保守性重視で実現する必要
**Options**: (A) 動画背景（重量）、(B) Canvas/WebGL粒子（実装コスト高）、(C) SVG多層パララックス（軽量・編集容易）、(D) 写真スライド（動感弱い）
**Rationale**: (C) は CDN不要、Lighthouseスコア安定、reduced-motion対応が容易、Project Pagesでの配信に最適
**Impact**: ヒーローアセットがSVGに限定されるため、別途アートワーク準備が必要。パララックスの強弱でダイナミックさを演出する
**Review**: 実装後にユーザー体験をレビューし、物足りなければ光の粒子を Canvas で追加検討

### Decision - 2026-04-22

**Decision**: 配色は `#F6F2E8 / #1F3A2E / #8A6A2E` の 60-30-10
**Context**: 「森の中で落ち着いているイメージ」かつ WCAG AA 必須
**Options**: (A) ディープフォレスト（深緑×モスグリーン×生成り）、(B) 朝霧（ミスト白×セージ×土）、(C) 陽だまり（苔×琥珀×オフホワイト）
**Rationale**: (A) をベースに (C) のアクセントを組み合わせ、本文コントラスト 10:1 以上を確保。深緑の静けさと琥珀の温度感の対比で「森の呼吸」を表現
**Impact**: ヒーローは `#0E1A14` 基調のダーク反転、以降は `#F6F2E8` ベースで明暗のリズムが出る
**Review**: a11y検証で不足があればAccentを `#7A5A24` へ暗色化

### Decision - 2026-04-22

**Decision**: `main` ブランチ `/ (root)` で GitHub Pages 公開
**Context**: ビルド不要の静的サイト。開発者体験と運用簡便性を優先
**Options**: (A) main/root、(B) main/docs、(C) GitHub Actions deploy
**Rationale**: (A) はファイル構成が素直で学習用途にも最適。/docs の階層差や Actions の複雑性を避ける
**Impact**: 公開対象がルート全体となるため、`.github/`・`spec/` は公開されるが静的ファイルのみで問題なし。機密情報を置かないルールを徹底
**Review**: 成果物肥大時は /docs 運用へ移行を検討
