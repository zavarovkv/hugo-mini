+++
title = "Интеграция с Telegram"
seoTitle = "Как добавить комментарии Telegram в Hugo | Hugo Mini"
slug = "telegram-integration"
date = "2026-04-05T12:00:00+00:00"
description = "Как подключить комментарии Telegram и показывать просмотры и реакции под статьей"
categories = ["getting-started"]
+++

Под статьей можно показать обсуждение публикации из Telegram, а рядом с датой — число просмотров и реакции. В этом демо канал не подключен.

## Комментарии Discussion

Укажите публичный канал в `hugo.toml` и включите обсуждение публикации в Telegram.

```toml
[params]
telegramChannel = "your_channel"
```

В параметрах статьи укажите номер сообщения. Например, для `https://t.me/your_channel/42` это `telegram_post = 42`. Когда читатель дойдет до комментариев, тема загрузит виджет Telegram.

## Реакции и просмотры

<a id="как-это-работает"></a>
<a id="установка"></a>

Чтобы вывести счетчики, выполните команду из корня сайта перед сборкой. Пример рассчитан на тему в `themes/hugo-mini/`.

```bash
node themes/hugo-mini/scripts/fetch-telegram-reactions.mjs
```

Скрипт запишет данные в `data/telegram_reactions.json`. Затем соберите сайт обычной командой. В стартере выполните `npm run build`, чтобы обновить и страницы, и поисковый индекс.

<a id="graceful-degradation"></a>

Сохраните JSON в репозитории или кеше CI, чтобы при недоступности Telegram в блоге остались последние известные значения. Если данных еще нет, статья выйдет без счетчиков.

<a id="автоматическое-определение-и-overrideы"></a>
<a id="полная-настройка"></a>

[Параметры скрипта и настройка CI](https://github.com/zavarovkv/hugo-mini/blob/main/docs/telegram.md)
