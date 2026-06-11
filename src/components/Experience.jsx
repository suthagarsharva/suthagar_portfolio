export default function Experience({ darkMode }) {
  const experiences = [
    {
      company: "Publicis Sapient",
      role: "Senior Technology Associate L2 / Lead Architect",
      duration: "Feb 2023 - Present",
      domain: "Banking • Payments • Digital Transformation",
      highlights: [
        "Designed and implemented scalable, fault-tolerant architecture using AWS Serverless technologies (Lambda, API Gateway, SQS, DynamoDB, CloudWatch), reducing infrastructure management overhead by 40%.",
        "Led microservices modernization initiatives that improved scalability, fault tolerance, and reduced application latency by 40%.",
        "Established architecture and design best practices, built reusable business components, and improved code maintainability and reusability by 60%.",
        "Integrated secure payment gateway solutions (PayHub), improving transaction success rates by 20% while reducing payment latency.",
      ],
      tech: [
        "Java",
        "Spring Boot",
        "AWS",
        "Serverless",
        "Kafka",
        "MongoDB",
        "Generative AI",
        "Microservices",
      ],
    },
    {
      company: "Synechron",
      role: "Senior Technology Associate",
      duration: "Mar 2021 - Feb 2023",
      domain: "Banking • Wealth Management",
      highlights: [
        "Designed enterprise banking applications using domain-driven and event-driven architecture principles.",
        "Developed secure REST APIs and Kafka-based integrations supporting high-volume transaction processing.",
        "Improved system responsiveness by 50% through performance optimization and distributed architecture enhancements.",
        "Collaborated with global stakeholders to deliver large-scale digital transformation initiatives.",
      ],
      tech: [
        "Java",
        "Spring Boot",
        "AWS",
        "Kafka",
        "REST API",
        "Microservices",
        "Docker",
        "Oracle",
      ],
    },
    {
      company: "Maveric Systems",
      role: "Software Development Engineer II",
      duration: "Sep 2020 - Jan 2021",
      domain: "Digital Banking",
      highlights: [
        "Developed backend services for digital banking platforms using modern microservice architecture.",
        "Built reusable service components and integration layers to improve development efficiency.",
        "Enhanced application reliability, maintainability, and operational stability through architecture improvements.",
      ],
      tech: [
        "Java",
        "Spring Boot",
        "AWS",
        "REST API",
        "SQL",
        "Microservices",
        "Jenkins",
        "Docker",
      ],
    },
    {
      company: "Infosys",
      role: "Technology Analyst",
      duration: "Jul 2017 - Sep 2019",
      domain: "Banking & Financial Services",
      highlights: [
        "Developed enterprise-grade Java applications supporting critical banking business functions.",
        "Implemented service integrations, backend orchestration, and performance optimization solutions.",
        "Provided production support, root-cause analysis, and enhancement delivery for business-critical systems.",
      ],
      tech: [
        "Java",
        "Spring",
        "Oracle",
        "Web Services",
        "Unix",
        "SQL",
        "Jenkins",
        "SVN",
      ],
    },
    {
      company: "Ithink Technologies",
      role: "Senior Software Engineer",
      duration: "Aug 2014 - Jul 2017",
      domain: "Enterprise Applications",
      highlights: [
        "Developed and maintained enterprise web applications using Java and J2EE technologies.",
        "Designed database schemas, optimized SQL queries, and improved overall application performance.",
        "Delivered multiple client projects while collaborating closely with business and technical stakeholders.",
      ],
      tech: [
        "Java",
        "J2EE",
        "JSP",
        "Servlets",
        "MySQL",
        "JavaScript",
        "HTML",
        "CSS",
      ],
    },
  ];

  return (
    <section
      id="experience"
      className={`scroll-mt-20 py-6 transition-all duration-500 ${
        darkMode ? "bg-[#071330]" : "bg-slate-50"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6">
        <h2
          className={`text-5xl font-bold text-center mb-2 ${
            darkMode ? "text-white" : "text-gray-900"
          }`}
        >
          Experience
        </h2>

        <div className="w-32 h-1 bg-cyan-400 mx-auto rounded-full mb-8"></div>

        <div className="relative border-l-2 border-cyan-400 ml-8">
          {experiences.map((exp, index) => (
            <div key={index} className="relative mb-10 ml-12">
              <div className="absolute w-6 h-6 bg-cyan-400 rounded-full -left-8 top-8 shadow-lg shadow-cyan-400/40"></div>

              <div
                className={`p-8 rounded-3xl border transition-all duration-300 hover:-translate-y-1 hover:shadow-xl ${
                  darkMode
                    ? "bg-slate-900/70 border-slate-800 hover:border-cyan-500/40"
                    : "bg-white border-slate-200 hover:border-cyan-400"
                }`}
              >
                <div className="flex flex-col lg:flex-row lg:justify-between lg:items-start">
                  <div>
                    <h3
                      className={`text-2xl font-bold ${
                        darkMode ? "text-white" : "text-gray-900"
                      }`}
                    >
                      {exp.role}
                    </h3>

                    <p className="text-cyan-400 font-semibold text-xl mt-2">
                      {exp.company}
                    </p>

                    <p
                      className={`mt-2 text-sm font-medium ${
                        darkMode ? "text-cyan-300" : "text-cyan-600"
                      }`}
                    >
                      {exp.domain}
                    </p>
                  </div>

                  <div
                    className={`mt-3 lg:mt-0 text-lg ${
                      darkMode ? "text-slate-400" : "text-slate-600"
                    }`}
                  >
                    {exp.duration}
                  </div>
                </div>

                <ul className="mt-6 space-y-3">
                  {exp.highlights.map((item, idx) => (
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

                <div className="flex flex-wrap gap-3 mt-6">
                  {exp.tech.map((tech, idx) => (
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
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}