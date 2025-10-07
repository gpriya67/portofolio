import React, { useState } from "react";
import { NavLink, useLocation } from "react-router-dom";
import { FiMenu, FiX } from "react-icons/fi";

const Navbar = () => {
  const location = useLocation();
  const [menuOpen,setMenuOpen] = useState(false);

 
  const allowedPaths = ["/about", "/resume", "/project", "/contact"];

  if (!allowedPaths.includes(location.pathname)) {
    return null; 
  }

  const handleLinkClick = () => {
    setMenuOpen(false); 
  };

  const navItems = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    { name: "Resume", path: "/resume" },
   /*  { name: "Project", path: "/project" }, */
    { name: "Contact", path: "/contact" },
  ];

  return (
   <div className="w-full bg-black bg-opacity-50 px-10  py-5 ">
     <nav className="   px-2 md:px-8">
      <div className="flex justify-between items-center mt-2">
        <div className=" md:ml-20 text-center">
          <span className="text-primary font-clash font-bold text-lg md:text-4xl">
           Priya
          </span>
        </div>

        {/* Desktop Menu */}
        <ul className="hidden md:flex gap-5 text-primary  font-clash cursor-pointer md:mr-20 font-semibold justify-end">
          {navItems.map((item) => (
            <li key={item.name} className="relative">
              <NavLink
                to={item.path}
                end
                className={({ isActive }) =>
                  `transition-colors duration-300 ${
                    isActive
                      ? "text-secondary after:w-full"
                      : "text-primary after:w-0"
                  } relative hover:text-secondary
                  after:content-[''] after:absolute after:left-0 after:bottom-[-5px] 
                  after:h-[2px] after:bg-secondary after:transition-all after:duration-500`
                }
              >
                {item.name}
              </NavLink>
            </li>
          ))}
        </ul>

        {/* Mobile Menu Icon */}
        <div className="md:hidden">
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="text-primary focus:outline-none"
          >
            {menuOpen ? <FiX size={24} /> : <FiMenu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className=" flex justify-center items-center">
        <ul className="bg-black bg-opacity-10 flex flex-col font-clash justify-center items-center gap-4 mt-4 md:hidden text-primary font-semibold">
          {navItems.map((item) => (
            <li key={item.name} className="relative">
              <NavLink
                to={item.path}
                end
                onClick={handleLinkClick}
                className={({ isActive }) =>
                  `transition-colors duration-300 ${
                    isActive
                      ? "text-secondary after:w-full"
                      : "text-primary after:w-0"
                  } relative hover:text-secondary
                  after:content-[''] after:absolute after:left-0 after:bottom-[-5px] 
                  after:h-[2px] after:bg-secondary after:transition-all after:duration-500`
                }
              >
                {item.name}
              </NavLink>
            </li>
          ))}
        </ul>
        </div>
      )}
    </nav>
   </div>
  );
};

export default Navbar;
