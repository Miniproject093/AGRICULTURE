# 🌍 Internationalization (i18n) Setup Guide - English ⇄ Telugu

## 📋 Overview

This project uses a **simple, beginner-friendly i18n system** to support **English (en) and Telugu (te)** languages. All UI text is stored in translation files and can be switched instantly without page reload.

- **Default Language:** Telugu (తెలుగు)
- **No External Libraries:** Uses React Context API only
- **Instant Toggle:** Language changes are immediate without reload
- **Clean Code:** All text is centralized, making maintenance easy

---

## 📁 Folder Structure

```
src/
├── context/
│   └── LanguageContext.tsx       ← Language state management
├── data/
│   └── translations.ts            ← All translation keys & values
├── hooks/
│   └── useTranslation.ts          ← Custom hook for easy access
└── components/
    └── LanguageSelector.tsx       ← Language toggle UI
```

---

## 🔧 How It Works

### 1. **LanguageContext.tsx** - State Management
- Manages current language state
- Saves language preference to localStorage
- Provides `t()` function for translations
- Wraps entire app with LanguageProvider

**Key Features:**
- Default language: **Telugu**
- Language persists across page reloads
- Accessible from any component via `useLanguage()` hook

### 2. **translations.ts** - Translation Dictionary
- Contains all UI text in English and Telugu
- Organized by feature (home, auth, crop, soil, etc.)
- Easy to add new translations

**Format:**
```typescript
export const translations = {
  en: {
    'home.welcome': 'Welcome to AgriAssist',
    'home.subtitle': 'Your personal farming advisor powered by AI',
    // ... more keys
  },
  te: {
    'home.welcome': 'కృషి సహాయకుడుకు స్వాగతం',
    'home.subtitle': 'మీ వ్యక్తిగత వ్యవసాయ సలహాదారు',
    // ... more keys
  },
};
```

### 3. **useTranslation.ts** - Easy Access Hook
- Simple custom hook for accessing translations
- Returns `t` function and current `language`
- Use in any component

### 4. **LanguageSelector.tsx** - Toggle UI
- Dropdown menu showing language options
- Current language indicated with checkmark
- Click to switch language instantly

---

## 💻 Usage Examples

### Basic Usage in Components

```tsx
import { useTranslation } from '@/hooks/useTranslation';

export default function MyComponent() {
  const { t, language } = useTranslation();

  return (
    <div>
      <h1>{t('home.welcome')}</h1>
      <p>{t('home.subtitle')}</p>
      <button>{t('common.submit')}</button>
      
      {/* Current language: 'en' or 'te' */}
      <p>Current: {language}</p>
    </div>
  );
}
```

### With Default Value (if key not found)

```tsx
const { t } = useTranslation();

// If translation key doesn't exist, show default
<p>{t('some.missing.key', 'Default text')}</p>
```

### Switching Language Manually

```tsx
import { useLanguage } from '@/context/LanguageContext';

export default function ManualLanguageSwitch() {
  const { setLanguage } = useLanguage();

  return (
    <div>
      <button onClick={() => setLanguage('en')}>English</button>
      <button onClick={() => setLanguage('te')}>తెలుగు</button>
    </div>
  );
}
```

---

## ➕ Adding New Translations

### Step 1: Add Translation Key to `translations.ts`

```typescript
export const translations = {
  en: {
    // ... existing keys
    'newfeature.title': 'My New Feature',
    'newfeature.description': 'Feature description here',
  },
  te: {
    // ... existing keys
    'newfeature.title': 'నా కొత్త ఫీచర్',
    'newfeature.description': 'ఫీచర్ వివరణ ఇక్కడ',
  },
};
```

### Step 2: Use in Your Component

```tsx
const { t } = useTranslation();

<h2>{t('newfeature.title')}</h2>
<p>{t('newfeature.description')}</p>
```

---

## 🎯 Complete Example: Updating Auth Page

**Before (Hardcoded):**
```tsx
export default function Auth() {
  return (
    <div>
      <h1>Login</h1>
      <input placeholder="Email" />
      <input placeholder="Password" />
      <button>Sign In</button>
    </div>
  );
}
```

**After (Using Translations):**
```tsx
import { useTranslation } from '@/hooks/useTranslation';

export default function Auth() {
  const { t } = useTranslation();
  
  return (
    <div>
      <h1>{t('auth.login')}</h1>
      <input placeholder={t('auth.email')} />
      <input placeholder={t('auth.password')} />
      <button>{t('auth.login')}</button>
    </div>
  );
}
```

**Translation Result:**
- 🇬🇧 **English:** Shows "Login", "Email", "Password"
- 🇮🇳 **Telugu:** Shows "లాగిన్", "ఇమెయిల్", "పాస్‌వర్డ్"

---

## 📝 Translation Key Naming Convention

Use dot-notation with meaningful groups:

- `app.*` - App-wide text (name, general UI)
- `auth.*` - Authentication pages
- `home.*` - Home page content
- `location.*` - Location selection
- `soil.*` - Soil-related content
- `crop.*` - Crop information
- `advice.*` - Farming advice
- `season.*` - Season selection
- `reminder.*` - Reminders and notifications
- `common.*` - Common UI elements (buttons, labels)

---

## 🔄 How Language Switch Works

1. User clicks language toggle in LanguageSelector
2. `setLanguage('en')` or `setLanguage('te')` is called
3. LanguageContext state updates
4. All components using `useLanguage()` or `useTranslation()` re-render
5. **No page reload needed!** 🚀

---

## 💾 localStorage Integration

Language preference is automatically saved:

```typescript
// On login/logout
localStorage.setItem('appLanguage', language);

// On app load
const saved = localStorage.getItem('appLanguage') as Language;
// Uses saved language or defaults to Telugu
```

---

## 🛠️ Troubleshooting

### Problem: Translation key shows instead of text
**Solution:** Ensure key exists in both `translations.ts` entries (en and te)

### Problem: Language doesn't persist on reload
**Solution:** Check browser localStorage is not disabled

### Problem: useLanguage hook error
**Solution:** Ensure component is wrapped by `<LanguageProvider>` in App.tsx

---

## ✅ Checklist: Converting Old Component

- [ ] Import `useTranslation` hook
- [ ] Call `const { t } = useTranslation()`
- [ ] Replace all hardcoded text with `t('key')`
- [ ] Add translation keys to `translations.ts`
- [ ] Test in both English and Telugu
- [ ] Add default values where appropriate

---

## 📚 Key Files Reference

| File | Purpose |
|------|---------|
| [LanguageContext.tsx](../context/LanguageContext.tsx) | Language state management |
| [translations.ts](../data/translations.ts) | All translation keys & values |
| [useTranslation.ts](../hooks/useTranslation.ts) | Custom hook for translations |
| [LanguageSelector.tsx](../components/LanguageSelector.tsx) | UI language toggle |

---

## 🌟 Benefits

✅ **No External Dependencies** - Uses only React Context  
✅ **Beginner Friendly** - Simple and easy to understand  
✅ **Instant Toggle** - No page reload needed  
✅ **Scalable** - Easy to add more languages (just update translations.ts)  
✅ **Clean Code** - All text centralized in one place  
✅ **Performance** - Minimal re-renders with React Context  

---

## 🚀 Next Steps

1. Replace hardcoded text in all pages with translation keys
2. Add any missing translations for new features
3. Test language toggle in all pages
4. Ensure localStorage works correctly
5. Add more languages if needed (just update translations.ts structure)

---

**Happy Translating! 🎉**
