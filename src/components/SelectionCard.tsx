import { cn } from "@/lib/utils";
import { Check } from "lucide-react";

interface SelectionCardProps {
  title: string;
  description?: string;
  icon?: React.ReactNode;
  image?: string;
  selected?: boolean;
  onClick?: () => void;
  className?: string;
}

const SelectionCard = ({
  title,
  description,
  icon,
  image,
  selected,
  onClick,
  className,
}: SelectionCardProps) => {
  return (
    <button
      onClick={onClick}
      className={cn(
        "relative flex flex-col items-center p-6 rounded-2xl border-2 bg-card transition-all duration-300 card-hover text-center w-full",
        selected
          ? "border-primary bg-primary/5 shadow-glow"
          : "border-border hover:border-primary/50",
        className
      )}
    >
      {selected && (
        <div className="absolute top-3 right-3 w-6 h-6 rounded-full bg-primary flex items-center justify-center animate-scale-in">
          <Check className="w-4 h-4 text-primary-foreground" />
        </div>
      )}

      {image && (
        <div className="w-20 h-20 lg:w-24 lg:h-24 mb-4 rounded-xl overflow-hidden bg-secondary/50">
          <img
            src={image}
            alt={title}
            className="w-full h-full object-cover"
          />
        </div>
      )}

      {icon && !image && (
        <div className="w-16 h-16 lg:w-20 lg:h-20 mb-4 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
          {icon}
        </div>
      )}

      <h3 className="text-lg lg:text-xl font-semibold text-foreground mb-1">
        {title}
      </h3>
      
      {description && (
        <p className="text-sm text-muted-foreground line-clamp-2">
          {description}
        </p>
      )}
    </button>
  );
};

export default SelectionCard;
