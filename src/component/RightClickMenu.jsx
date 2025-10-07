import { useNavigate } from "react-router-dom";
import { IoRefresh } from "react-icons/io5";
import { IoIosArrowRoundBack, IoIosArrowRoundUp } from "react-icons/io";
import { HiOutlineHome } from "react-icons/hi2";
import { MdOutlineFileCopy } from "react-icons/md";

const RightClickMenu = ({ menuPosition }) => {
  const navigate = useNavigate();

  return (
    <ul
      className="absolute shadow-lg rounded-lg border-gray-700 border-[1px] py-2 w-44 z-50 "
      style={{ top: menuPosition.y, left: menuPosition.x }}
    >
      <li
        onClick={() => window.location.reload()}
        className="px-4 py-2 text-gray-300 font-clash hover:bg-gray-700 font-medium  hover:bg-opacity-50 cursor-pointer flex gap-3 text-sm"
      >
        <IoRefresh fontSize={20} /> Refresh Page
      </li>
      <li
        onClick={() => navigate(-1)}
        className="px-4 py-2 text-gray-300 hover:bg-gray-700 font-medium font-clash hover:bg-opacity-50 cursor-pointer flex gap-3 text-sm"
      >
        <IoIosArrowRoundBack fontSize={20} /> Go Back
      </li>
      <li
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        className="px-4 py-2 text-gray-300 hover:bg-gray-700 font-medium font-clash hover:bg-opacity-50 cursor-pointer flex gap-3 text-sm"
      >
        <IoIosArrowRoundUp fontSize={20} /> Scroll to Top
      </li>
      <li
        onClick={() => navigate("/")}
        className="px-4 py-2 text-gray-300 hover:bg-gray-700 hover:bg-opacity-50 font-medium cursor-pointer flex gap-3 text-sm"
      >
        <HiOutlineHome fontSize={20} /> Home
      </li>
      <li className="px-4 py-2 text-gray-300 hover:bg-gray-700 font-clash font-medium hover:bg-opacity-50 cursor-pointer flex gap-3 text-sm">
        <MdOutlineFileCopy fontSize={20} /> Copy Selection
      </li>
    </ul>
  );
};

export default RightClickMenu;
