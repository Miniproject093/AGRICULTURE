import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ChevronRight, ChevronLeft, Bell, CheckCircle, Shovel, Sprout, Droplets, Beaker, Scissors, PartyPopper, Home } from "lucide-react";
import { Button } from "@/components/ui/button";
import PageHeader from "@/components/PageHeader";
import { useFarming } from "@/context/FarmingContext";
import { useTranslation } from "@/hooks/useTranslation";
import { useToast } from "@/hooks/use-toast";

const farmingStages = [
  {
    id: 1,
    title: "Land Preparation",
    icon: <Shovel className="w-8 h-8" />,
    instructions: [
      "Clear the field of weeds and previous crop residues",
      "Plow the field 2-3 times to loosen the soil",
      "Level the field for uniform water distribution",
      "Add organic manure or compost to enrich soil",
    ],
    duration: "1-2 weeks",
  },
  {
    id: 2,
    title: "Sowing",
    icon: <Sprout className="w-8 h-8" />,
    instructions: [
      "Select high-quality certified seeds",
      "Treat seeds with fungicide before sowing",
      "Maintain proper spacing between rows",
      "Sow at recommended depth (2-3 cm)",
    ],
    duration: "1 week",
  },
  {
    id: 3,
    title: "Irrigation",
    icon: <Droplets className="w-8 h-8" />,
    instructions: [
      "Provide first irrigation immediately after sowing",
      "Maintain consistent moisture during germination",
      "Follow crop-specific irrigation schedule",
      "Avoid waterlogging to prevent root diseases",
    ],
    duration: "Throughout season",
  },
  {
    id: 4,
    title: "Fertilization",
    icon: <Beaker className="w-8 h-8" />,
    instructions: [
      "Apply nitrogen fertilizer in split doses",
      "Add phosphorus during sowing",
      "Use potassium as per soil test recommendation",
      "Consider foliar spray for micronutrients",
    ],
    duration: "Multiple applications",
  },
  {
    id: 5,
    title: "Harvesting",
    icon: <Scissors className="w-8 h-8" />,
    instructions: [
      "Check crop maturity indicators",
      "Harvest during dry weather conditions",
      "Use appropriate harvesting equipment",
      "Handle produce carefully to avoid damage",
    ],
    duration: "1-2 weeks",
  },
];

