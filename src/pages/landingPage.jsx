import React, { useState, useEffect } from "react";
import { FaApple, FaGooglePlay, FaBars, FaSearch } from "react-icons/fa";
import banner from "../assets/banner.jpg";
import logo from "../assets/logo.png";
import phone1 from "../assets/phone1.png";
import phone2 from "../assets/phone2.png";
import phone3 from "../assets/phone3.png";
import msg1 from "../assets/msg1.png";
import msg2 from "../assets/msg2.png";
import msg3 from "../assets/msg3.png";
import msg4 from "../assets/msg4.png";

const LandingPage = () => {
  const phones = [phone1, phone2, phone3];
  const [idx, setIdx] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const interval = setInterval(
      () => setIdx((i) => (i + 1) % phones.length),
      4000
    );
    return () => clearInterval(interval);
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    alert("Search functionality is not yet implemented.");
  };

  return (
    <div className="w-full overflow-hidden font-sans">
      <nav className="absolute top-0 left-0 w-full flex justify-between items-center px-6 md:px-8 py-4 z-20">
        <div className="flex items-center gap-2">
          <img
            src={logo}
            alt="Abbstee logo"
            className="w-10 h-10 rounded-full"
          />
          <span className="text-white font-bold text-xl">Abbstee</span>
        </div>
        <div className="hidden md:flex items-center space-x-6 bg-white/20 backdrop-blur-sm rounded-full p-1 shadow-lg">
          <a
            href="#"
            className="px-4 py-2 text-white text-lg font-medium rounded-full bg-white/30 backdrop-blur-md"
          >
            Home
          </a>
          <a
            href="#"
            className="px-4 py-2 text-white text-lg font-medium hover:text-gray-300"
          >
            News Blog
          </a>
          <a
            href="#"
            className="px-4 py-2 text-white text-lg font-medium hover:text-gray-300"
          >
            Support
          </a>
        </div>
        <button
          className="block md:hidden text-white text-2xl"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <FaBars />
        </button>
        {menuOpen && (
          <div className="absolute top-16 right-6 bg-white text-black rounded-lg shadow-lg flex flex-col p-4 space-y-3 md:hidden">
            <a href="#" className="hover:text-blue-600">
              Home
            </a>
            <a href="#" className="hover:text-blue-600">
              News Blog
            </a>
            <a href="#" className="hover:text-blue-600">
              Support
            </a>
          </div>
        )}
      </nav>

      <header
        className="relative w-full min-h-screen flex flex-col justify-center items-center text-center text-white px-4"
        style={{
          backgroundImage: `url(${banner})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="absolute inset-0 bg-black/50" />
        <div className="relative z-10 flex flex-col items-center gap-6 animate-slideIn">
          <h1 className="text-3xl md:text-6xl font-extrabold italic drop-shadow-lg animate-fadeIn">
            You Belong Here
          </h1>
          <p className="max-w-xl text-base md:text-xl text-white/90 font-light animate-fadeIn">
            Find genuine fellowship, grow in your faith, and connect with others
            on the same journey.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto animate-fadeIn">
            <button className="flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-black text-white font-semibold shadow hover:bg-green-700 transition">
              <FaGooglePlay size={22} /> Download from Playstore
            </button>
            <button className="flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-gray-100 text-black font-semibold shadow hover:bg-gray-200 transition">
              <FaApple size={22} /> Download from Appstore
            </button>
          </div>
        </div>

        <div className="absolute bottom-6 w-full flex justify-center z-20 px-4">
          <form
            onSubmit={handleSearch}
            className="flex w-full max-w-lg bg-white rounded-full shadow-2xl overflow-hidden"
          >
            <input
              type="search"
              name="location"
              placeholder="Where is the nearest church to my current location"
              className="flex-grow py-3 px-5 text-gray-700 placeholder-gray-500 text-base focus:outline-none"
            />
            <button
              type="submit"
              className="flex items-center justify-center px-6 bg-black text-white font-semibold text-lg hover:bg-gray-800 transition duration-300"
            >
              <span className="hidden sm:inline">Search</span>
              <FaSearch className="sm:hidden text-xl" />
            </button>
          </form>
        </div>
      </header>

      <section className="text-center py-16 px-6 bg-gray-50">
        <h2 className="text-2xl md:text-4xl font-bold mb-4">
          Grow, Connect and Serve <br />{" "}
          <span className="text-blue-600">TOGETHER</span>
        </h2>
        <p className="max-w-2xl mx-auto text-gray-600 mb-6">
          Join our community today and discover a place where you truly belong.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
          <button className="flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-black text-white font-semibold shadow hover:bg-green-700 transition">
            <FaGooglePlay size={22} /> Download from Playstore
          </button>
          <button className="flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-gray-100 text-black font-semibold shadow hover:bg-gray-200 transition">
            <FaApple size={22} /> Download from Appstore
          </button>
        </div>
        <div className="relative flex justify-center items-end gap-6 md:gap-12">
          <img
            src={phone1}
            alt="Phone 1"
            className="hidden md:block w-56 md:w-72 shadow-2xl rounded-3xl hover:scale-105 transition"
          />
          <img
            src={phone2}
            alt="Phone 2"
            className="hidden md:block w-56 md:w-72 shadow-2xl rounded-3xl hover:scale-105 transition"
          />
          <img
            src={phone3}
            alt="Phone 3"
            className="hidden md:block w-56 md:w-72 shadow-2xl rounded-3xl hover:scale-105 transition"
          />
          <img
            src={phones[idx]}
            alt="Phone mobile"
            className="block md:hidden w-64 mx-auto shadow-2xl rounded-3xl transition-all duration-500"
          />
          <img
            src={msg4}
            alt="msg4"
            className="absolute top-0 left-[29%] w-40 h-50 rounded-2xl shadow-lg animate-bounce"
          />
          <img
            src={msg2}
            alt="msg2"
            className="absolute top-[10%] right-[10%] w-24 md:w-32 rounded-2xl shadow-lg animate-pulse"
          />
          <img
            src={msg3}
            alt="msg3"
            className="absolute bottom-[5%] left-[20%] w-20 md:w-28 rounded-2xl shadow-lg animate-bounce"
          />
          <img
            src={msg1}
            alt="msg1"
            className="absolute bottom-[0%] right-[20%] w-20 md:w-28 rounded-2xl shadow-lg animate-pulse"
          />
        </div>
      </section>
    </div>
  );
};

export default LandingPage;
