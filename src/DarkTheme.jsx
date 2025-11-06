import React from "react";
import { Mail, Linkedin, Github, Download, Award } from "lucide-react";
import { motion } from "framer-motion";

export default function PortfolioDarkTheme() {
  const resumeHref = "/Yash_Resume_Agoda.pdf";

  return (
    <main className="min-h-screen bg-gradient-to-b from-gray-900 to-black text-gray-100 antialiased">
      <header className="max-w-5xl mx-auto p-6 md:p-12">
        <nav className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-indigo-500 to-purple-500 flex items-center justify-center text-white font-semibold text-lg">YK</div>
            <div>
              <h1 className="text-xl font-semibold text-white">Yash Karnik</h1>
              <p className="text-xs text-gray-400">Full Stack Engineer • Cloud & AI • React + Spring Boot</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <a href={resumeHref} download className="inline-flex items-center gap-2 px-3 py-2 rounded-lg bg-indigo-600 text-white text-sm shadow-lg hover:shadow-xl hover:scale-[1.01] transition"> 
              <Download size={16} />
              Resume
            </a>
            <a href="#contact" className="text-sm text-gray-300 hover:text-white">Contact</a>
          </div>
        </nav>
      </header>

      <section className="max-w-5xl mx-auto p-6 md:p-12 grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
        <motion.div initial={{ x: -40, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ duration: 0.5 }} className="md:col-span-2 bg-gray-800 rounded-2xl p-8 shadow-lg">
          <h2 className="text-3xl font-bold text-white">Hi — I’m Yash 👋</h2>
          <p className="mt-4 text-gray-300 leading-relaxed">I build scalable backend systems and delightful frontends. I have a strong cloud background (Azure), hands-on experience with modern AI tools (RAG, LangGraph, LLMs), and a love for system design, performance tuning, and clean UX.</p>

          <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="p-4 rounded-lg border border-gray-700 bg-gray-900">
              <h3 className="text-sm font-medium text-gray-200">Current</h3>
              <p className="text-gray-400 text-sm mt-1">Full Stack Developer, UBS — building high-volume Spring Boot services + React UIs</p>
            </div>
            <div className="p-4 rounded-lg border border-gray-700 bg-gray-900">
              <h3 className="text-sm font-medium text-gray-200">Top Skills</h3>
              <p className="text-gray-400 text-sm mt-1">Java, TypeScript, Spring Boot, React, Azure, LLMs, RAG, System Design</p>
            </div>
          </div>

          <div className="mt-8">
            <h3 className="text-lg font-semibold text-white">Selected Highlights</h3>
            <ul className="mt-3 space-y-3 text-gray-300">
              <li>Designed and developed backend services serving 30,000+ global users and processing 1M+ records.</li>
              <li>Built an AI-powered PDF→MCQ quiz platform (GPT-4o, LangGraph, RAG) with real-time multiplayer and WebSockets — hackathon winner among 4,200+ participants.</li>
              <li>Implemented fault-tolerant ingestion pipelines with Durable Azure Functions and ADF for daily file processing.</li>
              <li>Reduced CI/CD deployment time from 45 → 10 minutes via GitLab automation and optimized backend latency by 30% through caching & query tuning.</li>
            </ul>
          </div>
        </motion.div>

        <motion.aside initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.15 }} className="bg-gray-800 rounded-2xl p-6 shadow-lg">
          <h4 className="text-sm font-semibold text-gray-200">Contact</h4>
          <p className="mt-2 text-gray-400 text-sm">yash.karnik.official@gmail.com</p>
          <p className="text-gray-400 text-sm mt-1">+91 77******88</p>

          <div className="mt-4 flex gap-3">
            <a href="https://www.linkedin.com/in/yash-karnik/" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-sm text-gray-300 hover:text-indigo-400">
              <Linkedin size={16} /> LinkedIn
            </a>
            <a href="https://github.com/YashKarnik" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-sm text-gray-300 hover:text-white">
              <Github size={16} /> GitHub
            </a>
          </div>

          <div className="mt-6">
            <h5 className="text-sm font-medium text-gray-200">Quick Skills</h5>
            <div className="mt-2 flex flex-wrap gap-2">
              {['Java','TypeScript','React','Spring Boot','Azure','LLMs','RAG','Docker'].map((s) => (
                <span key={s} className="text-xs px-2 py-1 rounded-md bg-gray-700 text-gray-200">{s}</span>
              ))}
            </div>
          </div>

          <div className="mt-6 border-t border-gray-700 pt-4">
            <h6 className="text-xs text-gray-500 font-medium">Availability</h6>
            <p className="text-sm text-gray-400 mt-1">Open to roles in Full Stack / Backend / Cloud engineering. India-based.</p>
          </div>
        </motion.aside>
      </section>

      <section className="max-w-5xl mx-auto p-6 md:p-12">
        <h3 className="text-2xl font-bold mb-6 text-white">Experience</h3>

        <div className="grid gap-6">
          {["Full Stack Developer — UBS","Cloud Engineer — UBS","Frontend UI Developer — UBS"].map((role, i) => (
            <article key={i} className="bg-gray-800 rounded-2xl p-6 shadow-lg">
              <h4 className="font-semibold text-white">{role}</h4>
              <p className="text-sm text-gray-500">{i===0?"Jul 2023 - Present • Mumbai":i===1?"Jul 2023 - Apr 2024":"Jul 2022 - Jul 2023"}</p>
              <ul className="mt-4 list-disc pl-5 text-gray-300 space-y-2">
                <li>Delivered scalable and optimized solutions for enterprise applications using modern frameworks.</li>
                <li>Improved performance and developer workflows with automation and design best practices.</li>
              </ul>
            </article>
          ))}
        </div>
      </section>

      <section className="max-w-5xl mx-auto p-6 md:p-12">
        <h3 className="text-2xl font-bold mb-6 text-white">Projects & Awards</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-gray-800 rounded-2xl p-6 shadow-lg hover:shadow-xl transition">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-indigo-700"><Award size={20} className="text-indigo-300" /></div>
              <div>
                <h4 className="font-semibold text-white">Global Hackathon — Winner</h4>
                <p className="text-sm text-gray-400">Sep 2024</p>
              </div>
            </div>
            <p className="mt-3 text-gray-300 text-sm">Built an AI-powered PDF→MCQ quiz platform using GPT-4o, LangGraph, RAG and WebSockets.</p>
          </div>
          <div className="bg-gray-800 rounded-2xl p-6 shadow-lg hover:shadow-xl transition">
            <h4 className="font-semibold text-white">Enterprise Ingestion Pipelines</h4>
            <p className="text-sm text-gray-400 mt-1">Durable Functions + ADF</p>
            <p className="mt-3 text-gray-300 text-sm">Automated processing of 50+ daily files into Azure Storage and downstream systems.</p>
          </div>
          <div className="bg-gray-800 rounded-2xl p-6 shadow-lg hover:shadow-xl transition">
            <h4 className="font-semibold text-white">Design System & Component Library</h4>
            <p className="text-sm text-gray-400 mt-1">React + TypeScript</p>
            <p className="mt-3 text-gray-300 text-sm">Developed a 20+ component library to maintain consistency across enterprise apps.</p>
          </div>
        </div>
      </section>

      <section className="max-w-5xl mx-auto p-6 md:p-12">
        <h3 className="text-2xl font-bold mb-6 text-white">Education & Certifications</h3>
        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-gray-800 rounded-2xl p-6 shadow-lg">
            <h4 className="font-semibold text-white">University of Mumbai</h4>
            <p className="text-sm text-gray-400">B.E. Information Technology • Jul 2018 - Mar 2022</p>
            <p className="mt-3 text-gray-300">CGPA: 9.25/10</p>
          </div>
          <div className="bg-gray-800 rounded-2xl p-6 shadow-lg">
            <h4 className="font-semibold text-white">Azure Certifications</h4>
            <p className="text-sm text-gray-400 mt-1">AZ-204 • AI-104 • AZ-104 • AI-900 • AZ-900 • DP-900</p>
            <p className="mt-3 text-gray-300 text-sm">Hands-on experience with Azure Functions, Storage, CosmosDB, and AI services.</p>
          </div>
        </div>
      </section>

      <footer id="contact" className="mt-12 border-t border-gray-800">
        <div className="max-w-5xl mx-auto p-6 md:p-12 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h5 className="text-lg font-semibold text-white">Let's build something together</h5>
            <p className="text-gray-400 text-sm mt-1">Email: yash.karnik.official@gmail.com</p>
          </div>
          <div className="flex items-center gap-4">
            <a href="mailto:yash.karnik.official@gmail.com" className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-indigo-600 text-white text-sm">
              <Mail size={16} /> Email
            </a>
            <a href={resumeHref} download className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-gray-600 text-gray-300 hover:text-white">Download Resume</a>
          </div>
        </div>
      </footer>
    </main>
  );
}
