# Japanese Support Demo / 日本語サポートデモ

A minimal static web page that demonstrates English / Japanese (日本語) UI
switching using a small `data-i18n` based translation layer.

最小構成の静的ウェブページで、`data-i18n` ベースの簡易翻訳レイヤーを使って
英語と日本語のUI切り替えを行います。

## Features / 機能

- Language toggle between English and 日本語
- Browser language auto-detection (defaults to Japanese for `ja-*`)
- Preference persisted via `localStorage`
- Locale-aware date formatting via `Intl.DateTimeFormat`
- Japanese-friendly font stack (Hiragino, Yu Gothic, Meiryo)

## Run / 実行方法

Just open `index.html` in a browser, or serve the directory:

```sh
python3 -m http.server 8000
```

Then open <http://localhost:8000>.

## Files / ファイル構成

- `index.html` — markup with `data-i18n` keys
- `i18n.js` — translation dictionaries (`en` / `ja`) and DOM application
- `app.js` — language detection, toggle, and date rendering
- `styles.css` — styling with a Japanese-aware font stack
