import React from "react";
import { ArrowUpRight, Github } from "lucide-react";

interface Project {
  id: string;
  title: string;
  description: string;
  technologies: string[];
  imageUrl: string;
  liveUrl?: string;
  githubUrl?: string;
  featured: boolean;
  tag?: string;
}

interface ProjectCardProps {
  project: Project;
  index: number;
}

const ProjectCard: React.FC<ProjectCardProps> = ({ project, index }) => {
  return (
    <div className="group relative w-full md:min-h-[70vh] flex flex-col md:flex-row items-stretch border-b border-white/5 md:hover:bg-white/5 transition-colors duration-700">
      {/* Index Number - Hidden on Mobile to save width */}
      <div className="hidden md:flex w-24 border-r border-white/5 items-start justify-center pt-20">
         <span className="text-xl font-black text-white/10 group-hover:text-primary transition-colors">0{index + 1}</span>
      </div>

      {/* Main Info Section */}
      <div className="flex-1 p-8 md:p-20 flex flex-col justify-center">
        <div className="flex items-center gap-4 mb-6 md:mb-12">
           <span className="text-[10px] font-bold uppercase tracking-[0.5em] text-primary">{project.tag}</span>
           <div className="flex-1 h-[1px] bg-white/10 scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-700"></div>
        </div>
        
        <h3 className="text-5xl md:text-8xl font-black tracking-tighter mb-8 group-hover:translate-x-4 transition-transform duration-700">
          {project.title}
        </h3>
        
        <p className="text-lg md:text-2xl text-muted-foreground/60 max-w-xl leading-relaxed mb-12 opacity-80 group-hover:opacity-100 transition-opacity">
          {project.description}
        </p>

        <div className="flex flex-wrap gap-4 mb-12">
          {project.technologies.slice(0, 4).map((tech) => (
            <span key={tech} className="text-xs font-bold uppercase tracking-widest px-4 py-2 border border-white/10 rounded-full group-hover:border-primary/40 transition-colors">
              {tech}
            </span>
          ))}
        </div>

        <div className="flex items-center gap-12">
          {project.liveUrl && (
            <a 
              href={project.liveUrl} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="flex items-center gap-3 text-2xl font-black tracking-tighter hover:text-primary transition-colors group/link"
            >
              Live Project 
              <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center group-hover/link:bg-primary group-hover/link:text-black transition-all">
                <ArrowUpRight size={20} />
              </div>
            </a>
          )}
          {project.githubUrl && (
            <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="text-white/20 hover:text-white transition-colors">
              <Github size={24} />
            </a>
          )}
        </div>
      </div>

      {/* Visual / Image Section */}
      <div className="relative w-full md:w-[45vw] overflow-hidden aspect-[16/10] md:aspect-auto">
        <img 
          src={project.imageUrl} 
          alt={project.title}
          className="w-full h-full object-cover grayscale opacity-40 group-hover:grayscale-0 group-hover:opacity-80 transition-all duration-1000 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-background to-transparent md:block hidden"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-background to-transparent md:hidden block"></div>
        
        {/* Floating Title on Mobile Image */}
        <div className="absolute bottom-6 right-6 md:hidden">
           <span className="text-[10px] font-bold uppercase tracking-[0.6em] text-white/40">Visual Artifact 0{index + 1}</span>
        </div>
      </div>
    </div>
  );
};

export default ProjectCard;
