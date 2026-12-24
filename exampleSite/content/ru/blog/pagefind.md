+++
title = "Как добавить поиск Pagefind в Hugo"
slug = "pagefind-search"
date = "2026-12-24T01:00:00+00:00"
description = "Соберите статический поисковый индекс для Hugo Mini, проверьте поиск на двух языках и исключите меню и черновики из выдачи."
categories = ["getting-started"]
+++

Нажмите **Cmd + K** на Mac или **Ctrl + K** на других платформах и введите `KaTeX`. Откройте статью о формулах. Переключитесь на английский язык внизу страницы и повторите поиск. Оба списка результатов получены из одной статической сборки.

## Соберите индекс

В [стартере Hugo Mini](https://github.com/zavarovkv/hugo-mini/tree/main/starter) Pagefind уже подключен. Для локального запуска выполните `npm ci` и `npm run dev`.

Если у вас уже есть сайт на Hugo Mini, понадобится Node.js 22.12 или новее. Добавьте `search = true` в раздел параметров файла `hugo.toml`, затем выполните команды из корня сайта.

```toml
[params]
search = true
```

```bash
npm install --save-dev --save-exact pagefind@1.6.0
hugo --minify --cleanDestinationDir
npx --no-install pagefind --site public --root-selector 'main[data-pagefind-body]' --exclude-selectors '.heading-anchor, .footnote-backref, .copy-btn'
```

## Проверьте публикацию

Опубликуйте каталог `public/` целиком. Если окно поиска открывается, но результатов нет, проверьте, что от корня сайта доступен файл `/pagefind/pagefind-entry.json`, и соберите индекс **после** Hugo. Команда `hugo server` пропускает этот шаг.

Чтобы убрать статью из локального поиска, укажите `search = false` в ее метаданных. Внешние поисковики по-прежнему смогут ее найти. Автоматическая индексация описана в [руководстве по сборке](https://github.com/zavarovkv/hugo-mini/blob/main/docs/search.md).
