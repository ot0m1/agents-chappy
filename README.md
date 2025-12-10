# agents-chappy

Go 製のシンプルな Todo アプリです。埋め込み静的ファイルを配信する Web サーバーと、メモリ上で動く Todo API を一体で提供します。

## 動かし方

```bash
go run .
```

- デフォルトで `http://localhost:8080` で起動します。
- サーバーを終了したいときは `Ctrl+C` で停止してください。

## 提供エンドポイント

- `GET /api/todos` : Todo 一覧を取得
- `POST /api/todos` : Todo を追加（例: `{ "title": "バックアップ設定を確認" }`）
- `PATCH /api/todos/{id}` : 完了状態を更新（例: `{ "done": true }`）
- `DELETE /api/todos/{id}` : Todo を削除

## フロントエンド

- `web/index.html` `web/main.js` `web/style.css`
- ブラウザで一覧表示・追加・完了／未完了切替・削除を行えます。

## 注意事項

- Todo データはメモリ上にのみ保持されるため、サーバーを再起動するとリセットされます。
