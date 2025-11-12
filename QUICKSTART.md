# ⚡ Быстрый старт

Запустите лендинг Hajj & Umrah Travel Hub за 5 минут!

## 1️⃣ Клонирование проекта

```bash
git clone https://github.com/your-username/hajj-umrah-hub.git
cd hajj-umrah-hub
```

## 2️⃣ Установка зависимостей

```bash
npm install
```

Или с yarn:

```bash
yarn install
```

## 3️⃣ Запуск dev сервера

```bash
npm run dev
```

Откройте браузер: **http://localhost:3000** 🎉

---

## 🎨 Что вы увидите:

✅ Hero-секция с формой подписки  
✅ Раздел "Как это работает"  
✅ Преимущества платформы  
✅ Информация для туроператоров  
✅ О проекте и команде  
✅ Форма обратной связи  
✅ Футер с контактами  

---

## ⚙️ Настройка (опционально)

### Шаг 1: EmailJS для работы форм

Формы работают в демо-режиме. Чтобы настроить реальную отправку:

1. Прочитайте `EMAILJS_SETUP.md`
2. Создайте аккаунт на [emailjs.com](https://emailjs.com)
3. Создайте `.env.local` файл (см. `ENV_EXAMPLE.md`)
4. Обновите credentials в компонентах

### Шаг 2: Изменение контента

Все тексты находятся в компонентах:

- `components/HeroSection.tsx` - Главный экран
- `components/HowItWorks.tsx` - Как это работает
- `components/Advantages.tsx` - Преимущества
- `components/ForOperators.tsx` - Для туроператоров
- `components/AboutUs.tsx` - О проекте
- `components/ContactForm.tsx` - Контакты
- `components/Footer.tsx` - Футер

### Шаг 3: Изменение цветов

Откройте `tailwind.config.js` и измените цветовую палитру:

```javascript
colors: {
  sand: { /* песочные оттенки */ },
  gold: { /* золотистые оттенки */ },
  green: { /* зелёные акценты */ },
}
```

### Шаг 4: Замена Hero изображения

В `components/HeroSection.tsx` измените URL:

```typescript
backgroundImage: 'url(YOUR_IMAGE_URL)'
```

Рекомендуемые размеры: 1920x1080px

---

## 🏗️ Сборка для продакшена

```bash
npm run build
npm start
```

Проверьте production версию на **http://localhost:3000**

---

## 🚀 Деплой

### Быстрый деплой на Vercel:

1. Push код на GitHub
2. Перейдите на [vercel.com](https://vercel.com)
3. Импортируйте репозиторий
4. Deploy! 🎉

Подробные инструкции: `DEPLOYMENT.md`

---

## 📱 Тестирование на мобильных

### В Chrome DevTools:

1. F12 → Toggle device toolbar (Ctrl+Shift+M)
2. Выберите iPhone/Samsung/iPad
3. Проверьте все секции

### На реальном устройстве:

1. Узнайте IP компьютера: `ipconfig` (Windows) или `ifconfig` (Mac/Linux)
2. В мобильном браузере откройте: `http://YOUR_IP:3000`

---

## ✅ Чеклист перед запуском

- [ ] Проверены все тексты и контакты
- [ ] Настроен EmailJS
- [ ] Работают все формы
- [ ] Заменено Hero изображение (если нужно)
- [ ] Проверена адаптивность
- [ ] Обновлены социальные ссылки
- [ ] Протестирована отправка форм
- [ ] Проверена скорость загрузки

---

## 🆘 Частые проблемы

### Не устанавливаются зависимости

```bash
# Удалите node_modules и package-lock.json
rm -rf node_modules package-lock.json
npm install
```

### Порт 3000 занят

```bash
# Используйте другой порт
npm run dev -- -p 3001
```

### Ошибки TypeScript

```bash
# Проверьте код
npm run build
```

---

## 📚 Полезные команды

```bash
# Разработка
npm run dev           # Запуск dev сервера

# Продакшн
npm run build         # Сборка
npm start            # Запуск production

# Проверка кода
npm run lint         # Линтер
```

---

## 🎓 Дальнейшее изучение

- `README.md` - Полная документация
- `EMAILJS_SETUP.md` - Настройка форм
- `DEPLOYMENT.md` - Деплой в продакшн
- `ENV_EXAMPLE.md` - Переменные окружения

---

## 💡 Советы

1. **Используйте VSCode** с расширениями:
   - ES7+ React/Redux/React-Native snippets
   - Tailwind CSS IntelliSense
   - Prettier

2. **Включите hot reload:**
   - Сохраняйте файлы → изменения применятся автоматически

3. **Проверяйте Console:**
   - F12 → Console для отладки

---

## 🎉 Готово!

Теперь у вас есть полностью функциональный лендинг!

**Следующие шаги:**
1. Кастомизируйте контент
2. Настройте EmailJS
3. Задеплойте на Vercel
4. Поделитесь с миром! 🌍

---

**Удачи с проектом! 🚀**

Вопросы? Создайте Issue на GitHub.

