export default function Footer({ darkMode }) {
  return (
    <footer
      className={`border-t ${
        darkMode
          ? "bg-[#020B26] border-slate-800"
          : "bg-slate-50 border-slate-200"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 py-8 text-center">
        <h3
          className={`font-bold text-xl ${
            darkMode ? "text-white" : "text-slate-900"
          }`}
        >
          Suthagar Elumalai
        </h3>

        <p className="text-cyan-400 mt-2">
          Lead Architect | Java | Spring Boot | AWS
        </p>

        <p
          className={`mt-3 ${
            darkMode ? "text-slate-400" : "text-slate-600"
          }`}
        >
          Building scalable enterprise solutions with modern cloud-native
          architectures.
        </p>

        <p
          className={`mt-4 text-sm ${
            darkMode ? "text-slate-500" : "text-slate-500"
          }`}
        >
          © {new Date().getFullYear()} Suthagar Elumalai. All Rights Reserved.
        </p>
      </div>
    </footer>
  );
}