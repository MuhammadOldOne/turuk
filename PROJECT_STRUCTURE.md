# 📁 Структура проекта

Полное описание структуры проекта Hajj & Umrah Travel Hub.

```
hajj-umrah-travel-hub/
│
├── 📁 app/                          # Next.js App Router
│   ├── layout.tsx                   # Root layout с meta-тегами
│   ├── page.tsx                     # Главная страница (композиция всех секций)
│   └── globals.css                  # Глобальные стили и Tailwind imports
│
├── 📁 components/                   # React компоненты
│   ├── HeroSection.tsx             # 🕌 Hero с формой email подписки
│   ├── HowItWorks.tsx              # 🔍 Три шага использования
│   ├── Advantages.tsx              # 🌟 Четыре преимущества
│   ├── ForOperators.tsx            # 🤝 Для туроператоров
│   ├── AboutUs.tsx                 # 👥 О проекте и команде
│   ├── ContactForm.tsx             # ✉️ Форма обратной связи
│   └── Footer.tsx                  # ⚫ Футер с ссылками
│
├── 📁 public/                       # Статические файлы
│   ├── favicon.svg                  # SVG иконка мечети
│   ├── manifest.json                # PWA манифест
│   └── robots.txt                   # SEO для поисковиков
│
├── 📁 node_modules/                 # Зависимости (не в Git)
│
├── 📄 next.config.js                # Конфигурация Next.js
├── 📄 tailwind.config.js            # Конфигурация Tailwind (цвета, шрифты)
├── 📄 postcss.config.js             # PostCSS конфигурация
├── 📄 tsconfig.json                 # TypeScript конфигурация
├── 📄 package.json                  # Зависимости и скрипты
├── 📄 package-lock.json             # Lock файл зависимостей
├── 📄 next-env.d.ts                 # Next.js TypeScript definitions
│
├── 📘 README.md                     # Основная документация
├── 📘 QUICKSTART.md                 # Быстрый старт за 5 минут
├── 📘 EMAILJS_SETUP.md              # Настройка EmailJS
├── 📘 DEPLOYMENT.md                 # Инструкции по деплою
├── 📘 ENV_EXAMPLE.md                # Пример переменных окружения
├── 📘 CONTRIBUTING.md               # Руководство для контрибьюторов
├── 📘 CHANGELOG.md                  # История изменений
├── 📘 PROJECT_STRUCTURE.md          # Этот файл
│
├── 📄 LICENSE                       # MIT License
└── 📄 .gitignore                    # Игнорируемые файлы
```

---

## 📋 Детальное описание

### 🎯 `app/` - Next.js App Router

#### `layout.tsx`
**Назначение:** Root layout приложения

**Содержит:**
- Meta-теги для SEO
- Open Graph протокол
- Favicon и manifest ссылки
- Структура HTML

**Ключевые особенности:**
```typescript
export const metadata: Metadata = {
  title: 'Hajj & Umrah Travel Hub',
  description: '...',
  keywords: '...',
  openGraph: { ... }
}
```

#### `page.tsx`
**Назначение:** Главная страница

**Содержит:**
- Композицию всех секций
- Smooth scroll логику
- Client-side interactivity

**Структура:**
```
<HeroSection />
<HowItWorks />
<Advantages />
<ForOperators />
<AboutUs />
<ContactForm />
<Footer />
```

#### `globals.css`
**Назначение:** Глобальные стили

**Содержит:**
- Tailwind imports (@tailwind base/components/utilities)
- Google Fonts (Inter, Nunito Sans)
- Smooth scroll behavior
- Кастомный scrollbar
- Базовые стили body

---

### 🧩 `components/` - React компоненты

#### `HeroSection.tsx`
**Секция:** Hero / Главный экран

**Элементы:**
- Фоновое изображение Мекки
- Заголовок и подзаголовок
- Email форма подписки
- Animated стрелка вниз
- CTA кнопка

**Анимации:**
- Fade in + slide up
- Bouncing arrow
- Hover эффекты

**Состояния:**
- email - введённый email
- isSubmitted - статус отправки

---

#### `HowItWorks.tsx`
**Секция:** Как это работает

**Элементы:**
- 3 карточки с иконками:
  1. 🔍 Найди тур
  2. ⚖️ Сравни
  3. ✅ Забронируй
- Стрелки между карточками (desktop)
- Номера шагов

**Анимации:**
- Staggered появление карточек
- Hover lift эффект

**Особенности:**
- Адаптивная сетка (1/2/3 колонки)
- Lucide icons для визуалов

---

#### `Advantages.tsx`
**Секция:** Преимущества

**Элементы:**
- 4 карточки преимуществ:
  1. 📦 Все операторы в одном месте
  2. 💰 Актуальные цены
  3. 🛡️ Без комиссий
  4. ⭐ Реальные отзывы
- CTA кнопка "Оставить заявку"

**Цветовые акценты:**
- Синий, зелёный, золотой, фиолетовый

**Анимации:**
- Появление с задержкой
- Hover scale + lift
- Icon scale on hover

---

#### `ForOperators.tsx`
**Секция:** Для туроператоров

**Элементы:**
- Текстовый блок слева
- Mock dashboard справа
- 4 преимущества с иконками
- CTA "Стать партнёром"

**Визуальные элементы:**
- Градиентный фон
- Floating circles (анимированные)
- Карточка с mock данными

