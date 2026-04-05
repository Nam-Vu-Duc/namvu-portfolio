import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useState } from "react";
import { ExternalLink, Github, ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { DetailModal, type DetailItem } from "./DetailModal";
import data from "@/data/data.json";

const projects = data.projects.projects;
const categories = data.projects.categories;

export const HighlightProjectsSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [activeFilter, setActiveFilter] = useState("all");
  const [selectedProject, setSelectedProject] = useState<DetailItem | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const filteredProjects =
    activeFilter === "all"
      ? projects
      : projects.filter((p) => p.category === activeFilter);

  const handleProjectClick = (project: typeof projects[0]) => {
    setSelectedProject({
      title: project.title,
      description: project.description,
      achievements: project.achievements,
      metrics: project.metrics,
      technologies: project.technologies,
    });
    setIsModalOpen(true);
  };

  return (
    <>
      <section id="highlight-projects" className="py-24 relative">{/* Background Accent */}
        <div className="absolute top-1/4 left-0 w-1/3 h-96 bg-primary/5 blur-3xl rounded-full" />

        <div className="container mx-auto px-6 relative">
          <div ref={ref} className="text-center mb-16">
            <motion.span
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : {}}
              className="inline-block text-primary font-mono text-sm mb-4"
            >
              {"<HighlightProjects />"}
            </motion.span>

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.1 }}
              className="text-4xl md:text-5xl font-bold mb-4"
            >
              Featured <span className="text-gradient">Work</span>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.2 }}
              className="text-muted-foreground text-lg max-w-2xl mx-auto mb-8"
            >
              Data pipelines and infrastructure projects that drive real business impact
            </motion.p>
          </div>

          {/* Projects Grid */}
          <div className="grid md:grid-cols-2 gap-6">
            {filteredProjects.map((project, index) => (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.1 * index }}
                layout
                className="group bg-gradient-card border border-border rounded-2xl p-6 hover:border-primary/30 transition-all duration-500 hover:shadow-card cursor-pointer"
                onClick={() => handleProjectClick(project)}
              >
                {/* Header */}
                <div className="flex items-start justify-between mb-4">
                  <h3 className="text-xl font-semibold text-foreground group-hover:text-gradient transition-all duration-300 flex-1">
                    {project.title}
                  </h3>
                  <div className="flex gap-2" onClick={(e) => e.stopPropagation()}>
                    {project.github && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-2 rounded-lg bg-secondary/50 text-muted-foreground hover:text-primary hover:bg-secondary transition-colors"
                      >
                        <Github className="w-4 h-4" />
                      </a>
                    )}
                    {project.demo && (
                      <a
                        href={project.demo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-2 rounded-lg bg-secondary/50 text-muted-foreground hover:text-primary hover:bg-secondary transition-colors"
                      >
                        <ExternalLink className="w-4 h-4" />
                      </a>
                    )}
                  </div>
                </div>

                {/* Description */}
                <p className="text-muted-foreground mb-5 leading-relaxed line-clamp-2">
                  {project.description}
                </p>

                {/* Metrics */}
                <div className="flex flex-wrap gap-2 mb-5">
                  {project.metrics.slice(0, 2).map((metric) => (
                    <span
                      key={metric}
                      className="px-3 py-1 bg-primary/10 border border-primary/30 rounded-full text-xs font-medium text-primary"
                    >
                      {metric}
                    </span>
                  ))}
                  {project.metrics.length > 2 && (
                    <span className="px-3 py-1 text-xs font-medium text-muted-foreground">
                      +{project.metrics.length - 2} more
                    </span>
                  )}
                </div>

                {/* Technologies */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.technologies.slice(0, 3).map((tech, idx) => {
                    const techName = typeof tech === 'string' ? tech : tech.name;
                    return (
                      <span
                        key={idx}
                        className="px-2.5 py-1 bg-secondary/50 border border-border rounded-md text-xs text-muted-foreground"
                      >
                        {techName}
                      </span>
                    );
                  })}
                  {project.technologies.length > 3 && (
                    <span className="px-2.5 py-1 text-xs text-muted-foreground">
                      +{project.technologies.length - 3}
                    </span>
                  )}
                </div>

                {/* View Details Arrow */}
                <div className="pt-4 border-t border-border">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground group-hover:text-primary transition-colors group/link">
                    View Project Details
                    <ArrowUpRight className="w-4 h-4 transition-transform group-hover/link:translate-x-1 group-hover/link:-translate-y-1" />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* See More */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ delay: 0.5 }}
            className="text-center mt-12"
          >
            <Button
              variant="outline"
              size="lg"
              className="gap-2 border-border hover:border-primary/50 hover:bg-secondary"
              onClick={() => window.open("https://github.com/Nam-Vu-Duc", "_blank")}
            >
              <Github className="w-4 h-4" />
              View All on GitHub
            </Button>
          </motion.div>
        </div>
      </section>

      <DetailModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        item={selectedProject}
        type="project"
      />
    </>
  );
};
