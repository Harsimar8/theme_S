import logo from "../assets/logo.png";
import { Menu, X } from "lucide-react";
import { useState } from "react";

// Updated nav items
const navItems = [
  { label: "Solutions", href: "#solutions" },
  { label: "Success Stories", href: "#success-stories" },
  { label: "Pricing", href: "#pricing" },
  { label: "Resources", href: "#resources" },
];

const Navbar = () => {
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);

  const toggleNavbar = () => {
    setMobileDrawerOpen(!mobileDrawerOpen);
  };

  return (
    <nav className="sticky top-0 z-50 py-3 backdrop-blur-lg border-b border-neutral-700/80">
      <div className="container px-4 mx-auto relative text-sm">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <div className="flex items-center flex-shrink-0">
            <img className="h-10 w-10 mr-2" src={logo} alt="Logo" />
            <span className="text-xl tracking-tight font-semibold">VirtualR</span>
          </div>

          {/* Desktop Nav Items */}
          <ul className="hidden lg:flex ml-14 space-x-12">
            {navItems.map((item, index) => (
              <li key={index}>
                <a
                  href={item.href}
                  className="hover:border-b-2 hover:border-yellow-400 transition duration-300 ease-in-out"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>

          {/* Desktop Buttons */}
          <div className="hidden lg:flex justify-center space-x-6 items-center">
            <a href="#" className="py-2 px-3 border rounded-md hover:bg-neutral-800 transition">
              Sign In
            </a>
            <a
              href="#"
              className="bg-gradient-to-r from-yellow-400 to-yellow-600 py-2 px-3 rounded-md text-white hover:opacity-90 transition"
            >
              Create an Account
            </a>
          </div>

          {/* Mobile Menu Button */}
          <div className="lg:hidden md:flex flex-col justify-end">
            <button onClick={toggleNavbar}>
              {mobileDrawerOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileDrawerOpen && (
          <div className="fixed right-0 z-20 bg-neutral-900 w-full p-12 flex flex-col justify-center items-center lg:hidden text-white">
            <ul className="mb-6">
              {navItems.map((item, index) => (
                <li key={index} className="py-4">
                  <a
                    href={item.href}
                    className="hover:border-b-2 hover:border-yellow-400 transition duration-300 ease-in-out"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
            <div className="flex space-x-6">
              <a href="#" className="py-2 px-3 border rounded-md hover:bg-neutral-800 transition">
                Sign In
              </a>
              <a
  href="#"
  className="py-2 px-3 rounded-md bg-gradient-to-r from-yellow-400 to-yellow-600 text-white hover:opacity-90 transition"
>
                Create Account
              </a>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
