import React, { useEffect, useState } from "react";
import { MdOutlineArrowForwardIos } from "react-icons/md";
import { motion } from "framer-motion";







import { FaGithub, FaJsSquare, FaReact, FaFigma } from "react-icons/fa";
import { AiFillHtml5 } from "react-icons/ai";
import { BiLogoCss3 } from "react-icons/bi";
import {
  SiPostman,
  SiNodedotjs,
  SiExpress,
  SiMongodb,
  SiTailwindcss,
  SiRedux,
} from "react-icons/si";

const About = () => {
const skills = [
  // Frontend
  { name: "React.js", level: 90, category: "Frontend" },
  { name: "JavaScript", level: 85, category: "Frontend" },
  { name: "HTML5", level: 85, category: "Frontend" },
  { name: "CSS3", level: 85, category: "Frontend" },
  { name: "Tailwind CSS", level: 85, category: "Frontend" },
  { name: "Redux", level: 80, category: "Frontend" },

  // Backend
  { name: "Node.js", level: 80, category: "Backend" },
  { name: "Express.js", level: 80, category: "Backend" },
  { name: "MongoDB", level: 80, category: "Backend" },

  // Tools
  { name: "Git & GitHub", level: 85, category: "Tools" },
  { name: "Postman", level: 80, category: "Tools" },
];

const interest = [
  { name: "Git", icon: <FaGithub /> },
  { name: "HTML5", icon: <AiFillHtml5 /> },
  { name: "CSS3", icon: <BiLogoCss3 /> },
  { name: "JavaScript", icon: <FaJsSquare /> },
  { name: "React.js", icon: <FaReact /> },
  { name: "Tailwind CSS", icon: <SiTailwindcss /> },
  { name: "Redux", icon: <SiRedux /> },
  { name: "Node.js", icon: <SiNodedotjs /> },
  { name: "Express.js", icon: <SiExpress /> },
  { name: "MongoDB", icon: <SiMongodb /> },
  { name: "Postman", icon: <SiPostman /> },
  { name: "Figma", icon: <FaFigma /> },
];

  const [age, setAge] = useState("22.584100000");
  const [animatedLevels, setAnimatedLevels] = useState(
    new Array(skills.length).fill(0)
  );

  useEffect(() => {
    const id = setInterval(() => {
      const remainder = String(Math.floor(Math.random() * 100000)).padStart(
        3,
        "0"
      );
      setAge(`22.5841${remainder}`);
    }, 1000);

    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setAnimatedLevels((prev) =>
        prev.map((val, i) =>
          val < skills[i].level ? val + 1 : skills[i].level
        )
      );
    }, 20);

    return () => clearInterval(interval);
  }, [skills]);

  return (
    <div className=" bg-opacity-70 bg-black text-white px-5 py-5 mt-5 ">
      <section className=" ">
        <div className="flex gap-5 items-center">
          <h3 className="text-primary text-lg font-bold uppercase font-clash">
            About
          </h3>
          <span className="underline decoration-secondary text-transparent select-none">
            hello world
          </span>
        </div>

        <h1 className="text-primary text-4xl font-bold font-clash mt-3 uppercase">
          More About Me
        </h1>

        <div className="flex flex-col md:flex-row gap-10 mt-10">
          <div className="w-full md:w-1/2">
            <img
              src="/assets/PRIYA.png"
              alt="Profile"
              className="rounded-xl w-full h-full object-cover"
            />
          </div>

         
<div className="md:w-2/3">
  <h4 className="text-secondary font-clash font-semibold text-xl">
    Full Stack Developer
  </h4>

  <div className="mt-5 font-medium font-clash space-y-5 text-primary leading-relaxed">
    <p>
      I Write, Build, Debug... and Learn Something New Every Day! 🚀
    </p>

    <p>
      I am a{" "}
      <span className="text-secondary">Computer Science</span> graduate
      with a passion for technology and web development. I enjoy
      creating responsive, user-friendly applications and turning
      ideas into real-world solutions.
    </p>

    <p>
      I have hands-on project experience in{" "}
      <span className="text-secondary">Frontend Development</span>{" "}
      using React.js, JavaScript, Redux, and Tailwind CSS, along with
      backend development using Node.js, Express.js, and MongoDB.
    </p>

    <p>
      I developed{" "}
      <span className="text-secondary">FoodWise – Smart PG Management
      and Food Waste Reduction System</span>, a full-stack application
      featuring Admin and Student roles, meal management, online
      booking, and cancellation. I also implemented REST APIs,
      JWT authentication, and role-based access.
    </p>

    {/* Info Grid */}
    <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mt-5">
      <div className="flex gap-3">
        <MdOutlineArrowForwardIos
          fontSize={20}
          className="text-secondary"
        />
        <span className="text-primary">Experience: Fresher</span>
      </div>

      <div className="flex gap-3">
        <MdOutlineArrowForwardIos
          fontSize={20}
          className="text-secondary"
        />
        <span className="text-primary">
          Website: You're already here!
        </span>
      </div>

      <div className="flex gap-3">
        <MdOutlineArrowForwardIos
          fontSize={20}
          className="text-secondary"
        />
        <span className="text-primary">Degree: B.Sc. Computer Science</span>
      </div>

      <div className="flex gap-3">
        <MdOutlineArrowForwardIos
          fontSize={20}
          className="text-secondary"
        />
        <span className="text-primary text-nowrap">
          Email: priyagangadharan01@gmail.com
        </span>
      </div>
    </div>
  </div>
</div>

        </div>
      </section>
     
{/* Skills Section */}

<div className="mt-16">
  {/* Heading */}
  <div className="flex items-center gap-4 mb-10">
    <h2 className="text-primary text-3xl font-clash font-bold">
      Skills
    </h2>
    <div className="h-[2px] w-24 bg-secondary rounded-full" />
  </div>

  {/* Skill Cards */}
  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

    {skills.map((skill, index) => (
      <motion.div
        key={skill.name}
        initial={{ opacity: 0, y: 25 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: index * 0.08 }}
        className="group p-5 rounded-2xl
        border border-white/10
        bg-white/[0.04]
        backdrop-blur-md
        hover:border-secondary/60
        hover:bg-white/[0.08]
        transition-all duration-300"
      >
        {/* Skill Name */}
        <div className="flex justify-between items-center mb-3">

          <div>
            <h4 className="text-primary font-clash font-semibold text-base">
              {skill.name}
            </h4>

            <span className="text-gray-400 text-xs">
              {skill.category}
            </span>
          </div>

          <span className="text-secondary font-semibold text-sm">
            {skill.level}%
          </span>

        </div>

        {/* Progress Bar */}
        <div className="w-full h-2 rounded-full bg-gray-700/70 overflow-hidden">

          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: `${skill.level}%` }}
            viewport={{ once: true }}
            transition={{
              duration: 1.2,
              delay: index * 0.08,
              ease: "easeOut",
            }}
            className="h-full rounded-full bg-gradient-to-r
            from-orange-500 via-secondary to-yellow-400"
          />

        </div>

      </motion.div>
    ))}

  </div>
