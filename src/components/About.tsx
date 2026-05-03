import { motion } from 'framer-motion';
import { Lightbulb, Heart, Target, Sparkles } from 'lucide-react';
import SectionWrapper from './SectionWrapper';
import SectionTitle from './SectionTitle';

const highlights = [
  {
    icon: Lightbulb,
    title: 'Problem Solver',
    description: 'I love breaking down complex challenges into elegant, simple solutions.',
    color: 'text-amber-500',
    bg: 'bg-amber-50 dark:bg-amber-950/30',
  },
  {
    icon: Sparkles,
    title: 'Creative Thinker',
    description: 'Blending aesthetics with functionality to build memorable experiences.',
    color: 'text-purple-500',
    bg: 'bg-purple-50 dark:bg-purple-950/30',
  },
  {
    icon: Heart,
    title: 'Passionate Learner',
    description: 'Always exploring new technologies and expanding my skill set.',
    color: 'text-rose-500',
    bg: 'bg-rose-50 dark:bg-rose-950/30',
  },
  {
    icon: Target,
    title: 'Goal Oriented',
    description: 'Focused on delivering impactful projects that make a difference.',
    color: 'text-emerald-500',
    bg: 'bg-emerald-50 dark:bg-emerald-950/30',
  },
];

export default function About() {
  return (
    <SectionWrapper id="about" dark>
      <SectionTitle
        title="About Me"
        subtitle="A glimpse into who I am and what drives me"
      />

      <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
        {/* Bio */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="space-y-6"
        >
          <p className="text-lg text-slate-600 dark:text-slate-300 leading-relaxed">
            I'm a dedicated student with a deep passion for web development and 
            digital design. My journey started with curiosity about how websites work, 
            and has evolved into a love for creating immersive digital experiences.
          </p>
          <p className="text-lg text-slate-600 dark:text-slate-300 leading-relaxed">
            When I'm not coding, you'll find me exploring new design trends, 
            participating in hackathons, or contributing to open-source projects. 
            I believe in the power of technology to solve real-world problems.
          </p>

          <div className="pt-4">
            <h3 className="font-display font-semibold text-xl text-slate-900 dark:text-white mb-4">
              My Interests
            </h3>
            <div className="flex flex-wrap gap-2">
              {['Web Development', 'UI/UX Design', 'Open Source',  'Cloud Computing'].map(
                (interest) => (
                  <span
                    key={interest}
                    className="px-4 py-2 rounded-full bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 text-sm font-medium border border-slate-200 dark:border-slate-700 hover:border-primary-300 dark:hover:border-primary-700 hover:text-primary-600 dark:hover:text-primary-400 transition-colors cursor-default"
                  >
                    {interest}
                  </span>
                )
              )}
            </div>
          </div>

          <div className="pt-2">
            <h3 className="font-display font-semibold text-xl text-slate-900 dark:text-white mb-3">
              My Goals
            </h3>
            <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
              I aspire to become a full-stack developer who builds products that 
              people love. My short-term goal is to master modern web frameworks 
              and contribute to impactful open-source projects. Long-term, I want 
              to lead innovative engineering teams.
            </p>
          </div>
        </motion.div>

        {/* Highlights */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="grid sm:grid-cols-2 gap-4"
        >
          {highlights.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group p-6 rounded-2xl bg-white dark:bg-slate-800/50 border border-slate-100 dark:border-slate-800 hover:border-primary-200 dark:hover:border-primary-800 shadow-sm hover:shadow-md transition-all duration-300"
            >
              <div className={`w-12 h-12 rounded-xl ${item.bg} flex items-center justify-center mb-4`}>
                <item.icon className={`w-6 h-6 ${item.color}`} />
              </div>
              <h4 className="font-display font-semibold text-slate-900 dark:text-white mb-2">
                {item.title}
              </h4>
              <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
                {item.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </SectionWrapper>
  );
}
