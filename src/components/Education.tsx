import { motion } from 'framer-motion';
import { GraduationCap, Award, Calendar } from 'lucide-react';
import SectionWrapper from './SectionWrapper';
import SectionTitle from './SectionTitle';

const education = [
  {
    school: 'Dr. Hari Singh Gour Central University',
    degree: 'BCA(Bachelor of computer science)',
    years: '2024 – 2027',
    status: 'Current',
    achievements: [
      // 'Dean\'s List – All Semesters',
      'Head of Web Development Club',
      'CGPA: 8.5',
    ],
    focus: ['Data Structures & Algorithms', 'Web Technologies', 'Software Engineering'],
  },
  // {
  //   school: 'Greenfield High School',
  //   degree: 'Higher Secondary – Science Stream',
  //   years: '2020 – 2022',
  //   status: 'Completed',
  //   achievements: [
  //     'Graduated with Distinction',
  //     'Best CS Project Award',
  //     'Science Olympiad – State Level',
  //   ],
  //   focus: ['Mathematics', 'Physics', 'Computer Science'],
  // },
  // {
  //   school: 'Oakwood Secondary School',
  //   degree: 'Secondary Education',
  //   years: '2018 – 2020',
  //   status: 'Completed',
  //   achievements: [
  //     'Top 5% of Class',
  //     'First Prize – School Hackathon',
  //     'Outstanding Student Award',
  //   ],
  //   focus: ['Foundations in STEM', 'Introduction to Programming'],
  // },
];

export default function Education() {
  return (
    <SectionWrapper id="education">
      <SectionTitle
        title="Education"
        subtitle="My academic journey and milestones"
      />

      <div className="relative">
        {/* Timeline line */}
        <div className="absolute left-4 md:left-1/2 md:-translate-x-px top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary-400 via-accent-400 to-primary-400 opacity-20" />

        <div className="space-y-12">
          {education.map((edu, index) => (
            <motion.div
              key={edu.school}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              className={`relative flex flex-col md:flex-row items-start gap-8 ${
                index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
              }`}
            >
              {/* Timeline dot */}
              <div className="absolute left-4 md:left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-gradient-to-br from-primary-500 to-accent-500 border-4 border-white dark:border-slate-950 shadow-md z-10 mt-8" />

              {/* Card */}
              <div className={`flex-1 ml-12 md:ml-0 ${index % 2 === 0 ? 'md:pr-12' : 'md:pl-12'}`}>
                <div className="group p-6 md:p-8 rounded-2xl bg-white dark:bg-slate-800/50 border border-slate-100 dark:border-slate-800 hover:border-primary-200 dark:hover:border-primary-800 shadow-sm hover:shadow-lg transition-all duration-300">
                  <div className="flex items-start justify-between gap-4 flex-wrap mb-4">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <GraduationCap className="w-5 h-5 text-primary-500" />
                        <span className={`text-xs font-semibold px-2.5 py-0.5 rounded-full ${
                          edu.status === 'Current'
                            ? 'bg-green-50 dark:bg-green-950/30 text-green-600 dark:text-green-400'
                            : 'bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400'
                        }`}>
                          {edu.status}
                        </span>
                      </div>
                      <h3 className="font-display font-bold text-xl text-slate-900 dark:text-white">
                        {edu.school}
                      </h3>
                      <p className="text-primary-600 dark:text-primary-400 font-medium">
                        {edu.degree}
                      </p>
                    </div>
                    <div className="flex items-center gap-1.5 text-sm text-slate-500 dark:text-slate-400">
                      <Calendar size={14} />
                      {edu.years}
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div>
                      <h4 className="text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2 flex items-center gap-1.5">
                        <Award size={14} className="text-amber-500" />
                        Key Achievements
                      </h4>
                      <ul className="space-y-1.5">
                        {edu.achievements.map((a) => (
                          <li key={a} className="text-sm text-slate-500 dark:text-slate-400 flex items-start gap-2">
                            <span className="w-1.5 h-1.5 rounded-full bg-primary-400 mt-1.5 flex-shrink-0" />
                            {a}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="flex flex-wrap gap-2">
                      {edu.focus.map((f) => (
                        <span
                          key={f}
                          className="px-3 py-1 rounded-full bg-slate-50 dark:bg-slate-900/50 text-slate-500 dark:text-slate-400 text-xs font-medium border border-slate-100 dark:border-slate-800"
                        >
                          {f}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Spacer for the other side */}
              <div className="hidden md:block flex-1" />
            </motion.div>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}
