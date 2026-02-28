import { motion } from "motion/react";
import { Target, Palette, Code2 } from "lucide-react";

export function About() {
  const features = [
    {
      icon: Target,
      title: "Business-First Development",
      description: "I build solutions that drive results, not just beautiful interfaces.",
    },
    {
      icon: Palette,
      title: "UI + Functionality Balance",
      description: "Seamless user experiences backed by solid, scalable code.",
    },
    {
      icon: Code2,
      title: "Modern Tech Stack",
      description: "React.js, Tailwind CSS, and latest web technologies for optimal performance.",
    },
  ];

  return (
    <section id="about" className="bg-white px-6 py-20 lg:px-20">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="font-['Poppins'] text-4xl lg:text-5xl text-[#111111] mb-4">
            About Me
          </h2>
          <p className="font-['Inter'] text-lg text-gray-600 max-w-2xl mx-auto">
            I'm a Frontend Developer with a passion for creating exceptional web experiences 
            that combine stunning design with powerful functionality.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group p-8 bg-gray-50 rounded-xl hover:bg-[#4169E1] transition-colors duration-300"
            >
              <feature.icon className="w-12 h-12 text-[#4169E1] mb-4 group-hover:text-white transition-colors" />
              <h3 className="font-['Poppins'] text-xl text-[#111111] mb-3 group-hover:text-white transition-colors">
                {feature.title}
              </h3>
              <p className="font-['Inter'] text-gray-600 group-hover:text-white/90 transition-colors">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
