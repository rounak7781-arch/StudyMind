import { useRef } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Brain,
  Bot,
  FileText,
  BrainCircuit,
  CalendarCheck,
  NotebookPen,
  BarChart3,
  GraduationCap,
  Code,
  Database,
  Server,
  Zap,
  ArrowRight,
  CheckCircle,
  Star,
} from "lucide-react";

// ─── Animation Variants ───────────────────────────────────────────────────────
const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut", delay },
  }),
};

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
};

// ─── Data ─────────────────────────────────────────────────────────────────────
const features = [
  {
    icon: Bot,
    title: "AI Study Assistant",
    description:
      "Chat with an intelligent AI tutor powered by advanced language models. Get instant explanations, hints, and guidance tailored to your learning level.",
    color: "from-violet-500 to-indigo-500",
  },
  {
    icon: FileText,
    title: "Note Summarizer",
    description:
      "Upload or paste your lecture notes, PDFs, or textbooks and receive concise, well-structured summaries that capture every key concept.",
    color: "from-sky-500 to-cyan-500",
  },
  {
    icon: BrainCircuit,
    title: "Quiz Generator",
    description:
      "Automatically generate quizzes from any study material. Adaptive difficulty ensures you are always challenged at the right level.",
    color: "from-emerald-500 to-teal-500",
  },
  {
    icon: CalendarCheck,
    title: "Study Planner",
    description:
      "Build personalized study schedules with smart reminders. Balance subjects, track deadlines, and stay on top of every assignment.",
    color: "from-orange-500 to-amber-500",
  },
  {
    icon: BarChart3,
    title: "Progress Analytics",
    description:
      "Visualise your learning journey with detailed charts. Identify weak areas, celebrate milestones, and optimise your study strategy.",
    color: "from-pink-500 to-rose-500",
  },
  {
    icon: NotebookPen,
    title: "Smart Notebooks",
    description:
      "Organise notes by subject with rich-text editing, tagging, and AI-powered search that surfaces exactly what you need when you need it.",
    color: "from-purple-500 to-fuchsia-500",
  },
];

const steps = [
  {
    number: "01",
    title: "Create Your Account",
    description:
      "Sign up in seconds. No credit card required. Set your subjects, learning goals, and preferred study schedule.",
    icon: GraduationCap,
  },
  {
    number: "02",
    title: "Upload Your Material",
    description:
      "Import lecture slides, textbooks, or notes. Our AI instantly processes and organises everything into your personal knowledge base.",
    icon: FileText,
  },
  {
    number: "03",
    title: "Study Smarter",
    description:
      "Chat with the AI tutor, take generated quizzes, review summaries, and watch your grades improve with data-driven insights.",
    icon: Brain,
  },
];

const techStack = [
  { icon: Code, label: "React", color: "text-sky-400" },
  { icon: Server, label: "Node.js", color: "text-green-400" },
  { icon: Database, label: "MongoDB", color: "text-emerald-400" },
  { icon: BrainCircuit, label: "Python", color: "text-yellow-400" },
  { icon: Zap, label: "FastAPI", color: "text-teal-400" },
  { icon: Star, label: "Tailwind", color: "text-cyan-400" },
];

// ─── Sub-components ────────────────────────────────────────────────────────────
function FeatureCard({ feature, index }) {
  const Icon = feature.icon;
  return (
    <motion.div
      variants={fadeInUp}
      custom={index * 0.05}
      className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-white/20 hover:bg-white/10 dark:bg-gray-900/40"
    >
      <div
        className={`mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br ${feature.color} shadow-lg`}
      >
        <Icon className="h-6 w-6 text-white" />
      </div>
      <h3 className="mb-2 text-lg font-semibold text-gray-900 dark:text-white">
        {feature.title}
      </h3>
      <p className="text-sm leading-relaxed text-gray-600 dark:text-gray-400">
        {feature.description}
      </p>
      {/* subtle glow on hover */}
      <div
        className={`pointer-events-none absolute inset-0 rounded-2xl bg-gradient-to-br ${feature.color} opacity-0 transition-opacity duration-300 group-hover:opacity-5`}
      />
    </motion.div>
  );
}

function StepCard({ step, index }) {
  const Icon = step.icon;
  return (
    <motion.div
      variants={fadeInUp}
      custom={index * 0.15}
      className="flex flex-col items-center text-center"
    >
      <div className="relative mb-6">
        <span className="absolute -top-3 -right-3 text-5xl font-black text-indigo-500/10 select-none dark:text-indigo-400/10">
          {step.number}
        </span>
        <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-500 to-violet-600 shadow-xl shadow-indigo-500/25">
          <Icon className="h-8 w-8 text-white" />
        </div>
      </div>
      <h3 className="mb-3 text-xl font-bold text-gray-900 dark:text-white">
        {step.title}
      </h3>
      <p className="max-w-xs text-sm leading-relaxed text-gray-600 dark:text-gray-400">
        {step.description}
      </p>
    </motion.div>
  );
}

