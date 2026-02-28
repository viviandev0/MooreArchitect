import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

export function Hero() {
  return (
    <section className="min-h-screen bg-[#111111] flex items-center px-6 py-20 lg:px-20">
      <div className="max-w-7xl mx-auto w-full">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-block px-4 py-2 bg-[#4169E1]/10 border border-[#4169E1]/30 rounded-full mb-6">
              <span className="text-[#4169E1] font-['Inter'] text-sm">
                Available for Hire
              </span>
            </div>
            
            <h1 className="font-['Poppins'] text-5xl lg:text-6xl xl:text-7xl text-white mb-6 leading-tight">
              I Build High-Performance Websites That{" "}
              <span className="text-[#4169E1]">Convert</span> and{" "}
              <span className="text-[#4169E1]">Scale</span>
            </h1>
            
            <p className="font-['Inter'] text-lg lg:text-xl text-gray-400 mb-8 leading-relaxed">
              Frontend Developer specializing in React.js and modern UI systems.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href="#contact"
                className="group inline-flex items-center justify-center px-8 py-4 bg-[#4169E1] text-white font-['Inter'] font-medium rounded-lg hover:bg-[#3559d1] transition-colors"
              >
                Hire Me
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </a>
              
              <a
                href="#projects"
                className="inline-flex items-center justify-center px-8 py-4 border border-gray-700 text-white font-['Inter'] font-medium rounded-lg hover:border-[#4169E1] hover:bg-[#4169E1]/5 transition-colors"
              >
                View Projects
              </a>
            </div>
          </motion.div>
          
          {/* Right Content - Photo */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="relative z-10">
              <div className="absolute -inset-4 bg-gradient-to-r from-[#4169E1] to-[#3559d1] rounded-2xl blur-xl opacity-20"></div>
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1752859951149-7d3fc700a7ec?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBzb2Z0d2FyZSUyMGRldmVsb3BlciUyMHBvcnRyYWl0fGVufDF8fHx8MTc3MjI5OTc0NHww&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Professional Developer"
                className="relative rounded-2xl w-full h-auto object-cover shadow-2xl"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
