
import React from "react";
import { IoLocationOutline } from "react-icons/io5";
import { IoMdPhonePortrait } from "react-icons/io";
import { MdOutlineMail } from "react-icons/md";
import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";

const summaryTimeline = [
  {
    label: "Location",
    value: "Tamil Nadu, India",
    icon: <IoLocationOutline />,
  },
  {
    label: "Phone",
    value: "+91 9500553660",
    icon: <IoMdPhonePortrait />,
  },
  {
    label: "Email",
    value: "priyagangadharan01@gmail.com",
    icon: <MdOutlineMail />,
  },
];

const skills = [
  {
    category: "Programming Language",
    items: ["JavaScript"],
  },
  {
    category: "Frontend Development",
    items: [
      "HTML5",
      "CSS3",
      "React.js",
      "Redux",
      "Redux Toolkit",
      "Tailwind CSS",
      "Responsive Web Design",
    ],
  },
  {
    category: "Backend Development",
    items: ["Node.js", "Express.js"],
  },
  {
    category: "Database",
    items: ["MongoDB"],
  },
  {
    category: "API & Authentication",
    items: [
      "REST API",
      "JWT Authentication",
      "bcrypt Password Hashing",
      "CRUD Operations",
    ],
  },
  {
    category: "Tools",
    items: ["Git", "GitHub", "VS Code", "Postman"],
  },
];

const training = [
  {
    title: "Full Stack Developer Training",
    organization: "Error Makes Clever Academy",
    duration: "08 Nov 2026 - 31 Dec 2026",
    status: "Currently Pursuing",
    duties: [
      "Learning frontend development using HTML, CSS, JavaScript, React.js, Redux, and Tailwind CSS.",
      "Gaining practical knowledge of backend development using Node.js, Express.js, and MongoDB.",
      "Practicing REST API integration, CRUD operations, authentication, and database management.",
    ],
  },
];

const projects = [
  {
    title: "FoodWise - Smart PG Management and Food Waste Reduction System",
    technologies:
      "React.js, Tailwind CSS, Node.js, Express.js, MongoDB, JWT",
    live: "https://foodwise-6kp7-qnf9zdli0-priya-7168.vercel.app/",
    github: "https://github.com/gpriya67",
    duties: [
      "Developed a responsive full-stack PG management application with separate Admin and Student roles.",
      "Implemented meal management, advance booking, cancellation, and student management features to reduce food waste.",
      "Built REST APIs using Node.js, Express.js, and MongoDB with JWT authentication and role-based access.",
    ],
  },
];

const courses = [
  "Database Management Systems",
  "Data Structures & Algorithms",
  "Operating Systems",
  "Computer Networks",
  "Web Development",
];

