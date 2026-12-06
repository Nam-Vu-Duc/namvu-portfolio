import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Award, Calendar } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import data from "@/data/data.json";

const certifications = data.certifications.certifications;

export const CertificationsSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="certifications" className="py-24 bg-card/30">
      <div className="container mx-auto px-6">
        <div ref={ref} className="text-center mb-16">
          <motion.span
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            className="inline-block text-primary font-mono text-sm mb-4"
          >
            {"<Certifications />"}
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.1 }}
            className="text-3xl md:text-4xl font-bold mb-4"
          >
            Certifications
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.2 }}
            className="text-muted-foreground max-w-2xl mx-auto"
          >
            Professional credentials and learning milestones
          </motion.p>
        </div>

        <div className="max-w-5xl mx-auto">
          <div className="grid gap-4 md:grid-cols-2">
            {certifications.map((cert, index) => (
              <motion.a
                key={index}
                href={cert.credentialUrl}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.3 + index * 0.08 }}
                className="group block bg-card/70 rounded-xl border border-border/50 p-5 transition-all duration-300 hover:border-primary/50 hover:bg-card/100 hover:shadow-lg hover:shadow-primary/5"
              >
                <div className="flex items-start justify-between gap-3 mb-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="rounded-lg bg-primary/10 p-2 text-primary">
                      <Award className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <h4 className="font-semibold text-foreground group-hover:text-primary transition-colors truncate">
                        {cert.title}
                      </h4>
                    </div>
                  </div>
                  <Badge variant="secondary" className="text-[10px] uppercase tracking-wide flex-shrink-0">
                    {cert.category}
                  </Badge>
                </div>

                <div className="space-y-2 text-sm text-muted-foreground">
                  <p>{cert.issuer}</p>
                  <p className="text-xs text-primary/70 flex items-center gap-1">
                    <Calendar className="w-3 h-3" />
                    {cert.date || "Credential"}
                  </p>
                </div>
              </motion.a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
