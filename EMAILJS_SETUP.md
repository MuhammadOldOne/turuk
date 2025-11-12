# 📧 Настройка EmailJS для форм обратной связи

Это руководство поможет вам настроить EmailJS для работы форм на лендинге.

## 🎯 Что такое EmailJS?

EmailJS - это сервис, который позволяет отправлять email прямо из JavaScript без необходимости создавать backend.

## 📝 Шаг 1: Регистрация

1. Перейдите на [https://www.emailjs.com/](https://www.emailjs.com/)
2. Нажмите **Sign Up** и создайте аккаунт
3. Подтвердите email

## ⚙️ Шаг 2: Добавление Email Сервиса

1. В панели управления нажмите **Email Services**
2. Нажмите **Add New Service**
3. Выберите ваш email провайдер:
   - Gmail (рекомендуется)
   - Outlook
   - Yahoo
   - Custom SMTP
4. Подключите ваш email аккаунт
5. Дайте сервису понятное имя, например "Hajj Umrah Contact"
6. Сохраните **Service ID** (например: `service_abc123`)

### Для Gmail:

- Вам может потребоваться создать [App Password](https://support.google.com/accounts/answer/185833)
- Включите "Less secure app access" (если требуется)

## 📋 Шаг 3: Создание Email шаблона

1. Перейдите в **Email Templates**
2. Нажмите **Create New Template**
3. Настройте шаблон:

### Пример шаблона для формы контактов:

**Subject:**
```
Новое сообщение от {{name}}
```

**Content:**
```html
<h2>Новое сообщение с сайта Hajj & Umrah Hub</h2>

<p><strong>Имя:</strong> {{name}}</p>
<p><strong>Email:</strong> {{email}}</p>

<h3>Сообщение:</h3>
<p>{{message}}</p>

<hr>
<p><small>Отправлено с hajjumrahhub.com</small></p>
```

4. В разделе **To Email** укажите email, на который будут приходить сообщения
5. Сохраните **Template ID** (например: `template_xyz789`)

### Пример шаблона для Hero подписки:

**Subject:**
```
Новая подписка на запуск!
```

**Content:**
```html
<h2>Новый подписчик!</h2>

<p>Email: {{email}}</p>
<p>Дата: {{date}}</p>

<hr>
<p><small>Отправлено с hajjumrahhub.com</small></p>
```

## 🔑 Шаг 4: Получение Public Key

1. Перейдите в **Account** > **General**
2. Найдите раздел **API Keys**
3. Скопируйте **Public Key** (например: `xYz_AbC123dEf`)

## 💻 Шаг 5: Интеграция в код

### 5.1 Установка библиотеки

Библиотека уже установлена в проекте:

```json
"@emailjs/browser": "^4.4.1"
```

### 5.2 Настройка ContactForm

Откройте `components/ContactForm.tsx` и замените функцию `handleSubmit`:

```typescript
import emailjs from '@emailjs/browser';

const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();
  setIsSubmitting(true);

  try {
    // Замените на ваши credentials
    await emailjs.send(
      'service_abc123',      // Ваш Service ID
      'template_xyz789',     // Ваш Template ID
      {
        name: formData.name,
        email: formData.email,
        message: formData.message,
      },
      'xYz_AbC123dEf'       // Ваш Public Key
    );

    // Успешная отправка
    setIsSubmitting(false);
    setIsSubmitted(true);
    setFormData({ name: '', email: '', message: '' });

    setTimeout(() => {
      setIsSubmitted(false);
    }, 5000);
  } catch (error) {
    console.error('EmailJS Error:', error);
    setIsSubmitting(false);
    alert('Произошла ошибка при отправке. Попробуйте позже.');
  }
};
```

### 5.3 Настройка Hero Section

Откройте `components/HeroSection.tsx` и обновите `handleSubmit`:

```typescript
import emailjs from '@emailjs/browser';

const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();

  try {
    await emailjs.send(
      'service_abc123',      // Ваш Service ID
      'template_subscribe',  // ID шаблона для подписки
      {
        email: email,
        date: new Date().toLocaleString(),
      },
      'xYz_AbC123dEf'       // Ваш Public Key
    );

    setIsSubmitted(true);
    setTimeout(() => {
      setIsSubmitted(false);
      setEmail('');
    }, 3000);
  } catch (error) {
    console.error('EmailJS Error:', error);
    alert('Ошибка при отправке. Проверьте email.');
  }
};
```

## 🔐 Шаг 6: Создание .env файла (опционально)

Для большей безопасности создайте `.env.local`:

```env
NEXT_PUBLIC_EMAILJS_SERVICE_ID=service_abc123
NEXT_PUBLIC_EMAILJS_TEMPLATE_ID=template_xyz789
NEXT_PUBLIC_EMAILJS_PUBLIC_KEY=xYz_AbC123dEf
```

И используйте в коде:

```typescript
await emailjs.send(
  process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID!,
  process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID!,
  formData,
  process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY!
);
```

Не забудьте добавить `.env.local` в `.gitignore`!

## ✅ Шаг 7: Тестирование

1. Запустите dev сервер: `npm run dev`
2. Откройте `http://localhost:3000`
3. Заполните и отправьте форму
4. Проверьте почту, указанную в шаблоне

## 🔍 Отладка

Если письма не приходят:

1. Проверьте правильность Service ID, Template ID и Public Key
2. Проверьте спам-папку
3. Откройте Console в браузере и проверьте ошибки
4. Убедитесь, что в EmailJS Dashboard включен сервис
5. Проверьте лимиты бесплатного плана (200 писем/месяц)

## 💎 Бесплатный план EmailJS

- ✅ 200 email в месяц
- ✅ 2 email сервиса
- ✅ 1 пользователь
- ✅ Basic support

Для больших объёмов рассмотрите платные планы.

## 🎨 Кастомизация шаблонов

Вы можете создать красивые HTML шаблоны:

```html
<!DOCTYPE html>
<html>
<head>
  <style>
    body { font-family: Arial, sans-serif; }
    .container { max-width: 600px; margin: 0 auto; padding: 20px; }
    .header { background: #ffd700; padding: 20px; text-align: center; }
    .content { padding: 20px; background: #f9f9f9; }
  </style>
</head>
<body>
  <div class="container">
    <div class="header">
      <h1>🕌 Hajj & Umrah Hub</h1>
    </div>
    <div class="content">
      <h2>Новое сообщение</h2>
      <p><strong>От:</strong> {{name}} ({{email}})</p>
      <p>{{message}}</p>
    </div>
  </div>
</body>
</html>
```

## 📚 Дополнительные ресурсы

- [EmailJS Documentation](https://www.emailjs.com/docs/)
- [EmailJS React Guide](https://www.emailjs.com/docs/examples/reactjs/)
- [Troubleshooting](https://www.emailjs.com/docs/faq/)

---

**Готово! 🎉 Теперь формы будут отправлять email через EmailJS.**
