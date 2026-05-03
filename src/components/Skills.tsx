import { motion } from 'framer-motion';
import SectionWrapper from './SectionWrapper';
import SectionTitle from './SectionTitle';

const skills = [
  {
    name: 'HTML5',
    icon: '🌐',
    color: 'from-orange-400 to-orange-600',
    level: 90,
  },
  {
    name: 'CSS3',
    icon: '🎨',
    color: 'from-blue-400 to-blue-600',
    level: 85,
  },
  {
    name: 'JavaScript',
    icon: '⚡',
    color: 'from-yellow-400 to-yellow-600',
    level: 80,
  },
  {
    name: 'React',
    icon: '⚛️',
    color: 'from-cyan-400 to-cyan-600',
    level: 75,
  },
  {
    name: 'TypeScript',
    icon: '🔷',
    color: 'from-blue-500 to-blue-700',
    level: 70,
  },
  {
    name: 'Node.js',
    icon: '🟢',
    color: 'from-green-400 to-green-600',
    level: 65,
  },
  {
    name: 'UI Design',
    icon: '✏️',
    color: 'from-pink-400 to-pink-600',
    level: 80,
  },
  {
    name: 'Git',
    icon: '📦',
    color: 'from-red-400 to-red-600',
    level: 75,
  },
  {
    name: 'Tailwind CSS',
    icon: '💨',
    color: 'from-teal-400 to-teal-600',
    level: 85,
  },
  {
    name: 'Python',
    icon: '🐍',
    color: 'from-emerald-400 to-emerald-600',
    level: 60,
  },
  {
    name: 'Problem Solving',
    icon: '🧩',
    color: 'from-violet-400 to-violet-600',
    level: 85,
  },
  {
    name: 'Figma',
    icon: '🎯',
    color: 'from-purple-400 to-purple-600',
    level: 70,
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
        {skills.map((skill, index) => (
          <motion.div
            key={skill.name}
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: index * 0.05 }}
            whileHover={{ y: -4, scale: 1.02 }}
            className="group relative p-5 rounded-2xl bg-white dark:bg-slate-800/50 border border-slate-100 dark:border-slate-800 hover:border-primary-200 dark:hover:border-primary-800 shadow-sm hover:shadow-lg transition-all duration-300 text-center cursor-default"
          >
            <div className="text-3xl mb-3">{skill.icon}</div>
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
        ))}
      </div>
    </SectionWrapper>
  );
}
