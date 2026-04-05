import { Dialog, DialogContent } from "@/components/ui/dialog";
import { motion } from "framer-motion";
import * as Icons from "lucide-react";

export interface DetailItem {
  title: string;
  company?: string;
  description?: string;
  dateRange?: string;
  achievements?: string[];
  metrics?: string[];
  technologies?: (string | { name: string; icon?: string })[];
}

interface DetailModalProps {
  isOpen: boolean;
  onClose: () => void;
  item: DetailItem | null;
  type: "experience" | "project";
}

const getTechIcon = (iconName?: string) => {
  if (!iconName) return null;
  const IconComponent = (Icons as any)[iconName];
  return IconComponent ? <IconComponent className="w-3.5 h-3.5" /> : null;
};

export const DetailModal = ({ isOpen, onClose, item, type }: DetailModalProps) => {
  if (!item) return null;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="grid grid-cols-1 md:grid-cols-5 gap-8 py-4"
        >
          {/* Left Column - Overview Information */}
          <div className="md:col-span-2 space-y-6 border-r border-border pr-0 md:pr-8">
            {/* Header */}
            <div>
              <h2 className="text-2xl font-bold text-foreground mb-2">
                {item.title}
              </h2>
              {item.company && (
                <p className="text-lg text-primary font-semibold mb-1">
                  {item.company}
                </p>
              )}
              {item.dateRange && (
                <p className="text-sm text-muted-foreground">
                  {item.dateRange}
                </p>
              )}
            </div>

            {/* Description */}
            {item.description && (
              <div>
                <h3 className="font-semibold text-foreground mb-2 text-sm uppercase tracking-wide">
                  About
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {item.description}
                </p>
              </div>
            )}

            {/* Technologies */}
            {item.technologies && item.technologies.length > 0 && (
              <div>
                <h3 className="font-semibold text-foreground mb-3 text-sm uppercase tracking-wide">
                  Technologies
                </h3>
                <div className="flex flex-wrap gap-2">
                  {item.technologies.map((tech, index) => {
                    const techName = typeof tech === "string" ? tech : tech.name;
                    const techIcon = typeof tech === "string" ? undefined : tech.icon;
                    return (
                      <motion.div
                        key={index}
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.05 * index }}
                        className="flex items-center gap-1.5 px-3 py-1.5 bg-primary/10 border border-primary/30 rounded-full text-xs font-medium text-primary"
                      >
                        {getTechIcon(techIcon)}
                        <span>{techName}</span>
                      </motion.div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Metrics */}
            {item.metrics && item.metrics.length > 0 && (
              <div>
                <h3 className="font-semibold text-foreground mb-3 text-sm uppercase tracking-wide">
                  Impact Metrics
                </h3>
                <div className="space-y-2">
                  {item.metrics.map((metric, index) => (
                    <div
                      key={index}
                      className="bg-secondary/50 rounded-lg p-3 text-sm border border-border/50 flex gap-2"
                    >
                      <span className="text-primary font-semibold flex-shrink-0">✓</span>
                      <span className="text-muted-foreground">{metric}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Right Column - Achievements */}
          {item.achievements && item.achievements.length > 0 && (
            <div className="md:col-span-3">
              <h3 className="font-semibold text-foreground mb-4 text-sm uppercase tracking-wide">
                {type === "experience" ? "Key Achievements" : "Details"}
              </h3>
              <div className="space-y-3">
                {item.achievements.map((achievement, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: 10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.05 * index }}
                    className="flex gap-3 p-3 bg-secondary/30 rounded-lg border border-border/50 hover:border-primary/30 transition-all duration-300"
                  >
                    <span className="text-primary font-bold min-w-fit text-lg leading-none mt-0.5">
                      →
                    </span>
                    <span className="text-sm text-muted-foreground leading-relaxed">
                      {achievement}
                    </span>
                  </motion.div>
                ))}
              </div>
            </div>
          )}
        </motion.div>
      </DialogContent>
    </Dialog>
  );
};
