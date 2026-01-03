import { useNavigate } from "react-router-dom";
import { useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Leaf, Sun, Droplets, Sprout, LogOut, User } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { useFarming } from "@/context/FarmingContext";
import { useTranslation } from "@/hooks/useTranslation";
import farmingHeroImage from "@/assets/farming-hero.png";
import HomePageSkeleton from "@/components/HomePageSkeleton";
import LanguageSelector from "@/components/LanguageSelector";

const Index = () => {
  const navigate = useNavigate();
  const { user, signOut, loading: authLoading } = useAuth();
  const { loadingProgress } = useFarming();
  const { t } = useTranslation();

  // Redirect to auth if not logged in
  useEffect(() => {
    if (!authLoading && !user) {
      navigate("/");
    }
  }, [user, authLoading, navigate]);

  const handleSignOut = async () => {
    await signOut();
    navigate("/");
  };

  // Show skeleton while loading
  if (authLoading || loadingProgress) {
    return <HomePageSkeleton />;
  }

  return (
    <div className="page-container animate-page-enter">
      <div className="content-wrapper min-h-screen flex flex-col">
        
        {/* HEADER */}
        <header className="py-4 animate-fade-in">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-xl gradient-hero flex items-center justify-center">
                <Leaf className="w-6 h-6 text-primary-foreground" />
              </div>
              <span className="font-bold text-xl text-foreground">{t('app.name')}</span>
            </div>

            {user && (
              <div className="flex items-center gap-3">
                <button
                  onClick={() => navigate("/profile")}
                  className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-secondary transition"
                >
                  <div className="w-8 h-8 rounded-full gradient-hero flex items-center justify-center">
                    <User className="w-4 h-4 text-primary-foreground" />
                  </div>
                  <span className="hidden sm:block text-sm font-medium">
                    {user.user_metadata?.full_name ||
                      user.email?.split("@")[0]}
                  </span>
                </button>

                <LanguageSelector />

                <Button
                  variant="outline"
                  size="sm"
                  onClick={handleSignOut}
                >
                  <LogOut className="w-4 h-4 mr-2" />
                  {t('common.signOut')}
                </Button>
              </div>
            )}
          </div>
        </header>

        {/* HERO SECTION */}
        <main className="flex-1 flex items-center py-12">
          <div className="grid lg:grid-cols-2 gap-12 items-center w-full">

            {/* TEXT */}
            <div className="text-center lg:text-left animate-slide-up">
              <h1 className="text-4xl lg:text-5xl xl:text-6xl font-extrabold mb-6 leading-tight">
                <span className="block">Personal Learning</span>
                <span className="block">Assistant</span>
                <span className="block text-primary mt-2">Agriculture</span>
              </h1>

              <p className="text-xl lg:text-2xl text-muted-foreground mb-8 max-w-xl mx-auto lg:mx-0">
                {t('home.subtitle')}
              </p>

              <Button
                variant="hero"
                size="xl"
                onClick={() => navigate("/location")}
                className="group hover-lift"
              >
                {t('home.getStarted')}
                <Sprout className="w-6 h-6 ml-2 transition-transform group-hover:rotate-12 group-hover:scale-110" />
              </Button>
              {/* Removed Open Soil Assistant per UX requirements */}
            </div>

            {/* IMAGE */}
            <div className="flex justify-center animate-scale-in">
              <div className="relative w-full max-w-md">
                <div className="aspect-square rounded-3xl overflow-hidden shadow-elevated">
                  <img
                    src={farmingHeroImage}
                    alt="Agriculture"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </main>

        {/* FEATURES */}
        <section className="py-12 border-t border-border animate-fade-in">
          <div className="grid sm:grid-cols-3 gap-6">
            {[
              { icon: <Leaf />, title: "Crop Guidance", desc: "Step-by-step farming instructions" },
              { icon: <Sun />, title: "Smart Alerts", desc: "Timely reminders for farming tasks" },
              { icon: <Droplets />, title: "Soil Analysis", desc: "Location-based soil insights" },
            ].map((f, i) => (
              <div
                key={i}
                className="flex items-start gap-4 p-4 rounded-xl bg-card shadow-soft"
              >
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
                  {f.icon}
                </div>
                <div>
                  <h3 className="font-semibold">{f.title}</h3>
                  <p className="text-sm text-muted-foreground">{f.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

      </div>
    </div>
  );
};

export default Index;
