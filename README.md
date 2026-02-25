# yandex-tracker-mcp

MCP-сервер для интеграции [Yandex Tracker](https://tracker.yandex.ru) с Claude и другими MCP-совместимыми клиентами. Позволяет управлять задачами, очередями, досками, спринтами и другими ресурсами Yandex Tracker через естественный язык.

## Возможности

- **Задачи** — создание, поиск, обновление, подсчёт, переходы по статусам
- **Очереди** — просмотр очередей, локальных полей, тегов, версий
- **Комментарии** — CRUD-операции с комментариями к задачам
- **Доски и спринты** — управление досками, колонками и спринтами
- **Пользователи** — поиск и получение информации о пользователях
- **Массовые операции** — обновление, перемещение и смена статусов для множества задач
- **Дополнительно** — чек-листы, вложения, связи между задачами, учёт времени, метаданные (статусы, типы, приоритеты, поля)

## Требования

- Node.js 18+
- OAuth-токен или IAM-токен для Yandex Tracker
- ID организации (обычный или облачный)

## Установка

```bash
git clone <repository-url>
cd yandex-tracker-mcp
npm install
```

## Настройка

Скопируйте `.env.example` и заполните своими данными:

```bash
cp .env.example .env
```

### Переменные окружения

| Переменная | Обязательная | Описание |
|---|---|---|
| `YANDEX_TRACKER_TOKEN` | да* | OAuth-токен |
| `YANDEX_TRACKER_IAM_TOKEN` | да* | IAM-токен (альтернатива OAuth) |
| `YANDEX_TRACKER_ORG_ID` | да** | ID организации |
| `YANDEX_TRACKER_CLOUD_ORG_ID` | да** | ID облачной организации (альтернатива) |
| `YANDEX_TRACKER_BASE_URL` | нет | Базовый URL API (по умолчанию `https://api.tracker.yandex.net`) |

\* Необходим один из двух: `YANDEX_TRACKER_TOKEN` или `YANDEX_TRACKER_IAM_TOKEN`

\** Необходим один из двух: `YANDEX_TRACKER_ORG_ID` или `YANDEX_TRACKER_CLOUD_ORG_ID`

### Получение OAuth-токена

1. Перейдите на [https://oauth.yandex.ru](https://oauth.yandex.ru)
2. Создайте приложение с доступом к Yandex Tracker
3. Получите OAuth-токен

### Получение ID организации

ID организации можно найти на странице [Yandex Tracker Admin](https://tracker.yandex.ru/admin/orgs).

## Запуск

### Режим разработки

```bash
npm run serve
```

### Production

```bash
npm run build
npm start
```

## Подключение к Claude

### Claude Desktop

Добавьте в конфигурацию Claude Desktop (`~/Library/Application Support/Claude/claude_desktop_config.json` на macOS):

```json
{
  "mcpServers": {
    "yandex-tracker": {
      "command": "npx",
      "args": ["tsx", "/absolute/path/to/yandex-tracker-mcp/src/server.ts"],
      "env": {
        "YANDEX_TRACKER_TOKEN": "your-token",
        "YANDEX_TRACKER_ORG_ID": "your-org-id"
      }
    }
  }
}
```

### Claude Code

Добавьте в `.claude/settings.json` проекта или в глобальные настройки `~/.claude/settings.json`:

```json
{
  "mcpServers": {
    "yandex-tracker": {
      "command": "npx",
      "args": ["tsx", "/absolute/path/to/yandex-tracker-mcp/src/server.ts"],
      "env": {
        "YANDEX_TRACKER_TOKEN": "your-token",
        "YANDEX_TRACKER_ORG_ID": "your-org-id"
      }
    }
  }
}
```

## Доступные инструменты

### Задачи
| Инструмент | Описание |
|---|---|
| `issue_get` | Получить задачу по ключу |
| `issue_get_url` | Получить URL задачи |
| `issue_create` | Создать задачу |
| `issue_update` | Обновить задачу |
| `issues_find` | Найти задачи по запросу |
| `issues_count` | Подсчитать задачи по запросу |

### Очереди
| Инструмент | Описание |
|---|---|
| `queues_get_all` | Список всех очередей |
| `queue_get` | Получить очередь |
| `queue_get_local_fields` | Локальные поля очереди |
| `queue_get_tags` | Теги очереди |
| `queue_get_versions` | Версии очереди |

### Комментарии
| Инструмент | Описание |
|---|---|
| `issue_get_comments` | Получить комментарии |
| `issue_create_comment` | Добавить комментарий |
| `issue_update_comment` | Обновить комментарий |
| `issue_delete_comment` | Удалить комментарий |

### Переходы по статусам
| Инструмент | Описание |
|---|---|
| `issue_get_transitions` | Доступные переходы |
| `issue_execute_transition` | Выполнить переход |

### Пользователи
| Инструмент | Описание |
|---|---|
| `user_get_current` | Текущий пользователь |
| `user_get` | Получить пользователя |
| `users_search` | Найти пользователей |
| `users_get_all` | Все пользователи |

### Доски и спринты
| Инструмент | Описание |
|---|---|
| `boards_get_all` | Список досок |
| `board_get` | Получить доску |
| `board_create` | Создать доску |
| `board_update` | Обновить доску |
| `board_delete` | Удалить доску |
| `board_get_columns` | Колонки доски |
| `board_get_column` | Получить колонку |
| `board_create_column` | Создать колонку |
| `board_update_column` | Обновить колонку |
| `board_delete_column` | Удалить колонку |
| `board_get_sprints` | Спринты доски |
| `sprint_get` | Получить спринт |
| `sprint_create` | Создать спринт |

### Массовые операции
| Инструмент | Описание |
|---|---|
| `bulk_update` | Массовое обновление задач |
| `bulk_transition` | Массовая смена статусов |
| `bulk_move` | Массовое перемещение задач |

### Метаданные
| Инструмент | Описание |
|---|---|
| `get_statuses` | Все статусы |
| `get_issue_types` | Типы задач |
| `get_priorities` | Приоритеты |
| `get_global_fields` | Глобальные поля |

### Прочее
| Инструмент | Описание |
|---|---|
| `issue_get_worklogs` | Записи учёта времени |
| `issue_get_checklist` | Чек-лист задачи |
| `issue_get_attachments` | Вложения задачи |
| `issue_get_links` | Связи задачи |

## Технологии

- TypeScript
- [MCP SDK](https://github.com/modelcontextprotocol/typescript-sdk)
- [Zod](https://zod.dev) — валидация входных данных

## Лицензия

MIT
