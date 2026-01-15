import { useEffect, useState } from "react";
import { Squash as Hamburger } from "hamburger-react";

const Navbar = () => {
  const [active, setActive] = useState<string>("HOME");
  const [isOpen, setOpen] = useState<boolean>(false);
  const [windowSize, setWindowSize] = useState({
    width: typeof window !== "undefined" ? window.innerWidth : 0,
    height: typeof window !== "undefined" ? window.innerHeight : 0,
  });

  const navItems = ["HOME", "LISTINGS", "LET'S MOVE", "ABOUT US"];

  useEffect(() => {
    const handleResize = () => {
      setWindowSize({
        width: window.innerWidth,
        height: window.innerHeight,
      });
    };
    window.addEventListener("resize", handleResize);
    handleResize();
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Prevent horizontal scroll when menu is open
  useEffect(() => {
    document.body.style.overflowX = isOpen ? "hidden" : "auto";
  }, [isOpen]);

  return (
    <nav className="sticky top-0 z-[1000] flex justify-between items-center bg-white px-4 py-3 shadow-md">
      {/* Logo */}
      <img
        className="w-36 sm:w-40"
        src="https://img1.wsimg.com/isteam/ip/067a4d42-19e8-46d9-9bed-578bf62dd44e/blob-6c0c2e0.png/:/rs=w:536,h:167,cg:true,m/cr=w:536,h:167/qt=q:95"
        alt="Logo"
      />

      {/* Mobile Menu */}
      {windowSize.width <= 640 ? (
        <div className="">
          {/* Hamburger Icon */}
          <div className={`fixed top-4 right-4 z-[1100] ${isOpen && 'hidden'}`}>
            <Hamburger toggled={isOpen} toggle={setOpen} size={24} label="Menu" />
          </div>

          {/* Slide-in Menu */}
          <ul
            className={`
              fixed top-0 right-0 h-[1000px] bg-white w-64 max-w-full 
              pb-6 pt-4 px-6 flex flex-col gap-6 z-[1050] 
              transform transition-transform duration-300 ease-in-out
              ${isOpen ? "translate-x-0" : "translate-x-full"}
            `}
          >
            <div className="self-end">
              <Hamburger toggled={isOpen} toggle={setOpen} size={24} label="Close menu" />
            </div>
            {navItems.map((item, index) => (
              <li
                key={index}
                onClick={() => {
                  setActive(item);
                  setOpen(false); // Close menu on click
                }}
                className={`cursor-pointer text-lg ${active === item ? "font-bold" : "font-normal"}`}
              >
                {item}
              </li>
            ))}
          </ul>
        </div>
      ) : (
        <ul className="font-sans flex gap-6 text-sm">
          {navItems.map((item, index) => (
            <li
              key={index}
              onClick={() => setActive(item)}
              className={`cursor-pointer ${active === item ? "font-bold" : "font-normal"}`}
            >
              {item}
            </li>
          ))}
        </ul>
      )}
    </nav>
  );
};

export default Navbar;

