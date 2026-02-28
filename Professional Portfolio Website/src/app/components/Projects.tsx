import { motion } from "motion/react";
import { ExternalLink } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

export function Projects() {
  const projects = [
    {
      title: "Mixtar",
      category: "E-commerce Platform",
      description: "A modern e-commerce platform with seamless shopping experience, real-time inventory, and secure payment integration. Increased conversion rate by 35%.",
      image: "https://images.unsplash.com/photo-1703206848101-e0b15d418ddd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBlY29tbWVyY2UlMjB3ZWJzaXRlJTIwc2hvcHBpbmd8ZW58MXx8fHwxNzcyMTkwNjU4fDA&ixlib=rb-4.1.0&q=80&w=1080",
      tech: ["React.js", "Tailwind CSS", "API Integration", "Responsive Design"],
    },
    {
      title: "Campus Church Website",
      category: "Ministry Platform",
      description: "Engaging church website featuring event management, sermon streaming, and community features. Enhanced member engagement by 50%.",
      image: "https://images.unsplash.com/photo-1645928103165-069bb1833813?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaHVyY2glMjBidWlsZGluZyUyMHdvcnNoaXB8ZW58MXx8fHwxNzcyMjk5NzQ1fDA&ixlib=rb-4.1.0&q=80&w=1080",
      tech: ["React.js", "Bootstrap", "Video Integration", "Mobile-First"],
    },
    {
      title: "Amaka's Blog",
      category: "Content Platform",
      description: "Clean, minimal blog platform with intuitive CMS, SEO optimization, and social integration. Achieved 60% faster page load times.",
      image: "https://images.unsplash.com/photo-1542727365-19732a80dcfd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtaW5pbWFsaXN0JTIwYmxvZyUyMHdyaXRpbmd8ZW58MXx8fHwxNzcyMjk5NzQ1fDA&ixlib=rb-4.1.0&q=80&w=1080",
      tech: ["React.js", "Tailwind CSS", "SEO", "Performance Optimization"],
    },
  ];

  return (
    <section id="projects" className="bg-white px-6 py-20 lg:px-20">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="font-['Poppins'] text-4xl lg:text-5xl text-[#111111] mb-4">
            Featured Projects
          </h2>
          <p className="font-['Inter'] text-lg text-gray-600 max-w-2xl mx-auto">
            Real-world solutions delivering measurable business impact.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group bg-white rounded-xl overflow-hidden border border-gray-200 hover:border-[#4169E1] hover:shadow-xl transition-all duration-300"
            >
              <div className="relative overflow-hidden h-56">
                <ImageWithFallback
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#111111]/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center pb-6">
                  <button className="flex items-center gap-2 px-4 py-2 bg-[#4169E1] text-white rounded-lg font-['Inter'] text-sm">
                    View Details
                    <ExternalLink className="w-4 h-4" />
                  </button>
                </div>
              </div>
              
              <div className="p-6">
                <div className="text-[#4169E1] font-['Inter'] text-sm mb-2">
                  {project.category}
                </div>
                <h3 className="font-['Poppins'] text-2xl text-[#111111] mb-3">
                  {project.title}
                </h3>
                <p className="font-['Inter'] text-gray-600 mb-4 leading-relaxed">
                  {project.description}
                </p>
                
                <div className="flex flex-wrap gap-2">
                  {project.tech.map((tech, techIndex) => (
                    <span
                      key={techIndex}
                      className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full font-['Inter'] text-sm"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
