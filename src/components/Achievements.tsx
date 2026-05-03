import { motion } from 'framer-motion';
import { Trophy, Medal, Award, Star, Zap, BookOpen } from 'lucide-react';
import SectionWrapper from './SectionWrapper';
import SectionTitle from './SectionTitle';

const achievements = [
  {
    icon: Trophy,
    category: 'Hackathons',
    items: [
      { title: 'HackTheWeb 2024', detail: '1st Place – Built a real-time collaboration tool' },
      { title: 'CodeJam Regional', detail: 'Finalist – Developed an AI-powered study assistant' },
      { title: 'DevHacks 2023', detail: '2nd Place – Created an accessibility-focused browser extension' },
    ],
    color: 'text-amber-500',
    bg: 'bg-amber-50 dark:bg-amber-950/30',
    border: 'border-amber-200 dark:border-amber-800',
  },
  {
    icon: Medal,
    category: 'Competitions',
    items: [
      { title: 'Web Design Championship', detail: 'Gold Medal – University Level' },
      { title: 'Coding Olympiad', detail: 'Silver Medal – State Level' },
      { title: 'UI/UX Design Sprint', detail: 'Best Design Award' },
    ],
    color: 'text-blue-500',
    bg: 'bg-blue-50 dark:bg-blue-950/30',
    border: 'border-blue-200 dark:border-blue-800',
  },
  {
    icon: Award,
    category: 'Certifications',
    items: [
      { title: 'Meta Front-End Developer', detail: 'Professional Certificate – Coursera' },
      { title: 'JavaScript Algorithms', detail: 'freeCodeCamp Certification' },
      { title: 'Responsive Web Design', detail: 'freeCodeCamp Certification' },
    ],
    color: 'text-emerald-500',
    bg: 'bg-emerald-50 dark:bg-emerald-950/30',
    border: 'border-emerald-200 dark:border-emerald-800',
  },
  {
    icon: Star,
    category: 'Personal Milestones',
    items: [
      { title: '50+ Projects Completed', detail: 'Web apps, landing pages, and tools' },
      { title: 'Open Source Contributor', detail: 'Active contributions to 10+ repositories' },
      { title: '500+ GitHub Commits', detail: 'Consistent coding and learning streak' },
    ],
    color: 'text-purple-500',
    bg: 'bg-purple-50 dark:bg-purple-950/30',
    border: 'border-purple-200 dark:border-purple-800',
  },
];

const stats = [
  { icon: Zap, label: 'Projects Built', value: '50+' },
  { icon: Trophy, label: 'Hackathons Won', value: '5' },
  { icon: BookOpen, label: 'Certifications', value: '8' },
  { icon: Star, label: 'GitHub Stars', value: '200+' },
];

export default function Achievements() {
  return (
    <SectionWrapper id="achievements" dark>
      <SectionTitle
        title="Achievements & Activities"
        subtitle="Milestones and recognitions along the way"
      />

      {/* Stats bar */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12"
      >
        {stats.map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: i * 0.1 }}
            className="text-center p-5 rounded-2xl bg-white dark:bg-slate-800/50 border border-slate-100 dark:border-slate-800"
          >
            <stat.icon className="w-6 h-6 text-primary-500 mx-auto mb-2" />
            <div className="font-display font-bold text-2xl md:text-3xl text-slate-900 dark:text-white gradient-text">
              {stat.value}
            </div>
            <div className="text-sm text-slate-500 dark:text-slate-400 mt-1">
              {stat.label}
            </div>
          </motion.div>
        ))}
      </motion.div>

      <div className="grid md:grid-cols-2 gap-6">
        {achievements.map((ach, index) => (
          <motion.div
            key={ach.category}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
            className={`p-6 md:p-8 rounded-2xl bg-white dark:bg-slate-800/50 border ${ach.border} shadow-sm hover:shadow-md transition-all duration-300`}
          >
            <div className="flex items-center gap-3 mb-5">
              <div className={`w-10 h-10 rounded-xl ${ach.bg} flex items-center justify-center`}>
                <ach.icon className={`w-5 h-5 ${ach.color}`} />
              </div>
              <h3 className="font-display font-bold text-lg text-slate-900 dark:text-white">
                {ach.category}
              </h3>
            </div>
            <div className="space-y-4">
              {ach.items.map((item) => (
                <div key={item.title} className="flex items-start gap-3">
                  <div className={`w-1.5 h-1.5 rounded-full mt-2 flex-shrink-0 ${ach.color.replace('text-', 'bg-')}`} />
                  <div>
                    <h4 className="font-semibold text-sm text-slate-800 dark:text-slate-200">
                      {item.title}
                    </h4>
                    <p className="text-sm text-slate-500 dark:text-slate-400">
                      {item.detail}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </SectionWrapper>
  );
}
