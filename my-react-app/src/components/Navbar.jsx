import { useState } from "react";
import { Link } from "react-router-dom";

const Navbar = () => {
  const [open, setOpen] = useState(false);

  return (
    <nav className="bg-gray-900 text-white flex items-center justify-between px-6 py-4 shadow-md">
      {/* Logo */}
      <h1 className="text-2xl font-bold">Jimbaja Godfred</h1>

      {/* Desktop Menu */}
      <ul className="hidden md:flex space-x-8 text-lg">
        <li><Link to="/" className="hover:text-gray-400">Home</Link></li>
        <li><Link to="/shop" className="hover:text-gray-400">Shop</Link></li>
        <li><Link to="/about" className="hover:text-gray-400">About</Link></li>
        <li><Link to="/contacts" className="hover:text-gray-400">Contacts</Link></li>
      </ul>

      {/* Mobile Hamburger Button */}
      <button
        className="md:hidden text-3xl focus:outline-none"
        onClick={() => setOpen(!open)}
      >
        ☰
      </button>

      {/* Mobile Sidebar */}
      <div
        className={`fixed top-0 left-0 h-full w-64 bg-gray-900 text-white p-6 transform ${
          open ? "translate-x-0" : "-translate-x-full"
        } transition-transform duration-300 ease-in-out md:hidden`}
      >
        <button
          className="absolute top-4 right-4 text-2xl"
          onClick={() => setOpen(false)}
        >
          ✕
        </button>
        <ul className="space-y-6 mt-10 text-lg">
          <li><Link onClick={() => setOpen(false)} to="/">Home</Link></li>
          <li><Link onClick={() => setOpen(false)} to="/shop">Shop</Link></li>
          <li><Link onClick={() => setOpen(false)} to="/about">About</Link></li>
          <li><Link onClick={() => setOpen(false)} to="/contacts">Contacts</Link></li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
