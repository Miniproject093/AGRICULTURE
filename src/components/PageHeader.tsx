import { ArrowLeft } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { useTranslation } from "@/hooks/useTranslation";

interface PageHeaderProps {
  title: string;
  subtitle?: string;
  showBack?: boolean;
  backTo?: string;
  currentStep?: number;
  totalSteps?: number;
}

const PageHeader = ({ title, subtitle, showBack = true, backTo, currentStep, totalSteps }: PageHeaderProps) => {
  const navigate = useNavigate();
  const { t } = useTranslation();

  return (
    <header className="mb-8 animate-fade-in">
      <div className="flex items-center justify-between mb-6">
        {showBack ? (
          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={() => {
              // Force a deterministic target when provided (e.g. Home)
              if (backTo) {
                navigate(backTo);
                return;
              }

              // Otherwise behave like a normal back button
              if (window.history.length > 1) {
                navigate(-1);
              } else {
                navigate("/");
              }
            }}
            className="gap-2 text-muted-foreground hover:text-foreground"
          >
            <ArrowLeft className="w-4 h-4" />
            {t('common.back')}
          </Button>
        ) : (
          <div />
        )}

        {currentStep && totalSteps && (
          <div className="flex items-center gap-2">
            <span className="text-sm font-medium text-muted-foreground">
              {t('common.step')} {currentStep} {t('common.of')} {totalSteps}
            </span>
            <div className="flex gap-1.5">
              {Array.from({ length: totalSteps }).map((_, i) => (
                <div
                  key={i}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    i < currentStep
                      ? "w-6 bg-primary"
                      : "w-2 bg-muted-foreground/30"
                  }`}
                />
              ))}
            </div>
          </div>
        )}
      </div>

      <div className="text-center lg:text-left">
        <h1 className="text-3xl lg:text-4xl font-bold text-foreground mb-2">
          {title}
        </h1>
        {subtitle && (
          <p className="text-lg text-muted-foreground">{subtitle}</p>
        )}
      </div>
    </header>
  );
};

export default PageHeader;
