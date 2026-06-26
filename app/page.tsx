"use client";
import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import {
  FileText,
  ChevronDown,
  LogOut,
  User,
  ArrowRight,
  Upload,
  Zap,
  BarChart2,
  CheckCircle2,
  Target,
  Sparkles,
  AlertCircle,
  TrendingUp,
} from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";
import { useRouter } from "next/navigation";

// ─── Auth-aware Navbar ────────────────────────────────────────────────────────

function Navbar() {
  const { user, logout } = useAuth();
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", onClick);
    return () => document.removeEventListener("mousedown", onClick);
  }, []);

  const handleLogout = () => {
    logout();
    setOpen(false);
    router.push("/");
  };

  const firstName = user?.name?.split(" ")[0] ?? "";

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-200 ${
        scrolled
          ? "bg-white/98 backdrop-blur-sm shadow-md border-b border-slate-200"
          : "bg-white/80 backdrop-blur-sm border-b border-slate-100"
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2.5 group">
          <div className="w-9 h-9 rounded-xl bg-blue-600 flex items-center justify-center shadow-md group-hover:shadow-lg transition-shadow">
            <FileText style={{ width: 18, height: 18, color: "#fff" }} />
          </div>
          <div>
            <p className="text-sm font-bold text-slate-900 leading-none">Resume Analyzer</p>
            <p className="text-[10px] text-slate-500 mt-0.5">AI-Powered Analysis</p>
          </div>
        </Link>

        {/* Nav links */}
        <nav className="hidden md:flex items-center gap-7">
          <a href="#how-it-works" className="text-sm font-medium text-slate-600 hover:text-blue-600 transition-colors">
            How it works
          </a>
          <a href="#features" className="text-sm font-medium text-slate-600 hover:text-blue-600 transition-colors">
            Features
          </a>
        </nav>

        {/* Auth */}
        <div className="flex items-center gap-3">
          {user ? (
            <div className="relative" ref={menuRef}>
              <button
                onClick={() => setOpen((v) => !v)}
                className="flex items-center gap-2 rounded-full pl-1 pr-3 py-1 hover:bg-slate-100 transition-colors border border-slate-200"
              >
                <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center shrink-0">
                  <User className="w-4 h-4 text-blue-600" />
                </div>
                <span className="text-sm font-semibold text-slate-800">{firstName}</span>
                <ChevronDown className={`w-3.5 h-3.5 text-slate-500 transition-transform ${open ? "rotate-180" : ""}`} />
              </button>
              {open && (
                <div className="absolute right-0 top-full mt-2 w-52 rounded-2xl border border-slate-200 bg-white shadow-xl py-2 z-50">
                  <div className="px-4 py-2.5 border-b border-slate-100">
                    <p className="text-sm font-semibold text-slate-900 truncate">{user.name}</p>
                    <p className="text-xs text-slate-500 truncate mt-0.5">{user.email}</p>
                  </div>
                  <Link
                    href="/dashboard"
                    onClick={() => setOpen(false)}
                    className="flex items-center gap-2.5 px-4 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50 hover:text-slate-900 transition-colors"
                  >
                    <BarChart2 className="w-4 h-4 text-blue-500" />
                    Go to Dashboard
                  </Link>
                  <button
                    onClick={handleLogout}
                    className="w-full flex items-center gap-2.5 px-4 py-2.5 text-sm font-medium text-slate-600 hover:bg-red-50 hover:text-red-600 transition-colors"
                  >
                    <LogOut className="w-4 h-4" />
                    Sign out
                  </button>
                </div>
              )}
            </div>
          ) : (
            <>
              <Link
                href="/login"
                className="text-sm font-semibold text-slate-700 hover:text-blue-600 transition-colors px-4 py-2 rounded-xl hover:bg-blue-50"
              >
                Sign in
              </Link>
              <Link
                href="/signup"
                className="text-sm font-semibold bg-blue-600 text-white rounded-xl px-5 py-2 hover:bg-blue-700 transition-colors shadow-sm hover:shadow-md"
              >
                Get started
              </Link>
            </>
          )}
        </div>
      </div>
    </header>
  );
}

// ─── Hero ─────────────────────────────────────────────────────────────────────

function Hero({ isLoggedIn }: { isLoggedIn: boolean }) {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center text-center px-6 pt-20 pb-16 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-br from-white via-blue-50 to-indigo-100" />
        <div
          className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[700px] rounded-full opacity-25"
          style={{ background: "radial-gradient(ellipse at center, #3b82f6 0%, transparent 70%)" }}
        />
      </div>

      {/* Pill badge */}
      <div className="inline-flex items-center gap-1.5 bg-white border-2 border-blue-200 text-blue-700 text-xs font-bold rounded-full px-4 py-2 shadow-md mb-8">
        <Sparkles className="w-3.5 h-3.5" />
        AI-Powered · Instant · Free to try
      </div>

      {/* Headline */}
      <h1 className="text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight text-slate-900 max-w-3xl leading-[1.07] mb-6">
        Know exactly how your{" "}
        <span
          className="text-transparent bg-clip-text"
          style={{ backgroundImage: "linear-gradient(135deg, #2563eb 0%, #4f46e5 100%)" }}
        >
          resume scores
        </span>
      </h1>

      <p className="text-lg md:text-xl text-slate-600 font-medium max-w-xl leading-relaxed mb-10">
        Upload your resume, paste any job description. Get a match score,
        keyword gaps, strengths, and concrete improvements in seconds.
      </p>

      {/* CTA buttons */}
      <div className="flex flex-col sm:flex-row items-center gap-3 mb-4">
        {isLoggedIn ? (
          <Link
            href="/dashboard"
            className="inline-flex items-center gap-2 bg-blue-600 text-white font-bold rounded-2xl px-8 py-4 text-base hover:bg-blue-700 transition-colors shadow-lg hover:shadow-xl"
          >
            Analyze a resume <ArrowRight className="w-4 h-4" />
          </Link>
        ) : (
          <>
            <Link
              href="/signup"
              className="inline-flex items-center gap-2 bg-blue-600 text-white font-bold rounded-2xl px-8 py-4 text-base hover:bg-blue-700 transition-colors shadow-lg hover:shadow-xl"
            >
              Start for free <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/login"
              className="inline-flex items-center gap-2 bg-white border-2 border-slate-300 text-slate-800 font-semibold rounded-2xl px-7 py-4 text-base hover:bg-slate-50 hover:border-slate-400 transition-colors shadow-sm"
            >
              Sign in
            </Link>
          </>
        )}
      </div>
      <p className="text-xs text-slate-500 font-medium mb-16">No credit card required · Results in under 10 seconds</p>

    </section>
  );
}

