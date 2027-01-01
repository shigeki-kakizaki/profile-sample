# 曲さがし

音楽が好きな人が、アーティストの名前を入れると、曲の名前の一覧が出るアプリです。

公開ページ：https://shigeki-kakizaki.github.io/profile-sample/app/

## 使い方

- 入力欄に、アーティストの名前を入れる（例：YOASOBI）
- 「調べる」を押すと、曲の名前が5つまで出る

## 使った API

- 名前：iTunes Search API
- 呼ぶ URL：https://itunes.apple.com/search?term=YOASOBI&country=jp&media=music&limit=5
- 入力で変わるところ：term= の後ろ
- 画面に出している値：trackName（曲の名前）・artistName（アーティストの名前）
