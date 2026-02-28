import { motion } from "motion/react";

export function Skills() {
  const skills = [
    { name: "React.js", level: 95 },
    { name: "JavaScript (ES6)", level: 90 },
    { name: "HTML5 & CSS3", level: 95 },
    { name: "Tailwind CSS", level: 90 },
    { name: "Bootstrap", level: 85 },
    { name: "API Integration", level: 88 },
    { name: "Git/GitHub", level: 85 },
    { name: "UI/UX Design (Figma)", level: 80 },
  ];

  return (
    <section id="skills" className="bg-[#111111] px-6 py-20 lg:px-20">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="font-['Poppins'] text-4xl lg:text-5xl text-white mb-4">
            Technical Skills
          </h2>
          <p className="font-['Inter'] text-lg text-gray-400 max-w-2xl mx-auto">
            A comprehensive toolkit to build modern, scalable web applications.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {skills.map((skill, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.05 }}
            >
              <div className="flex justify-between mb-2">
                <span className="font-['Inter'] text-white">{skill.name}</span>
                <span className="font-['Inter'] text-[#4169E1]">{skill.level}%</span>
              </div>
              <div className="h-2 bg-gray-800 rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: `${skill.level}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 1, delay: index * 0.05 }}
                  className="h-full bg-gradient-to-r from-[#4169E1] to-[#3559d1] rounded-full"
                />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
