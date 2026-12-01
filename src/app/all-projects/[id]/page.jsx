
import projects from "@/data/projects.json";
import Image from "next/image";
import Link from "next/link";

import {
  MapPin,
  ShieldCheck,
  ClipboardList,
  Map,
  ChartNoAxesCombined,
  Activity,
  Sparkles,
  ArrowUpRight,
  CheckCircle2,
  Target,
  Dumbbell,
  Calculator,
  Flame,
  FilePlus2,
  Building2,
  History,
  Camera,
  Ticket,
  Search,
  CreditCard,
  MonitorSmartphone,
  LayoutGrid,
  ShoppingCart,
  Palette,
  BookOpen,
  Library,
  Users,
  CalendarDays,
  Heart,
  Contact,
  LayoutDashboard,
  ArrowLeft,
} from "lucide-react";

// Dynamic icon mapping
const iconMap = {
  MapPin,
  ShieldCheck,
  ClipboardList,
  Map,
  ChartNoAxesCombined,
  Activity,
  CheckCircle2,
  Target,
  Dumbbell,
  Calculator,
  Flame,
  FilePlus2,
  Building2,
  History,
  Camera,
  Ticket,
  Search,
  CreditCard,
  MonitorSmartphone,
  LayoutGrid,
  ShoppingCart,
  Palette,
  BookOpen,
  Library,
  Users,
  CalendarDays,
  Heart,
  Contact,
  LayoutDashboard,
};

export default async function ProjectDetailsPage({ params }) {
  const { id } = await params;

  const project = projects.find(
    (item) => item.id === Number(id)
  );

  // Project Not Found
  if (!project) {
    return (
      <section className="flex min-h-screen items-center justify-center bg-[#0F172A] px-6 text-white">
        <div className="text-center">
          <h1 className="text-3xl font-bold">
            Project Not Found
          </h1>

          <p className="mt-3 text-slate-400">
            The project you are looking for does not exist.
          </p>

          <Link
            href="/"
            className="mt-6 inline-block rounded-xl bg-blue-500 px-6 py-3 font-medium transition hover:bg-blue-600"
          >
            Back to Home
          </Link>
        </div>
      </section>
    );
  }

  return (
    <section className="min-h-screen bg-[#0F172A] py-24 text-white">
      <div className="mx-auto container px-6">

        <Link
            href="/"
            className="mt-6 flex items-center gap-2 text-blue-500 px-6 py-3 font-medium transition"
          >
            <ArrowLeft size={19} />
            Back to Home
          </Link>

        {/* Project Image */}
        <div className="overflow-hidden rounded-2xl border border-slate-700/50">
          <Image
            src={project.image}
            alt={project.title}
            width={1000}
            height={600}
            priority
            className="h-auto w-full object-cover transition-transform duration-700 hover:scale-[1.02]"
          />
        </div>

        {/* Project Information */}
        <div className="mt-8">
          <h1 className="text-4xl font-bold tracking-tight md:text-5xl">
            {project.title}
          </h1>

          <p className="mt-3 text-lg font-medium text-blue-400">
            {project.subtitle}
          </p>

          <p className="mt-6 max-w-4xl text-base leading-8 text-slate-300">
            {project.description}
          </p>
        </div>

        {/* Technologies */}
        {project.technologies?.length > 0 && (
          <div className="mt-10">
            <h2 className="mb-5 text-xl font-semibold">
              Technologies Used
            </h2>

            <div className="flex flex-wrap gap-3">
              {project.technologies.map((tech, index) => (
                <span
                  key={index}
                  className="rounded-lg border border-blue-500/20 bg-blue-500/10 px-4 py-2 text-sm font-medium text-blue-300 transition duration-300 hover:border-blue-500/50 hover:bg-blue-500/20"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Key Features */}
        {project.keyFeatures?.length > 0 && (
          <div className="mt-24">

            {/* Section Heading */}
            <div className="mb-12 max-w-2xl">
              <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-blue-500/20 bg-blue-500/10 px-4 py-2 text-sm font-medium text-blue-400">
                WHAT IT OFFERS
              </div>

              <h2 className="text-3xl font-bold tracking-tight md:text-4xl">
                Key Features
              </h2>

              <p className="mt-4 leading-7 text-slate-400">
                Explore the powerful features that make this
                project functional, efficient, and user-friendly.
              </p>

              <div className="mt-6 h-1 w-16 rounded-full bg-blue-500" />
            </div>

            {/* Feature Cards */}
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">

              {project.keyFeatures.map((feature, index) => {
                const Icon = iconMap[feature.icon] || CheckCircle2;

                return (
                  <div
                    key={index}
                    className="group relative overflow-hidden rounded-2xl border border-slate-700/70 bg-[#111C32] p-6 transition-all duration-300 hover:-translate-y-2 hover:border-blue-500/50 hover:bg-[#16243D] hover:shadow-xl hover:shadow-blue-950/30"
                  >
                    {/* Decorative Glow */}
                    <div className="absolute -right-10 -top-10 h-28 w-28 rounded-full bg-blue-500/5 blur-2xl transition-all duration-300 group-hover:bg-blue-500/15" />

                    <div className="relative z-10">

                      {/* Icon & Number */}
                      <div className="mb-6 flex items-center justify-between">
                        <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-blue-500/20 bg-blue-500/10 text-blue-400 transition-all duration-300 group-hover:border-blue-500 group-hover:bg-blue-500 group-hover:text-white">
                          <Icon size={23} strokeWidth={1.8} />
                        </div>

                        <span className="text-sm font-semibold tracking-wider text-slate-600">
                          {String(index + 1).padStart(2, "0")}
                        </span>
                      </div>

                      {/* Feature Title */}
                      <h3 className="mb-3 text-lg font-semibold leading-snug text-slate-100 transition-colors group-hover:text-blue-400">
                        {feature.title}
                      </h3>

                      {/* Feature Description */}
                      <p className="text-sm leading-7 text-slate-400">
                        {feature.description}
                      </p>

                      {/* Bottom Icon */}
                      <div className="mt-6 flex justify-end text-slate-600 transition-all duration-300 group-hover:translate-x-1 group-hover:text-blue-400">
                        <ArrowUpRight size={19} />
                      </div>

                    </div>
                  </div>
                );
              })}

            </div>
          </div>
        )}

        {/* Project Links */}
        <div className="mt-20 flex flex-wrap gap-4 border-t border-slate-700/60 pt-10">

          <Link
            href={project.live}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-xl bg-blue-500 px-6 py-3 font-semibold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-blue-600 hover:shadow-lg hover:shadow-blue-500/20"
          >
            Live Demo
            <ArrowUpRight size={18} />
          </Link>

          <Link
            href={project.code}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-xl border border-blue-500/50 px-6 py-3 font-semibold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-blue-500/10"
          >
            GitHub
            <ArrowUpRight size={18} />
          </Link>

        </div>

      </div>
    </section>
  );
}
