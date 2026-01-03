# TRANSLATION QUICK START GUIDE

## 1️⃣ Using Translations in a Component

```tsx
import { useTranslation } from '@/hooks/useTranslation';

function MyComponent() {
  // Get translation function
  const { t, language } = useTranslation();

  return (
    <div>
      <h1>{t('home.welcome')}</h1>
      {language === 'en' && <p>Currently in English</p>}
      {language === 'te' && <p>Currently in Telugu</p>}
    </div>
  );
}
```

---

## 2️⃣ Adding New Translation Keys

### In `src/data/translations.ts`:

```typescript
export const translations = {
  en: {
    'myfeature.title': 'My Feature Title',
    'myfeature.description': 'My feature description',
  },
  te: {
    'myfeature.title': 'నా ఫీచర్ శీర్షిక',
    'myfeature.description': 'నా ఫీచర్ వివరణ',
  },
};
```

### In your component:

```tsx
const { t } = useTranslation();

<h1>{t('myfeature.title')}</h1>
<p>{t('myfeature.description')}</p>
```

---

## 3️⃣ Manually Switching Language

```tsx
import { useLanguage } from '@/context/LanguageContext';

function LanguageSwitcher() {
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

## 4️⃣ Accessing Language Information

```tsx
import { useLanguage } from '@/context/LanguageContext';

function LanguageInfo() {
  const { language, availableLanguages, languageNames } = useLanguage();

  return (
    <div>
      <p>Current: {languageNames[language]}</p>
      <p>Available: {availableLanguages.join(', ')}</p>
    </div>
  );
}
```

---

## 5️⃣ Common Patterns

```tsx
// Simple text replacement
<h1>{t('home.welcome')}</h1>

// With default fallback
<p>{t('nonexistent.key', 'This is the default')}</p>

// In input attributes
<input placeholder={t('auth.email')} />

// Button labels
<button>{t('common.submit')}</button>

// Conditional based on language
{language === 'en' ? 'English Version' : 'Telugu Version'}
```

---

## 6️⃣ Available Translation Keys

### Common
- `common.language`, `common.signOut`, `common.back`, `common.profile`
- `common.continue`, `common.select`, `common.submit`, `common.cancel`

### Authentication
- `auth.signup`, `auth.login`, `auth.email`, `auth.password`, `auth.forgotPassword`

### Home
- `home.welcome`, `home.subtitle`, `home.getStarted`, `home.features`

### Location
- `location.select`, `location.state`, `location.district`, `location.village`, `location.detectedSoil`

### Soil
- `soil.details`, `soil.location`, `soil.type`, `soil.recommendation`

### Crops
- `crop.select`, `crop.guidance`, `crop.waterNeeds`, `crop.temperature`, `crop.duration`, `crop.yield`, `crop.seasons`, `crop.soilType`, `crop.fertilizer`, `crop.dos`, `crop.donts`, `crop.tips`, `crop.pests`, `crop.diseases`, `crop.suitability`

### Advice
- `advice.title`, `advice.soilAdvice`, `advice.waterRequirement`, `advice.fertilizer`, `advice.dosDonts`, `advice.suitableCrops`, `advice.plantingTime`, `advice.weather`, `advice.districtTips`, `advice.diseases`, `advice.proTips`

### Seasons
- `season.select`, `season.kharif`, `season.rabi`, `season.summer`

### Reminders
- `reminder.title`, `reminder.wateringSchedule`, `reminder.fertilizerApply`, `reminder.pestControl`

### App
- `app.name`

---

## 7️⃣ Best Practices

✅ **DO:**
- Always use `t()` for UI text
- Add translations to both English and Telugu
- Use meaningful, logical key names
- Put all text in `translations.ts`, not in components
- Test both languages after changes

❌ **DON'T:**
- Hardcode text in components
- Forget Telugu translations
- Use random key naming
- Mix hardcoded and translated text
- Put dynamic content in translation keys

---

## 8️⃣ Default Behavior

- **Default Language:** Telugu (te)
- **Saved:** Language preference stored in localStorage
- **Persistence:** Language choice survives page reloads
- **Available:** Only English (en) and Telugu (te)

---

## 📚 For More Details

See `src/I18N_SETUP.md` for comprehensive documentation
