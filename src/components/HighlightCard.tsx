import { motion } from "framer-motion";
import { LucideIcon } from "lucide-react";

interface HighlightCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  delay?: number;
}

const HighlightCard = ({ icon: Icon, title, description, delay = 0 }: HighlightCardProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay }}
      viewport={{ once: true }}
      className="group bg-card rounded-xl p-6 shadow-ocean hover:shadow-ocean-lg transition-all duration-300 border border-border hover:border-primary/30"
    >
      <div className="w-12 h-12 rounded-lg bg-gradient-ocean flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
        <Icon className="text-primary-foreground" size={24} />
      </div>
      <h3 className="font-display font-semibold text-lg mb-2 text-foreground">{title}</h3>
      <p className="text-muted-foreground text-sm leading-relaxed">{description}</p>
    </motion.div>
  );
};

export default HighlightCard;
