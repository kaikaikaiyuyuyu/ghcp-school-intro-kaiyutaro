# Requirements — 神山まるごと高専 紹介LP

> Spec Driven Workflow v1 / EARS記法に準拠。本ドキュメントは本プロジェクトの単一の真実。

## 1. ビジョン

神山まるごと高専（徳島県名西郡神山町）の魅力を、「森の静けさ」と「映画的スクロール演出」で直感的に伝える**非公式**の1ページLPをGitHub Pagesで公開する。受験検討者・保護者・一般来訪者に、学校の空気感・学び・立地を短時間で届ける。

> **注記**: 本サイトは学習目的で制作される非公式紹介ページであり、公式情報は公式サイト（`https://kamiyama.ac.jp/`）を一次情報源とする。

## 2. ユーザーストーリー

- **US-1 受験検討者**: 中学生・高校生として、学校の雰囲気と学びの特徴を直感的に把握し、公式サイトへ自然に導かれたい。
- **US-2 保護者**: 保護者として、所在地・アクセス・カリキュラムの概要を短時間で確認したい。
- **US-3 一般来訪者**: デザイン・Web表現の興味として、美しく没入感のあるページ体験を楽しみたい。
- **US-4 サイト運営者**: リポジトリ管理者として、GitHub Pages上で容易にデプロイ・更新できる構成で運用したい。

## 3. EARS要件

### 3.1 機能要件

| ID | 分類 | 要件 | 関連US |
|---|---|---|---|
| REQ-01 | Ubiquitous | THE SYSTEM SHALL 1ページ縦スクロール構成のLPを `index.html` として提供する | US-1, US-3 |
| REQ-02 | Event | WHEN ユーザーがページを開いたとき、THE SYSTEM SHALL ヒーローに SVG多層山並みのパララックスによるダイナミックな自然ビジュアルを表示する | US-1, US-3 |
| REQ-03 | Event | WHEN ユーザーが縦スクロール操作を行ったとき、THE SYSTEM SHALL Lenis による慣性スムーススクロールを提供する | US-3 |
| REQ-04 | Event | WHEN 各セクションがビューポートに入ったとき、THE SYSTEM SHALL GSAP ScrollTrigger により該当要素をフェード・マスク解除・スタッガーで登場させる | US-3 |
| REQ-05 | State | WHILE ユーザーが Kamiyama（キャンパス／神山町）セクションにいる間、THE SYSTEM SHALL 横スクロールのピン留めギャラリー（4〜6枚）を提供する | US-1, US-3 |
| REQ-06 | Event | WHEN ユーザーがナビゲーションリンクをクリックしたとき、THE SYSTEM SHALL 対応セクションへスムーススクロールで移動する | US-1, US-2 |
| REQ-07 | Event | WHEN ユーザーが主要CTA（入学案内／公式サイト）をクリックしたとき、THE SYSTEM SHALL 公式サイトを別タブで開く | US-1, US-2 |
| REQ-08 | Ubiquitous | THE SYSTEM SHALL Footer に「非公式ファン紹介ページである旨」および画像・フォントの出典クレジットを明記する | US-4 |

### 3.2 非機能要件

| ID | 分類 | 要件 | 関連US |
|---|---|---|---|
| REQ-09 | Ubiquitous | THE SYSTEM SHALL 本文テキストのコントラスト比を WCAG 2.1 AA（4.5:1以上）で満たす | US-2, US-3 |
| REQ-10 | Optional | WHERE `prefers-reduced-motion: reduce` が指定されている場合、THE SYSTEM SHALL アニメーションを静穏化（transition を 0.01s 以下、pin・パララックスを無効化）する | US-3 |
| REQ-11 | Event | WHEN ビューポート幅が 768px 未満のとき、THE SYSTEM SHALL 横スクロールギャラリーを縦スタックへフォールバックし、ナビをハンバーガー表示に切り替える | US-1, US-2 |
| REQ-12 | Ubiquitous | THE SYSTEM SHALL モバイル 375px 〜 デスクトップ 1440px の範囲で主要導線にレイアウト破綻が無いこと | US-1, US-2, US-3 |

### 3.3 運用・デプロイ要件

| ID | 分類 | 要件 | 関連US |
|---|---|---|---|
| REQ-13 | Ubiquitous | THE SYSTEM SHALL ルート直下に `.nojekyll` を配置し、Jekyll変換を回避する | US-4 |
| REQ-14 | Event | WHEN `main` ブランチの `/` (root) に成果物が push されたとき、THE SYSTEM SHALL GitHub Pages 公開URLから閲覧可能となる | US-4 |
| REQ-15 | Ubiquitous | THE SYSTEM SHALL 外部依存を CDN のみ（Lenis / GSAP / Google Fonts / Unsplash）とし、ビルド工程を必要としない | US-4 |
| REQ-16 | Ubiquitous | THE SYSTEM SHALL `README.md` に公開URL、ローカル確認手順、素材クレジット、非公式表記を記載する | US-4 |

