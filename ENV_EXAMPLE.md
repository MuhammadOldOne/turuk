# Пример конфигурации переменных окружения

Создайте файл `.env.local` в корне проекта со следующим содержимым:

```env
# EmailJS Configuration
# Получите эти значения на https://www.emailjs.com/

# Service ID (например: service_abc123)
NEXT_PUBLIC_EMAILJS_SERVICE_ID=your_service_id_here

# Template ID для формы контактов (например: template_contact)
NEXT_PUBLIC_EMAILJS_TEMPLATE_ID=your_template_id_here

# Template ID для Hero подписки (например: template_subscribe)
NEXT_PUBLIC_EMAILJS_TEMPLATE_SUBSCRIBE=your_subscribe_template_id_here

# Public Key (например: xYz_AbC123dEf)
NEXT_PUBLIC_EMAILJS_PUBLIC_KEY=your_public_key_here
```

## Как получить эти значения?

Смотрите подробные инструкции в файле `EMAILJS_SETUP.md`.

## Безопасность

⚠️ **Важно:** Не коммитьте файл `.env.local` в Git! Он уже добавлен в `.gitignore`.