// ─── How It Works ─────────────────────────────────────────────────────────────

const steps = [
  {
    icon: Upload,
    title: "Upload your resume",
    desc: "Drop a PDF or DOCX — up to 5 MB. No reformatting needed.",
    color: "bg-blue-100",
    iconColor: "text-blue-600",
  },
  {
    icon: FileText,
    title: "Paste the job description",
    desc: "Copy the full job posting directly from any job board.",
    color: "bg-indigo-100",
    iconColor: "text-indigo-600",
  },
  {
    icon: Zap,
    title: "Get your analysis",
    desc: "AI scores your match, flags gaps, and suggests targeted improvements.",
    color: "bg-violet-100",
    iconColor: "text-violet-600",
  },
];

function HowItWorks() {
  return (
    <section id="how-it-works" className="py-24 px-6 bg-white">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-xs font-bold text-blue-600 uppercase tracking-widest mb-3">How it works</p>
          <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900">
            Three steps to a stronger application
          </h2>
          <p className="mt-4 text-base text-slate-600 font-medium max-w-lg mx-auto">
            From upload to actionable insights — no setup, no waiting.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {steps.map((step, i) => (
            <div
              key={i}
              className="relative flex flex-col items-start gap-5 p-7 rounded-2xl bg-slate-50 border-2 border-slate-100 hover:border-blue-200 hover:shadow-lg transition-all duration-200"
            >
              <div className={`w-12 h-12 rounded-xl ${step.color} flex items-center justify-center`}>
                <step.icon className={`w-6 h-6 ${step.iconColor}`} />
              </div>
              <div>
                <p className="font-extrabold text-slate-900 text-base mb-2">{step.title}</p>
                <p className="text-sm text-slate-600 leading-relaxed">{step.desc}</p>
              </div>
              <span className="absolute top-5 right-6 text-5xl font-black text-slate-100 select-none">{i + 1}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Features ─────────────────────────────────────────────────────────────────

const features = [
  {
    title: "ATS Match Score",
    desc: "A clear percentage showing how well your resume aligns with the role's requirements, responsibilities, and keywords.",
    icon: Target,
    color: "text-blue-600",
    bg: "bg-blue-50",
    border: "border-blue-100",
  },
  {
    title: "Keyword Gap Analysis",
    desc: "See exactly which high-value skills are in the job posting but missing from your resume — so you can close the gap.",
    icon: TrendingUp,
    color: "text-indigo-600",
    bg: "bg-indigo-50",
    border: "border-indigo-100",
  },
  {
    title: "Strengths Breakdown",
    desc: "Understand what you already do well and use that as a foundation when tailoring each application.",
    icon: CheckCircle2,
    color: "text-green-600",
    bg: "bg-green-50",
    border: "border-green-100",
  },
  {
    title: "Actionable Suggestions",
    desc: "Concrete, prioritised edits — not vague advice. Every suggestion is designed to move your score higher.",
    icon: AlertCircle,
    color: "text-violet-600",
    bg: "bg-violet-50",
    border: "border-violet-100",
  },
];

function Features() {
  return (
    <section id="features" className="py-24 px-6 bg-gradient-to-b from-slate-50 to-white">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-xs font-bold text-blue-600 uppercase tracking-widest mb-3">Features</p>
          <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900">
            Everything you need to get shortlisted
          </h2>
          <p className="mt-4 text-base text-slate-600 font-medium max-w-lg mx-auto">
            Built around the actual signals recruiters and ATS systems care about.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          {features.map((f, i) => (
            <div
              key={i}
              className={`bg-white rounded-2xl border-2 ${f.border} p-6 flex gap-4 shadow-sm hover:shadow-md transition-shadow duration-200`}
            >
              <div className={`w-11 h-11 rounded-xl ${f.bg} flex items-center justify-center shrink-0 mt-0.5`}>
                <f.icon className={`w-5 h-5 ${f.color}`} />
              </div>
              <div>
                <p className="font-extrabold text-slate-900 text-base mb-1.5">{f.title}</p>
                <p className="text-sm text-slate-600 leading-relaxed">{f.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}


// ─── Footer ───────────────────────────────────────────────────────────────────

function Footer() {
  return (
    <footer className="border-t border-slate-200 py-8 px-6 bg-white">
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-center">
        <p className="text-xs text-slate-500 text-center">
          © {new Date().getFullYear()} Resume Analyzer · AI-Powered Analysis
        </p>
      </div>
    </footer>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function LandingPage() {
  const { user } = useAuth();
  const isLoggedIn = !!user;

  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <Hero isLoggedIn={isLoggedIn} />
      <HowItWorks />
      <Features />
      <Footer />
    </div>
  );
}
