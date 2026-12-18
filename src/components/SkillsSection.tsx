import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import {
  ChartColumn,
  Cloud,
  Code,
  Cpu,
  Database,
  ShieldCheck,
  Terminal,
  Users,
  Wrench,
} from "lucide-react";
import data from "@/data/data.json";

const skillCategories = [
  ...data.technicalSkills,
  {
    title: "Soft Skills",
    icon: "users",
    skills: data.softSkills,
  },
];

const categoryIconMap = {
  cloud: Cloud,
  cpu: Cpu,
  "shield-check": ShieldCheck,
  "bar-chart": ChartColumn,
  database: Database,
  code: Code,
  terminal: Terminal,
  users: Users,
  tool: Wrench,
} as const;

type CategoryIconName = keyof typeof categoryIconMap;

const isCategoryIconName = (name: string): name is CategoryIconName =>
  Object.prototype.hasOwnProperty.call(categoryIconMap, name);

const getCategoryIcon = (name: string) => {
  if (!isCategoryIconName(name)) {
    console.warn(
      `Unsupported technical skill category icon "${name}". Allowed icons: ${Object.keys(categoryIconMap).join(", ")}. Falling back to "tool".`,
    );
    return <Wrench className="w-5 h-5 text-primary" aria-hidden="true" />;
  }

  const IconComponent = categoryIconMap[name];
  return <IconComponent className="w-5 h-5 text-primary" aria-hidden="true" />;
};

export const SkillsSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="skills" className="py-24 bg-card/30">
      <div className="container mx-auto px-6">
        <div ref={ref} className="text-center mb-16">
          <motion.span
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            className="inline-block text-primary font-mono text-sm mb-4"
          >
            {"<Skills />"}
          </motion.span>
          
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-bold mb-4"
          >
            <span className="text-gradient">Skills</span>
          </motion.h2>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.2 }}
            className="text-muted-foreground text-lg max-w-2xl mx-auto"
          >
            Technical expertise and professional strengths
          </motion.p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((category, categoryIndex) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.1 * categoryIndex }}
              className="bg-gradient-card border border-border rounded-2xl p-6 hover:border-primary/30 transition-all duration-300 group"
            >
              <div className="flex items-center gap-3 mb-5">
                {getCategoryIcon(category.icon)}
                <h3 className="text-lg font-semibold text-foreground">
                  {category.title}
                </h3>
              </div>

              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill, skillIndex) => {
                  return (
                    <motion.span
                      key={skill}
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={isInView ? { opacity: 1, scale: 1 } : {}}
                      transition={{
                        duration: 0.3,
                        delay: 0.1 * categoryIndex + 0.05 * skillIndex,
                      }}
                      className="px-3 py-1.5 bg-secondary/50 border border-border rounded-lg text-sm text-muted-foreground group-hover:border-primary/30 group-hover:text-foreground transition-all duration-300 flex items-center gap-1.5"
                    >
                      {skill}
                    </motion.span>
                  );
                })}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
