export default function About({ darkMode }) {
  return (
    <section
      id="about"
      className={`min-h-screen flex items-center transition-all duration-500 ${
        darkMode ? "bg-[#071330]" : "bg-slate-50"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 w-full">

        {/* Section Heading */}
        <h2
          className={`text-4xl font-bold text-center mb-3 ${
            darkMode ? "text-white" : "text-gray-900"
          }`}
        >
          About Me
        </h2>

        <div className="w-20 h-1 bg-cyan-400 mx-auto rounded-full mb-8"></div>

        <div className="grid md:grid-cols-2 gap-6 items-center">

          {/* Left Side */}
          <div
            className={`p-6 rounded-2xl shadow-lg border ${
              darkMode
                ? "bg-slate-900/80 border-slate-800"
                : "bg-white border-gray-200"
            }`}
          >
            <h3 className="text-xl font-bold text-cyan-400 mb-4">
              Lead Architect & Technology Leader
            </h3>

            <p
              className={`leading-7 text-base ${
                darkMode ? "text-slate-300" : "text-slate-700"
              }`}
            >
              Results-driven Lead Architect with 10+ years of experience
              designing and delivering enterprise-scale applications using
              Java, Spring Boot, Microservices, Kafka, AWS and Azure.
            </p>

            <p
              className={`mt-4 leading-7 text-base ${
                darkMode ? "text-slate-300" : "text-slate-700"
              }`}
            >
              Proven expertise in solution architecture, cloud-native
              modernization, event-driven systems and digital
              transformation initiatives across Banking, Financial
              Services, Insurance and CRM domains.
            </p>

            <p
              className={`mt-4 leading-7 text-base ${
                darkMode ? "text-slate-300" : "text-slate-700"
              }`}
            >
              Strong track record of leading engineering teams,
              establishing architecture standards and delivering
              mission-critical enterprise solutions.
            </p>
          </div>

          {/* Right Side Stats */}
          <div className="grid grid-cols-2 gap-4">

            <div
              className={`p-5 rounded-xl text-center shadow-lg border ${
                darkMode
                  ? "bg-slate-900/80 border-slate-800"
                  : "bg-white border-gray-200"
              }`}
            >
              <h3 className="text-3xl font-bold text-cyan-400">10+</h3>
              <p
                className={`mt-2 ${
                  darkMode ? "text-slate-300" : "text-slate-700"
                }`}
              >
                Years Experience
              </p>
            </div>

            <div
              className={`p-5 rounded-xl text-center shadow-lg border ${
                darkMode
                  ? "bg-slate-900/80 border-slate-800"
                  : "bg-white border-gray-200"
              }`}
            >
              <h3 className="text-3xl font-bold text-cyan-400">20+</h3>
              <p
                className={`mt-2 ${
                  darkMode ? "text-slate-300" : "text-slate-700"
                }`}
              >
                Microservices
              </p>
            </div>

            <div
              className={`p-5 rounded-xl text-center shadow-lg border ${
                darkMode
                  ? "bg-slate-900/80 border-slate-800"
                  : "bg-white border-gray-200"
              }`}
            >
              <h3 className="text-3xl font-bold text-cyan-400">5+</h3>
              <p
                className={`mt-2 ${
                  darkMode ? "text-slate-300" : "text-slate-700"
                }`}
              >
                Organizations
              </p>
            </div>

            <div
              className={`p-5 rounded-xl text-center shadow-lg border ${
                darkMode
                  ? "bg-slate-900/80 border-slate-800"
                  : "bg-white border-gray-200"
              }`}
            >
              <h3 className="text-3xl font-bold text-cyan-400">3+</h3>
              <p
                className={`mt-2 ${
                  darkMode ? "text-slate-300" : "text-slate-700"
                }`}
              >
                Enterprise Domains
              </p>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}