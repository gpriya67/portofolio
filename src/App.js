import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./Pages/Home";
import About from "./Pages/About";
import Contact from "./Pages/Contact";
import Resume from "./Pages/Resume";
import Navbar from "./component/Navbar";
import { IoIosColorPalette } from "react-icons/io";
import { useEffect, useState } from "react";
import RightClickMenu from "./component/RightClickMenu"; 
import { Toaster } from "react-hot-toast";

function App() {
  const [menuVisible, setMenuVisible] = useState(false);
  const [menuPosition, setMenuPosition] = useState({ x: 0, y: 0 });
   const colors = ["#999999", "#eb9c4c", "#00FF00", "#007bff", "#ff0000"];
  const [colorIndex, setColorIndex] = useState(0);

  useEffect(() => {
    const handleContextMenu = (e) => {
      e.preventDefault();
      setMenuPosition({ x: e.pageX, y: e.pageY });
      setMenuVisible(true);
    };

    const handleClick = () => {
      setMenuVisible(false);
    };

    document.addEventListener("contextmenu", handleContextMenu);
    document.addEventListener("click", handleClick);

    return () => {
      document.removeEventListener("contextmenu", handleContextMenu);
      document.removeEventListener("click", handleClick);
    };
  }, []);


  const handleChangeAcceture = () => {
    const nextIndex = (colorIndex + 1) % colors.length;
    setColorIndex(nextIndex);
    document.documentElement.style.setProperty("--color-secondary", colors[nextIndex]);
  };


  return (
    <BrowserRouter>
     <Navbar />
      <div className="  relative min-h-screen px-5 md:px-32">
       
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/resume" element={<Resume />} />
        </Routes>

        
        <div className="absolute -bottom-20 left-5 right-5 md:bottom-4 md:left-0 md:right-0 flex justify-between items-center px-5 gap-3 text-sm ">
          <div>
            <p className="text-primary font-clash font-medium text-nowrap">
              Designed by <span className="text-secondary text-[10px]">Priya</span>
            </p>
          </div>
          <div>
            <button className="md:hidden flex gap-3 font-clash  text-white rounded-2xl px-2 py-2 bg-[#a49a80] text-nowrap bg-opacity-50 text-sm font-semibold border hover:bg-pink-600 hover:text-white" onClick={handleChangeAcceture}>
              <IoIosColorPalette fontSize={20} className="text-secondary" />
            </button>
            <button className="hidden md:flex gap-3 text-white rounded-3xl font-clash px-4 py-2 bg-[#a49a80] text-nowrap bg-opacity-50 text-sm font-semibold border hover:bg-pink-600 hover:text-white" onClick={handleChangeAcceture}>
              <IoIosColorPalette fontSize={22} className="text-secondary" />
              Change Acceture
            </button>
          </div>
        </div>

       
        {menuVisible && <RightClickMenu menuPosition={menuPosition} />}
      </div>
        <Toaster position="top-right" reverseOrder={false} />
    </BrowserRouter>
  );
}

export default App;
