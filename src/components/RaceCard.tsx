import { motion } from "framer-motion";
import { Clock, MapPin, Users } from "lucide-react";
import { Button } from "@/components/ui/button";

interface RaceCardProps {
  distance: string;
  title: string;
  description: string;
  reportingTime: string;
  startTime: string;
  ageRequirement: string;
  isTimed: boolean;
  accent: "primary" | "accent" | "seafoam";
  delay?: number;
}

const RaceCard = ({
  distance,
  title,
  description,
  reportingTime,
  startTime,
  ageRequirement,
  isTimed,
  accent,
  delay = 0,
}: RaceCardProps) => {
  const accentStyles = {
    primary: "from-primary to-primary-glow",
    accent: "from-accent to-sunrise",
    seafoam: "from-seafoam to-primary",
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay }}
      viewport={{ once: true }}
      className="bg-card rounded-2xl overflow-hidden shadow-ocean hover:shadow-ocean-lg transition-all duration-300 border border-border group"
    >
      <div className={`bg-gradient-to-r ${accentStyles[accent]} p-6 text-primary-foreground`}>
        <span className="text-5xl md:text-6xl font-display font-bold">{distance}</span>
        <h3 className="font-display font-semibold text-xl mt-2">{title}</h3>
      </div>
      <div className="p-6">
        <p className="text-muted-foreground mb-6">{description}</p>
        
        <div className="space-y-3 mb-6">
          <div className="flex items-center gap-3 text-sm">
            <Clock size={18} className="text-primary" />
            <span className="text-foreground">
              <span className="text-muted-foreground">Reporting:</span> {reportingTime}
            </span>
          </div>
          <div className="flex items-center gap-3 text-sm">
            <Clock size={18} className="text-accent" />
            <span className="text-foreground">
              <span className="text-muted-foreground">Start:</span> {startTime}
            </span>
          </div>
          <div className="flex items-center gap-3 text-sm">
            <Users size={18} className="text-seafoam" />
            <span className="text-foreground">{ageRequirement}</span>
          </div>
          <div className="flex items-center gap-3 text-sm">
            <MapPin size={18} className="text-sunrise" />
            <span className="text-foreground">Colva Beach</span>
          </div>
        </div>

        <div className="flex items-center justify-between">
          <span className={`text-xs font-medium px-3 py-1 rounded-full ${
            isTimed 
              ? "bg-primary/10 text-primary" 
              : "bg-secondary text-secondary-foreground"
          }`}>
            {isTimed ? "Chip Timed" : "Non-Timed"}
          </span>
          <Button 
            variant="outline" 
            className="border-primary text-primary hover:bg-primary hover:text-primary-foreground transition-colors"
          >
            Register
          </Button>
        </div>
      </div>
    </motion.div>
  );
};

export default RaceCard;
