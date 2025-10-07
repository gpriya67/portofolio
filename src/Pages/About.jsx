import React, { useEffect, useState } from "react";
import { MdOutlineArrowForwardIos } from "react-icons/md";
import { motion } from "framer-motion";
import { FaGithub } from "react-icons/fa";
import { AiFillHtml5 } from "react-icons/ai";
import { BiLogoCss3 } from "react-icons/bi";
import { FaJsSquare } from "react-icons/fa";
import { SiPostman } from "react-icons/si";
import { FaReact } from "react-icons/fa6";
import { FaFigma } from "react-icons/fa6";

const About = () => {
  const skills = [
    { name: "React.js", level: 90 },
    { name: "JavaScript", level: 85 },
    { name: "Html", level: 80 },
    { name: "Css", level: 80 },
    { name: "Tailwind CSS", level: 80 },
    { name: "Git & GitHub", level: 85 },
  ];

  const interest = [
    { name: "git", icon: <FaGithub fontSize={20} /> },
    { name: "html", icon: <AiFillHtml5 fontSize={20} /> },
    { name: "css ", icon: <BiLogoCss3 fontSize={20} /> },
    { name: "js", icon: <FaJsSquare fontSize={20} /> },
    { name: "postman", icon: <SiPostman fontSize={20} /> },
    { name: "react", icon: <FaReact fontSize={20} /> },
    { name: "figma", icon: <FaFigma fontSize={20} /> },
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
              Software Developer
            </h4>

            <div className="mt-5 font-medium font-clash space-y-5 text-primary leading-relaxed">
              <p>
                I Write, Test, Commit... and debug (more than I'd like to admit
                😂)
              </p>

              <p>
                I started my journey as a{" "}
                <span className="text-secondary">Computer Science</span> student
                with a deep curiosity for technology and how things work. During
                college, I explored machine learning, cloud computing, and
                software development, constantly expanding my skill set.
              </p>

              <p>
                After graduating, I joined{" "}
                <span className="text-secondary">Azero Tech</span> as a Software
                Development Engineer (SDE), where I specialize in frontEnd
                development,
              </p>

              <p>
                My passion for{" "}
                <span className="text-secondary">Full-stack development</span>,{" "}
                <span className="text-secondary">DevOps</span>, and{" "}
                <span className="text-secondary">Cloud Architecture</span>{" "}
                drives me to continuously learn and adapt to emerging
                technologies. I believe in building secure, high-performance,
                and impactful solutions that enhance user experience and
                efficiency. 🚀
              </p>

              {/* Info Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mt-5">
                <div className="flex gap-3">
                  <MdOutlineArrowForwardIos
                    fontSize={20}
                    className="text-secondary"
                  />
                  <span className="text-primary">Age: {age} Years</span>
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
                  <span className="text-primary">Degree: Computer Science</span>
                </div>
                <div className="flex gap-3">
                  <MdOutlineArrowForwardIos
                    fontSize={20}
                    className="text-secondary"
                  />
                  <span className="text-primary text-nowrap">
                    Email: priyasangee37@gmail.com
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <div className="mt-10">
        <div className="flex gap-5 text-primary mb-8 text-2xl font-clash font-bold">
          Skills
          <span className="underline decoration-secondary font-clash text-transparent select-none">
            hello world
          </span>
        </div>

        <div className="grid grid-cols-2 gap-10">
          {skills.map((skill, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
            >
              <div className="flex justify-between mb-1">
                <h4 className="text-primary font-medium font-clash mt-2">
                  {skill.name}
                </h4>
                <span className="text-primary text-sm">
                  {animatedLevels[index]}%
                </span>
              </div>

              <div className="w-full bg-gray-200  h-3 overflow-hidden">
                <motion.div
                  className="bg-secondary h-3 "
                  initial={{ width: "0%" }}
                  animate={{ width: `${animatedLevels[index]}%` }}
                  transition={{ duration: 1, ease: "easeOut" }}
                />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
      <div className="mt-10">
        <div className="flex gap-5 text-primary text-nowrap font-clash mb-8 text-2xl font-bold">
          Tech-Interests
          <span className="underline decoration-secondary font-clash text-transparent select-none">
            hello world
          </span>
        </div>

        <div className="grid grid-cols-3 sm:grid-cols-3 md:grid-cols-3 lg:grid-cols-4 justify-items-center items-center gap-10">
          {interest.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
              whileHover={{ scale: 1.05, rotate: 2 }}
              className="flex items-center justify-center gap-2 px-2 py-2 rounded-md transform transition-all hover:shadow-2xl bg-white/10"
            >
              <div
                className={`text-xl text-white px-2 py-2 rounded-md shadow-lg ${
                  item.name === "git"
                    ? "bg-[#181717]"
                    : item.name === "html"
                    ? "bg-[#E44D26]"
                    : item.name === "css"
                    ? "bg-[#1572B6]"
                    : item.name === "js"
                    ? "bg-[#F7DF1E] text-black"
                    : item.name === "react"
                    ? "bg-[#61DAFB] text-black"
                    : item.name === "figma"
                    ? "bg-[#F24E1E]"
                    : item.name === "postman"
                    ? "bg-[#FF6C37]"
                    : "bg-gray-500"
                }`}
              >
                {item.icon}
              </div>
              <span className="text-white font-clash  font-semibold">
                {item.name}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default About;
