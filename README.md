# NEON SNAKE

20×20の盤で光るエサを集めるスネークゲーム。エサ1個で10点、体が1マス長くなります。壁や体との衝突で終了します。ベストスコアはブラウザーのローカルストレージのみ（利用できない場合もプレイ可能）。

## 操作

矢印キー／WASD、画面の方向ボタン。スペースで開始・一時停止（ボタンにフォーカス中は通常のボタン操作）。

## 遊ぶ

`index.html` をブラウザーで直接開けます。ビルド・外部ライブラリー・サーバーは不要です。スマートフォン、PCのどちらでも操作できます。

GitHub Pagesを使う場合は Settings → Pages → Build and deployment → Source: Deploy from a branch → main → / (root) → Save。公開設定後、デプロイが完了すると https://sagak-dev.github.io/01-1/ で遊べます。現時点では公開設定・デプロイの実行は行っていません。

外部への通信・広告・追跡・素材のダウンロードなし。オリジナルのHTML/CSS/JavaScriptです。

## 開発者向け回帰テスト

ゲーム本体に依存ライブラリーはありません。開発時のみ Node.js と Playwright を使用して、実WebKitのPC・スマホ相当で操作・不具合回帰を検証できます。

```sh
npm install --no-save --package-lock=false playwright@1.62.1
npx playwright install webkit
node tests/browser-regression.cjs
```

テストはローカルの `index.html` を開き、HTTP(S)への通信を遮断します。Pages の公開処理は実行しません。