### 3.4 異常系要件

| ID | 分類 | 要件 | 関連US |
|---|---|---|---|
| REQ-17 | Unwanted | IF 画像（Unsplash）読み込みが失敗した場合、THEN THE SYSTEM SHALL 代替背景色と `alt` テキストで内容性を保持する | US-3 |
| REQ-18 | Unwanted | IF JavaScript が無効または CDN 読み込みに失敗した場合、THEN THE SYSTEM SHALL 全セクションのコンテンツを静的表示で閲覧可能に保つ（プログレッシブエンハンスメント） | US-3 |
| REQ-19 | Unwanted | IF ユーザーが想定外のパスにアクセスした場合、THEN THE SYSTEM SHALL `404.html` によりトップへの誘導リンクを含む案内を表示する | US-4 |

## 4. 受入基準（Acceptance Criteria）

- [ ] AC-1: `index.html` 単体を開くと、Hero → Concept → Learn → Kamiyama → Admission → Footer の順で全セクションが表示される（REQ-01）
- [ ] AC-2: ヒーローで5層の山並みが、マウス/スクロールに応じて**奥ほど小さく、手前ほど大きく**動く（REQ-02）
- [ ] AC-3: スクロール操作に慣性が感じられる（Lenis動作確認）（REQ-03）
- [ ] AC-4: 主要セクション見出し・カード・画像が、ビューポート進入時にアニメーションで登場する（REQ-04）
- [ ] AC-5: Kamiyama セクションに入ると縦スクロールがピン留めされ、横にギャラリーが流れる（REQ-05）
- [ ] AC-6: ナビの各リンクを押すと、対応セクションに滑らかに遷移する（REQ-06）
- [ ] AC-7: 「公式サイトへ」CTAが `target="_blank" rel="noopener"` で別タブ起動する（REQ-07）
- [ ] AC-8: Footer に非公式表記と画像出典が記載されている（REQ-08）
- [ ] AC-9: Chrome DevTools の axe / Lighthouse で Accessibility 95+、本文コントラスト 4.5:1 以上を満たす（REQ-09）
- [ ] AC-10: OS設定で Reduce Motion をONにすると、パララックス・pin 等が無効化される（REQ-10）
- [ ] AC-11: 375px 幅でナビがハンバーガー化し、横ギャラリーが縦スタックで表示される（REQ-11）
- [ ] AC-12: 375 / 768 / 1024 / 1440px でレイアウト崩れがない（REQ-12）
- [ ] AC-13: `.nojekyll` がルートに存在する（REQ-13）
- [ ] AC-14: GitHub Pages の公開URLでトップ・画像・CSS・JS・アンカーが全て機能する（REQ-14）
- [ ] AC-15: `npm install` 等のビルド手順が不要であること（REQ-15）
- [ ] AC-16: `README.md` に公開URLとローカル手順が記載されている（REQ-16）
- [ ] AC-17: DevToolsで画像リクエストを `block` した状態でも、代替表示で内容が伝わる（REQ-17）
- [ ] AC-18: DevToolsでJSを無効化しても、全テキストコンテンツが閲覧できる（REQ-18）
- [ ] AC-19: 存在しないパス（例 `/foo`）で 404ページが表示され、トップへのリンクがある（REQ-19）

## 5. スコープ

### 含む
- 1ページ構成の静的LP（HTML/CSS/JS）
- SVGパララックスヒーロー
- GSAP / Lenis による演出
- Unsplash 画像の直接参照
- GitHub Pages `main` ブランチ `/ (root)` 公開
- `README.md` 更新、`404.html`、`.nojekyll`

### 含まない
- 多言語切替（日本語メイン、英字は装飾のみ）
- 問い合わせフォーム・CMS・バックエンド
- カスタムドメイン設定
- アナリティクス（GA4等）
- 自動ビルド／テストCI

## 6. 前提・制約

- 神山まるごと高専は実在校のため、公式ロゴ・未公開素材は使用しない。**紹介テキストは一般公開情報の範囲に限定**し、詳細は公式サイトへ誘導する。
- 本プロジェクトの言語は日本語（プロジェクト規約）。
- 本リポジトリはドキュメントファーストの空リポジトリから出発する。
