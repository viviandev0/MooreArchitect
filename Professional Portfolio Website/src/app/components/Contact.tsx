import { motion } from "motion/react";
import { Mail, Github, Linkedin, MessageCircle } from "lucide-react";

export function Contact() {
  const contacts = [
    {
      icon: Mail,
      label: "Email",
      value: "your.email@example.com",
      href: "mailto:your.email@example.com",
    },
    {
      icon: Github,
      label: "GitHub",
      value: "github.com/yourusername",
      href: "https://github.com/yourusername",
    },
    {
      icon: Linkedin,
      label: "LinkedIn",
      value: "linkedin.com/in/yourprofile",
      href: "https://linkedin.com/in/yourprofile",
    },
    {
      icon: MessageCircle,
      label: "WhatsApp",
      value: "+1 (234) 567-8900",
      href: "https://wa.me/1234567890",
    },
  ];

  return (
    <section id="contact" className="bg-white px-6 py-20 lg:px-20">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="font-['Poppins'] text-4xl lg:text-5xl text-[#111111] mb-4">
            Get In Touch
          </h2>
          <p className="font-['Inter'] text-lg text-gray-600 max-w-2xl mx-auto">
            Have a project in mind? Let's discuss how we can work together.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto">
          {contacts.map((contact, index) => (
            <motion.a
              key={index}
              href={contact.href}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group p-6 bg-gray-50 rounded-xl hover:bg-[#4169E1] transition-colors duration-300 text-center"
            >
              <div className="w-14 h-14 bg-[#4169E1] group-hover:bg-white rounded-lg flex items-center justify-center mb-4 mx-auto transition-colors">
                <contact.icon className="w-7 h-7 text-white group-hover:text-[#4169E1] transition-colors" />
              </div>
              <h3 className="font-['Poppins'] text-lg text-[#111111] mb-2 group-hover:text-white transition-colors">
                {contact.label}
              </h3>
              <p className="font-['Inter'] text-sm text-gray-600 group-hover:text-white/90 transition-colors break-words">
                {contact.value}
              </p>
            </motion.a>
          ))}
        </div>

        {/* Footer */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center mt-16 pt-8 border-t border-gray-200"
        >
          <p className="font-['Inter'] text-gray-600">
            © 2026 Frontend Developer Portfolio. Built with React.js & Tailwind CSS.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
