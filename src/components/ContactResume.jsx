import resumeFile from "../assets/SuthagarElumalai_TechnicalManager.pdf";

export default function ContactResume({ darkMode }) {
  const contactInfo = [
    {
      label: "Email",
      value: "suthagarit@gmail.com",
      href: "mailto:suthagarit@gmail.com",
    },
    {
      label: "Mobile",
      value: "+91 9886511411",
      href: "tel:+919886511411",
    },
    {
      label: "LinkedIn",
      value: "linkedin.com/in/suthagar-elumalai",
      href: "https://www.linkedin.com/in/suthagar-elumalai/",
    },
    {
      label: "Location",
      value: "Chennai, India",
      href: null,
    },
  ];

  const discussions = [
    "Enterprise Architecture & Solution Design",
    "Cloud & Digital Transformation Initiatives",
    "Scalable Microservices & Event-Driven Systems",
    "AI-Powered Enterprise Solutions & Gen AI Adoption",
    "Engineering Leadership & Technology Strategy",
  ];

  return (
    <section
      id="contact"
      className={`scroll-mt-20 py-6 transition-all duration-500 ${
        darkMode ? "bg-[#071330]" : "bg-slate-50"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6">
        {/* Heading */}
        <h2
          className={`text-5xl font-bold text-center mb-1 ${
            darkMode ? "text-white" : "text-gray-900"
          }`}
        >
          Contact & Resume
        </h2>

        <div className="w-32 h-1 bg-cyan-400 mx-auto rounded-full mb-4"></div>

        <div className="grid lg:grid-cols-2 gap-6">
          {/* Left Side */}
          <div
            className={`rounded-3xl p-6 border transition-all duration-300 hover:-translate-y-1 ${
              darkMode
                ? "bg-slate-900/70 border-slate-800"
                : "bg-white border-slate-200"
            }`}
          >
            <h3 className="text-cyan-400 text-3xl font-bold mb-5">
              Let's Connect
            </h3>

            <p
              className={`leading-relaxed text-lg ${
                darkMode ? "text-slate-300" : "text-slate-700"
              }`}
            >
              Passionate about designing scalable enterprise solutions,
              driving cloud modernization, enabling AI adoption, and building
              high-performing engineering teams.
            </p>

            <div className="mt-6">
              <h4 className="text-cyan-400 font-semibold text-xl mb-4">
                Open to discussing:
              </h4>

              <div className="space-y-3">
                {discussions.map((item, index) => (
                  <div
                    key={index}
                    className={`flex items-start ${
                      darkMode ? "text-slate-300" : "text-slate-700"
                    }`}
                  >
                    <span className="text-cyan-400 mr-3">✓</span>
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Side */}
          <div
            className={`rounded-3xl p-6 border transition-all duration-300 hover:-translate-y-1 ${
              darkMode
                ? "bg-slate-900/70 border-slate-800"
                : "bg-white border-slate-200"
            }`}
          >
            <h3 className="text-cyan-400 text-3xl font-bold mb-6">
              Contact Information
            </h3>

            <div className="space-y-5">
              {contactInfo.map((item, index) => (
                <div key={index}>
                  <p
                    className={`text-sm uppercase tracking-wider mb-1 ${
                      darkMode ? "text-slate-400" : "text-slate-500"
                    }`}
                  >
                    {item.label}
                  </p>

                  {item.href ? (
                    <a
                      href={item.href}
                      target={
                        item.label === "LinkedIn" ? "_blank" : undefined
                      }
                      rel={
                        item.label === "LinkedIn"
                          ? "noopener noreferrer"
                          : undefined
                      }
                      className="text-cyan-400 hover:text-cyan-300 transition-colors text-lg break-all"
                    >
                      {item.value}
                    </a>
                  ) : (
                    <p
                      className={`text-lg ${
                        darkMode ? "text-slate-300" : "text-slate-700"
                      }`}
                    >
                      {item.value}
                    </p>
                  )}
                </div>
              ))}
            </div>

            <div className="mt-8">
              <a
                href={resumeFile}
                download
                className="inline-flex items-center justify-center px-8 py-4 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-black font-semibold transition-all duration-300 hover:scale-105"
              >
                Download Resume
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}