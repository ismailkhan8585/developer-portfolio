import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useState } from "react";
import { ExternalLink, Github, X } from "lucide-react";
import CleaningMaster from "../assests/images/CleaningMaster.png";
import techreator from "../assests/images/techreator.png";
import TaxiRapport from "../assests/images/TaxiRapport.jpg";
import Movie from "../assests/images/Movie-App.webp";
import Aipocket from "../assests/images/AI-pocket.png";
interface Project {
  id: number;
  title: string;
  description: string;
  longDescription: string;
  image: string;
  tech: string[];
  liveUrl: string;
  githubUrl: string;
}

export default function Projects() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const projects: Project[] = [
    {
      id: 1,
      title: "CleaningMastersLondon",
      description: "Full-stack CleaningMastersLondon",
      longDescription:
        "A service-booking web application built with Next.js, Node.js, TypeScript, and Tailwind CSS, enabling users to book and manage professional cleaning services with a fast, responsive, and user-friendly interface",
      image: CleaningMaster,
      tech: ["React", "Node.js", "MongoDB", "Stripe", "Tailwind CSS"],
      liveUrl: "https://cleaning-masters-london.vercel.app/",
      githubUrl: "https://github.com/ismailkhan8585/CleaningMastersLondon",
    },
    {
      id: 2,
      title: "TechCreator",
      description: "Software Development & Digital Growth Platform",
      longDescription:
        "TechCreator is a full-featured software development and digital growth platform designed to help businesses build powerful online presences. Built with modern web technologies, the platform showcases TechCreator’s services in custom software solutions, web and mobile application development, UX/UI design, and digital marketing strategies. The site delivers a clear, responsive, and professional experience that communicates the company’s capabilities to potential clients and leads, emphasizing intuitive navigation and compelling service presentation.",
      image: techreator,
      tech: ["Next.js", "React", "Tailwind CSS", "Node.js", "SEO"],
      liveUrl: "https://www.techcreator.co/",
      githubUrl: "https://github.com/ismailkhan8585/TechCreator",
    },
    {
      id: 3,
      title: "Movie-App",
      description: "React Native Movie Discovery Application",
      longDescription:
        "A cross-platform movie discovery mobile application developed using React Native that enables users to browse trending and popular movies, view detailed movie information, explore cast profiles, and discover similar movies in real time. The app focuses on clean UI design, smooth navigation, and performance, delivering a seamless experience on Android devices. It integrates external movie REST APIs to fetch up-to-date data and uses optimized components for fast rendering and intuitive user interaction.",
      image: Movie,
      tech: ["React Native", "javascripit", "NativeWind"],
      liveUrl: "https://github.com/ismailkhan8585/Movie-App/releases",
      githubUrl: "https://github.com/ismailkhan8585/Movie-App",
    },
    {
      id: 4,
      title: "TaxiRapport",
      description: "React Native Taxi Activity & Trip Reporting App",
      longDescription:
        "TaxiRapport is a mobile application built with React Native to help taxi drivers track daily trips, driving activity, and earnings in a structured and efficient way. The app allows users to log trips, monitor performance summaries, and review historical driving data through a clean and user-friendly interface. It focuses on reliability, smooth navigation, and real-time data management to support drivers in managing their work more effectively.",
      image: TaxiRapport,
      tech: ["React Native", "CLI", "Firebase", "Redux"],
      liveUrl: "https://apps.apple.com/pk/app/taxirapport/id6742173529",
      githubUrl: "https://github.com/ismailkhan8585/TaxiRapport-ReactNative",
    },
    {
      id: 5,
      title: "AI Pocket Agent",
      description:
        "An AI-powered mobile assistant with secure authentication and smart features",
      longDescription:
        "AI Pocket Agent is a full-stack AI-powered mobile application built with React Native and Expo. It provides a seamless conversational AI experience with secure user authentication using Expo Clerk. The app is designed with a modern, responsive UI and focuses on performance, scalability, and real-world usability. It integrates AI capabilities to assist users in daily tasks through a clean and intuitive interface.",
      image: Aipocket,
      tech: [
        "React Native",
        "Expo",
        "Expo Router",
        "Expo Clerk",
        "AI APIs",
        "Firebase",
        "Tailwind / NativeWind",
      ],
      liveUrl: "https://github.com/ismailkhan8585/AI-Pocket-Agent-React-Native/releases/tag/v1.0.0",
      githubUrl: "https://github.com/ismailkhan8585/AI-Pocket-Agent-React-Native",
    },
    {
      id: 6,
      title: "AI Chat Application",
      description: "Real-time chat app with AI-powered responses",
      longDescription:
        "An intelligent chat application with AI-powered responses and real-time messaging. Features include group chats, file sharing, emoji reactions, and smart reply suggestions. Built with React, WebSocket, and OpenAI API.",
      image:
        "https://images.pexels.com/photos/8386440/pexels-photo-8386440.jpeg?auto=compress&cs=tinysrgb&w=800",
      tech: ["React", "WebSocket", "OpenAI", "Node.js"],
      liveUrl: "https://demo.example.com",
      githubUrl: "https://github.com",
    },
  ];

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 },
  };

  return (
    <>
      <section id="projects" className="py-20 bg-white dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            ref={ref}
            initial={{ opacity: 0, y: 50 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 dark:text-white mb-4">
              Featured Projects
            </h2>
            <div className="w-20 h-1 bg-gradient-to-r from-blue-600 to-cyan-500 mx-auto rounded-full"></div>
            <p className="mt-6 text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
              A showcase of my recent work and personal projects
            </p>
          </motion.div>

          <motion.div
            variants={container}
            initial="hidden"
            animate={isInView ? "show" : "hidden"}
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {projects.map((project) => (
              <motion.div
                key={project.id}
                variants={item}
                whileHover={{ y: -10 }}
                className="group bg-white dark:bg-gray-800 rounded-2xl overflow-hidden shadow-lg border border-gray-200 dark:border-gray-700 cursor-pointer"
                onClick={() => setSelectedProject(project)}
              >
                <div className="relative overflow-hidden h-48">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center pb-4">
                    <span className="text-white font-medium">
                      Click to view details
                    </span>
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
                    {project.title}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400 mb-4 line-clamp-2">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.tech.slice(0, 3).map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1 bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 rounded-full text-xs font-medium"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                  <div className="flex gap-4">
                    <a
                      href={project.liveUrl}
                      onClick={(e) => e.stopPropagation()}
                      className="flex items-center gap-1 text-blue-600 dark:text-cyan-400 hover:underline text-sm font-medium"
                    >
                      <ExternalLink size={16} />
                      Live Demo
                    </a>
                    <a
                      href={project.githubUrl}
                      onClick={(e) => e.stopPropagation()}
                      className="flex items-center gap-1 text-gray-600 dark:text-gray-400 hover:underline text-sm font-medium"
                    >
                      <Github size={16} />
                      Code
                    </a>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {selectedProject && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          onClick={() => setSelectedProject(null)}
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            className="bg-white dark:bg-gray-800 rounded-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative h-64">
              <img
                src={selectedProject.image}
                alt={selectedProject.title}
                className="w-full h-full object-cover"
              />
              <button
                onClick={() => setSelectedProject(null)}
                className="absolute top-4 right-4 p-2 bg-white/90 dark:bg-gray-900/90 rounded-full hover:bg-white dark:hover:bg-gray-900 transition-colors"
              >
                <X size={24} />
              </button>
            </div>
            <div className="p-8">
              <h3 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
                {selectedProject.title}
              </h3>
              <p className="text-gray-600 dark:text-gray-400 mb-6 leading-relaxed">
                {selectedProject.longDescription}
              </p>
              <div className="mb-6">
                <h4 className="text-sm font-semibold text-gray-900 dark:text-white mb-3">
                  Technologies Used
                </h4>
                <div className="flex flex-wrap gap-2">
                  {selectedProject.tech.map((tech) => (
                    <span
                      key={tech}
                      className="px-4 py-2 bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 rounded-lg text-sm font-medium"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
              <div className="flex gap-4">
                <a
                  href={selectedProject.liveUrl}
                  className="flex-1 py-3 px-6 bg-gradient-to-r from-blue-600 to-cyan-500 text-white rounded-xl font-medium hover:shadow-lg hover:shadow-blue-500/50 transition-all duration-300 flex items-center justify-center gap-2"
                >
                  <ExternalLink size={20} />
                  View Live Demo
                </a>
                <a
                  href={selectedProject.githubUrl}
                  className="flex-1 py-3 px-6 bg-gray-200 dark:bg-gray-700 text-gray-900 dark:text-white rounded-xl font-medium hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors duration-300 flex items-center justify-center gap-2"
                >
                  <Github size={20} />
                  View Code
                </a>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </>
  );
}
