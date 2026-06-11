export default function Skills({ darkMode }) {
  const skillCategories = [
    {
      title: "Architecture",
      skills: [
        "Solution Architecture",
        "Microservices",
        "System Design",
        "Event-Driven Architecture",
      ],
    },
    {
      title: "Backend Engineering",
      skills: [
        "Java 17/21",
        "DS & Algorithms",
        "Spring Boot",
        "Spring Security",
        "REST APIs",
        "System Design",
      ],
    },
    {
      title: "Cloud & DevOps",
      skills: ["AWS", "Azure", "Docker", "Jenkins"],
    },
    {
      title: "Data & Messaging",
      skills: ["Kafka", "Oracle", "MongoDB", "SQL"],
    },
    {
      title: "Leadership",
      skills: [
        "Technical Leadership",
        "Team Mentoring",
        "Agile Delivery",
        "Stakeholder Management",
      ],
    },
    {
      title: "Enterprise Domains",
      skills: [
        "Banking",
        "Financial Services",
        "Insurance",
        "CRM",
      ],
    },
  ];

  return (
    <section
      id="expertise"
      className={`scroll-mt-24 min-h-screen flex items-start justify-center transition-all duration-500 ${
        darkMode ? "bg-[#071330]" : "bg-slate-50"
      }`}
    >
      <div className="max-w-7xl w-full px-6 pt-8">

        {/* Heading */}
        <h2
          className={`text-4xl font-bold text-center mb-2 ${
            darkMode ? "text-white" : "text-slate-900"
          }`}
        >
          Expertise
        </h2>

        <div className="w-24 h-1 bg-cyan-400 mx-auto rounded-full mb-6"></div>

        {/* Cards */}
        <div className="grid grid-cols-3 gap-4">
          {skillCategories.map((category) => (
            <div
              key={category.title}
              className={`rounded-2xl border p-4 ${
                darkMode
                  ? "bg-slate-900/70 border-slate-800"
                  : "bg-white border-slate-200"
              }`}
            >
              <h3 className="text-xl font-bold text-cyan-400 mb-3">
                {category.title}
              </h3>

              <ul className="space-y-2">
                {category.skills.map((skill) => (
                  <li
                    key={skill}
                    className={`text-sm ${
                      darkMode ? "text-slate-300" : "text-slate-700"
                    }`}
                  >
                    • {skill}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}