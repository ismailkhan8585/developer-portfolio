import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { Briefcase, GraduationCap } from 'lucide-react';

export default function Experience() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const experiences = [
   {
  type: 'work',
  title: 'Junior Frontend Developer (React / React Native)',
  company: 'TechCreator',
  period: '2023 - Present',
  description: 'Working on building and maintaining modern web and mobile applications using React.js and React Native. Focused on creating responsive UI, integrating REST APIs, and improving user experience through clean and reusable components.',
  achievements: [
    'Developed multiple real-world projects using React and React Native',
    'Integrated REST APIs for dynamic data handling',
    'Improved UI consistency and responsiveness across devices',
    'Worked with modern libraries like React Navigation and Axios'
  ]
},
{
  type: 'work',
  title: 'React & React Native Developer (Projects & Freelance)',
  company: 'Self-Directed / Practice Projects',
  period: '2022 - 2023',
  description: 'Built several practice and portfolio projects to strengthen skills in frontend and mobile app development. Learned best practices in component-based architecture, state management, and API integration.',
  achievements: [
    'Built a Movie App using React Native with real-time API data',
    'Created a full-stack Todo App using React, Node.js, and MongoDB',
    'Implemented navigation, authentication flow, and local storage',
    'Improved debugging and problem-solving skills through hands-on development'
  ]
},
{
  type: 'work',
  title: 'Frontend Developer (Learning & Training Phase)',
  company: 'Self-Learning',
  period: '2021 - 2022',
  description: 'Focused on learning core frontend technologies and building a strong foundation in web development. Practiced by creating small projects and UI components.',
  achievements: [
    'Learned JavaScript fundamentals and ES6 concepts',
    'Built responsive UIs using HTML, CSS, and Tailwind CSS',
    'Practiced React basics including hooks, props, and state',
    'Gained experience using Git and GitHub for version control'
  ]
}
,
    {
      type: 'education',
      title: 'Bachelor of Computer Science',
      company: 'Abdul Wali Khan University Mardan',
      period: '2020 - 2025',
      description: 'Studied computer science with focus on web technologies and software engineering.',
      achievements: [
        'GPA: 3.8/4.0',
        'Dean\'s List',
        'Capstone project award'
      ]
    }
  ];

  return (
    <section id="experience" className="py-20 bg-gradient-to-br from-gray-50 to-blue-50 dark:from-gray-800 dark:to-gray-900">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 dark:text-white mb-4">
            Experience & Education
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-blue-600 to-cyan-500 mx-auto rounded-full"></div>
          <p className="mt-6 text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            My professional journey and academic background
          </p>
        </motion.div>

        <div className="relative">
          <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-blue-600 to-cyan-500"></div>

          {experiences.map((exp, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className={`relative mb-12 ${
                index % 2 === 0 ? 'md:pr-1/2' : 'md:pl-1/2 md:ml-auto'
              }`}
            >
              <div className={`flex ${index % 2 === 0 ? '' : 'md:flex-row-reverse'} items-center`}>
                <div className="flex-1">
                  <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-xl border border-gray-200 dark:border-gray-700 ml-16 md:ml-0 md:mr-8 md:ml-8">
                    <div className="flex items-start gap-4 mb-3">
                      <div className={`p-2 rounded-lg ${
                        exp.type === 'work'
                          ? 'bg-blue-100 dark:bg-blue-900/30'
                          : 'bg-cyan-100 dark:bg-cyan-900/30'
                      }`}>
                        {exp.type === 'work' ? (
                          <Briefcase className="text-blue-600 dark:text-blue-400" size={20} />
                        ) : (
                          <GraduationCap className="text-cyan-600 dark:text-cyan-400" size={20} />
                        )}
                      </div>
                      <div className="flex-1">
                        <h3 className="text-xl font-bold text-gray-900 dark:text-white">
                          {exp.title}
                        </h3>
                        <p className="text-blue-600 dark:text-cyan-400 font-medium">
                          {exp.company}
                        </p>
                        <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                          {exp.period}
                        </p>
                      </div>
                    </div>
                    <p className="text-gray-600 dark:text-gray-300 mb-3">
                      {exp.description}
                    </p>
                    <ul className="space-y-1">
                      {exp.achievements.map((achievement, i) => (
                        <li
                          key={i}
                          className="text-sm text-gray-600 dark:text-gray-400 flex items-start"
                        >
                          <span className="text-blue-600 dark:text-cyan-400 mr-2">•</span>
                          {achievement}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="absolute left-8 md:left-1/2 transform -translate-x-1/2 w-4 h-4 rounded-full bg-gradient-to-r from-blue-600 to-cyan-500 border-4 border-white dark:border-gray-900"></div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