const FarmingGuidance = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const { state: farmingState, setCurrentStage, setCompletedStages } = useFarming();
  const { t } = useTranslation();
  const [currentIndex, setCurrentIndex] = useState(farmingState.currentStage);
  const [completedStages, setLocalCompletedStages] = useState<number[]>(farmingState.completedStages || []);
  const [reminderStages, setReminderStages] = useState<number[]>([]);
  const [showCompletion, setShowCompletion] = useState(false);

  const currentStageData = farmingStages[currentIndex];
  const isLastStage = currentIndex === farmingStages.length - 1;

  const handleNext = () => {
    if (currentIndex < farmingStages.length - 1) {
      setCurrentIndex(currentIndex + 1);
      setCurrentStage(currentIndex + 1);
    }
  };

  const handlePrevious = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
      setCurrentStage(currentIndex - 1);
      setShowCompletion(false);
    }
  };

  const handleSetReminder = () => {
    if (!reminderStages.includes(currentStageData.id)) {
      setReminderStages([...reminderStages, currentStageData.id]);
      toast({
        title: t('farming.reminderSet'),
        description: `${t('farming.reminderWill')} ${currentStageData.title}.`,
      });
    } else {
      toast({
        title: t('farming.alreadySet'),
        description: `${t('farming.reminderAlready')} ${currentStageData.title}.`,
      });
    }
  };

  const handleMarkComplete = () => {
    if (!completedStages.includes(currentStageData.id)) {
      const newCompleted = [...completedStages, currentStageData.id];
      setLocalCompletedStages(newCompleted);
      setCompletedStages(newCompleted);
      toast({
        title: t('farming.completed'),
        description: `${currentStageData.title} ${t('farming.markedComplete')}.`,
      });
    }
  };

  const handleFinish = () => {
    setShowCompletion(true);
  };

  const isCompleted = completedStages.includes(currentStageData.id);
  const hasReminder = reminderStages.includes(currentStageData.id);

  // Completion view
  if (showCompletion && isLastStage) {
    return (
      <div className="page-container animate-page-enter">
        <div className="content-wrapper min-h-screen flex flex-col items-center justify-center">
          <div className="max-w-lg mx-auto text-center animate-scale-in">
            <div className="w-24 h-24 mx-auto rounded-full bg-success/20 flex items-center justify-center mb-6 animate-bounce-gentle">
              <PartyPopper className="w-12 h-12 text-success" />
            </div>
            
            <h1 className="text-3xl font-bold text-foreground mb-4">
              {t('farming.congratulations')}
            </h1>
            
            <p className="text-xl text-muted-foreground mb-8">
              {t('farming.completedAll')}{" "}
              <span className="text-primary font-semibold">{farmingState.selectedCrop}</span>{" "}
              {t('farming.completeInSeason')} {farmingState.selectedSeason}!
            </p>

            <div className="bg-card rounded-2xl shadow-elevated p-6 mb-8 text-left">
              <h3 className="font-semibold text-foreground mb-4 flex items-center gap-2">
                <CheckCircle className="w-5 h-5 text-success" />
                {t('farming.progressSummary')}
              </h3>
              <div className="space-y-2">
                <p className="text-sm text-muted-foreground">
                  • <strong>{completedStages.length}/{farmingStages.length}</strong> {t('farming.stagesCompleted')}
                </p>
                <p className="text-sm text-muted-foreground">
                  • <strong>{reminderStages.length}</strong> {t('farming.remindersSet')}
                </p>
                <p className="text-sm text-muted-foreground">
                  • {t('farming.location')}: <strong>{farmingState.location.district}, {farmingState.location.state}</strong>
                </p>
                <p className="text-sm text-muted-foreground">
                  • {t('soil.soilType')}: <strong>{farmingState.soilType}</strong>
                </p>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Button
                variant="outline"
                onClick={() => setShowCompletion(false)}
                className="hover-lift"
              >
                <ChevronLeft className="w-4 h-4 mr-2" />
                Review Stages
              </Button>
              <Button
                variant="outline"
                onClick={() => navigate("/profile")}
                className="hover-lift"
              >
                View Profile
              </Button>
              <Button
                variant="hero"
                onClick={() => navigate("/home")}
                className="hover-lift btn-hover-glow"
              >
                <Home className="w-4 h-4 mr-2" />
                Go Home
              </Button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="page-container animate-page-enter">
      <div className="content-wrapper min-h-screen">
        <PageHeader
          title={t('farming.guidance')}
          subtitle={`${t('farming.growing')} ${farmingState.selectedCrop} ${t('farming.inSeason')} ${farmingState.selectedSeason}`}
          backTo="/home"
          currentStep={5}
          totalSteps={5}
        />

        <main className="py-8">
          <div className="max-w-3xl mx-auto">
            {/* Stage Progress */}
            <div className="flex items-center justify-center gap-2 mb-8 overflow-x-auto pb-2">
              {farmingStages.map((stage, index) => (
                <button
                  key={stage.id}
                  onClick={() => {
                    setCurrentIndex(index);
                    setCurrentStage(index);
                  }}
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all duration-300 whitespace-nowrap hover-lift ${
                    index === currentIndex
                      ? "bg-primary text-primary-foreground shadow-soft"
                      : completedStages.includes(stage.id)
                      ? "bg-success/20 text-success"
                      : "bg-card text-muted-foreground hover:bg-secondary"
                  }`}
                >
                  {completedStages.includes(stage.id) && (
                    <CheckCircle className="w-4 h-4" />
                  )}
                  {reminderStages.includes(stage.id) && !completedStages.includes(stage.id) && (
                    <Bell className="w-4 h-4" />
                  )}
                  <span className="text-sm font-medium">{stage.title}</span>
                </button>
              ))}
            </div>

            {/* Current Stage Card */}
            <div className={`bg-card rounded-2xl shadow-elevated p-8 animate-fade-in card-hover-lift ${
              isCompleted ? "border-2 border-success/30" : "border border-border"
            }`}>
              <div className="flex items-center gap-4 mb-6">
                <div className={`w-16 h-16 rounded-xl flex items-center justify-center ${
                  isCompleted ? "bg-success/10 text-success" : "bg-primary/10 text-primary"
                }`}>
                  {currentStageData.icon}
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <h2 className="text-2xl font-bold text-foreground">
                      {currentStageData.title}
                    </h2>
                    {isCompleted && (
                      <CheckCircle className="w-6 h-6 text-success" />
                    )}
                    {hasReminder && !isCompleted && (
                      <Bell className="w-5 h-5 text-primary" />
                    )}
                  </div>
                  <p className="text-muted-foreground">
                    Duration: {currentStageData.duration}
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-sm text-muted-foreground">Stage</p>
                  <p className="text-2xl font-bold text-primary">
                    {currentIndex + 1}/{farmingStages.length}
                  </p>
                </div>
              </div>

              <div className="space-y-4 mb-8">
                <h3 className="text-lg font-semibold text-foreground">Instructions:</h3>
                <ul className="space-y-3">
                  {currentStageData.instructions.map((instruction, index) => (
                    <li
                      key={index}
                      className="flex items-start gap-3 p-3 rounded-lg bg-secondary/50 animate-slide-in"
                      style={{ animationDelay: `${index * 0.1}s` }}
                    >
                      <div className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center shrink-0 mt-0.5">
                        <span className="text-xs font-bold text-primary">{index + 1}</span>
                      </div>
                      <p className="text-foreground">{instruction}</p>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-3">
                <Button
                  variant={hasReminder ? "secondary" : "outline"}
                  onClick={handleSetReminder}
                  className="flex-1 hover-lift"
                >
                  <Bell className="w-5 h-5" />
                  {hasReminder ? "Reminder Set" : "Set Reminder"}
                </Button>
                <Button
                  variant={isCompleted ? "secondary" : "success"}
                  onClick={handleMarkComplete}
                  disabled={isCompleted}
                  className="flex-1 hover-lift"
                >
                  <CheckCircle className="w-5 h-5" />
                  {isCompleted ? "Completed" : "Mark Complete"}
                </Button>
              </div>
            </div>

            {/* Navigation */}
            <div className="flex justify-between mt-8">
              <Button
                variant="outline"
                onClick={handlePrevious}
                disabled={currentIndex === 0}
                className="hover-lift"
              >
                <ChevronLeft className="w-5 h-5" />
                Previous Stage
              </Button>
              {isLastStage ? (
                <Button 
                  variant="hero" 
                  onClick={handleFinish}
                  className="hover-lift btn-hover-glow"
                >
                  <PartyPopper className="w-5 h-5" />
                  Finish
                </Button>
              ) : (
                <Button 
                  variant="hero" 
                  onClick={handleNext}
                  className="hover-lift btn-hover-glow"
                >
                  Next Stage
                  <ChevronRight className="w-5 h-5" />
                </Button>
              )}
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default FarmingGuidance;
