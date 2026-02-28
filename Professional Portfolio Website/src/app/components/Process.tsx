import { motion } from "motion/react";
import { Search, Layout, Code, TestTube, Rocket } from "lucide-react";

export function Process() {
  const steps = [
    {
      icon: Search,
      number: "01",
      title: "Discovery",
      description: "Understanding your goals, target audience, and project requirements.",
    },
    {
      icon: Layout,
      number: "02",
      title: "Wireframing",
      description: "Creating detailed wireframes and prototypes for your approval.",
    },
    {
      icon: Code,
      number: "03",
      title: "Development",
      description: "Building your website with clean, scalable, and maintainable code.",
    },
    {
      icon: TestTube,
      number: "04",
      title: "Testing",
      description: "Rigorous testing across devices and browsers for flawless performance.",
    },
    {
      icon: Rocket,
      number: "05",
      title: "Launch",
      description: "Deploying your website and providing ongoing support as needed.",
    },
  ];

  return (
    <section id="process" className="bg-white px-6 py-20 lg:px-20">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="font-['Poppins'] text-4xl lg:text-5xl text-[#111111] mb-4">
            Development Process
          </h2>
          <p className="font-['Inter'] text-lg text-gray-600 max-w-2xl mx-auto">
            A proven methodology to deliver exceptional results on time.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-6">
          {steps.map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="relative"
            >
              <div className="group p-6 bg-gray-50 rounded-xl hover:bg-[#4169E1] transition-all duration-300 h-full">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 bg-[#4169E1] group-hover:bg-white rounded-lg flex items-center justify-center transition-colors">
                    <step.icon className="w-6 h-6 text-white group-hover:text-[#4169E1] transition-colors" />
                  </div>
                  <span className="font-['Poppins'] text-3xl text-[#4169E1] group-hover:text-white/30 transition-colors">
                    {step.number}
                  </span>
                </div>
                <h3 className="font-['Poppins'] text-lg text-[#111111] mb-2 group-hover:text-white transition-colors">
                  {step.title}
                </h3>
                <p className="font-['Inter'] text-sm text-gray-600 group-hover:text-white/90 transition-colors">
                  {step.description}
                </p>
              </div>
              
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-1/2 -right-3 transform -translate-y-1/2 z-10">
                  <div className="w-6 h-0.5 bg-gray-300"></div>
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
