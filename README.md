# Valentine 💕

Сайт-валентинка на FastAPI.

## Как запустить

Из корня проекта:

```bash
poetry run uvicorn main:app --reload
```

Или сначала активировать окружение и потом запустить:

```bash
poetry shell
uvicorn main:app --reload
```

Открой в браузере: **http://127.0.0.1:8000**

Главная страница отдаётся по корню `/`, статика (css, js, страницы) — из папки `static/`.

## Docker

Собрать образ:

```bash
docker build -t valentine-app .
```

Запустить контейнер:

```bash
docker run -d --name valentine-app -p 8000:8000 valentine-app
```

Открыть в браузере: **http://127.0.0.1:8000**