// ─── Main Component ────────────────────────────────────────────────────────────
export default function LandingPage() {
  const featuresRef = useRef(null);

  const scrollToFeatures = () => {
    featuresRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 dark:bg-gray-950 dark:text-white">
      {/* ── Navbar ── */}
      <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-white/80 backdrop-blur-md dark:bg-gray-950/80">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-indigo-500 to-violet-600">
              <Brain className="h-5 w-5 text-white" />
            </div>
            <span className="text-xl font-bold tracking-tight">
              StudyMind<span className="text-indigo-500"> AI</span>
            </span>
          </div>
          <nav className="hidden items-center gap-6 text-sm font-medium md:flex">
            <button
              onClick={scrollToFeatures}
              className="text-gray-600 transition hover:text-indigo-600 dark:text-gray-400 dark:hover:text-indigo-400"
            >
              Features
            </button>
            <a
              href="#how-it-works"
              className="text-gray-600 transition hover:text-indigo-600 dark:text-gray-400 dark:hover:text-indigo-400"
            >
              How It Works
            </a>
            <a
              href="#tech"
              className="text-gray-600 transition hover:text-indigo-600 dark:text-gray-400 dark:hover:text-indigo-400"
            >
              Tech
            </a>
          </nav>
          <div className="flex items-center gap-3">
            <Link
              to="/login"
              className="rounded-lg px-4 py-2 text-sm font-medium text-gray-700 transition hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-800"
            >
              Log In
            </Link>
            <Link
              to="/register"
              className="rounded-lg bg-gradient-to-r from-indigo-500 to-violet-600 px-4 py-2 text-sm font-semibold text-white shadow-md transition hover:opacity-90"
            >
              Sign Up
            </Link>
          </div>
        </div>
      </header>

      {/* ── Hero ── */}
      <section className="relative flex min-h-screen items-center justify-center overflow-hidden px-6 pt-20">
        {/* Background blobs */}
        <div className="pointer-events-none absolute inset-0 -z-10">
          <div className="absolute -top-40 -left-40 h-[600px] w-[600px] rounded-full bg-indigo-500/20 blur-3xl dark:bg-indigo-500/10" />
          <div className="absolute -bottom-40 -right-40 h-[600px] w-[600px] rounded-full bg-violet-500/20 blur-3xl dark:bg-violet-500/10" />
          <div className="absolute top-1/2 left-1/2 h-[400px] w-[400px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan-400/10 blur-3xl" />
        </div>

        <motion.div
          initial="hidden"
          animate="visible"
          variants={stagger}
          className="mx-auto max-w-4xl text-center"
        >
          <motion.div variants={fadeInUp} className="mb-6 flex justify-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-indigo-500/30 bg-indigo-500/10 px-4 py-1.5 text-sm font-medium text-indigo-600 dark:text-indigo-400">
              <Zap className="h-4 w-4" />
              Powered by cutting-edge AI
            </span>
          </motion.div>

          <motion.h1
            variants={fadeInUp}
            className="mb-6 text-5xl font-extrabold leading-tight tracking-tight sm:text-6xl md:text-7xl"
          >
            Study{" "}
            <span className="bg-gradient-to-r from-indigo-500 via-violet-500 to-cyan-500 bg-clip-text text-transparent">
              Smarter
            </span>
            ,<br />
            Not Harder
          </motion.h1>

          <motion.p
            variants={fadeInUp}
            className="mx-auto mb-10 max-w-2xl text-lg leading-relaxed text-gray-600 dark:text-gray-400"
          >
            StudyMind AI transforms the way students learn. Summarise notes,
            generate quizzes, chat with an AI tutor, and plan your studies —
            all in one intelligent platform built for academic success.
          </motion.p>

          <motion.div
            variants={fadeInUp}
            className="flex flex-col items-center justify-center gap-4 sm:flex-row"
          >
            <Link
              to="/register"
              className="group inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-indigo-500 to-violet-600 px-8 py-3.5 text-base font-semibold text-white shadow-lg shadow-indigo-500/30 transition hover:opacity-90 hover:shadow-xl"
            >
              Get Started Free
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
            <button
              onClick={scrollToFeatures}
              className="inline-flex items-center gap-2 rounded-xl border border-gray-300 bg-white px-8 py-3.5 text-base font-semibold text-gray-700 shadow-sm transition hover:border-indigo-400 hover:text-indigo-600 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-300 dark:hover:border-indigo-500 dark:hover:text-indigo-400"
            >
              Explore Features
            </button>
          </motion.div>

          {/* Social proof */}
          <motion.div
            variants={fadeInUp}
            className="mt-14 flex flex-wrap items-center justify-center gap-6 text-sm text-gray-500 dark:text-gray-500"
          >
            {["10 000+ students", "50+ institutions", "4.9 / 5 rating"].map(
              (item) => (
                <span key={item} className="flex items-center gap-1.5">
                  <CheckCircle className="h-4 w-4 text-emerald-500" />
                  {item}
                </span>
              )
            )}
          </motion.div>
        </motion.div>
      </section>

      {/* ── Features ── */}
      <section
        ref={featuresRef}
        id="features"
        className="px-6 py-28"
      >
        <div className="mx-auto max-w-7xl">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={stagger}
            className="mb-16 text-center"
          >
            <motion.span
              variants={fadeInUp}
              className="mb-3 inline-block text-sm font-semibold uppercase tracking-widest text-indigo-500"
            >
              Everything you need
            </motion.span>
            <motion.h2
              variants={fadeInUp}
              className="mb-4 text-4xl font-extrabold tracking-tight sm:text-5xl"
            >
              Features built for students
            </motion.h2>
            <motion.p
              variants={fadeInUp}
              className="mx-auto max-w-xl text-gray-600 dark:text-gray-400"
            >
              From AI-powered tutoring to smart scheduling, every tool is
              designed to help you learn more in less time.
            </motion.p>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
            variants={stagger}
            className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
          >
            {features.map((feature, i) => (
              <FeatureCard key={feature.title} feature={feature} index={i} />
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── How It Works ── */}
      <section
        id="how-it-works"
        className="relative overflow-hidden bg-gradient-to-b from-indigo-50 to-white px-6 py-28 dark:from-gray-900 dark:to-gray-950"
      >
        <div className="pointer-events-none absolute inset-0 -z-10">
          <div className="absolute top-0 left-1/2 h-[400px] w-[800px] -translate-x-1/2 rounded-full bg-indigo-500/10 blur-3xl" />
        </div>
        <div className="mx-auto max-w-7xl">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={stagger}
            className="mb-16 text-center"
          >
            <motion.span
              variants={fadeInUp}
              className="mb-3 inline-block text-sm font-semibold uppercase tracking-widest text-indigo-500"
            >
              Simple process
            </motion.span>
            <motion.h2
              variants={fadeInUp}
              className="mb-4 text-4xl font-extrabold tracking-tight sm:text-5xl"
            >
              How It Works
            </motion.h2>
            <motion.p
              variants={fadeInUp}
              className="mx-auto max-w-xl text-gray-600 dark:text-gray-400"
            >
              Get up and running in minutes. No complex setup, no steep learning
              curve — just smarter studying from day one.
            </motion.p>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={stagger}
            className="relative grid gap-12 md:grid-cols-3"
          >
            {/* connector line */}
            <div className="pointer-events-none absolute top-8 left-1/6 hidden h-0.5 w-2/3 bg-gradient-to-r from-indigo-500/30 via-violet-500/30 to-indigo-500/30 md:block" />
            {steps.map((step, i) => (
              <StepCard key={step.number} step={step} index={i} />
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── Tech Stack ── */}
      <section id="tech" className="px-6 py-28">
        <div className="mx-auto max-w-7xl">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={stagger}
            className="mb-12 text-center"
          >
            <motion.span
              variants={fadeInUp}
              className="mb-3 inline-block text-sm font-semibold uppercase tracking-widest text-indigo-500"
            >
              Built with modern tech
            </motion.span>
            <motion.h2
              variants={fadeInUp}
              className="mb-4 text-4xl font-extrabold tracking-tight sm:text-5xl"
            >
              Our Technology Stack
            </motion.h2>
            <motion.p
              variants={fadeInUp}
              className="mx-auto max-w-xl text-gray-600 dark:text-gray-400"
            >
              Reliable, scalable, and battle-tested technologies power every
              part of StudyMind AI.
            </motion.p>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={stagger}
            className="flex flex-wrap items-center justify-center gap-6"
          >
            {techStack.map((tech) => {
              const Icon = tech.icon;
              return (
                <motion.div
                  key={tech.label}
                  variants={fadeInUp}
                  className="group flex flex-col items-center gap-3 rounded-2xl border border-white/10 bg-white/5 px-8 py-6 backdrop-blur-sm transition hover:-translate-y-1 hover:border-white/20 hover:bg-white/10 dark:bg-gray-900/40"
                >
                  <Icon
                    className={`h-10 w-10 ${tech.color} transition group-hover:scale-110`}
                  />
                  <span className="text-sm font-semibold text-gray-700 dark:text-gray-300">
                    {tech.label}
                  </span>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="px-6 py-28">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={stagger}
          className="mx-auto max-w-4xl"
        >
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-indigo-600 via-violet-600 to-cyan-600 px-10 py-20 text-center shadow-2xl shadow-indigo-500/30">
            {/* decorative circles */}
            <div className="pointer-events-none absolute -top-20 -left-20 h-60 w-60 rounded-full bg-white/10 blur-2xl" />
            <div className="pointer-events-none absolute -bottom-20 -right-20 h-60 w-60 rounded-full bg-white/10 blur-2xl" />

            <motion.h2
              variants={fadeInUp}
              className="relative mb-4 text-4xl font-extrabold tracking-tight text-white sm:text-5xl"
            >
              Ready to ace your exams?
            </motion.h2>
            <motion.p
              variants={fadeInUp}
              className="relative mb-10 text-lg text-indigo-100"
            >
              Join thousands of students already using StudyMind AI to transform
              their study sessions. It is completely free to get started.
            </motion.p>
            <motion.div
              variants={fadeInUp}
              className="relative flex flex-col items-center justify-center gap-4 sm:flex-row"
            >
              <Link
                to="/register"
                className="group inline-flex items-center gap-2 rounded-xl bg-white px-8 py-3.5 text-base font-semibold text-indigo-600 shadow-lg transition hover:bg-indigo-50 hover:shadow-xl"
              >
                Create Free Account
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
              <Link
                to="/login"
                className="inline-flex items-center gap-2 rounded-xl border border-white/30 bg-white/10 px-8 py-3.5 text-base font-semibold text-white backdrop-blur-sm transition hover:bg-white/20"
              >
                Log In
              </Link>
            </motion.div>
          </div>
        </motion.div>
      </section>

      {/* ── Footer ── */}
      <footer className="border-t border-gray-200 bg-white px-6 py-12 dark:border-gray-800 dark:bg-gray-950">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-10 md:grid-cols-4">
            {/* Brand */}
            <div className="md:col-span-2">
              <div className="mb-4 flex items-center gap-2">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-indigo-500 to-violet-600">
                  <Brain className="h-5 w-5 text-white" />
                </div>
                <span className="text-xl font-bold">
                  StudyMind<span className="text-indigo-500"> AI</span>
                </span>
              </div>
              <p className="max-w-sm text-sm leading-relaxed text-gray-500 dark:text-gray-500">
                An intelligent learning platform that helps students study
                smarter with AI-powered tools, personalised insights, and
                adaptive content.
              </p>
            </div>

            {/* Product links */}
            <div>
              <h4 className="mb-4 text-sm font-semibold uppercase tracking-widest text-gray-900 dark:text-gray-100">
                Product
              </h4>
              <ul className="space-y-2 text-sm text-gray-500 dark:text-gray-500">
                {["Features", "How It Works", "Tech Stack", "Pricing"].map(
                  (item) => (
                    <li key={item}>
                      <a
                        href={`#${item.toLowerCase().replace(/ /g, "-")}`}
                        className="transition hover:text-indigo-600 dark:hover:text-indigo-400"
                      >
                        {item}
                      </a>
                    </li>
                  )
                )}
              </ul>
            </div>

            {/* Account links */}
            <div>
              <h4 className="mb-4 text-sm font-semibold uppercase tracking-widest text-gray-900 dark:text-gray-100">
                Account
              </h4>
              <ul className="space-y-2 text-sm text-gray-500 dark:text-gray-500">
                <li>
                  <Link
                    to="/register"
                    className="transition hover:text-indigo-600 dark:hover:text-indigo-400"
                  >
                    Sign Up
                  </Link>
                </li>
                <li>
                  <Link
                    to="/login"
                    className="transition hover:text-indigo-600 dark:hover:text-indigo-400"
                  >
                    Log In
                  </Link>
                </li>
                <li>
                  <a
                    href="#"
                    className="transition hover:text-indigo-600 dark:hover:text-indigo-400"
                  >
                    Privacy Policy
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="transition hover:text-indigo-600 dark:hover:text-indigo-400"
                  >
                    Terms of Service
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-gray-200 pt-8 text-sm text-gray-400 dark:border-gray-800 sm:flex-row">
            <p>© {new Date().getFullYear()} StudyMind AI. All rights reserved.</p>
            <p className="flex items-center gap-1">
              Built with
              <span className="mx-1 text-red-500">♥</span>
              for students everywhere
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
