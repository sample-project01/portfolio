import { motion } from 'framer-motion';
import {
  SiHtml5,
  SiCss,
  SiJavascript,
  SiReact,
  SiTypescript,
  SiNodedotjs,
  SiGit,
  SiTailwindcss,
  SiPython,
  SiFigma,
} from 'react-icons/si';
import { Palette, Brain } from 'lucide-react';
import SectionWrapper from './SectionWrapper';
import SectionTitle from './SectionTitle';

const skills = [
  {
    name: 'HTML5',
    icon: SiHtml5,
    iconColor: 'text-[#E34F26]',
    color: 'from-orange-500 to-amber-500',
    level: 90,
  },
  {
    name: 'CSS3',
    icon: SiCss,
    iconColor: 'text-[#1572B6]',
    color: 'from-blue-500 to-sky-500',
    level: 85,
  },
  {
    name: 'JavaScript',
    icon: SiJavascript,
    iconColor: 'text-[#F7DF1E]',
    color: 'from-yellow-400 to-amber-500',
    level: 80,
  },
  {
    name: 'React',
    icon: SiReact,
    iconColor: 'text-[#61DAFB]',
    color: 'from-cyan-400 to-blue-500',
    level: 75,
  },
  {
    name: 'TypeScript',
    icon: SiTypescript,
    iconColor: 'text-[#3178C6]',
    color: 'from-blue-500 to-indigo-600',
    level: 70,
  },
  {
    name: 'Node.js',
    icon: SiNodedotjs,
    iconColor: 'text-[#5FA04E]',
    color: 'from-green-500 to-emerald-600',
    level: 65,
  },
  {
    name: 'Tailwind CSS',
    icon: SiTailwindcss,
    iconColor: 'text-[#06B6D4]',
    color: 'from-teal-400 to-cyan-600',
    level: 85,
  },
  {
    name: 'Python',
    icon: SiPython,
    iconColor: 'text-[#3776AB]',
    color: 'from-blue-500 to-yellow-500',
    level: 60,
  },
  {
    name: 'Git',
    icon: SiGit,
    iconColor: 'text-[#F05032]',
    color: 'from-orange-500 to-red-600',
    level: 75,
  },
  {
    name: 'Figma',
    icon: SiFigma,
    iconColor: 'text-[#F24E1E]',
    color: 'from-purple-500 to-pink-500',
    level: 70,
  },
  {
    name: 'UI Design',
    icon: Palette,
    iconColor: 'text-pink-500',
    color: 'from-pink-400 to-rose-500',
    level: 80,
  },
  {
    name: 'Problem Solving',
    icon: Brain,
    iconColor: 'text-purple-500',
    color: 'from-violet-500 to-indigo-600',
    level: 85,
  },
];

export default function Skills() {
  return (
    <SectionWrapper id="skills" dark>
      <SectionTitle
        title="Skills & Technologies"
        subtitle="Tools and technologies I work with"
      />

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
        {skills.map((skill, index) => {
          const Icon = skill.icon;
          return (
            <motion.div
              key={skill.name}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              whileHover={{ y: -4, scale: 1.02 }}
              className="group relative p-5 rounded-2xl bg-white dark:bg-slate-800/50 border border-slate-100 dark:border-slate-800 hover:border-primary-200 dark:hover:border-primary-800 shadow-sm hover:shadow-lg transition-all duration-300 text-center cursor-default"
            >
              <div className="w-12 h-12 mx-auto mb-3 rounded-xl flex items-center justify-center bg-slate-50 dark:bg-slate-800/80 group-hover:scale-110 group-hover:bg-slate-100 dark:group-hover:bg-slate-700/60 transition-all duration-300">
                <Icon className={`w-6 h-6 transition-transform duration-300 ${skill.iconColor}`} />
              </div>
              <h3 className="font-medium text-sm text-slate-700 dark:text-slate-300 mb-3">
                {skill.name}
              </h3>
              <div className="w-full h-1.5 bg-slate-100 dark:bg-slate-700 rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: `${skill.level}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 1, delay: index * 0.05 + 0.3, ease: 'easeOut' }}
                  className={`h-full rounded-full bg-gradient-to-r ${skill.color}`}
                />
              </div>
              <span className="text-xs text-slate-400 dark:text-slate-500 mt-1 block">{skill.level}%</span>
            </motion.div>
          );
        })}
      </div>
    </SectionWrapper>
  );
}
