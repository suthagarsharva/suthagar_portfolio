export default function Projects({ darkMode }) {
  const projects = [
    {
      title: "CRM Party Management Platform",
      role: "Lead Architect",
      challenge:
        "Unified customer and party management across multiple CRM ecosystems while ensuring real-time synchronization, scalability, and secure integration.",

      contributions: [
        "Designed CRM Party Management Microservice architecture for enterprise-scale CRM platforms.",
        "Implemented Salesforce CDC event-driven integration for real-time customer data synchronization.",
        "Built secure communication channels through Azure API Gateway with token-based authentication.",
        "Designed scalable command, reply, and event-processing workflows using microservices architecture.",
      ],

      impact:
        "Enabled real-time CRM synchronization, improved maintainability, and established a scalable integration framework for future CRM expansion.",

      tech: [
        "Java",
        "Spring Boot",
        "Microservices",
        "Salesforce",
        "Azure API Gateway",
        "Kafka",
        "REST APIs",
        "Event Driven Architecture",
      ],
    },

    {
      title: "Payments & Transaction Tracking Platform",
      role: "Senior Technology Associate",

      challenge:
        "Support RBI compliance mandates while improving transaction visibility, operational monitoring, and payment processing reliability for global banking institutions.",

      contributions: [
        "Developed payment tracking solutions for banking and financial services platforms.",
        "Implemented monitoring and operational controls to improve transaction traceability.",
        "Enhanced security and compliance capabilities aligned with RBI mandates.",
        "Optimized payment-processing workflows to improve reliability and operational efficiency.",
      ],

      impact:
        "Improved compliance readiness, enhanced transaction visibility, and strengthened payment-processing reliability across enterprise banking systems.",

      tech: [
        "Java",
        "Spring Boot",
        "Kafka",
        "AWS",
        "Microservices",
        "REST APIs",
        "Oracle",
        "Monitoring",
      ],
    },

    {
      title: "Secure Software Delivery Platform",
      role: "Software Development Engineer II",

      challenge:
        "Accelerate software delivery while maintaining enterprise-grade security standards and reducing application vulnerabilities.",

      contributions: [
        "Led the Deliver Secure Software Faster initiative for enterprise financial applications.",
        "Integrated HP Fortify security scanning into development workflows.",
        "Identified and mitigated vulnerabilities early in the SDLC.",
        "Improved secure release governance and software quality processes.",
      ],

      impact:
        "Reduced security risks, improved development efficiency, and enabled faster secure application delivery.",

      tech: [
        "Java",
        "Spring Boot",
        "Fortify",
        "Jenkins",
        "CI/CD",
        "Docker",
        "Application Security",
        "DevSecOps",
      ],
    },
  ];

  return (
    <section
      id="projects"
      className={`scroll-mt-20 py-10 transition-all duration-500 ${
        darkMode ? "bg-[#071330]" : "bg-slate-50"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6">
        <h2
          className={`text-5xl font-bold text-center mb-2 ${
            darkMode ? "text-white" : "text-gray-900"
          }`}
        >
          Projects
        </h2>

        <div className="w-32 h-1 bg-cyan-400 mx-auto rounded-full mb-10"></div>

        <div className="grid gap-8">
          {projects.map((project, index) => (
            <div
              key={index}
              className={`rounded-3xl p-8 border transition-all duration-300 hover:-translate-y-1 hover:shadow-xl ${
                darkMode
                  ? "bg-slate-900/70 border-slate-800 hover:border-cyan-500/40"
                  : "bg-white border-slate-200 hover:border-cyan-400"
              }`}
            >
              {/* Header */}
              <div className="flex flex-col lg:flex-row lg:justify-between lg:items-start">
                <div>
                  <h3
                    className={`text-3xl font-bold ${
                      darkMode ? "text-white" : "text-gray-900"
                    }`}
                  >
                    {project.title}
                  </h3>

                  <p className="mt-2 text-cyan-400 font-semibold text-lg">
                    {project.role}
                  </p>

                  <p
                    className={`mt-2 text-sm font-medium ${
                      darkMode ? "text-slate-400" : "text-slate-600"
                    }`}
                  >
                    {project.tech.slice(0, 5).join(" • ")}
                  </p>
                </div>
              </div>

              {/* Business Challenge */}
              <div className="mt-6">
                <h4 className="text-cyan-400 font-semibold mb-2">
                  Business Challenge
                </h4>

                <p
                  className={`leading-relaxed ${
                    darkMode ? "text-slate-300" : "text-slate-700"
                  }`}
                >
                  {project.challenge}
                </p>
              </div>

              {/* Contributions */}
              <div className="mt-6">
                <h4 className="text-cyan-400 font-semibold mb-3">
                  Key Contributions
                </h4>

                <ul className="space-y-2">
                  {project.contributions.map((item, idx) => (
                    <li
                      key={idx}
                      className={`flex items-start ${
                        darkMode ? "text-slate-300" : "text-slate-700"
                      }`}
                    >
                      <span className="text-cyan-400 mr-3 mt-1">▹</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Impact */}
              <div className="mt-6">
                <h4 className="text-cyan-400 font-semibold mb-2">
                  Business Impact
                </h4>

                <p
                  className={`leading-relaxed ${
                    darkMode ? "text-slate-300" : "text-slate-700"
                  }`}
                >
                  {project.impact}
                </p>
              </div>

              {/* Tech Stack */}
              <div className="flex flex-wrap gap-3 mt-8">
                {project.tech.map((tech, idx) => (
                  <span
                    key={idx}
                    className={`px-3 py-1 rounded-full text-sm font-medium ${
                      darkMode
                        ? "bg-cyan-500/10 text-cyan-300 border border-cyan-500/20"
                        : "bg-cyan-50 text-cyan-700 border border-cyan-200"
                    }`}
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}