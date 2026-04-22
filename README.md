# 神山まるごと高専 紹介ページ

GitHub Pages で公開する、神山まるごと高専の紹介ランディングページです。  
素の HTML/CSS/JavaScript で構築し、森に包まれた静かな空気感を軸にデザインしています。

## 公開URL

https://kaikaikaiyuyuyu.github.io/ghcp-school-intro-kaiyutaro/

## 実装概要

- Hero / About / Curriculum / Campus Life / Access / Contact の6セクション構成
- ダーク/ライトテーマ切替（初期はシステム設定準拠、localStorageで永続化）
- オープニング演出（黒幕からキャッチコピー表示後、ヒーローへ遷移）
- IntersectionObserver によるスクロール連動フェードイン
- requestAnimationFrame を使ったパララックス背景アニメーション
- Noto Serif JP を使用した余白多めのタイポグラフィ設計

## ローカル確認

1. リポジトリルートで以下を実行

	python3 -m http.server

2. ブラウザで以下へアクセス

	http://localhost:8000

## 公式情報について

本ページ内の学校情報は、神山まるごと高専公式サイトの公開情報をもとに要約しています。  
一次情報: https://kamiyama.ac.jp/

## 画像出典（Unsplash）

- https://images.unsplash.com/photo-1426604966848-d7adac402bff
- https://images.unsplash.com/photo-1501785888041-af3ef285b470
- https://images.unsplash.com/photo-1511497584788-876760111969
- https://images.unsplash.com/photo-1500534314209-a25ddb2bd429
- https://images.unsplash.com/photo-1472396961693-142e6e269027

各画像は URL パラメータでトリミング/圧縮して利用しています。

## ライセンス注記

- コード: このリポジトリのライセンスに従います
- 画像: Unsplash のライセンスおよび各写真の利用条件に従います

