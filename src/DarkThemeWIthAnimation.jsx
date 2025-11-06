import React from "react";
import { Mail, Linkedin, Github, Phone} from "lucide-react";
import { motion } from "framer-motion";

const fadeInUp = {
  hidden: { opacity: 0, y: 50 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6 } }
};

export default function DarkThemeWIthAnimation() {
  const resumeHref = "/Yash_Resume_Agoda.pdf";

  return (
    <main className="min-h-screen bg-gradient-to-b from-gray-900 to-black text-gray-100 antialiased">
      {/* Header */}
      <header className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 py-6 md:py-10">
        <motion.nav
          variants={fadeInUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4"
        >
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-indigo-500 to-purple-500 flex items-center justify-center text-white font-semibold text-lg">
              YK
            </div>
            <div>
              <h1 className="text-xl font-semibold text-white">Yash Karnik</h1>
              <p className="text-xs text-gray-400">
                Full Stack Engineer • Cloud & AI • React + Spring Boot
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">

            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-indigo-600 text-white text-sm shadow-lg hover:shadow-xl hover:scale-[1.02] transition"
            >
             
              Contact
            </a>
          </div>
        </motion.nav>
      </header>

      {/* About */}
      <motion.section
        variants={fadeInUp}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 py-10 md:py-16 grid grid-cols-1 md:grid-cols-3 gap-8"
      >
        <motion.div className="md:col-span-2 bg-gray-800 rounded-2xl p-6 sm:p-8 shadow-lg">
          <h2 className="text-2xl md:text-3xl font-bold text-white">
            Hi — I’m Yash 👋
          </h2>
          <p className="mt-4 text-gray-300 leading-relaxed text-sm sm:text-base">
            I build scalable backend systems and delightful frontends. I have a
            strong cloud background (Azure), hands-on experience with modern AI
            tools (RAG, LangGraph, LLMs), and a love for system design,
            performance tuning, and clean UX.
          </p>
        </motion.div>

        <motion.aside className="bg-gray-800 rounded-2xl p-6 sm:p-8 shadow-lg">
          <h4 className="text-sm font-semibold text-gray-200">Contact</h4>
          <p className="mt-2 text-gray-400 text-sm break-all">
            yash.karnik.official@gmail.com
          </p>
          <p className="text-gray-400 text-sm mt-1">+91 7718936688</p>

          <div className="mt-4 flex flex-wrap gap-3">
            <a
              href="https://www.linkedin.com/in/yash-karnik/"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 text-sm text-gray-300 hover:text-indigo-400"
            >
              <Linkedin size={16} /> LinkedIn
            </a>
            <a
              href="https://github.com/YashKarnik"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 text-sm text-gray-300 hover:text-white"
            >
              <Github size={16} /> GitHub
            </a>
          </div>
        </motion.aside>
      </motion.section>

      {/* Experience */}
      <motion.section
        variants={fadeInUp}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 py-10 md:py-16"
      >
        <h3 className="text-2xl font-bold mb-6 text-white">Experience</h3>
        <div className="grid gap-6 md:gap-8">
          {[
            "Full Stack Developer — UBS",
            "Cloud Engineer — UBS",
            "Frontend UI Developer — UBS"
          ].map((role, i) => (
            <motion.article
              key={i}
              variants={fadeInUp}
              className="bg-gray-800 rounded-2xl p-6 sm:p-8 shadow-lg"
            >
              <h4 className="font-semibold text-white">{role}</h4>
              <p className="text-sm text-gray-500">
                {i === 0
                  ? "Jul 2023 - Present • Mumbai"
                  : i === 1
                  ? "Jul 2023 - Apr 2024 • Mumbai"
                  : "Jul 2022 - Jul 2023 • Mumbai"}
              </p>
              <ul className="mt-4 list-disc pl-5 text-gray-300 space-y-2 text-sm sm:text-base">
                <li>
                  Delivered scalable and optimized solutions for enterprise
                  applications using modern frameworks.
                </li>
                <li>
                  Improved performance and developer workflows with automation
                  and design best practices.
                </li>
              </ul>
            </motion.article>
          ))}
        </div>
      </motion.section>

      {/* Projects */}
      <motion.section
        variants={fadeInUp}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 py-10 md:py-16"
      >
        <h3 className="text-2xl font-bold mb-6 text-white">
          Projects & Awards
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {[
            {
              title: "Global Hackathon — Winner",
              subtitle: "Sep 2024",
              desc: "Built an AI-powered PDF→MCQ quiz platform using GPT-4o, LangGraph, RAG and WebSockets."
            },
            {
              title: "Enterprise Ingestion Pipelines",
              subtitle: "Durable Functions + ADF",
              desc: "Automated processing of 50+ daily files into Azure Storage and downstream systems."
            },
            {
              title: "Design System & Component Library",
              subtitle: "React + TypeScript",
              desc: "Developed a 20+ component library to maintain consistency across enterprise apps."
            }
          ].map((p, i) => (
            <motion.div
              key={i}
              variants={fadeInUp}
              className="bg-gray-800 rounded-2xl p-6 sm:p-8 shadow-lg hover:shadow-xl transition"
            >
              <h4 className="font-semibold text-white">{p.title}</h4>
              <p className="text-sm text-gray-400 mt-1">{p.subtitle}</p>
              <p className="mt-3 text-gray-300 text-sm">{p.desc}</p>
            </motion.div>
          ))}
        </div>
      </motion.section>

      {/* Education */}
      <motion.section
        variants={fadeInUp}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 py-10 md:py-16"
      >
        <h3 className="text-2xl font-bold mb-6 text-white">
          Education & Certifications
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
          <motion.div variants={fadeInUp} className="bg-gray-800 rounded-2xl p-6 sm:p-8 shadow-lg">
            <h4 className="font-semibold text-white">University of Mumbai</h4>
            <p className="text-sm text-gray-400">
              B.E. Information Technology • Jul 2018 - Mar 2022
            </p>
            <p className="mt-3 text-gray-300 text-sm">CGPA: 9.25/10</p>
            <p className="mt-3 text-gray-300 text-sm">Relevant coursework:</p>
            <p className="text-sm text-gray-400">
              Distributed Systems • Data Structures • Cloud Computing • OOP •
              Databases (SQL/NoSQL) • Networks • Machine Learning
            </p>
          </motion.div>
          <motion.div variants={fadeInUp} className="bg-gray-800 rounded-2xl p-6 sm:p-8 shadow-lg">
            <h4 className="font-semibold text-white">Azure Certifications</h4>
            <div className="text-sm text-gray-400 mt-2 space-y-1">
              {/* <p>
                <a
                  href="https://learn.microsoft.com/en-us/credentials/certifications/azure-developer/"
                  target="_blank"
                  className="hover:text-indigo-400"
                >
                  AZ-204: Azure Developer Associate
                </a>{" "}
                ·{" "}
                <a
                  href="https://learn.microsoft.com/en-us/credentials/certifications/azure-ai-engineer/"
                  target="_blank"
                  className="hover:text-indigo-400"
                >
                  AI-104: Azure AI Engineer
                </a>{" "}
                ·{" "}
                <a
                  href="https://learn.microsoft.com/en-us/credentials/certifications/azure-administrator/"
                  target="_blank"
                  className="hover:text-indigo-400"
                >
                  AZ-104
                </a>{" "}
                ·{" "}
                <a
                  href="https://learn.microsoft.com/en-us/credentials/certifications/azure-ai-fundamentals/"
                  target="_blank"
                  className="hover:text-indigo-400"
                >
                  AI-900
                </a>{" "}
                ·{" "}
                <a
                  href="https://learn.microsoft.com/en-us/credentials/certifications/azure-fundamentals/"
                  target="_blank"
                  className="hover:text-indigo-400"
                >
                  AZ-900
                </a>{" "}
                ·{" "}
                <a
                  href="https://learn.microsoft.com/en-us/credentials/certifications/data-fundamentals/"
                  target="_blank"
                  className="hover:text-indigo-400"
                >
                  DP-900
                </a>
              </p> */}
              <div className="text-sm text-gray-400 mt-2 space-y-1">
              <a href="https://learn.microsoft.com/en-us/users/yashkarnik-3495/credentials/503ab74e4b019114" target="_blank" className="hover:text-indigo-400">AZ-204: Azure Developer Associate</a><br/>
              <a href="https://learn.microsoft.com/en-us/users/yashkarnik-3495/credentials/30e637966a49f31" target="_blank" className="hover:text-indigo-400">AI-104: Azure AI Engineer Associate</a><br/>
              <a href="https://learn.microsoft.com/en-us/users/yashkarnik-3495/credentials/b1826e4f77342374" target="_blank" className="hover:text-indigo-400">AZ-104: Azure Administrator Associate</a><br/>
              <a href="https://learn.microsoft.com/en-us/users/yashkarnik-3495/credentials/bec666d06de55e6" target="_blank" className="hover:text-indigo-400">AI-900: Azure AI Fundamentals</a><br/>
              <a href="https://learn.microsoft.com/en-us/users/yashkarnik-3495/credentials/ce9754bc336406bb" target="_blank" className="hover:text-indigo-400">AZ-900: Azure Fundamentals</a><br/>
              <a href="https://learn.microsoft.com/en-us/users/yashkarnik-3495/credentials/c8ff6a5f31b5731a" target="_blank" className="hover:text-indigo-400">DP-900: Azure Data Fundamentals</a>
            </div>
            </div>
            <p className="mt-3 text-gray-300 text-sm">
              Hands-on experience with Azure Functions, Storage, CosmosDB, and
              AI services.
            </p>
          </motion.div>
        </div>
      </motion.section>

      {/* Footer */}
      <motion.footer
        variants={fadeInUp}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        id="contact"
        className="border-t border-gray-800 mt-8"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 py-10 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-center md:text-left">
            <h5 className="text-lg font-semibold text-white">
              Let's build something together
            </h5>
            <p className="text-gray-400 text-sm mt-1">
              Email: yash.karnik.official@gmail.com
            </p>
          </div>
          <div className="flex items-center gap-4">
            <a
              href="mailto:yash.karnik.official@gmail.com"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-indigo-600 text-white text-sm"
            >
              <Mail size={16} /> Email
            </a>
          </div>
        </div>
      </motion.footer>
    </main>
  );
}
