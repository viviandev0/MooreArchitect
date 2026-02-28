import { motion } from "motion/react";
import { Globe, ShoppingCart, Church, FileText, Palette } from "lucide-react";

export function Services() {
  const services = [
    {
      icon: Globe,
      title: "Business Websites",
      description: "Professional corporate websites that establish credibility and drive conversions.",
    },
    {
      icon: ShoppingCart,
      title: "E-Commerce Platforms",
      description: "Scalable online stores with seamless checkout and inventory management.",
    },
    {
      icon: Church,
      title: "Church & Ministry Websites",
      description: "Engaging platforms for worship communities with event and content management.",
    },
    {
      icon: FileText,
      title: "Blog Platforms",
      description: "SEO-optimized content platforms with intuitive CMS and social integration.",
    },
    {
      icon: Palette,
      title: "UI-Focused Web Interfaces",
      description: "Custom web applications with pixel-perfect design and smooth interactions.",
    },
  ];

  return (
    <section id="services" className="bg-[#111111] px-6 py-20 lg:px-20">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="font-['Poppins'] text-4xl lg:text-5xl text-white mb-4">
            Services I Offer
          </h2>
          <p className="font-['Inter'] text-lg text-gray-400 max-w-2xl mx-auto">
            Tailored solutions to meet your unique business needs.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group p-6 bg-[#1a1a1a] rounded-xl border border-gray-800 hover:border-[#4169E1] hover:bg-[#4169E1]/5 transition-all duration-300"
            >
              <div className="w-14 h-14 bg-[#4169E1]/10 rounded-lg flex items-center justify-center mb-4 group-hover:bg-[#4169E1] transition-colors">
                <service.icon className="w-7 h-7 text-[#4169E1] group-hover:text-white transition-colors" />
              </div>
              <h3 className="font-['Poppins'] text-xl text-white mb-2">
                {service.title}
              </h3>
              <p className="font-['Inter'] text-gray-400">
                {service.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
