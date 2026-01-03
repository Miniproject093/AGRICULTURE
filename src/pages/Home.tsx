import { useEffect, useState } from "react";
import LoadingSkeleton from "../components/LoadingSkeleton";
import { useTranslation } from "@/hooks/useTranslation";

/**
 * Home Page Example
 * 
 * This page demonstrates how to use translations in a component.
 * All hardcoded text is now replaced with translation keys.
 */
export default function Home() {
  const [loading, setLoading] = useState(true);
  const { t } = useTranslation(); // Get translation function

  useEffect(() => {
    setTimeout(() => {
      setLoading(false);
    }, 2000);
  }, []);

  if (loading) {
    return <LoadingSkeleton />;
  }

  return (
    <div>
      <h1>{t('home.welcome')} 🌾</h1>
      <p>{t('home.subtitle')}</p>
    </div>
  );
}
