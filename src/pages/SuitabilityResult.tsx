import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { CheckCircle2, XCircle, ArrowRight, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import PageHeader from "@/components/PageHeader";
import { useFarming } from "@/context/FarmingContext";
import { useTranslation } from "@/hooks/useTranslation";

const SuitabilityResult = () => {
  const navigate = useNavigate();
  const { t } = useTranslation();

  const {
    state: farmingState,
    resetCropAndSeason, // ✅ USE THIS
  } = useFarming();

  const {
    selectedCrop,
    soilType,
    isSuitable,
    location,
    selectedSeason,
  } = farmingState;

  // 🔒 GUARD: Crop lekapothe result page open avvakudadhu
  useEffect(() => {
    if (!selectedCrop) {
      navigate("/crop-selection", { replace: true });
    }
  }, [selectedCrop, navigate]);

  if (!selectedCrop) return null;

  return (
    <div className="page-container">
      <div className="content-wrapper min-h-screen">
        <PageHeader
          title={t('suitability.result')}
          subtitle={t('suitability.resultDesc')}
          currentStep={4}
          totalSteps={5}
        />

        <main className="py-8 flex items-start justify-center">
          <div className="w-full max-w-lg animate-scale-in">
            <div
              className={`rounded-2xl shadow-elevated p-8 text-center ${
                isSuitable
                  ? "bg-success/5 border-2 border-success/30"
                  : "bg-destructive/5 border-2 border-destructive/30"
              }`}
            >
              <div
                className={`w-20 h-20 mx-auto rounded-full flex items-center justify-center mb-6 ${
                  isSuitable ? "bg-success/20" : "bg-destructive/20"
                }`}
              >
                {isSuitable ? (
                  <CheckCircle2 className="w-12 h-12 text-success" />
                ) : (
                  <XCircle className="w-12 h-12 text-destructive" />
                )}
              </div>

              <h2
                className={`text-2xl font-bold mb-4 ${
                  isSuitable ? "text-success" : "text-destructive"
                }`}
              >
                {isSuitable ? t('suitability.greatChoice') : t('suitability.notRecommended')}
              </h2>

              <p className="text-lg text-foreground mb-6">
                {isSuitable ? (
                  <>
                    <span className="font-semibold">{selectedCrop}</span> {t('suitability.suitableFor')}{" "}
                    <span className="font-semibold">{soilType}</span> {t('suitability.suitableIn')}{" "}
                    <span className="font-semibold">{selectedSeason}</span>{" "}
                    {t('suitability.season')}.
                  </>
                ) : (
                  <>
                    <span className="font-semibold">{selectedCrop}</span> {t('suitability.notRecommendedFor')}{" "}
                    <span className="font-semibold">{soilType}</span> {t('suitability.during')}{" "}
                    <span className="font-semibold">{selectedSeason}</span>{" "}
                    {t('suitability.season')}.
                  </>
                )}
              </p>

              <div className="p-4 rounded-xl bg-card border border-border mb-6">
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <p className="text-muted-foreground">Crop</p>
                    <p className="font-semibold text-foreground">
                      {selectedCrop}
                    </p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Season</p>
                    <p className="font-semibold text-foreground">
                      {selectedSeason}
                    </p>
                  </div>
                </div>
              </div>

              {isSuitable ? (
                <Button
                  variant="success"
                  size="lg"
                  onClick={() => navigate("/farming-guidance")}
                  className="w-full"
                >
                  {t('suitability.startGuidance')}
                  <ArrowRight className="w-5 h-5" />
                </Button>
              ) : (
                <div className="space-y-3">
                  <p className="text-muted-foreground text-sm">
                    {t('suitability.selectAnother')}
                  </p>
                  <Button
                    variant="outline"
                    size="lg"
                    onClick={() => {
                      resetCropAndSeason(); // ✅ FINAL FIX
                      navigate("/crop-selection");
                    }}
                    className="w-full"
                  >
                    <RotateCcw className="w-5 h-5" />
                    {t('suitability.changeCrop')}
                  </Button>
                </div>
              )}
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default SuitabilityResult;
