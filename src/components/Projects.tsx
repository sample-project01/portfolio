import { useState } from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Eye, Globe } from 'lucide-react';
import SectionWrapper from './SectionWrapper';
import SectionTitle from './SectionTitle';
import ProjectModal from './ProjectModal';

const projects = [
  {
    title: 'Creative Portfolio',
    description:
      'A modern, visually stunning portfolio website showcasing creative work with smooth animations, interactive elements, and a clean aesthetic design.',
    url: 'https://019cd66a-5ff0-7c43-bbfc-e6d1a9a43758.arena.site',
    tags: ['React', 'Tailwind CSS', 'Animations', 'Responsive'],
    gradient: 'from-blue-500 to-cyan-500',
  },
  {
    title: 'Create Landing Page For a multi sector Company',
    description:
      'A feature-rich interactive web application with dynamic UI components, real-time interactions, and a polished user experience built with modern tools.',
    url: 'https://global-nexus-corporation.vercel.app/',
    tags: ['JavaScript', 'UI/UX', 'Web App', 'Modern Design','React JS'],
    gradient: 'from-violet-500 to-purple-500',
  },
];

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState<typeof projects[0] | null>(null);
  const [modalOpen, setModalOpen] = useState(false);

  const openProject = (project: typeof projects[0]) => {
    setSelectedProject(project);
    setModalOpen(true);
    document.body.style.overflow = 'hidden';
  };

  const closeModal = () => {
    setModalOpen(false);
    document.body.style.overflow = '';
  };

  return (
    <SectionWrapper id="projects">
      <SectionTitle
        title="My Projects"
        subtitle="Explore my recent work — click a card to preview it live"
      />

      <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
        {projects.map((project, index) => (
          <motion.div
            key={project.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: index * 0.15 }}
            className="group"
          >
            <div
              onClick={() => openProject(project)}
              className="cursor-pointer rounded-2xl bg-white dark:bg-slate-800/50 border border-slate-100 dark:border-slate-800 hover:border-primary-200 dark:hover:border-primary-700 shadow-sm hover:shadow-xl transition-all duration-500 overflow-hidden"
            >
              {/* Preview thumbnail */}
              <div className="relative h-56 sm:h-64 bg-slate-100 dark:bg-slate-900 overflow-hidden">
                <div className={`absolute inset-0 bg-gradient-to-br ${project.gradient} opacity-5 group-hover:opacity-10 transition-opacity duration-500`} />
                
                {/* Browser chrome mockup */}
                <div className="absolute top-0 left-0 right-0 bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm border-b border-slate-200/50 dark:border-slate-700/50 px-4 py-2 flex items-center gap-2 z-10">
                  <div className="flex gap-1.5">
                    <div className="w-2.5 h-2.5 rounded-full bg-red-400" />
                    <div className="w-2.5 h-2.5 rounded-full bg-yellow-400" />
                    <div className="w-2.5 h-2.5 rounded-full bg-green-400" />
                  </div>
                  <div className="flex-1 flex items-center gap-1.5 px-3 py-1 bg-slate-100 dark:bg-slate-700 rounded-md">
                    <Globe size={10} className="text-slate-400" />
                    <span className="text-[10px] text-slate-400 font-mono truncate">{project.url}</span>
                  </div>
                </div>

                <iframe
                  src={project.url}
                  className="w-full h-full border-0 pointer-events-none scale-100"
                  title={`Thumbnail of ${project.title}`}
                  loading="lazy"
                  sandbox="allow-scripts allow-same-origin"
                  style={{ marginTop: '0px' }}
                />

                {/* Hover overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center">
                  <div className="flex items-center gap-2 px-5 py-2.5 bg-white/90 dark:bg-slate-800/90 backdrop-blur-sm rounded-xl shadow-lg text-sm font-semibold text-slate-800 dark:text-white transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                    <Eye size={16} />
                    Click to Preview
                  </div>
                </div>
              </div>

              {/* Info */}
              <div className="p-6">
                <h3 className="font-display font-bold text-xl text-slate-900 dark:text-white mb-2 group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors">
                  {project.title}
                </h3>
                <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed mb-4">
                  {project.description}
                </p>
                <div className="flex items-center justify-between">
                  <div className="flex flex-wrap gap-1.5">
                    {project.tags.slice(0, 3).map((tag) => (
                      <span
                        key={tag}
                        className="px-2.5 py-1 text-xs font-medium rounded-full bg-slate-50 dark:bg-slate-900/50 text-slate-500 dark:text-slate-400 border border-slate-100 dark:border-slate-800"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <a
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="inline-flex items-center gap-1 text-sm font-medium text-primary-600 dark:text-primary-400 hover:text-primary-700 dark:hover:text-primary-300 transition-colors"
                  >
                    Open
                    <ExternalLink size={14} />
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      <ProjectModal
        project={selectedProject}
        isOpen={modalOpen}
        onClose={closeModal}
      />
    </SectionWrapper>
  );
}
