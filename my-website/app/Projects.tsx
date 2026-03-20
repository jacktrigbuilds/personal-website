export default function Projects() {
  const projects = [
    {
      id: 1,
      title: 'Personal Website',
      description: 'A modern, responsive personal website built with Next.js and TypeScript. Features a clean design with dark mode support and optimized performance.',
      technologies: ['Next.js', 'TypeScript', 'Tailwind CSS', 'React'],
      githubUrl: 'https://github.com/yourusername/personal-website',
      liveUrl: 'https://yourwebsite.com',
      status: 'In Development',
      featured: true,
    },
    {
      id: 2,
      title: 'Task Management App',
      description: 'A full-stack task management application with real-time collaboration features. Built with modern web technologies and cloud services.',
      technologies: ['React', 'Node.js', 'MongoDB', 'Socket.io'],
      githubUrl: 'https://github.com/yourusername/task-manager',
      liveUrl: 'https://taskmanager-demo.com',
      status: 'Completed',
      featured: true,
    },
    {
      id: 3,
      title: 'Weather Dashboard',
      description: 'A responsive weather dashboard that displays current conditions and forecasts using multiple weather APIs. Features location-based weather and data visualization.',
      technologies: ['JavaScript', 'HTML5', 'CSS3', 'Chart.js'],
      githubUrl: 'https://github.com/yourusername/weather-dashboard',
      liveUrl: 'https://weather-dashboard-demo.com',
      status: 'Completed',
      featured: false,
    },
    {
      id: 4,
      title: 'E-commerce API',
      description: 'RESTful API for an e-commerce platform with user authentication, product management, and order processing. Includes comprehensive documentation.',
      technologies: ['Node.js', 'Express', 'PostgreSQL', 'JWT'],
      githubUrl: 'https://github.com/yourusername/ecommerce-api',
      liveUrl: null,
      status: 'Completed',
      featured: false,
    },
    {
      id: 5,
      title: 'Portfolio Generator',
      description: 'A tool that generates personalized portfolio websites from JSON data. Uses templates and supports multiple themes.',
      technologies: ['Python', 'Flask', 'Jinja2', 'SQLite'],
      githubUrl: 'https://github.com/yourusername/portfolio-generator',
      liveUrl: null,
      status: 'On Hold',
      featured: false,
    },
    {
      id: 6,
      title: 'Mobile Fitness Tracker',
      description: 'Cross-platform mobile app for tracking workouts and fitness goals. Features offline support and health data integration.',
      technologies: ['React Native', 'Expo', 'Firebase', 'AsyncStorage'],
      githubUrl: 'https://github.com/yourusername/fitness-tracker',
      liveUrl: null,
      status: 'Planning',
      featured: false,
    },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Completed':
        return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300';
      case 'In Development':
        return 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300';
      case 'On Hold':
        return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300';
      case 'Planning':
        return 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-300';
      default:
        return 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-300';
    }
  };

  const featuredProjects = projects.filter(project => project.featured);
  const otherProjects = projects.filter(project => !project.featured);

  return (
    <div className="py-20">
      <div className="max-w-7xl mx-auto px-6">
        {/* Featured Projects */}
        <div className="mb-12">
          <h2 className="text-2xl font-semibold text-cyan-100 mb-6">
            Featured Projects
          </h2>
          <div className="grid md:grid-cols-2 gap-6">
            {featuredProjects.map((project) => (
              <div
                key={project.id}
                className="p-6"
              >
                <div className="bg-slate-900 border border-slate-700 rounded-3xl p-6 shadow-xl dark:shadow-black/40 hover:-translate-y-1 transform transition-transform">

                <div className="flex justify-between items-start mb-4">
                  <h3 className="text-xl font-semibold text-cyan-100">
                    {project.title}
                  </h3>
                  <span className={`px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(project.status)}`}>
                    {project.status}
                  </span>
                </div>

                <p className="text-gray-300 mb-4">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2 mb-4">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-2 py-1 text-xs bg-blue-900 text-blue-300 rounded"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex space-x-3">
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center text-sm bg-gray-900 hover:bg-gray-800 text-white px-3 py-2 rounded transition-colors"
                  >
                    <svg className="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                    </svg>
                    View on GitHub
                  </a>
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center text-sm border border-gray-600 text-gray-300 px-3 py-2 rounded hover:bg-gray-700 transition-colors"
                    >
                      Live Demo
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}
          </div>
        </div>

        {/* Other Projects */}
        <div>
          <h2 className="text-2xl font-semibold text-cyan-100 mb-6">
            Other Projects
          </h2>
          <div className="grid md:grid-cols-3 gap-4">
            {otherProjects.map((project) => (
              <article
                key={project.id}
                className="p-4"
              >
                <div className="bg-slate-900 border border-slate-700 rounded-2xl p-4 shadow-lg dark:shadow-black/30 hover:-translate-y-1 transform transition-transform">
                  <div className="flex justify-between items-start mb-2">
                    <h4 className="text-lg font-medium text-cyan-100">{project.title}</h4>
                    <span className={`px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(project.status)}`}>{project.status}</span>
                  </div>

                  <p className="text-gray-300 text-sm mb-3 line-clamp-3">{project.description}</p>

                  <div className="flex flex-wrap gap-1 mb-3">
                    {project.technologies.slice(0, 3).map((tech) => (
                      <span key={`${project.id}-${tech}`} className="px-2 py-1 text-xs bg-blue-900 text-blue-300 rounded">
                        {tech}
                      </span>
                    ))}
                    {project.technologies.length > 3 && (
                      <span className="px-2 py-1 text-xs bg-gray-700 text-gray-400 rounded">+{project.technologies.length - 3}</span>
                    )}
                  </div>

                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center text-sm text-blue-400 hover:text-blue-300"
                  >
                    GitHub
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
