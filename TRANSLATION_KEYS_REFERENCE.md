# 📖 Complete Translation Keys Reference

This file lists all available translation keys in the system with their English translations.

## How to Use This Reference

1. Find the key you want to use
2. Use it in your component: `t('category.keyname')`
3. Ensure both English and Telugu translations exist in `src/data/translations.ts`

---

## 🏢 App & Common (10 keys)

| Key | English |
|-----|---------|
| `app.name` | AgriAssist |
| `common.language` | Language |
| `common.signOut` | Sign Out |
| `common.back` | Back to Home |
| `common.profile` | Profile |
| `common.continue` | Continue |
| `common.select` | Select |
| `common.submit` | Submit |
| `common.cancel` | Cancel |

---

## 🔐 Authentication (5 keys)

| Key | English |
|-----|---------|
| `auth.signup` | Sign Up |
| `auth.login` | Login |
| `auth.email` | Email |
| `auth.password` | Password |
| `auth.forgotPassword` | Forgot Password? |

---

## 🏠 Home Page (4 keys)

| Key | English |
|-----|---------|
| `home.welcome` | Welcome to AgriAssist |
| `home.subtitle` | Your personal farming advisor powered by AI |
| `home.getStarted` | Get Started |
| `home.features` | Features |

---

## 📍 Location (5 keys)

| Key | English |
|-----|---------|
| `location.select` | Select Your Location |
| `location.state` | State |
| `location.district` | District |
| `location.village` | City / Village |
| `location.detectedSoil` | Detected Soil Type |

---

## 🌍 Soil Information (4 keys)

| Key | English |
|-----|---------|
| `soil.details` | Soil Details & Recommended Crops |
| `soil.location` | Your Location |
| `soil.type` | Detected Soil Type |
| `soil.recommendation` | Recommended Crops for |

---

## 🌾 Crop Information (16 keys)

| Key | English |
|-----|---------|
| `crop.select` | Select Your Crop |
| `crop.guidance` | Farming Guide |
| `crop.waterNeeds` | Water Needs |
| `crop.temperature` | Temperature |
| `crop.duration` | Duration |
| `crop.yield` | Yield |
| `crop.seasons` | Best Seasons |
| `crop.soilType` | Suitable Soil Types |
| `crop.fertilizer` | Fertilizer Recommendation |
| `crop.dos` | Do's |
| `crop.donts` | Don't's |
| `crop.tips` | Farming Tips |
| `crop.pests` | Common Pests & Control Measures |
| `crop.diseases` | Diseases & Remedies |
| `crop.suitability` | Suitability for Next 6 Months |

---

## 💡 Farming Advice (11 keys)

| Key | English |
|-----|---------|
| `advice.title` | Soil Advice & Crop Suggestions |
| `advice.soilAdvice` | Soil-based Advice |
| `advice.waterRequirement` | Water Requirement |
| `advice.fertilizer` | Fertilizer Suggestions |
| `advice.dosDonts` | Do's and Don't's |
| `advice.suitableCrops` | Suitable Crops |
| `advice.plantingTime` | Best Time for Sowing/Planting |
| `advice.weather` | Ideal Weather Conditions |
| `advice.districtTips` | Tips for District |
| `advice.diseases` | Diseases & Remedies |
| `advice.proTips` | General Pro Tips for Better Yield |

---

## 🌱 Seasons (4 keys)

| Key | English |
|-----|---------|
| `season.select` | Select Season |
| `season.kharif` | Kharif (Monsoon) |
| `season.rabi` | Rabi (Winter) |
| `season.summer` | Summer |

---

## 🔔 Reminders (4 keys)

| Key | English |
|-----|---------|
| `reminder.title` | Reminders |
| `reminder.wateringSchedule` | Watering Schedule |
| `reminder.fertilizerApply` | Apply Fertilizer |
| `reminder.pestControl` | Pest Control |

---

## 📊 Summary

