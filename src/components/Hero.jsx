import { motion } from "framer-motion";

export default function Hero({ darkMode }) {
  return (
    <section
      id="home"
      className={`flex items-center justify-center pt-24 pb-4 transition-all duration-500 ${
        darkMode
          ? "bg-[#071330] text-white"
          : "bg-gray-100 text-gray-900"
      }`}
    >
      <div className="max-w-5xl mx-auto px-6 text-center">

        {/* Name */}
        <motion.h1
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="text-6xl md:text-7xl lg:text-7xl font-extrabold tracking-tight mb-4"
        >
          Suthagar Elumalai
        </motion.h1>

        {/* Role */}
        <motion.h2
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="text-2xl md:text-4xl font-semibold text-cyan-400 mb-2"
        >
          Lead Architect
        </motion.h2>

        <p
          className={`text-lg md:text-xl mb-3 ${
            darkMode ? "text-gray-400" : "text-gray-600"
          }`}
        >
          Enterprise Solution Designer
        </p>

        <p
          className={`text-lg md:text-xl mb-4 ${
            darkMode ? "text-gray-300" : "text-gray-700"
          }`}
        >
          Java • Spring Boot • AWS • Azure • Kafka • Microservices
        </p>

        <div className="w-24 h-1 bg-cyan-400 mx-auto rounded-full mb-5"></div>

        {/* Summary */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className={`max-w-3xl mx-auto text-lg leading-relaxed mb-6 ${
            darkMode ? "text-gray-400" : "text-gray-600"
          }`}
        >
          Lead Architect with 10+ years of experience designing scalable,
          cloud-native and event-driven enterprise solutions across
          Banking, Financial Services, Insurance and CRM domains using
          Java, Spring Boot, AWS, Azure, Kafka and Microservices Architecture.
        </motion.p>

        {/* Buttons */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="flex flex-wrap justify-center gap-5 mb-6"
        >
          <a
            href="#projects"
            className="bg-cyan-500 hover:bg-cyan-600 text-white px-8 py-4 rounded-xl font-semibold transition duration-300"
          >
            View Projects
          </a>

          <a
            href="#contact"
            className={`px-8 py-4 rounded-xl font-semibold transition duration-300 border ${
              darkMode
                ? "border-cyan-500 hover:bg-cyan-500 hover:text-black"
                : "border-cyan-500 hover:bg-cyan-500 hover:text-white"
            }`}
          >
            Contact Me
          </a>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-3 max-w-5xl mx-auto"
        >
          <div
            className={`p-4 rounded-xl shadow-lg border ${
              darkMode
                ? "bg-slate-900/80 border-slate-800"
                : "bg-white border-gray-200"
            }`}
          >
            <h3 className="text-3xl font-bold text-cyan-400">10+</h3>
            <p
              className={`text-sm mt-1 ${
                darkMode ? "text-gray-300" : "text-gray-700"
              }`}
            >
              Years Experience
            </p>
          </div>

          <div
            className={`p-4 rounded-xl shadow-lg border ${
              darkMode
                ? "bg-slate-900/80 border-slate-800"
                : "bg-white border-gray-200"
            }`}
          >
            <h3 className="text-3xl font-bold text-cyan-400">5+</h3>
            <p
              className={`text-sm mt-1 ${
                darkMode ? "text-gray-300" : "text-gray-700"
              }`}
            >
              Companies
            </p>
          </div>

          <div
            className={`p-4 rounded-xl shadow-lg border ${
              darkMode
                ? "bg-slate-900/80 border-slate-800"
                : "bg-white border-gray-200"
            }`}
          >
            <h3 className="text-3xl font-bold text-cyan-400">20+</h3>
            <p
              className={`text-sm mt-1 ${
                darkMode ? "text-gray-300" : "text-gray-700"
              }`}
            >
              Microservices
            </p>
          </div>

          <div
            className={`p-4 rounded-xl shadow-lg border ${
              darkMode
                ? "bg-slate-900/80 border-slate-800"
                : "bg-white border-gray-200"
            }`}
          >
            <h3 className="text-3xl font-bold text-cyan-400">3+</h3>
            <p
              className={`text-sm mt-1 ${
                darkMode ? "text-gray-300" : "text-gray-700"
              }`}
            >
              Enterprise Domains
            </p>
          </div>
        </motion.div>

      </div>
    </section>
  );
}