</div>

    
{/* Tech Interests Section */}

<div className="mt-20">

  {/* Heading */}
  <div className="flex items-center gap-4 mb-10">
    <h2 className="text-primary text-3xl font-clash font-bold">
      Tech Interests
    </h2>

    <div className="h-[2px] w-24 bg-secondary rounded-full" />
  </div>

  <p className="text-gray-400 font-clash mb-8">
    Technologies and tools I use to build modern web applications.
  </p>

  {/* Technology Grid */}
  <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">

    {interest.map((item, index) => (

      <motion.div
        key={item.name}
        initial={{ opacity: 0, scale: 0.8, y: 20 }}
        whileInView={{ opacity: 1, scale: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.4, delay: index * 0.07 }}
        whileHover={{ scale: 1.06, y: -7 }}
        className="group flex flex-col items-center justify-center
        gap-4 p-6 rounded-2xl
        border border-white/10
        bg-white/[0.04]
        backdrop-blur-md
        hover:bg-white/[0.09]
        hover:border-secondary/60
        transition-all duration-300 cursor-pointer"
      >

        {/* Icon */}
        <div className="text-4xl text-secondary
        group-hover:scale-125
        group-hover:text-orange-400
        transition-all duration-300">
          {item.icon}
        </div>

        {/* Technology Name */}
        <h4 className="text-primary font-clash font-semibold text-sm
        group-hover:text-secondary transition-colors duration-300">
          {item.name}
        </h4>

      </motion.div>

    ))}

  </div>
</div>

    </div>
  );
};

export default About;