**Анимации:**
- Slide from sides
- Floating bubbles
- Hover эффекты

---

#### `AboutUs.tsx`
**Секция:** О проекте

**Элементы:**
- Миссия проекта
- Статистика (1000+ туров, 50+ партнёров)
- 3 карточки команды:
  - Product Manager
  - PR & Marketing
  - Backend Development
- Блок ценностей

**Визуальные элементы:**
- Градиентные карточки
- Icon аватары
- Badge с ролями

**Анимации:**
- Fade in sections
- Team cards stagger
- Hover lift эффект

---

#### `ContactForm.tsx`
**Секция:** Контакты и форма

**Элементы:**
- Форма с 3 полями:
  - Имя (text)
  - Email (email)
  - Сообщение (textarea)
- Контактная информация
- Социальные ссылки
- Success экран после отправки

**Состояния:**
- formData - данные формы
- isSubmitting - процесс отправки
- isSubmitted - успешная отправка

**Анимации:**
- Form fields с иконками
- Loading spinner
- Success animation

**Интеграция:**
- Готово для EmailJS
- Placeholder для webhook

---

#### `Footer.tsx`
**Секция:** Футер

**Элементы:**
- Лого и описание
- 3 колонки ссылок:
  - Компания
  - Партнёрам
  - Правовая информация
- Социальные иконки
- Копирайт
- MVP badge

**Анимации:**
- Fade in sections
- Hover эффекты на ссылках

**Особенности:**
- Адаптивная сетка
- Heart icon animation

---

### 🎨 Конфигурационные файлы

#### `tailwind.config.js`
**Кастомные цвета:**
```javascript
sand: {
  50-900: // Песочные оттенки
},
gold: {
  50-900: // Золотистые оттенки
},
green: {
  light: '#e8f5e9',
  accent: '#4caf50'
}
```

**Шрифты:**
```javascript
fontFamily: {
  sans: ['Inter', 'Nunito Sans', ...]
}
```

#### `next.config.js`
**Настройки:**
- `reactStrictMode: true`
- Images domains: Unsplash
- `unoptimized: true` для деплоя

#### `tsconfig.json`
**Настройки TypeScript:**
- Path aliasing (@/components)
- Strict mode
- JSX: preserve

---

## 📦 Зависимости

### Production
```json
{
  "react": "^18.3.1",
  "react-dom": "^18.3.1",
  "next": "^15.5.6",
  "framer-motion": "^12.23.24",
  "@emailjs/browser": "^4.4.1",
  "lucide-react": "^0.553.0"
}
```

### Development
```json
{
  "typescript": "^5.9.3",
  "@types/node": "^22.10.5",
  "@types/react": "^18.3.18",
  "tailwindcss": "^3.4.18",
  "autoprefixer": "^10.4.20",
  "postcss": "^8.4.49",
  "eslint": "^9.18.0"
}
```

---

## 🎯 Ключевые особенности

### 🚀 Производительность
- ✅ Next.js SSR
- ✅ Automatic code splitting
- ✅ Optimized images
- ✅ Fast refresh

### 📱 Адаптивность
- ✅ Mobile-first подход
- ✅ Breakpoints: sm, md, lg, xl
- ✅ Touch-friendly UI

### ♿ Доступность
- ✅ Semantic HTML
- ✅ ARIA labels
- ✅ Keyboard navigation
- ✅ Color contrast

### 🎨 Дизайн
- ✅ Консистентная типографика
- ✅ Единая цветовая схема
- ✅ Плавные анимации
- ✅ Минималистичный стиль

### 🔍 SEO
- ✅ Meta tags
- ✅ Open Graph
- ✅ robots.txt
- ✅ Semantic structure

---

## 📊 Размер проекта

```
Компоненты:      7 файлов
Стили:           globals.css + Tailwind
Конфигурация:    5 файлов
Документация:    9 файлов
Зависимости:     ~500MB (node_modules)
Build size:      ~1-2MB (optimized)
```

---

## 🔄 Процесс разработки

1. **Изменение кода** → Auto save
2. **Fast refresh** → Мгновенное обновление в браузере
3. **Linting** → Проверка на ошибки
4. **Build** → Проверка перед деплоем
5. **Deploy** → Автоматический деплой на Vercel

---

## 📚 Документация

| Файл | Назначение |
|------|-----------|
| `README.md` | Основная документация |
| `QUICKSTART.md` | Быстрый старт |
| `EMAILJS_SETUP.md` | Настройка форм |
| `DEPLOYMENT.md` | Деплой в продакшн |
| `ENV_EXAMPLE.md` | Переменные окружения |
| `CONTRIBUTING.md` | Гайд для контрибьюторов |
| `CHANGELOG.md` | История версий |
| `PROJECT_STRUCTURE.md` | Структура проекта |

---

## 🎓 Для новичков

### С чего начать изучение?

1. **`README.md`** - Общий обзор
2. **`QUICKSTART.md`** - Запуск за 5 минут
3. **`app/page.tsx`** - Структура страницы
4. **`components/HeroSection.tsx`** - Пример компонента
5. **`tailwind.config.js`** - Кастомизация стилей

### Что изучить дальше?

- Next.js документация
- Tailwind CSS гайды
- Framer Motion примеры
- TypeScript best practices

---

**Эта структура создана для масштабируемости и простоты поддержки! 🚀**

