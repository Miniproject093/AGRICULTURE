import { useNavigate } from "react-router-dom";
import { useAuth } from "@/context/AuthContext";
import { useFarming } from "@/context/FarmingContext";
import { useTranslation } from "@/hooks/useTranslation";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { 
  ArrowLeft, User, MapPin, Leaf, Sun, Calendar, CheckCircle, 
  Edit2, LogOut 
} from "lucide-react";
import LanguageSelector from "@/components/LanguageSelector";

const farmingStages = [
  { id: 1, title: "Land Preparation" },
  { id: 2, title: "Sowing" },
  { id: 3, title: "Irrigation" },
  { id: 4, title: "Fertilization" },
  { id: 5, title: "Harvesting" },
];

const Profile = () => {
  const navigate = useNavigate();
  const { user, signOut, loading: authLoading } = useAuth();
  const { state: farmingState, loadingProgress } = useFarming();
  const { t } = useTranslation();

  const handleSignOut = async () => {
    await signOut();
    navigate("/");
  };

  if (authLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
      </div>
    );
  }

  const completedCount = farmingState.completedStages?.length || 0;
  const totalStages = farmingStages.length;
  const progressPercentage = (completedCount / totalStages) * 100;

  const hasStartedJourney = farmingState.location.state || farmingState.selectedCrop;

  return (
    <div className="page-container">
      <div className="content-wrapper min-h-screen animate-page-enter">
        {/* Header */}
        <header className="py-4">
          <div className="flex items-center justify-between">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => navigate("/home")}
              className="gap-2 hover-lift"
            >
              <ArrowLeft className="w-4 h-4" />
              {t('profile.backHome')}
            </Button>
            <div className="flex items-center gap-3">
              <LanguageSelector />
              <Button 
                variant="outline" 
                size="sm" 
                onClick={handleSignOut}
                className="hover-lift"
              >
                <LogOut className="w-4 h-4 mr-2" />
                {t('common.signOut')}
              </Button>
            </div>
          </div>
        </header>

        <main className="py-8">
          <div className="max-w-2xl mx-auto space-y-6">
            {/* User Info Card */}
            <Card className="shadow-elevated border-none animate-fade-in card-hover-lift">
              <CardHeader className="pb-4">
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 rounded-full gradient-hero flex items-center justify-center">
                    <User className="w-8 h-8 text-primary-foreground" />
                  </div>
                  <div>
                    <CardTitle className="text-2xl">
                      {user?.user_metadata?.full_name || "Farmer"}
                    </CardTitle>
                    <p className="text-muted-foreground">{user?.email}</p>
                  </div>
                </div>
              </CardHeader>
            </Card>

            {/* Progress Tracker Card */}
            <Card className="shadow-elevated border-none animate-fade-in card-hover-lift" style={{ animationDelay: "0.1s" }}>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <CheckCircle className="w-5 h-5 text-success" />
                  Farming Progress
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Progress Bar */}
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Overall Progress</span>
                    <span className="font-semibold text-primary">{completedCount}/{totalStages} stages</span>
                  </div>
                  <Progress value={progressPercentage} className="h-3" />
                </div>

                {/* Stage Tracker */}
                <div className="space-y-3">
                  {farmingStages.map((stage, index) => {
                    const isCompleted = farmingState.completedStages?.includes(stage.id);
                    const isCurrent = farmingState.currentStage === index;
                    
                    return (
                      <div
                        key={stage.id}
                        className={`flex items-center gap-3 p-3 rounded-lg transition-all duration-300 ${
                          isCompleted
                            ? "bg-success/10 text-success"
                            : isCurrent
                            ? "bg-primary/10 text-primary border border-primary/30"
                            : "bg-secondary/50 text-muted-foreground"
                        }`}
                      >
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${
                          isCompleted
                            ? "bg-success text-success-foreground"
                            : isCurrent
                            ? "bg-primary text-primary-foreground"
                            : "bg-secondary text-muted-foreground"
                        }`}>
                          {isCompleted ? <CheckCircle className="w-4 h-4" /> : stage.id}
                        </div>
                        <span className="font-medium">{stage.title}</span>
                      </div>
                    );
                  })}
                </div>
              </CardContent>
            </Card>

            {/* Selections Card */}
            <Card className="shadow-elevated border-none animate-fade-in card-hover-lift" style={{ animationDelay: "0.2s" }}>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="flex items-center gap-2">
                    <Leaf className="w-5 h-5 text-primary" />
                    Your Selections
                  </CardTitle>
                  {hasStartedJourney && (
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => navigate("/location")}
                      className="hover-lift"
                    >
                      <Edit2 className="w-4 h-4 mr-2" />
                      Edit
                    </Button>
                  )}
                </div>
              </CardHeader>
              <CardContent>
                {hasStartedJourney ? (
                  <div className="grid gap-4 sm:grid-cols-2">
                    {/* State */}
                    <div className="flex items-center gap-3 p-4 rounded-xl bg-secondary/50">
                      <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                        <MapPin className="w-5 h-5 text-primary" />
                      </div>
                      <div>
                        <p className="text-xs text-muted-foreground">State</p>
                        <p className="font-semibold">{farmingState.location.state || "Not selected"}</p>
                      </div>
                    </div>

                    {/* District */}
                    <div className="flex items-center gap-3 p-4 rounded-xl bg-secondary/50">
                      <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                        <MapPin className="w-5 h-5 text-primary" />
                      </div>
                      <div>
                        <p className="text-xs text-muted-foreground">District</p>
                        <p className="font-semibold">{farmingState.location.district || "Not selected"}</p>
                      </div>
                    </div>

                    {/* Soil Type */}
                    <div className="flex items-center gap-3 p-4 rounded-xl bg-secondary/50">
                      <div className="w-10 h-10 rounded-lg bg-accent/20 flex items-center justify-center">
                        <Sun className="w-5 h-5 text-accent" />
                      </div>
                      <div>
                        <p className="text-xs text-muted-foreground">Soil Type</p>
                        <p className="font-semibold">{farmingState.soilType || "Not detected"}</p>
                      </div>
                    </div>

                    {/* Crop */}
                    <div className="flex items-center gap-3 p-4 rounded-xl bg-secondary/50">
                      <div className="w-10 h-10 rounded-lg bg-success/20 flex items-center justify-center">
                        <Leaf className="w-5 h-5 text-success" />
                      </div>
                      <div>
                        <p className="text-xs text-muted-foreground">Crop</p>
                        <p className="font-semibold">{farmingState.selectedCrop || "Not selected"}</p>
                      </div>
                    </div>

                    {/* Season */}
                    <div className="flex items-center gap-3 p-4 rounded-xl bg-secondary/50 sm:col-span-2">
                      <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                        <Calendar className="w-5 h-5 text-primary" />
                      </div>
                      <div>
                        <p className="text-xs text-muted-foreground">Season</p>
                        <p className="font-semibold">{farmingState.selectedSeason || "Not selected"}</p>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="text-center py-8">
                    <p className="text-muted-foreground mb-4">You haven't started your farming journey yet.</p>
                    <Button
                      variant="hero"
                      onClick={() => navigate("/location")}
                      className="hover-lift btn-hover-glow"
                    >
                      Start Now
                    </Button>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </main>
      </div>
    </div>
  );
};

export default Profile;
