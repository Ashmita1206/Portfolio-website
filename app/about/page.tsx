import React from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Briefcase,
  GraduationCap,
  Trophy,
  Users,
  Code2,
  BookOpen,
  Calendar,
  MapPin,
  CheckCircle2,
  Cpu,
  ShieldCheck,
  Zap,
  Terminal,
  Layers,
} from "lucide-react";
import Card from "@/components/ui/Card";
import Badge from "@/components/ui/Badge";

export const metadata = {
  title: "About, Experience & Education | Ashmita Goyal",
  description:
    "Education at DSEU (CGPA 9.31), career experience at C-DOT and NSUT, hackathon honors, and technical skills of Ashmita Goyal.",
};

export default function AboutPage() {
  const experiences = [
    {
      period: "Jun 2026 – Aug 2026",
      role: "AI/ML Intern",
      organization: "Centre for Development of Telematics (C-DOT)",
      location: "New Delhi, India",
      summary:
        "Engineered modular speech-processing and LLM inference pipelines using Qwen and Whisper/Faster-Whisper; automated Linux backend log rotation and developed an Angular task-management app.",
      highlights: [
        "Architected modular speech-processing pipelines integrating Faster-Whisper with Qwen LLM for low-latency acoustic parsing.",
        "Automated backend Linux log rotation and daemon scripts to ensure persistent telemetry collection and server reliability.",
        "Engineered a responsive task-management frontend in Angular featuring real-time state tracking and RESTful API synchronization.",
      ],
      skills: ["Python", "Faster-Whisper", "Qwen", "Linux", "Angular", "Shell Scripting"],
    },
    {
      period: "Jun 2025 – Aug 2025",
      role: "AI/ML Research Intern",
      organization: "Netaji Subhas University of Technology (NSUT)",
      location: "New Delhi, India",
      summary:
        "Conducted research under the Centre of Excellence in AI focusing on AI security, adversarial robustness, and secure ML systems.",
      highlights: [
        "Conducted empirical research at the Centre of Excellence in AI on adversarial robustness against evasion and data poisoning vectors.",
        "Developed automated benchmark evaluation harnesses to measure deep learning resilience under gradient-based adversarial stress.",
        "Evaluated defensive distillation techniques and certified robustness boundaries for security-critical ML deployments.",
      ],
      skills: ["Python", "PyTorch", "TensorFlow", "Scikit-learn", "Adversarial ML", "Security"],
    },
  ];

  const education = [
    {
      degree: "B.Tech in Data Science",
      institution: "Delhi Skill and Entrepreneurship University (DSEU)",
      period: "2024 – 2028",
      score: "CGPA: 9.31 / 10",
      description:
        "Specializing in Machine Learning, Statistical Modeling, Data Structures & Algorithms, and Distributed Systems.",
    },
    {
      degree: "CBSE Senior Secondary (12th Grade)",
      institution: "Sachdeva Public School, Pitampura",
      period: "Completed",
      score: "CBSE Board",
      description:
        "Strong foundation in Mathematics, Physics, and Computer Science fundamentals.",
    },
  ];

  const achievements = [
    {
      title: "3rd Place — Cognizance'25, IIT Roorkee Tech Fest",
      desc: "Recognized on the national podium at IIT Roorkee's flagship annual technical festival among top engineering teams across India.",
      badge: "IIT Roorkee Podium",
    },
    {
      title: "5th Place — Dev-Delight Hackathon",
      desc: "Secured 5th rank in a nationwide competitive hackathon with 1,000+ participating engineers and developers.",
      badge: "Top 0.5% (1,000+ Participants)",
    },
    {
      title: "Finalist — Odoo Hackathon",
      desc: "Selected as national finalist with 'FundGuard', architecting an intelligent fraud detection and financial integrity solution.",
      badge: "National Finalist",
    },
    {
      title: "Finalist — HackSmart Hackathon",
      desc: "Built 'VoltGuard', a predictive power consumption and smart-grid energy intelligence system.",
      badge: "Finalist",
    },
    {
      title: "Finalist — Ascendant Agents, NSUT",
      desc: "Engineered 'Buddy Intelligent Voice Assistant', demonstrating real-time voice command execution and local document QA.",
      badge: "NSUT Agentics Finalist",
    },
    {
      title: "Open Source Leadership: GSSoC & SSoC Contributor (2025) & Project Admin for StackIt (2026)",
      desc: "Active open-source contributor and mentor; driving architectural roadmap and code quality for community software.",
      badge: "Open Source Leadership",
    },
  ];

  const responsibilities = [
    {
      role: "Placement Cell Member",
      organization: "Delhi Skill and Entrepreneurship University (DSEU)",
      period: "2024 – Present",
      desc: "Coordinating corporate outreach, recruitment drives, and professional training pipelines for university student cohorts.",
    },
    {
      role: "Vice President",
      organization: "Geek Room, DSEU",
      period: "2025 – Present",
      desc: "Leading student developer initiatives, organizing hackathons, open-source workshops, and technical pair-programming bootcamps.",
    },
  ];

  const skillCategories = [
    {
      title: "Programming Languages",
      icon: <Code2 className="h-4 w-4 text-[#FCF1D0]" />,
      items: ["C", "C++", "Python", "SQL"],
      note: "Working Knowledge: Java, JavaScript",
    },
    {
      title: "AI / Machine Learning",
      icon: <Zap className="h-4 w-4 text-[#FCF1D0]" />,
      items: [
        "Scikit-learn",
        "TensorFlow",
        "Whisper / Faster-Whisper",
        "Qwen",
        "LangChain",
        "ChromaDB",
      ],
    },
    {
      title: "Web & Backend Engineering",
      icon: <Terminal className="h-4 w-4 text-[#FCF1D0]" />,
      items: ["HTML", "CSS", "React", "Flask", "FastAPI", "Node.js", "Next.js"],
    },
    {
      title: "Databases & DevOps Tools",
      icon: <Layers className="h-4 w-4 text-[#FCF1D0]" />,
      items: ["MySQL", "PostgreSQL", "MongoDB", "Git", "GitHub", "Linux", "Docker"],
    },
  ];

  const coursework = [
    "Data Structures & Algorithms",
    "Object-Oriented Programming (OOP)",
    "Database Management Systems (DBMS)",
    "Operating Systems",
    "Computer Networks",
  ];

  const principles = [
    {
      icon: <Zap className="h-5 w-5 text-[#FCF1D0]" />,
      title: "Deterministic Latency over Brute Force",
      desc: "Optimizing streaming inference, memory bounds, and GPU/CPU efficiency to guarantee instantaneous, real-time user responsiveness.",
    },
    {
      icon: <ShieldCheck className="h-5 w-5 text-[#78B887]" />,
      title: "Verifiable AI Security & Safety",
      desc: "Grounded in NSUT Centre of Excellence in AI research, evaluating adversarial robustness and enforcing strict verification gates.",
    },
    {
      icon: <Cpu className="h-5 w-5 text-[#D4B595]" />,
      title: "Modular, Resilient Architecture",
      desc: "Designing decoupled speech, RAG, and microservice pipelines that remain robust across diverse local and distributed environments.",
    },
  ];

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      {/* Return to Overview */}
      <div className="mb-8">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-xs font-mono text-[#8C827A] hover:text-[#FCF1D0] transition-colors"
        >
          <ArrowLeft className="h-3.5 w-3.5" /> Back to System Overview
        </Link>
      </div>

      {/* Header */}
      <header className="border-b border-[hsla(30,15%,85%,0.08)] pb-10 mb-12">
        <Badge variant="amber" className="mb-4">
          // 03. BIOGRAPHY, EXPERIENCE & CREDENTIALS
        </Badge>
        <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-[#FDFBF7]">
          Ashmita Goyal
        </h1>
        <p className="mt-2 text-xl font-mono text-[#FCF1D0]">
          AI/ML Engineer & Systems Builder
        </p>
        <p className="mt-4 text-base sm:text-lg text-[#C5BDB5] leading-relaxed max-w-3xl">
          Data Science undergraduate at DSEU (CGPA: 9.31/10) with industry experience at C-DOT and research experience at NSUT Centre of Excellence in AI. Focused on modular speech-processing pipelines, local LLM execution, adversarial robustness, and high-performance intelligent applications.
        </p>
      </header>

      {/* 01. Career Experience */}
      <section className="mb-16">
        <div className="flex items-center gap-2 mb-6">
          <Briefcase className="h-4 w-4 text-[#FCF1D0]" />
          <h2 className="text-xs font-mono uppercase tracking-wider text-[#D4B595]">
            01. Professional Experience & Internships
          </h2>
        </div>

        <div className="space-y-6">
          {experiences.map((exp, idx) => (
            <Card
              key={idx}
              className="p-6 sm:p-8 border-[hsla(30,15%,85%,0.08)] bg-[#1A1512]/90 hover:border-[#FCF1D0]/30 transition-all"
            >
              <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
                <div>
                  <span className="font-mono text-xs font-semibold text-[#FCF1D0] bg-[#241E1A] px-2.5 py-1 rounded-md border border-[hsla(30,15%,85%,0.1)]">
                    {exp.period}
                  </span>
                </div>
                <div className="flex items-center gap-1.5 text-xs font-mono text-[#8C827A]">
                  <MapPin className="h-3.5 w-3.5 text-[#D4B595]" />
                  <span>{exp.location}</span>
                </div>
              </div>

              <h3 className="text-xl font-bold text-[#FDFBF7] mt-2">
                {exp.role}
              </h3>
              <p className="text-sm font-medium font-mono text-[#D4B595] mb-4">
                @ {exp.organization}
              </p>

              <p className="text-sm text-[#C5BDB5] leading-relaxed mb-5">
                {exp.summary}
              </p>

              <div className="space-y-2 mb-6">
                {exp.highlights.map((h, hIdx) => (
                  <div key={hIdx} className="flex items-start gap-2.5 text-xs sm:text-sm text-[#C5BDB5]">
                    <CheckCircle2 className="h-4 w-4 text-[#78B887] shrink-0 mt-0.5" />
                    <span>{h}</span>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap gap-1.5 pt-4 border-t border-[hsla(30,15%,85%,0.08)]">
                <span className="text-xs font-mono text-[#8C827A] mr-2">TECH:</span>
                {exp.skills.map((s, sIdx) => (
                  <Badge key={sIdx} variant="outline" className="text-[10px] py-0.5 px-2 text-[#C5BDB5]">
                    {s}
                  </Badge>
                ))}
              </div>
            </Card>
          ))}
        </div>
      </section>

      {/* 02. Education Section */}
      <section className="mb-16">
        <div className="flex items-center gap-2 mb-6">
          <GraduationCap className="h-4 w-4 text-[#FCF1D0]" />
          <h2 className="text-xs font-mono uppercase tracking-wider text-[#D4B595]">
            02. Academic Education
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {education.map((edu, idx) => (
            <Card
              key={idx}
              className="p-6 border-[hsla(30,15%,85%,0.08)] bg-[#1A1512]/90 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="font-mono text-xs text-[#FCF1D0] bg-[#241E1A] px-2.5 py-1 rounded-md border border-[hsla(30,15%,85%,0.1)]">
                    {edu.period}
                  </span>
                  <Badge variant="cream" className="text-[11px] font-mono">
                    {edu.score}
                  </Badge>
                </div>
                <h3 className="text-lg font-bold text-[#FDFBF7] mt-2">
                  {edu.degree}
                </h3>
                <p className="text-sm font-medium font-mono text-[#D4B595] mt-1 mb-3">
                  {edu.institution}
                </p>
                <p className="text-xs sm:text-sm text-[#C5BDB5] leading-relaxed">
                  {edu.description}
                </p>
              </div>
            </Card>
          ))}
        </div>
      </section>

      {/* 03. Achievements & Honors */}
      <section className="mb-16">
        <div className="flex items-center gap-2 mb-6">
          <Trophy className="h-4 w-4 text-[#FCF1D0]" />
          <h2 className="text-xs font-mono uppercase tracking-wider text-[#D4B595]">
            03. Honors, Hackathon Podiums & Open Source Leadership
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {achievements.map((item, idx) => (
            <Card
              key={idx}
              className="p-5 border-[hsla(30,15%,85%,0.08)] bg-[#1A1512]/85 hover:border-[#FCF1D0]/30 transition-all flex flex-col justify-between"
            >
              <div>
                <div className="mb-3">
                  <Badge variant="amber" className="text-[10px]">
                    {item.badge}
                  </Badge>
                </div>
                <h3 className="text-base font-bold text-[#FDFBF7] mb-2 leading-snug">
                  {item.title}
                </h3>
                <p className="text-xs text-[#C5BDB5] leading-relaxed">
                  {item.desc}
                </p>
              </div>
            </Card>
          ))}
        </div>
      </section>

      {/* 04. Positions of Responsibility */}
      <section className="mb-16">
        <div className="flex items-center gap-2 mb-6">
          <Users className="h-4 w-4 text-[#FCF1D0]" />
          <h2 className="text-xs font-mono uppercase tracking-wider text-[#D4B595]">
            04. Positions of Responsibility & Community Leadership
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {responsibilities.map((pos, idx) => (
            <Card
              key={idx}
              className="p-6 border-[hsla(30,15%,85%,0.08)] bg-[#1A1512]/85 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <Badge variant="outline" className="text-[10px] text-[#FCF1D0] border-[#FCF1D0]/30">
                    {pos.period}
                  </Badge>
                </div>
                <h3 className="text-lg font-bold text-[#FDFBF7]">
                  {pos.role}
                </h3>
                <p className="text-xs font-mono text-[#D4B595] mt-1 mb-3">
                  {pos.organization}
                </p>
                <p className="text-xs sm:text-sm text-[#C5BDB5] leading-relaxed">
                  {pos.desc}
                </p>
              </div>
            </Card>
          ))}
        </div>
      </section>

      {/* 05. Technical Skills Matrix */}
      <section className="mb-16">
        <div className="flex items-center gap-2 mb-6">
          <Code2 className="h-4 w-4 text-[#FCF1D0]" />
          <h2 className="text-xs font-mono uppercase tracking-wider text-[#D4B595]">
            05. Technical Skills Matrix
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-6">
          {skillCategories.map((cat, idx) => (
            <Card
              key={idx}
              className="p-5 border-[hsla(30,15%,85%,0.08)] bg-[#1A1512]/85"
            >
              <div className="flex items-center gap-2.5 mb-3 pb-2.5 border-b border-[hsla(30,15%,85%,0.06)]">
                {cat.icon}
                <h3 className="text-sm font-bold text-[#FDFBF7] font-mono">
                  {cat.title}
                </h3>
              </div>
              <div className="flex flex-wrap gap-1.5 mb-2">
                {cat.items.map((item, iIdx) => (
                  <Badge
                    key={iIdx}
                    variant="outline"
                    className="text-xs py-0.5 px-2 text-[#FDFBF7] border-[hsla(30,15%,85%,0.15)] bg-[#241E1A]/60"
                  >
                    {item}
                  </Badge>
                ))}
              </div>
              {cat.note && (
                <p className="text-[11px] font-mono text-[#8C827A] mt-2">
                  * {cat.note}
                </p>
              )}
            </Card>
          ))}
        </div>

        {/* Relevant Coursework */}
        <Card className="p-5 border-[hsla(30,15%,85%,0.08)] bg-[#1A1512]/85">
          <div className="flex items-center gap-2 mb-3">
            <BookOpen className="h-4 w-4 text-[#FCF1D0]" />
            <h3 className="text-xs font-mono uppercase tracking-wider text-[#D4B595]">
              Relevant Computer Science & Data Science Coursework:
            </h3>
          </div>
          <div className="flex flex-wrap gap-2">
            {coursework.map((course, cIdx) => (
              <Badge
                key={cIdx}
                variant="cream"
                className="text-xs py-1 px-3"
              >
                {course}
              </Badge>
            ))}
          </div>
        </Card>
      </section>

      {/* 06. Core Principles */}
      <section className="mb-12">
        <h2 className="text-xs font-mono uppercase tracking-wider text-[#D4B595] mb-6">
          06. Engineering Philosophy & Systems Principles
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {principles.map((p, idx) => (
            <Card key={idx} className="p-6 border-[hsla(30,15%,85%,0.08)] bg-[#1A1512]/85">
              <div className="p-2.5 rounded-lg bg-[#241E1A] border border-[hsla(30,15%,85%,0.08)] w-fit mb-4">
                {p.icon}
              </div>
              <h3 className="text-base font-bold text-[#FDFBF7] mb-2">
                {p.title}
              </h3>
              <p className="text-sm text-[#C5BDB5] leading-relaxed">
                {p.desc}
              </p>
            </Card>
          ))}
        </div>
      </section>
    </div>
  );
}