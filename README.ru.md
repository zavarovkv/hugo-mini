# Hugo Mini

[![Release](https://img.shields.io/github/v/release/zavarovkv/hugo-mini?display_name=tag)](https://github.com/zavarovkv/hugo-mini/releases)
[![Build](https://github.com/zavarovkv/hugo-mini/actions/workflows/test-example-site.yml/badge.svg)](https://github.com/zavarovkv/hugo-mini/actions/workflows/test-example-site.yml)
[![License](https://img.shields.io/github/license/zavarovkv/hugo-mini)](https://github.com/zavarovkv/hugo-mini/blob/main/LICENSE)

<p align="center">
  <a href="README.md">English</a> | <a href="README.ru.md">Русский</a>
</p>

**Минималистичная тема Hugo для тех, кто любит писать.**

Выразительная типографика, сноски на полях, широкие диаграммы и поиск на нескольких языках. Пишите в Markdown и публикуйте блог на любом статическом хостинге.

**[Демо](https://hugo-mini-demo.vercel.app/ru/)** · **[Быстрый старт](#быстрый-старт)** · **[Каталог тем Hugo](https://themes.gohugo.io/themes/hugo-mini/)** · **[Документация](#документация)**

[![Развернуть на Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2Fzavarovkv%2Fhugo-mini%2Ftree%2Fmain%2Fstarter&project-name=my-mini-blog&repository-name=my-mini-blog)

[![Hugo Mini в темной теме на компьютере и в светлой на телефоне. Главная, статья с буквицей и сноской на полях, диаграммы Mermaid и результаты поиска.](https://raw.githubusercontent.com/zavarovkv/hugo-mini/main/images/readme-preview-v14.gif)](https://hugo-mini-demo.vercel.app/ru/)

## Попробуйте Mini

- [Типографика](https://hugo-mini-demo.vercel.app/ru/hello-world/) — посмотрите, как выглядят буквица, цитаты и таблицы в статье.
- [Сноски на полях](https://hugo-mini-demo.vercel.app/ru/sidenotes/) — сузьте окно, и примечания переместятся в конец статьи.
- [Широкие диаграммы](https://hugo-mini-demo.vercel.app/ru/mermaid-demo/#диаграмма-последовательности) — посмотрите, как схема Mermaid выходит за границы текстовой колонки.
- [Поиск на двух языках](https://hugo-mini-demo.vercel.app/ru/pagefind-search/) — введите в поиске `Hugo`, переключите язык и повторите запрос.

В комплекте с Mini идет **Inter**. Для [шрифтов демо](docs/demo.md#deployment-owned-demo-fonts) Стори, Сурдин и Мирта нужны отдельные лицензии. Mini умеет [предзагружать шрифт цитат](docs/fonts.md#a-separate-quotation-family) только на страницах, где он нужен.

## Возможности

- **Статьи.** За типографику и версию для печати отвечает [Beauty.css](https://github.com/zavarovkv/beauty-css). Можно добавить широкие иллюстрации, код с подсветкой синтаксиса и формулы KaTeX. [Примеры оформления](docs/typography.ru.md)
- **Главная.** Разместите [избранные статьи](docs/homepage.md#featured-articles) в одну или две колонки, а ниже — проекты или подборку книг. Добавьте ссылку на раздел, случайную статью или [анимацию аватарки](docs/configuration.md).
- **Чтение.** Переключайте светлую и темную темы, переходите между статьями с клавиатуры и ищите по тексту с [Pagefind](docs/search.md). Интерфейс доступен на русском и английском.
- **Публикация.** Шрифты, стили и основной JavaScript загружаются с вашего домена. Mini создает RSS, карту сайта и карточки для соцсетей. Можно настроить [заголовки и описания для поиска](docs/content.md#front-matter), подключить JSON Feed, комментарии Telegram, кнопки «Поделиться» и аналитику.

## Быстрый старт

Кнопка Vercel выше копирует [готовый шаблон](starter/README.md) в ваш репозиторий и публикует блог с поиском. Ниже описан локальный запуск.

Нужны **[Hugo Extended 0.146+](https://gohugo.io/installation/)** и **Git**. Готовый шаблон с поиском также требует **Node.js 22.12+**. Для сайта без поиска достаточно Hugo и установленной темы.

Создайте блог с примерами главной страницы, страницы об авторе и первой статьи.

```bash
hugo new site myblog
cd myblog
git init
git submodule add https://github.com/zavarovkv/hugo-mini.git themes/hugo-mini
cp themes/hugo-mini/starter/hugo.toml hugo.toml
cp -R themes/hugo-mini/starter/content/. content/
cp themes/hugo-mini/starter/package*.json .
npm ci
npm run dev
```

Откройте `http://localhost:1313/`. Укажите название блога и автора в `hugo.toml`, замените примеры страниц в `content/`. На мобильных устройствах название в [шапке](docs/customization.md#custom-header) стоит рядом с аватаркой или логотипом.

Чтобы создать первую статью и увидеть черновик, остановите сервер сочетанием `Ctrl+C` и выполните команды ниже.

```bash
hugo new content blog/my-first-post.md
npm run dev -- --buildDrafts
```

Для публикации задайте `baseURL`, выставьте у статьи `draft = false` и выполните `npm run build`. Загрузите на хостинг весь каталог `public/` вместе с индексом поиска. [Инструкция по публикации](docs/deployment.md).

Уже есть сайт или используете Hugo Modules? Смотрите [установку](docs/configuration.md#installation). Для установленной темы есть [инструкция по обновлению](docs/configuration.md#updating) и [переходу с v3 на v4](docs/configuration.md#upgrade-from-v3-to-v4).

## Документация

[Все руководства](docs/README.md) · [Указатель возможностей](docs/advanced-features.md)

- [Настройки и языки](docs/configuration.md) · [Пример сайта](exampleSite/)
- [Статьи и компоненты](docs/content.md) · [Типографика](docs/typography.ru.md)
- [Настройка темы](docs/customization.md) · [Шрифты](docs/fonts.md) · [Telegram](docs/telegram.md)
- [Ресурсы темы](docs/vendor-assets.md) · [История изменений](CHANGELOG.md)

[Сообщить об ошибке](https://github.com/zavarovkv/hugo-mini/issues) · [Участвовать в разработке](CONTRIBUTING.md)

## Блоги на Mini

[zavarov.com](https://zavarov.com/) — блог об управлении продуктами на русском и английском языках.

Ведете блог на Mini? [Поделитесь ссылкой](https://github.com/zavarovkv/hugo-mini/issues/new), чтобы другие авторы увидели, что у вас получилось.

Если вам нравится Mini, поддержите проект звездой на [GitHub](https://github.com/zavarovkv/hugo-mini).

## Лицензия

[MIT](LICENSE)
