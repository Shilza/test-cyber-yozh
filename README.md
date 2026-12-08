# test-cyber-yozh

The Cyber Yozh Journal — адаптивный архив постов JSONPlaceholder на Next.js 16.5.0, App Router и TypeScript.

## Локальный запуск

Требуется Node.js 24.

```bash
npm ci
npm run dev
```

Откройте [http://localhost:3000](http://localhost:3000). Перед запуском production-сборки остановите сервер разработки.

```bash
npm run build
npm start
```

`npm run build` готовит standalone-сборку вместе со статическими файлами. `npm start` запускает её на том же порту.

Проверки проекта доступны через `npm run lint` и `npm run typecheck`.

## Docker

```bash
docker build -t test-cyber-yozh .
docker run --rm -p 3000:3000 test-cyber-yozh
```

Dockerfile собирает standalone-версию Next.js. Контейнер запускает её от пользователя `node` и обращается к JSONPlaceholder во время работы приложения. Сборка сайта обходится без запросов к JSONPlaceholder.

## Архитектура

Проект использует подход «сначала страницы» из [Feature-Sliced Design 2.1](https://feature-sliced.design/docs/guides/migration/from-v2-0) и [соглашения FSD для Next.js](https://feature-sliced.design/docs/guides/tech/with-nextjs).

| Папка | Ответственность |
| --- | --- |
| `app/`, `proxy.ts` | Точки входа Next.js, подключение страниц и редиректы |
| `src/_app/` | Корневой layout, общие стили и экраны ошибок |
| `src/_pages/home/` | Главная, архив и подгрузка постов |
| `src/_pages/post/` | Страница поста |
| `src/_pages/post-comments/` | Обсуждение, форма и отправка комментария |
| `src/entities/post/` | Модель поста и запросы к постам, общие для страниц |
| `src/shared/` | Клиент JSONPlaceholder, проверки данных и правила публичных адресов |

Внешние импорты идут через публичные точки входа `index.ts` и `index.server.ts`. Внутри среза используются относительные импорты. Код подгрузки и отправки комментария живёт рядом со страницей, которая его использует.

## Маршруты

| Публичный URL | Страница App Router | Запросы к JSONPlaceholder |
| --- | --- | --- |
| `/` | `app/page.tsx` | `GET /posts` |
| `/post-42` | `app/posts/[id]/page.tsx` | `GET /posts/42` |
| `/post-42-comments` | `app/posts/[id]/comments/page.tsx` | `GET /posts/42`, `GET /posts/42/comments`, `POST /posts/42/comments` |

Правила `rewrites` из `next.config.ts` сопоставляют публичные URL со стандартными динамическими сегментами App Router. При прямом заходе и переходе по ссылке в браузере остаётся адрес `/post-42` или `/post-42-comments`. Прямые запросы к внутренним адресам с корректным ID перенаправляются на публичные через `proxy.ts`.

Главная по умолчанию выводит с сервера первые 12 корректных постов. Кнопка **Show More** запрашивает через Server Action до 12 следующих записей из серверного кэша. Параметр `archivePage` сохраняет число раскрытых порций при перезагрузке и возврате из поста.

Форма принимает имя и текст комментария. Для демонстрационного POST сервер подставляет тестовый адрес `reader@example.com`. В обсуждении отображаются только имена и тексты.

После успешного POST новый комментарий добавляется в обсуждение. JSONPlaceholder имитирует запись, поэтому отправленный комментарий виден до перезагрузки страницы или ухода со страницы.
