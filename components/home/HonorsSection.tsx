import React from "react";
import Link from "next/link";
import {
  GraduationCap,
  Trophy,
  Users,
  Award,
  ArrowUpRight,
  CheckCircle2,
  Sparkles,
} from "lucide-react";
import Card from "@/components/ui/Card";
import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";

export default function HonorsSection() {
  const achievements = [
    {
      title: "3rd Place — Cognizance'25",
      org: "IIT Roorkee Annual Tech Fest",
      highlight: "National Podium",
    },
    {
      title: "5th Place — Dev-Delight Hack",
      org: "Nationwide Hackathon",
      highlight: "1,000+ Participants",
    },
    {
      title: "Finalist — Odoo Hackathon",
      org: "National Round with FundGuard",
      highlight: "AI Fraud Guard",
    },
    {
      title: "Finalist — HackSmart",
      org: "Energy & Grid Intelligence",
      highlight: "VoltGuard",
    },
    {
      title: "Finalist — Ascendant Agents",
      org: "NSUT Agentics Challenge",
      highlight: "Buddy Assistant",
    },
    {
      title: "Open Source Leadership",
      org: "GSSoC & SSoC (2025) Contributor",
      highlight: "StackIt Project Admin (2026)",
    },
  ];

  return (
    <section id="credentials" className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6 border-b border-[hsla(340,20%,80%,0.1)] pb-8">
        <div>
          <div className="flex items-center gap-2 mb-3">
            <span className="h-2 w-2 rounded-full bg-[#C98CA2] shadow-[0_0_8px_rgba(201,140,162,0.6)]"></span>
            <span className="font-mono text-xs text-[#C98CA2] tracking-wider uppercase">
              // 06. ACADEMIC EXCELLENCE & HACKATHON PODIUMS
            </span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-[#FDFBF7]">
            Education & Competitive Honors
          </h2>
          <p className="mt-3 text-[#D0C5C0] text-base max-w-2xl leading-relaxed">
            Verified academic performance at DSEU, national podium finishes, hackathon finalist titles, and community leadership roles.
          </p>
        </div>

        <Link href="/about">
          <Button variant="secondary" size="md" className="group">
            View Full Bio & Credentials
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 text-[#C98CA2]" />
          </Button>
        </Link>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* 01. Education Card */}
        <Card className="p-6 sm:p-8 border-[hsla(340,20%,80%,0.1)] bg-[#1E1716]/90 flex flex-col justify-between hover:border-[#C98CA2]/30 transition-all">
          <div>
            <div className="flex items-center justify-between gap-2 mb-6">
              <div className="p-2.5 rounded-lg bg-[#2A2120] border border-[hsla(340,20%,80%,0.1)] text-[#C98CA2]">
                <GraduationCap className="h-5 w-5" />
              </div>
              <Badge variant="cream" className="text-xs font-mono">
                ACADEMIC
              </Badge>
            </div>

            <h3 className="text-xs font-mono uppercase tracking-wider text-[#C98CA2] mb-2">
              University Degree
            </h3>
            <h4 className="text-xl font-bold text-[#FDFBF7]">
              B.Tech in Data Science
            </h4>
            <p className="text-sm font-mono text-[#C98CA2] mt-1">
              Delhi Skill & Entrepreneurship University
            </p>
            <p className="text-xs font-mono text-[#9E8E92] mt-0.5">
              2024 – 2028
            </p>

            <div className="my-6 p-4 rounded-xl bg-[#120E0D]/85 border border-[#C98CA2]/25">
              <span className="text-[10px] font-mono text-[#9E8E92] uppercase tracking-wider block">
                CUMULATIVE GRADE POINT AVERAGE
              </span>
              <div className="flex items-baseline gap-2 mt-1">
                <span className="text-3xl font-mono font-bold text-[#C98CA2]">
                  9.31
                </span>
                <span className="text-xs font-mono text-[#D0C5C0]">/ 10.0 CGPA</span>
              </div>
            </div>

            <div className="pt-4 border-t border-[hsla(340,20%,80%,0.1)]">
              <h5 className="text-xs font-mono text-[#9E8E92] uppercase tracking-wider mb-1">
                Senior Secondary Schooling:
              </h5>
              <p className="text-sm font-semibold text-[#FDFBF7]">
                Sachdeva Public School, Pitampura
              </p>
              <p className="text-xs font-mono text-[#D0C5C0]">
                CBSE Senior Secondary Education
              </p>
            </div>
          </div>
        </Card>

        {/* 02. Hackathon Podiums & Honors */}
        <Card className="p-6 sm:p-8 border-[hsla(340,20%,80%,0.1)] bg-[#1E1716]/90 flex flex-col justify-between hover:border-[#C98CA2]/30 transition-all lg:col-span-1">
          <div>
            <div className="flex items-center justify-between gap-2 mb-6">
              <div className="p-2.5 rounded-lg bg-[#2A2120] border border-[hsla(340,20%,80%,0.1)] text-[#C98CA2]">
                <Trophy className="h-5 w-5" />
              </div>
              <Badge variant="rose" className="text-xs font-mono">
                COMPETITIVE WINS
              </Badge>
            </div>

            <h3 className="text-xs font-mono uppercase tracking-wider text-[#C98CA2] mb-2">
              Podiums & Finalist Honors
            </h3>

            <div className="space-y-3.5 my-4">
              {achievements.slice(0, 4).map((a, idx) => (
                <div
                  key={idx}
                  className="p-3 rounded-lg bg-[#120E0D]/75 border border-[hsla(340,20%,80%,0.08)] flex items-start justify-between gap-2"
                >
                  <div>
                    <p className="text-xs font-bold text-[#FDFBF7]">
                      {a.title}
                    </p>
                    <p className="text-[11px] text-[#9E8E92] font-mono mt-0.5">
                      {a.org}
                    </p>
                  </div>
                  <span className="text-[10px] font-mono font-medium text-[#C98CA2] bg-[#2A2120] px-2 py-0.5 rounded shrink-0 border border-[hsla(340,20%,80%,0.1)]">
                    {a.highlight}
                  </span>
                </div>
              ))}
            </div>

            <div className="pt-3 border-t border-[hsla(340,20%,80%,0.1)] flex items-center justify-between text-xs font-mono text-[#D0C5C0]">
              <span>Finalist at Odoo, HackSmart & NSUT</span>
              <Sparkles className="h-3.5 w-3.5 text-[#C98CA2]" />
            </div>
          </div>
        </Card>

        {/* 03. Leadership & Responsibility */}
        <Card className="p-6 sm:p-8 border-[hsla(340,20%,80%,0.1)] bg-[#1E1716]/90 flex flex-col justify-between hover:border-[#C98CA2]/30 transition-all">
          <div>
            <div className="flex items-center justify-between gap-2 mb-6">
              <div className="p-2.5 rounded-lg bg-[#2A2120] border border-[hsla(340,20%,80%,0.1)] text-[#C98CA2]">
                <Users className="h-5 w-5" />
              </div>
              <Badge variant="outline" className="text-xs font-mono border-[#C98CA2]/30 text-[#C98CA2]">
                LEADERSHIP
              </Badge>
            </div>

            <h3 className="text-xs font-mono uppercase tracking-wider text-[#C98CA2] mb-2">
              Positions of Responsibility
            </h3>

            <div className="space-y-4 my-4">
              <div className="p-4 rounded-xl bg-[#120E0D]/80 border border-[hsla(340,20%,80%,0.08)]">
                <span className="text-[10px] font-mono text-[#C98CA2] uppercase tracking-wider">
                  2024 — Present
                </span>
                <h4 className="text-sm font-bold text-[#FDFBF7] mt-1">
                  Placement Cell Member
                </h4>
                <p className="text-xs font-mono text-[#C98CA2] mt-0.5">
                  Delhi Skill & Entrepreneurship University
                </p>
                <p className="text-xs text-[#D0C5C0] mt-2 leading-relaxed">
                  Coordinating industry connections, recruitment drives, and student readiness programs across technical cohorts.
                </p>
              </div>

              <div className="p-4 rounded-xl bg-[#120E0D]/80 border border-[hsla(340,20%,80%,0.08)]">
                <span className="text-[10px] font-mono text-[#C98CA2] uppercase tracking-wider">
                  2025 — Present
                </span>
                <h4 className="text-sm font-bold text-[#FDFBF7] mt-1">
                  Vice President
                </h4>
                <p className="text-xs font-mono text-[#C98CA2] mt-0.5">
                  Geek Room, DSEU
                </p>
                <p className="text-xs text-[#D0C5C0] mt-2 leading-relaxed">
                  Directing community initiatives, spearheading hackathons, and mentoring junior engineers in AI and web development.
                </p>
              </div>
            </div>

            <div className="pt-3 border-t border-[hsla(340,20%,80%,0.1)] text-xs font-mono text-[#9E8E92]">
              Open Source Admin: StackIt (2026) • Contributor: GSSoC & SSoC
            </div>
          </div>
        </Card>
      </div>
    </section>
  );
}
