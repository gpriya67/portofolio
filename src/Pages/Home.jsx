import React, { useEffect, useState } from "react";
import { FaGithubSquare, FaInstagram } from "react-icons/fa";
import { FaLinkedin } from "react-icons/fa";
import { NavLink } from "react-router-dom";
import { IoMdClose } from "react-icons/io";
import { IoIosMenu } from "react-icons/io";
import Typewriter from "typewriter-effect";

const Home = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (menuOpen) {
      document.body.classList.add("overflow-hidden");
    } else {
      document.body.classList.remove("overflow-hidden");
    }
    return () => document.body.classList.remove("overflow-hidden");
  }, [menuOpen]);
  return (
    <>
      <div className="hidden md:flex justify-between items-center relative  h-screen px-5 ">
        <div>
          <div className="text-primary text-[25px] font-clash flex items-center gap-2 font-medium">
            Hey, There! <span className="animate-wave inline-block">👋</span>
          </div>
          <p className=" s text-[70px] text-primary font-bold font-clash">
            I'm Priya
          </p>
          <p className="flex gap-2 text-[30px] text-primary font-clash font-medium">
            a{" "}
            <span className="underline underline-offset-[8px] decoration-secondary">
             <Typewriter
  options={{
    strings: [
      "Full Stack Developer",
      "React.js Developer",
      "Frontend Developer",
      "Backend Developer",
      "MERN Stack Developer",
     
    ],
    autoStart: true,
    loop: true,
    delay: 60,
    deleteSpeed: 40,
  }}
/>
            </span>{" "}
            from TamilNadu.
          </p>
          <ul className="flex gap-5 text-primary mt-10 cursor-pointer font-clash font-semibold">
            {[
              { name: "Home", path: "/" },
              { name: "About", path: "/about" },
              { name: "Resume", path: "/resume" },
              /*  { name: "Project", path: "/project" }, */
              { name: "Contact", path: "/contact" },
            ].map((item) => (
              <li key={item.name} className="relative">
                <NavLink
                  to={item.path}
                  end
                  className={({ isActive }) =>
                    `relative transition-colors duration-300 ${
                      isActive
                        ? "text-secondary after:w-full"
                        : "text-primary after:w-0"
                    } hover:text-secondary
          after:content-[''] after:absolute after:left-0 after:bottom-[-5px]
          after:h-[2px] after:bg-secondary after:transition-all after:duration-500`
                  }
                >
                  {item.name}
                </NavLink>
              </li>
            ))}
          </ul>

          <div className=" flex gap-5 mt-10">
            <div className=" w-10 h-10  flex justify-center rounded-full bg-primary bg-opacity-20 cursor-pointer">
              <a
                href="https://www.instagram.com/67priya067/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 flex justify-center items-center rounded-full bg-primary bg-opacity-20 hover:bg-opacity-30 transition"
              >
                <FaInstagram fontSize={22} className="text-secondary" />
              </a>
            </div>
            <div className=" w-10 h-10  flex justify-center rounded-full bg-primary bg-opacity-20 cursor-pointer">
              <a href="https://www.linkedin.com/in/priya-gangadhran-9b641b3b3/">
                <FaLinkedin
                  fontSize={22}
                  className="  text-secondary items-center mt-2 "
                />
              </a>
            </div>
            <div className=" w-10 h-10  flex justify-center rounded-full bg-primary bg-opacity-20 cursor-pointer">
              <a href="https://github.com/gpriya67">
                <FaGithubSquare
                  fontSize={22}
                  className="  text-secondary items-center mt-2 "
                />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* mobile responsive */}
      <div className="fixed inset-0 md:hidden  ">
        <div className="flex justify-end items-center p-4">
          <button
            className="text-secondary  bg-opacity-10 p-2 rounded-lg shadow-sm hover:scale-105 transition"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? (
              <IoMdClose size={22} onClick={() => setMenuOpen(false)} />
            ) : (
              <IoIosMenu size={22} />
            )}
          </button>
        </div>
        <div className="flex flex-col items-center mt-[30%]    ">
          <h1 className="text-primary font-clash text-[40px]  font-semibold flex items-center gap-2">
            Hey, There! <span className="animate-wave inline-block">👋</span>
          </h1>
          <p className="text-[60px] font-clash  font-bold text-primary mt-3">
            I'm Priya
          </p>
          <p className="flex gap-2 text-[30px] text-primary font-clash font-medium">
            a{" "}
            <span className="underline underline-offset-[8px] decoration-secondary">
             <Typewriter
  options={{
    strings: [
      "Full Stack Developer",
      "React.js Developer",
      "Frontend Developer",
      "Backend Developer",
      "MERN Stack Developer",
     
    ],
    autoStart: true,
    loop: true,
    delay: 60,
    deleteSpeed: 40,
  }}
/>
            </span>{" "}
          </p>
          <p className=" text-primary text-nowrap mt-2 font-clash">
            {" "}
            from TamilNadu.
          </p>

          <div className="flex gap-6 mt-8">
            <a
              href="https://www.instagram.com/67priya067/"
              className="w-12 h-12 flex justify-center items-center rounded-full bg-primary bg-opacity-20 shadow-md hover:scale-110 transition"
            >
              <FaInstagram size={22} className="text-secondary" />
            </a>

            <a
              href="https://www.linkedin.com/in/priya-gangadhran-9b641b3b3/"
              className="w-12 h-12 flex justify-center items-center rounded-full bg-primary bg-opacity-20 shadow-md hover:scale-110 transition"
            >
              <FaLinkedin size={22} className="text-secondary" />
            </a>
            <a
              href="https://github.com/gpriya67"
              className="w-12 h-12 flex justify-center items-center rounded-full bg-primary bg-opacity-20 shadow-md hover:scale-110 transition"
            >
              <FaGithubSquare size={22} className="text-secondary" />
            </a>
          </div>
        </div>

        {/* 🔹 Overlay Menu */}
        {menuOpen && (
          <div className="fixed inset-0  bg-opacity-70 flex flex-col  z-50">
            <div className="flex justify-end items-center p-4">
              <button className="text-secondary  bg-opacity-10 p-2 rounded-lg shadow-sm hover:scale-105 transition">
                <IoMdClose fontSize={22} onClick={() => setMenuOpen(false)} />
              </button>
            </div>
            <ul className="flex flex-col gap-6 justify-center font-clash h-screen items-center text-white text-lg font-medium">
              {[
                { name: "Home", path: "/" },
                { name: "About", path: "/about" },
                { name: "Resume", path: "/resume" },
                /*  { name: "Project", path: "/project" }, */
                { name: "Contact", path: "/contact" },
              ].map((item) => (
                <li key={item.name}>
                  <NavLink
                    to={item.path}
                    end
                    className={({ isActive }) =>
                      `relative transition duration-200 ${
                        isActive
                          ? "text-secondary font-clash font-semibold"
                          : "text-primary"
                      } hover:text-secondary`
                    }
                    onClick={() => setMenuOpen(false)}
                  >
                    {item.name}
                  </NavLink>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </>
  );
};

export default Home;