const Resume = () => {
  return (
    <div className="w-full min-h-screen">

      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-10 bg-black/70 mt-6 md:mt-[3%] rounded-xl">

        {/* PAGE HEADING */}

        <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-primary font-clash mb-8 pb-4">
          CHECK MY RESUME
        </h1>

        {/* MAIN CONTENT */}

        <div className="flex flex-col lg:flex-row gap-8 lg:gap-12">

          {/* LEFT COLUMN */}

          <div className="w-full lg:w-3/5 space-y-10">

            {/* SUMMARY */}

            <section>

              <h2 className="section-title text-2xl text-primary font-clash font-bold mb-5">
                Summary
              </h2>

              <div className="relative border-l-2 border-gray-700 pl-5 sm:pl-6 space-y-5">

                <div className="relative">

                  <span className="absolute -left-[30px] sm:-left-[34px] top-0 w-5 h-5 bg-secondary rounded-full"></span>

                  <h4 className="section-title text-2xl text-secondary mb-3">
                    Priya
                  </h4>

                </div>

                <p className="text-primary font-clash font-medium leading-relaxed text-sm sm:text-base">
                  Entry-Level Full Stack Developer and B.Sc. Computer Science
                  graduate with practical experience in building responsive
                  web applications using React.js, JavaScript, HTML, CSS,
                  and Tailwind CSS. Familiar with backend development using
                  Node.js, Express.js, MongoDB, REST APIs, and JWT
                  authentication. Passionate about developing user-friendly
                  applications, solving problems, and continuously improving
                  technical skills.
                </p>

                {/* CONTACT DETAILS */}

                <div className="space-y-4 pt-2">

                  {summaryTimeline.map((item, index) => (
                    <div
                      key={index}
                      className="flex items-start gap-3 text-gray-300"
                    >
                      <span className="text-secondary text-lg mt-0.5">
                        {item.icon}
                      </span>

                      <div className="min-w-0">
                        <span className="text-primary font-clash text-sm sm:text-base break-words">
                          {item.value}
                        </span>
                      </div>
                    </div>
                  ))}

                </div>

              </div>

            </section>

            {/* EDUCATION */}

            <section>

              <h2 className="section-title text-2xl text-primary font-clash font-bold mb-5">
                Education
              </h2>

              {/* DEGREE */}

              <div className="relative border-l-2 border-gray-700 pl-5 sm:pl-6 space-y-4">

                <span className="absolute -left-[11px] top-0 w-5 h-5 bg-secondary rounded-full"></span>

                <p className="text-secondary font-clash text-xl sm:text-2xl font-bold">
                  B.Sc. Computer Science
                </p>

                <span className="text-secondary text-sm font-medium">
                  Graduated: 2023
                </span>

                <p className="text-primary font-clash font-medium leading-relaxed">
                  Thiruvalluvar University - MMES Women's Arts and Science
                  College
                </p>

                <p className="text-primary font-clash font-medium">
                  Score: 80/100
                </p>

                <p className="text-primary font-clash font-medium pt-2">
                  Relevant Coursework:
                </p>

                <div className="flex flex-wrap gap-2 pt-2">

                  {courses.map((course, index) => (
                    <span
                      key={index}
                      className="px-3 py-2 rounded-full bg-primary/10 text-primary text-xs sm:text-sm font-clash"
                    >
                      {course}
                    </span>
                  ))}

                </div>

              </div>

            </section>

            {/* TRAINING */}

            <section>

              <h2 className="section-title text-2xl text-primary font-clash font-bold mb-5">
                Professional Training
              </h2>

              <div className="relative border-l-2 border-gray-700 pl-5 sm:pl-6 space-y-5">

                <span className="absolute -left-[11px] top-0 w-5 h-5 bg-secondary rounded-full"></span>

                {training.map((item, index) => (
                  <div key={index} className="space-y-3">

                    <h3 className="text-secondary text-xl font-clash font-bold">
                      {item.title}
                    </h3>

                    <p className="text-primary font-medium font-clash">
                      {item.organization}
                    </p>

                    <div className="flex flex-wrap gap-2 items-center">

                      <span className="text-secondary text-sm">
                        {item.duration}
                      </span>

                      <span className="px-3 py-1 rounded-full text-xs bg-green-500/10 text-green-400">
                        {item.status}
                      </span>

                    </div>

                    <ul className="list-disc list-outside ml-4 space-y-3 text-gray-300 text-sm sm:text-base leading-relaxed">

                      {item.duties.map((duty, i) => (
                        <li key={i}>{duty}</li>
                      ))}

                    </ul>

                  </div>
                ))}

              </div>

            </section>

          </div>

          {/* RIGHT COLUMN */}

          <div className="w-full lg:w-2/5 space-y-10">

            {/* TECHNICAL SKILLS */}

            <section>

              <h2 className="section-title text-2xl text-primary font-clash font-bold mb-5">
                Technical Skills
              </h2>

              <div className="relative border-l-2 border-gray-700 pl-5 sm:pl-6 space-y-6">

                <span className="absolute -left-[11px] top-0 w-5 h-5 bg-secondary rounded-full"></span>

                {skills.map((skill, index) => (
                  <div key={index} className="space-y-3">

                    <h3 className="text-secondary text-lg font-clash font-semibold">
                      {skill.category}
                    </h3>

                    <div className="flex flex-wrap gap-2">

                      {skill.items.map((item, i) => (
                        <span
                          key={i}
                          className="px-3 py-2 rounded-lg bg-white/10 border border-white/10 text-primary text-xs sm:text-sm font-clash hover:border-secondary hover:text-secondary transition-all duration-300"
                        >
                          {item}
                        </span>
                      ))}

                    </div>

                  </div>
                ))}

              </div>

            </section>

            {/* PROJECTS */}

            <section>

              <h2 className="section-title text-2xl text-primary font-clash font-bold mb-5">
                Projects
              </h2>

              <div className="relative border-l-2 border-gray-700 pl-5 sm:pl-6 space-y-6">

                <span className="absolute -left-[11px] top-0 w-5 h-5 bg-secondary rounded-full"></span>

                {projects.map((project, index) => (
                  <div key={index} className="space-y-4">

                    <h3 className="text-secondary text-xl font-clash font-bold leading-snug">
                      {project.title}
                    </h3>

                    <div>
                      <p className="text-primary text-sm font-semibold mb-2">
                        Technologies Used:
                      </p>

                      <p className="text-gray-300 text-sm leading-relaxed">
                        {project.technologies}
                      </p>
                    </div>

                    {/* PROJECT LINKS */}

                    <div className="flex flex-wrap gap-4">

                      <a
                        href={project.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 text-secondary text-sm hover:text-orange-300 transition-colors"
                      >
                        Live Project
                        <FaExternalLinkAlt size={11} />
                      </a>

                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 text-secondary text-sm hover:text-orange-300 transition-colors"
                      >
                        GitHub
                        <FaGithub size={15} />
                      </a>

                    </div>

                    {/* PROJECT DESCRIPTION */}

                    <ul className="list-disc list-outside ml-4 space-y-3 text-gray-300 text-sm sm:text-base leading-relaxed">

                      {project.duties.map((duty, i) => (
                        <li key={i}>{duty}</li>
                      ))}

                    </ul>

                  </div>
                ))}

              </div>

            </section>

            {/* CORE SKILLS */}

            <section>

              <h2 className="section-title text-2xl text-primary font-clash font-bold mb-5">
                Core Strengths
              </h2>

              <div className="flex flex-wrap gap-2">

                {[
                  "Problem-solving",
                  "Debugging",
                  "Communication",
                  "Team Collaboration",
                  "Adaptability",
                  "Quick Learning",
                  "Reusable Components",
                ].map((item, index) => (
                  <span
                    key={index}
                    className="px-3 py-2 rounded-full bg-white/10 text-primary text-xs sm:text-sm border border-white/10 hover:border-secondary transition-all"
                  >
                    {item}
                  </span>
                ))}

              </div>

            </section>

          </div>

        </div>

      </main>

    </div>
  );
};

export default Resume;
