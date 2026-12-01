"use client"
import { Card, Button } from "@heroui/react";
import Image from "next/image";
import Link from 'next/link';
import { motion } from "framer-motion";
import { FaArrowRight } from "react-icons/fa6";


const projects = [
  {
    id: 1,
    title: "Fitora",
    subtitle: "Fitness planner platform",
    image: "/images/fitora.png",
    description: "Fitora is a modern fitness planner platform that helps users set fitness goals, plan and track workouts, calculate BMI and calorie requirements, monitor progress, and manage their fitness journey through an organized and user-friendly interface.",
    live: "https://fitora-fitness.vercel.app",
    code: "https://github.com/Developer-Moy/Fitora",
    technologies: ["Next.js", "Typescript", "Express.js", "Node.js", "JavaScript", "MongoDB", "Mongoose", "BetterAuth", "Tailwind"]
  },
  {
    id: 2,
    title: "CivicPulse",
    subtitle: "Advanced Smart City Infrastructure Management Platform",
    image: "/images/civicpulse.png",
    description: "CivicPulse is a full-stack Smart City Infrastructure Management Platform designed to improve urban service delivery and citizen engagement. It enables citizens to report infrastructure issues, track complaint progress, and stay informed about resolutions. Administrators and department managers can manage departments, assign maintenance tasks, monitor workflows, and analyze city infrastructure issues through a centralized dashboard.",
    live: "https://civicpulse-teal-nine.vercel.app",
    code: "https://github.com/Gazi-Md-Salauddin/CivicPulse",
    technologies: ["Next.js", "Express.js", "Node.js", "TypeScript", "PostgreSQL", "Leaflet", "Cloudinary", "BetterAuth", "Tailwind"]
  },
  {
    id: 3,
    title: "Travelo",
    subtitle: "Online ticket booking platform",
    image: "/images/traveloImg.png",
    description: "Travelo is a full-stack online ticket booking platform that allows users to search, book, and manage travel tickets with ease. It features secure authentication, responsive design, real-time booking management, and a modern user interface. The project was built to practice full-stack development using Next.js, Express.js, MongoDB, and BetterAuth while focusing on performance, scalability, and user experience.",
    live: "https://travelo-dun-two.vercel.app",
    code: "https://github.com/Gazi-Md-Salauddin/travelo",
    technologies: ["Next.js", "Express.js", "Node.js", "JavaScript", "MongoDB", "BetterAuth", "Stripe", "Tailwind"]
  }
];


const ProjectCard = () => {

  return (
    <section id="projects" className="py-18 bg-[#020617] text-white">
      <motion.div initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true, amount: 0.3 }} className="container mx-auto px-6">

        <div className="text-center mb-14">
          <p className="text-sm lg:text-xl uppercase mb-3 text-blue-400">
            Featured Projects
          </p>
          <h2 className="mt-2 text-3xl md:text-4xl lg:text-5xl font-bold text-white">Things I&apos;ve Built</h2>
          <p className="text-gray-400 py-6">A collection of projects where I turned ideas into functional and user-friendly applications.</p>

        </div>


        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

          {projects.map((project) => (
            <Card key={project.id} className="bg-white/5 border border-white/10 hover:shadow-[0_0_30px_rgba(59,130,246,0.5)]">

              <div className="flex items-center justify-center rounded-t-lg">
                <Image src={project.image} alt={project.title} width={300} height={300} className="w-full object-cover rounded-t-lg" />
              </div>
              <div className="flex flex-wrap gap-2">
                {project.technologies.map((tech, index) =>
                  <p className="bg-blue-500/10 border border-blue-500/20 rounded-lg text-sm p-2 text-blue-500" key={index}>{tech}</p>
                )}
              </div>
              <h3 className="mt-4 font-bold">
                {project.title}
              </h3>

              <p className="text-gray-400 text-sm">
                {project.subtitle}
              </p>

              <div className="flex justify-end gap-2 py-4">
                <Link href={`/all-projects/${project.id}`} className="flex items-center gap-2 bg-blue-500 rounded-lg p-2">View Details<FaArrowRight/></Link>
              </div>

            </Card>
          ))}

        </div>

        <div className="pt-16 text-center">
          <Link href="/all-projects" className="border hover:border-blue-500 hover:text-blue-500 text-center rounded-lg p-2">View All Projects</Link>
        </div>

      </motion.div>
    </section>
  );
};
export default ProjectCard;