| Category | Count |
|----------|-------|
| App & Common | 10 |
| Authentication | 5 |
| Home Page | 4 |
| Location | 5 |
| Soil | 4 |
| Crop | 16 |
| Advice | 11 |
| Seasons | 4 |
| Reminders | 4 |
| **TOTAL** | **63** |

---

## 🔍 Usage Examples

### Example 1: Home Page
```tsx
import { useTranslation } from '@/hooks/useTranslation';

export default function Home() {
  const { t } = useTranslation();
  return (
    <div>
      <h1>{t('home.welcome')}</h1>
      <p>{t('home.subtitle')}</p>
      <button>{t('home.getStarted')}</button>
    </div>
  );
}
```

### Example 2: Auth Form
```tsx
const { t } = useTranslation();
return (
  <form>
    <h1>{t('auth.login')}</h1>
    <input placeholder={t('auth.email')} />
    <input placeholder={t('auth.password')} />
    <button>{t('common.submit')}</button>
  </form>
);
```

### Example 3: Crop Details
```tsx
const { t } = useTranslation();
return (
  <div>
    <h2>{t('crop.guidance')}</h2>
    <p><strong>{t('crop.waterNeeds')}:</strong> {waterInfo}</p>
    <p><strong>{t('crop.temperature')}:</strong> {tempInfo}</p>
    <p><strong>{t('crop.fertilizer')}:</strong> {fertilizerInfo}</p>
  </div>
);
```

---

## ➕ Adding New Keys

When adding new translation keys:

1. **Open** `src/data/translations.ts`
2. **Find** the appropriate category (or create new one)
3. **Add** to BOTH English and Telugu:
   ```typescript
   'category.newkey': 'English text here',  // in en object
   'category.newkey': 'Telugu text here',   // in te object
   ```
4. **Use** in your component: `t('category.newkey')`
5. **Test** both languages work

---

## 🎯 Naming Convention

**Follow these patterns for consistency:**

- Feature name in lowercase
- Dot-separated hierarchy: `feature.item`
- No hyphens or underscores
- Descriptive names

**Good:**
- `crop.waterNeeds`
- `advice.soilAdvice`
- `reminder.wateringSchedule`

**Avoid:**
- `crop_water_needs` (use dots, not underscores)
- `water-needs` (use dots, not hyphens)
- `w_n` (not descriptive)

---

## 🚀 Quick Commands

Get translation for home welcome:
```tsx
const { t } = useTranslation();
const welcomeText = t('home.welcome');
// Result: "Welcome to AgriAssist" (EN) or "కృషి సహాయకుడుకు స్వాగతం" (TE)
```

Get current language:
```tsx
const { language } = useTranslation();
console.log(language); // 'en' or 'te'
```

Get all language names:
```tsx
const { languageNames } = useLanguage();
console.log(languageNames); // { en: 'English', te: 'తెలుగు' }
```

---

## 💾 No Database Needed!

All translations are stored as JavaScript objects in `src/data/translations.ts`.
They're included in your app bundle, so:

✅ No API calls needed  
✅ Works offline  
✅ Fast loading  
✅ No external dependencies  

---

## 📝 Common Tasks

### Task 1: Change a Translation
**Location:** `src/data/translations.ts`
```typescript
// Before
'home.welcome': 'Welcome to AgriAssist',

// After
'home.welcome': 'Welcome to Our Farming App',
```

### Task 2: Add New Key
**Location:** `src/data/translations.ts`
```typescript
export const translations = {
  en: {
    // Existing keys...
    'new.feature': 'My New Feature', // ADD THIS
  },
  te: {
    // Existing keys...
    'new.feature': 'నా నవ ఫీచర్', // ADD THIS
  },
};
```

### Task 3: Use in Component
```tsx
import { useTranslation } from '@/hooks/useTranslation';

const { t } = useTranslation();
<h1>{t('new.feature')}</h1>
```

---

**Total Keys Available: 63**  
**Last Updated: December 19, 2025**  
**Status: Complete ✅**
