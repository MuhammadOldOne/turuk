# 🚀 Инструкции по деплою

Это руководство поможет вам задеплоить лендинг Hajj & Umrah Travel Hub в продакшн.

## 📋 Перед деплоем

### Чеклист:

- [ ] Настроен EmailJS (см. `EMAILJS_SETUP.md`)
- [ ] Проверены все ссылки на соцсети
- [ ] Обновлены контакты (email, telegram)
- [ ] Заменено фото в Hero-секции (если нужно)
- [ ] Проверена адаптивность на всех устройствах
- [ ] Добавлены реальные данные команды
- [ ] Настроена аналитика (Google Analytics, Яндекс.Метрика)

## 🎯 Вариант 1: Vercel (Рекомендуется)

Vercel создан командой Next.js и является лучшим выбором для деплоя Next.js приложений.

### Шаги:

1. **Создайте репозиторий на GitHub:**
   ```bash
   git init
   git add .
   git commit -m "Initial commit: Hajj & Umrah Travel Hub MVP"
   git branch -M main
   git remote add origin https://github.com/ваш-username/hajj-umrah-hub.git
   git push -u origin main
   ```

2. **Зарегистрируйтесь на Vercel:**
   - Перейдите на [vercel.com](https://vercel.com)
   - Нажмите "Sign Up"
   - Авторизуйтесь через GitHub

3. **Импортируйте проект:**
   - Нажмите "Add New..." → "Project"
   - Выберите ваш репозиторий
   - Vercel автоматически определит Next.js

4. **Настройте переменные окружения:**
   - В разделе "Environment Variables" добавьте:
   ```
   NEXT_PUBLIC_EMAILJS_SERVICE_ID=your_service_id
   NEXT_PUBLIC_EMAILJS_TEMPLATE_ID=your_template_id
   NEXT_PUBLIC_EMAILJS_PUBLIC_KEY=your_public_key
   ```

5. **Deploy!**
   - Нажмите "Deploy"
   - Ждите 1-2 минуты
   - Готово! Получите ссылку типа `https://your-project.vercel.app`

### Автоматические деплои:

После настройки каждый push в `main` будет автоматически деплоиться.

### Кастомный домен:

1. В настройках проекта → "Domains"
2. Добавьте ваш домен (например: `hajjumrahhub.com`)
3. Настройте DNS записи у вашего регистратора
4. SSL сертификат настроится автоматически

---

## 🌐 Вариант 2: Netlify

### Шаги:

1. **Создайте репозиторий на GitHub** (см. выше)

2. **Зарегистрируйтесь на Netlify:**
   - Перейдите на [netlify.com](https://netlify.com)
   - Авторизуйтесь через GitHub

3. **Импортируйте проект:**
   - "Add new site" → "Import an existing project"
   - Выберите GitHub → ваш репозиторий

4. **Настройте билд:**
   ```
   Build command: npm run build
   Publish directory: .next
   ```

5. **Добавьте переменные окружения:**
   - Site settings → Environment variables
   - Добавьте все NEXT_PUBLIC_* переменные

6. **Deploy!**

---

## 🐳 Вариант 3: Docker + VPS

Для деплоя на собственный сервер.

### Dockerfile:

```dockerfile
FROM node:18-alpine AS builder

WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build

FROM node:18-alpine AS runner
WORKDIR /app

ENV NODE_ENV production

COPY --from=builder /app/public ./public
COPY --from=builder /app/.next/standalone ./
COPY --from=builder /app/.next/static ./.next/static

EXPOSE 3000

CMD ["node", "server.js"]
```

### Команды:

```bash
# Собрать образ
docker build -t hajj-umrah-hub .

# Запустить контейнер
docker run -p 3000:3000 \
  -e NEXT_PUBLIC_EMAILJS_SERVICE_ID=your_id \
  -e NEXT_PUBLIC_EMAILJS_TEMPLATE_ID=your_template \
  -e NEXT_PUBLIC_EMAILJS_PUBLIC_KEY=your_key \
  hajj-umrah-hub
```

---

## 📊 Настройка аналитики

### Google Analytics:

1. Создайте аккаунт на [analytics.google.com](https://analytics.google.com)
2. Получите Tracking ID (например: `G-XXXXXXXXXX`)
3. Создайте `lib/gtag.ts`:

```typescript
export const GA_TRACKING_ID = process.env.NEXT_PUBLIC_GA_ID

export const pageview = (url: string) => {
  window.gtag('config', GA_TRACKING_ID, {
    page_path: url,
  })
}
```

4. Добавьте скрипт в `app/layout.tsx`:

```typescript
<Script
  src={`https://www.googletagmanager.com/gtag/js?id=${GA_TRACKING_ID}`}
  strategy="afterInteractive"
/>
```

### Яндекс.Метрика:

1. Создайте счётчик на [metrika.yandex.ru](https://metrika.yandex.ru)
2. Получите код счётчика
3. Добавьте в `app/layout.tsx`

---

## 🔍 SEO оптимизация после деплоя

1. **Создайте sitemap.xml:**
   ```xml
   <?xml version="1.0" encoding="UTF-8"?>
   <urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
     <url>
       <loc>https://hajjumrahhub.com</loc>
       <lastmod>2025-01-01</lastmod>
       <priority>1.0</priority>
     </url>
   </urlset>
   ```

2. **Зарегистрируйтесь в:**
   - [Google Search Console](https://search.google.com/search-console)
   - [Яндекс.Вебмастер](https://webmaster.yandex.ru)

3. **Отправьте sitemap**

---

## ⚡ Оптимизация производительности

### После деплоя проверьте:

1. **Google PageSpeed Insights:**
   - [pagespeed.web.dev](https://pagespeed.web.dev)
   - Цель: 90+ баллов

2. **Lighthouse** (в Chrome DevTools):
   - Performance: 90+
   - Accessibility: 95+
   - Best Practices: 95+
   - SEO: 100

### Рекомендации:

- ✅ Используйте Next.js Image компонент для изображений
- ✅ Включите кэширование
- ✅ Минифицируйте CSS/JS (автоматически в Next.js)
- ✅ Используйте CDN (автоматически в Vercel)

---

## 🔒 Безопасность

1. **HTTPS:** Автоматически в Vercel/Netlify
2. **Защита от спама:** Добавьте reCAPTCHA в формы
3. **Rate limiting:** Настройте на уровне сервера
4. **CSP Headers:** Добавьте в `next.config.js`

---

## 📈 Мониторинг

### Бесплатные инструменты:

1. **Vercel Analytics** (встроенный)
2. **Sentry** для отслеживания ошибок
3. **Hotjar** для записи сессий пользователей
4. **Google Analytics** для аналитики

---

## 🐛 Решение проблем

### Проблема: Build failed

**Решение:**
```bash
npm run build
# Проверьте ошибки локально
```

### Проблема: Формы не отправляются

**Решение:**
- Проверьте EmailJS credentials
- Проверьте переменные окружения на платформе
- Откройте Console в браузере

### Проблема: Медленная загрузка

**Решение:**
- Оптимизируйте изображения (WebP формат)
- Используйте lazy loading
- Проверьте размер бандла

---

## ✅ После успешного деплоя

1. Протестируйте все формы
2. Проверьте на мобильных устройствах
3. Отправьте тестовое письмо
4. Проверьте все ссылки
5. Настройте Google Analytics
6. Отправьте sitemap в поисковики
7. Поделитесь ссылкой! 🎉

---

**Успехов с запуском! 🚀**

Если возникли вопросы, создайте Issue на GitHub или свяжитесь с командой.

