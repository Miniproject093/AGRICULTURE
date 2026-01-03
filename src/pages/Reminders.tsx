import { useState } from "react";
import { useLocation } from "react-router-dom";
import { Bell, Check, Plus, Droplets, Beaker, Scissors, Sun, Calendar } from "lucide-react";
import { Button } from "@/components/ui/button";
import PageHeader from "@/components/PageHeader";
import { useFarming } from "@/context/FarmingContext";
import { useTranslation } from "@/hooks/useTranslation";
import { useToast } from "@/hooks/use-toast";

interface Reminder {
  id: number;
  title: string;
  description: string;
  icon: React.ReactNode;
  time: string;
  isEnabled: boolean;
  isCompleted: boolean;
}

const defaultReminders: Reminder[] = [
  {
    id: 1,
    title: "Irrigation Alert",
    description: "Today is the right time to irrigate your crop.",
    icon: <Droplets className="w-6 h-6" />,
    time: "6:00 AM",
    isEnabled: true,
    isCompleted: false,
  },
  {
    id: 2,
    title: "Fertilizer Application",
    description: "Apply nitrogen fertilizer for optimal growth.",
    icon: <Beaker className="w-6 h-6" />,
    time: "7:00 AM",
    isEnabled: true,
    isCompleted: false,
  },
  {
    id: 3,
    title: "Pest Inspection",
    description: "Check your crops for pest infestation.",
    icon: <Sun className="w-6 h-6" />,
    time: "9:00 AM",
    isEnabled: false,
    isCompleted: true,
  },
  {
    id: 4,
    title: "Harvest Preparation",
    description: "Prepare equipment for upcoming harvest.",
    icon: <Scissors className="w-6 h-6" />,
    time: "In 2 weeks",
    isEnabled: true,
    isCompleted: false,
  },
];

const Reminders = () => {
  const location = useLocation();
  const { toast } = useToast();
  const { state: farmingState } = useFarming();
  const { t } = useTranslation();
  const stageFromNav = location.state?.stage;
  
  const [reminders, setReminders] = useState<Reminder[]>(defaultReminders);

  const toggleReminder = (id: number) => {
    setReminders(reminders.map(r => 
      r.id === id ? { ...r, isEnabled: !r.isEnabled } : r
    ));
    const reminder = reminders.find(r => r.id === id);
    toast({
      title: reminder?.isEnabled ? "Reminder Disabled" : "Reminder Enabled",
      description: `${reminder?.title} has been ${reminder?.isEnabled ? "disabled" : "enabled"}.`,
    });
  };

  const markComplete = (id: number) => {
    setReminders(reminders.map(r => 
      r.id === id ? { ...r, isCompleted: true } : r
    ));
    toast({
      title: "Task Completed!",
      description: "Great job! The task has been marked as complete.",
    });
  };

  return (
    <div className="page-container">
      <div className="content-wrapper min-h-screen">
        <PageHeader
          title="Reminders & Alerts"
          subtitle={`Stay on track with your ${farmingState.selectedCrop} farming schedule`}
        />

        <main className="py-8">
          <div className="max-w-2xl mx-auto">
            {stageFromNav && (
              <div className="mb-6 p-4 rounded-xl bg-primary/10 border border-primary/20 animate-fade-in">
                <div className="flex items-center gap-3">
                  <Calendar className="w-5 h-5 text-primary" />
                  <p className="text-foreground">
                    Setting reminder for: <span className="font-semibold">{stageFromNav}</span>
                  </p>
                </div>
              </div>
            )}

            <div className="space-y-4">
              {reminders.map((reminder, index) => (
                <div
                  key={reminder.id}
                  className={`bg-card rounded-xl shadow-soft p-5 border animate-slide-in ${
                    reminder.isCompleted 
                      ? "border-success/30 bg-success/5" 
                      : "border-border"
                  }`}
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="flex items-start gap-4">
                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 ${
                      reminder.isCompleted 
                        ? "bg-success/20 text-success" 
                        : reminder.isEnabled 
                        ? "bg-primary/10 text-primary" 
                        : "bg-muted text-muted-foreground"
                    }`}>
                      {reminder.isCompleted ? <Check className="w-6 h-6" /> : reminder.icon}
                    </div>
                    
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <h3 className={`font-semibold ${
                          reminder.isCompleted ? "text-success" : "text-foreground"
                        }`}>
                          {reminder.title}
                        </h3>
                        {reminder.isCompleted && (
                          <span className="text-xs px-2 py-0.5 rounded-full bg-success/20 text-success font-medium">
                            Completed
                          </span>
                        )}
                      </div>
                      <p className="text-muted-foreground text-sm mb-3">
                        {reminder.description}
                      </p>
                      <div className="flex items-center gap-2 text-sm">
                        <Bell className="w-4 h-4 text-muted-foreground" />
                        <span className="text-muted-foreground">{reminder.time}</span>
                      </div>
                    </div>

                    <div className="flex flex-col gap-2 shrink-0">
                      {!reminder.isCompleted && (
                        <>
                          <Button
                            variant={reminder.isEnabled ? "default" : "outline"}
                            size="sm"
                            onClick={() => toggleReminder(reminder.id)}
                          >
                            {reminder.isEnabled ? "Enabled" : "Enable"}
                          </Button>
                          <Button
                            variant="success"
                            size="sm"
                            onClick={() => markComplete(reminder.id)}
                          >
                            <Check className="w-4 h-4" />
                            Complete
                          </Button>
                        </>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Add New Reminder */}
            <Button
              variant="outline"
              className="w-full mt-6 h-14 border-dashed"
            >
              <Plus className="w-5 h-5" />
              Add Custom Reminder
            </Button>

            {/* Summary */}
            <div className="mt-8 p-6 rounded-xl bg-card shadow-soft border border-border">
              <h3 className="font-semibold text-foreground mb-4">Summary</h3>
              <div className="grid grid-cols-3 gap-4 text-center">
                <div className="p-3 rounded-lg bg-secondary/50">
                  <p className="text-2xl font-bold text-foreground">
                    {reminders.filter(r => r.isEnabled && !r.isCompleted).length}
                  </p>
                  <p className="text-xs text-muted-foreground">Active</p>
                </div>
                <div className="p-3 rounded-lg bg-success/10">
                  <p className="text-2xl font-bold text-success">
                    {reminders.filter(r => r.isCompleted).length}
                  </p>
                  <p className="text-xs text-muted-foreground">Completed</p>
                </div>
                <div className="p-3 rounded-lg bg-muted">
                  <p className="text-2xl font-bold text-muted-foreground">
                    {reminders.filter(r => !r.isEnabled && !r.isCompleted).length}
                  </p>
                  <p className="text-xs text-muted-foreground">Disabled</p>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default Reminders;
