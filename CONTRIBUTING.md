# 🤝 Руководство по участию в проекте

Спасибо за интерес к проекту **Hajj & Umrah Travel Hub**! Мы рады любому вкладу.

## 🌟 Как вы можете помочь

- 🐛 Сообщить о баге
- 💡 Предложить новую функцию
- 📝 Улучшить документацию
- 🎨 Улучшить дизайн
- 💻 Написать код
- 🌍 Добавить перевод

---

## 📋 Процесс внесения изменений

### 1. Fork репозитория

Нажмите кнопку "Fork" в правом верхнем углу GitHub.

### 2. Клонируйте свой fork

```bash
git clone https://github.com/ваш-username/hajj-umrah-hub.git
cd hajj-umrah-hub
```

### 3. Создайте ветку

```bash
git checkout -b feature/amazing-feature
```

Названия веток:
- `feature/` - новый функционал
- `fix/` - исправление бага
- `docs/` - изменения в документации
- `style/` - стили, форматирование
- `refactor/` - рефакторинг кода

### 4. Внесите изменения

Следуйте [стайл-гайду](#-стайл-гайд) проекта.

### 5. Зафиксируйте изменения

```bash
git add .
git commit -m "feat: добавить фильтр по датам"
```

#### Формат commit сообщений:

```
тип: краткое описание

[опционально] более детальное описание

[опционально] ссылки на issue
```

**Типы:**
- `feat` - новая функция
- `fix` - исправление бага
- `docs` - изменения в документации
- `style` - форматирование, отступы
- `refactor` - рефакторинг
- `test` - добавление тестов
- `chore` - обновление зависимостей

**Примеры:**
```bash
git commit -m "feat: добавить форму бронирования тура"
git commit -m "fix: исправить отправку формы на мобильных"
git commit -m "docs: обновить README с новыми инструкциями"
```

### 6. Push изменений

```bash
git push origin feature/amazing-feature
```

### 7. Создайте Pull Request

1. Перейдите в свой fork на GitHub
2. Нажмите "Compare & pull request"
3. Заполните описание PR
4. Нажмите "Create pull request"

---

## 📝 Стайл-гайд

### TypeScript/React

```typescript
// ✅ Хорошо
export default function ComponentName() {
  const [state, setState] = useState<string>('')
  
  const handleClick = () => {
    // логика
  }
  
  return (
    <div className="container">
      {/* content */}
    </div>
  )
}

// ❌ Плохо
export default function componentname() {
  var x = ""
  // ...
}
```

**Правила:**
- Используйте `const` вместо `let` где возможно
- Всегда указывайте типы в TypeScript
- Компоненты с заглавной буквы: `ComponentName`
- Функции с camelCase: `handleClick`
- Интерфейсы с префиксом I: `IUser`

### Tailwind CSS

```tsx
// ✅ Хорошо - группируйте классы логически
<div className="flex items-center justify-between px-4 py-2 bg-white rounded-lg shadow-md hover:shadow-lg transition-all">

// ❌ Плохо - хаотичный порядок
<div className="hover:shadow-lg flex bg-white py-2 items-center rounded-lg px-4 shadow-md transition-all justify-between">
```

**Порядок классов:**
1. Layout (flex, grid, block)
2. Positioning (relative, absolute)
3. Display (hidden, visible)
4. Spacing (p-, m-)
5. Sizing (w-, h-)
6. Typography (text-, font-)
7. Colors (bg-, text-, border-)
8. Effects (shadow-, opacity-)
9. Transitions (transition-, duration-)
10. Responsive (md:, lg:)

### Файловая структура

```
components/
├── ComponentName.tsx       # Один компонент на файл
├── AnotherComponent.tsx
└── [папка-функционала]/   # Группировка по функциональности
    ├── Feature.tsx
    └── FeatureItem.tsx
```

### Комментарии

```typescript
// ✅ Хорошо - объяснение WHY, а не WHAT
// Используем debounce чтобы не спамить API при каждом нажатии клавиши
const debouncedSearch = useDebounce(searchTerm, 500)

// ❌ Плохо - очевидный комментарий
// Устанавливаем состояние в true
setState(true)
```

---

## 🐛 Сообщение о багах

Создайте [Issue](https://github.com/your-repo/issues) с:

**Заголовок:** Краткое описание проблемы

**Описание:**
```markdown
### Описание бага
Четкое описание что не так.

### Шаги для воспроизведения
1. Перейти на '...'
2. Нажать на '...'
3. Прокрутить до '...'
4. Увидеть ошибку

### Ожидаемое поведение
Что должно было произойти.

### Скриншоты
Если применимо, добавьте скриншоты.

### Окружение
- ОС: [например, Windows 11]
- Браузер: [например, Chrome 120]
- Версия проекта: [например, 0.1.0]

### Дополнительный контекст
Любая другая информация о проблеме.
```

---

## 💡 Предложение функционала

Создайте [Issue](https://github.com/your-repo/issues) с тегом `enhancement`:

```markdown
### Описание функционала
Четкое описание что вы хотите добавить.

### Мотивация
Почему это нужно? Какую проблему это решит?

### Альтернативы
Какие альтернативные решения вы рассматривали?

### Дополнительный контекст
Mockups, примеры, ссылки и т.д.
```

---

## ✅ Pull Request чеклист

Перед отправкой PR убедитесь:

- [ ] Код следует стайл-гайду проекта
- [ ] Проведено самостоятельное review кода
- [ ] Добавлены комментарии в сложных местах
- [ ] Обновлена документация (если нужно)
- [ ] Нет новых предупреждений
- [ ] Проверено на разных размерах экрана
- [ ] Проверено в разных браузерах
- [ ] Commit сообщения информативны

---

## 🎨 Дизайн Guidelines

### Цвета

Используйте только цвета из `tailwind.config.js`:

```typescript
// ✅ Хорошо
<div className="bg-sand-50 text-gold-600">

// ❌ Плохо
<div className="bg-[#f5f5f5]" style={{color: '#ffaa00'}}>
```

### Spacing

Используйте системные отступы Tailwind:

```typescript
// ✅ Хорошо
<div className="p-4 mb-8 gap-6">

// ❌ Плохо
<div style={{padding: '17px', marginBottom: '33px'}}>
```

### Анимации

Всегда используйте Framer Motion для сложных анимаций:

```typescript
<motion.div
  initial={{ opacity: 0, y: 20 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.6 }}
>
```

---

## 🧪 Тестирование

Перед отправкой PR:

```bash
# Проверка линтера
npm run lint

# Сборка проекта
npm run build

# Запуск production версии
npm start
```

Проверьте на:
- ✅ Desktop (1920x1080)
- ✅ Laptop (1366x768)
- ✅ Tablet (768x1024)
- ✅ Mobile (375x667)

---

## 📚 Ресурсы

- [Next.js Documentation](https://nextjs.org/docs)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [Framer Motion Documentation](https://www.framer.com/motion/)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [React Best Practices](https://react.dev/learn)

---

## 👥 Команда

- **Product Manager** - [@username](https://github.com/username)
- **PR & Marketing** - [@username](https://github.com/username)
- **Backend Developer** - [@username](https://github.com/username)

---

## 📜 Кодекс поведения

- Уважайте мнение других
- Будьте конструктивны в критике
- Фокусируйтесь на том, что лучше для проекта
- Помогайте новичкам

---

## ❓ Вопросы?

Создайте [Discussion](https://github.com/your-repo/discussions) или напишите нам:
- Email: info@hajjumrahhub.com
- Telegram: @hajjumrahhub

---

**Спасибо за вклад в проект! 🙏**

Каждый вклад делает платформу лучше для паломников по всему миру.

