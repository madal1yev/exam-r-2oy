import React from "react";
import { Play } from "lucide-react";
import { Link } from "react-router-dom";
import Logo1 from "../assets/Logo1.png";
import user1 from "../assets/user1.png";
import img1 from "../assets/img1.png";
import img2 from "../assets/img2.png";
import img3 from "../assets/img3.png";
import Menu1 from "../assets/Menu1.png";
import rasm1 from "../assets/rasm1.png";
import rasm2 from "../assets/rasm2.png";
import rasm3 from "../assets/rasm3.png";
import rasm4 from "../assets/rasm4.png";
import rasm5 from "../assets/rasm5.png";
import rasm6 from "../assets/rasm6.png";
import users1 from "../assets/users1.png";
import users2 from "../assets/users2.png";
import users3 from "../assets/users3.png";
import Gul from "../assets/Gul.png";

const HomePage = () => {
  return (
    <div
      style={{
        backgroundImage: `url(${Menu1})`,
        backgroundSize: "cover",
      }}
      className="text-white font-sans min-h-screen"
    >
      {/* 🔹 NAVBAR */}
      <nav className="flex justify-between items-center px-10 py-6">
        <div className="flex items-center space-x-2">
          <img src={Logo1} alt="logo" className="w-8 h-8" />
          <h1 className="text-2xl font-bold text-white">Planto.</h1>
        </div>
        <ul className="flex space-x-8 text-gray-300">
          <li className="hover:text-white cursor-pointer">Home</li>
          <li className="hover:text-white cursor-pointer">Plants Type</li>
          <li className="hover:text-white cursor-pointer">More</li>
          <li className="hover:text-white cursor-pointer">Contact</li>
          <li>
            {/* 🔹 Router orqali Shop sahifasiga o‘tish */}
            <Link
              to="/shop"
              className="hover:text-white cursor-pointer transition"
            >
              Shop
            </Link>
          </li>
        </ul>
        <p className="text-xl cursor-pointer">❤️</p>
      </nav>

      {/* 🔹 HERO SECTION */}
      <section className="flex flex-col md:flex-row justify-between items-center px-10 py-12">
        <div className="max-w-xl">
          <h1 className="text-6xl font-bold mb-4">Breath Natureal</h1>
          <p className="text-gray-400 mb-6">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
            eiusmod tempor incididunt ut labore et dolore magna aliqua.
          </p>
          <div className="flex items-center space-x-4">
            <button className="border border-gray-400 hover:text-black hover:bg-white cursor-pointer px-8 py-2 rounded-[10px] transition">
              Explore
            </button>
            <button className="flex cursor-pointer items-center space-x-2 text-gray-300">
              <Play size={20} /> <span>Live Demo</span>
            </button>
          </div>

          {/* 🔹 Review box */}
          <div className="bg-white/10 backdrop-blur-lg rounded-2xl text-white p-5 w-80 shadow-lg border mt-10 border-white/10">
            <div className="flex items-center gap-3 mb-3">
              <img
                src={user1}
                alt="profile"
                className="w-12 h-12 rounded-full object-cover"
              />
              <div>
                <h3 className="text-lg font-medium">Alena Patel</h3>
                <div className="flex text-yellow-400">⭐⭐⭐⭐⭐</div>
              </div>
            </div>
            <p className="text-sm text-gray-300 leading-snug">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
              eiusmod tempor incididunt...
            </p>
          </div>
        </div>

        <div className="bg-white/10 backdrop-blur-lg p-6 rounded-3xl text-center mt-10 md:mt-0">
          <img src={img1} alt="Calathea plant" className="w-56 mx-auto mb-4" />
          <p className="text-sm text-gray-300">Trendy House Plant</p>
          <h2 className="text-2xl font-semibold mb-3">Calathea Plant</h2>
          <button className="border border-gray-400 px-6 py-2 rounded-[10px] hover:text-black hover:bg-white cursor-pointer transition">
            Buy Now
          </button>
        </div>
      </section>

      {/* 🔹 Trendy Plants */}
      <h1 className="text-center text-5xl font-semibold mb-5">
        Our Trendy Plants
      </h1>
      <div className="flex justify-between items-center bg-white/10 backdrop-blur-lg w-[90%] m-auto p-6 rounded-[80px]">
        <div>
          <img src={img2} alt="plant" className="w-[400px]" />
        </div>
        <div className="mr-10">
          <h1 className="text-3xl font-semibold mb-2">For Small Decs Ai Plat</h1>
          <p className="text-white mb-3">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
            eiusmod tempor incididunt ut labore et dolore magna aliqua
          </p>
          <h2 className="text-2xl mb-3 font-semibold">Rs. 599/-</h2>
          <button className="border border-gray-400 hover:text-black hover:bg-white cursor-pointer px-6 py-2 rounded-[10px] transition">
            Explore
          </button>
        </div>
      </div>

      <div className="flex justify-between items-center w-[90%] m-auto mt-20 bg-white/10 backdrop-blur-lg p-6 rounded-[80px]">
        <div className="ml-10">
          <h1 className="text-3xl font-semibold mb-2">For Small Decs Ai Plat</h1>
          <p className="text-white mb-3">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
            eiusmod tempor incididunt ut labore et dolore magna aliqua
          </p>
          <h2 className="text-2xl mb-3 font-semibold">Rs. 579/-</h2>
          <button className="border border-gray-400 hover:text-black hover:bg-white cursor-pointer px-6 py-2 rounded-[10px] transition">
            Explore
          </button>
        </div>
        <div>
          <img src={img3} alt="plant" className="w-[400px]" />
        </div>
      </div>

      {/* 🔹 Selling & Reviews */}
      <section className="bg-[#0e1a10] text-white mt-20 p-10 space-y-20 font-sans">
        <div className="text-center">
          <h2 className="text-2xl font-semibold mb-10 inline-block">
            Our Top Selling
          </h2>

          {/* Selling grid */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 justify-center">
            {[rasm1, rasm2, rasm3, rasm4, rasm5, rasm6].map((img, i) => (
              <div
                key={i}
                className="bg-[#162417] rounded-2xl w-[300px] shadow-lg p-6 text-left hover:scale-105 transition-transform duration-300"
              >
                <img
                  src={img}
                  alt=""
                  className="w-40 h-40 object-contain mx-auto mb-4"
                />
                <h3 className="font-semibold text-lg">Calathea plant</h3>
                <p className="text-sm text-gray-400 my-2">
                  Lorem ipsum dolor sit amet,
                  <br />
                  consectetur adipiscing elit
                </p>
                <div className="flex justify-between items-center mt-4">
                  <span className="font-medium">Rs. 359/-</span>
                  <button className="border border-gray-500 cursor-pointer rounded-full p-2 hover:text-black transition">
                    ❤️
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 🔹 Customer Reviews */}
        <div className="text-center">
          <h2 className="text-2xl font-semibold mb-10 inline-block">
            Customer Review
          </h2>
          <div className="flex flex-wrap justify-center gap-6">
            {[users1, users2, users3].map((img, i) => (
              <div
                key={i}
                className="bg-[#162417] w-72 p-6 rounded-2xl text-left hover:scale-105 transition-transform duration-300"
              >
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-10 h-10 rounded-full overflow-hidden">
                    <img src={img} alt="user" />
                  </div>
                  <div>
                    <h3 className="font-semibold">Customer {i + 1}</h3>
                    <p>⭐⭐⭐⭐⭐</p>
                  </div>
                </div>
                <p className="text-gray-400 text-sm mt-5">
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed
                  do eiusmod tempor incididunt ut labore et dolore magna aliqua.
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* 🔹 O2 Section */}
        <div className="text-center mt-20">
          <h2 className="text-2xl font-semibold mb-10 inline-block">
            Our Best O₂
          </h2>
          <div className="bg-[#162417] rounded-3xl w-[90%] p-10 flex flex-col md:flex-row items-center gap-20 mx-auto">
            <img src={Gul} alt="plant" className="w-80 h-80" />
            <div className="text-left">
              <h3 className="text-3xl font-semibold mb-3">
                We Have Small And Best O₂ Plants Collection’s
              </h3>
              <p className="text-gray-400 text-sm mb-6">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
                eiusmod tempor incididunt ut labore et dolore magna aliqua.
              </p>
              <button className="border border-gray-400 hover:text-black hover:bg-white cursor-pointer px-6 py-2 rounded-[10px] transition">
                Explore
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 🔹 FOOTER */}
      <footer className="bg-[#1b2619] text-white py-10 px-5 md:px-20 grid grid-cols-1 md:grid-cols-3 gap-10">
        <div>
          <div className="flex items-center gap-2 text-2xl font-bold">
            <img src={Logo1} alt="" className="w-[42px]" />
            <h2 className="text-3xl">Planto.</h2>
          </div>
          <p className="text-xl mt-10 text-white">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
            eiusmod tempor incididunt ut labore et dolore magna aliqua.
          </p>
          <div className="flex gap-5 text-white font-semibold text-xl mt-10">
            <span>FB</span>
            <span>TW</span>
            <span>LI</span>
          </div>
        </div>

        <div className="ml-10">
          <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
          <ul className="space-y-2 mt-5 text-white cursor-pointer">
            <li>Home</li>
            <li>Types of Plants</li>
            <li>Contact</li>
            <li>Privacy</li>
          </ul>
        </div>

        <div>
          <h3 className="text-lg font-semibold mb-4">For Every Update</h3>
          <div className="flex border border-gray-500 rounded overflow-hidden">
            <input
              type="email"
              placeholder="Enter Email"
              className="flex-1 px-3 py-2 bg-transparent border border-white outline-none text-white"
            />
            <button className="bg-white text-black font-bold cursor-pointer px-4">
              SUBSCRIBE
            </button>
          </div>
          <div className="text-white mt-10 text-sm">
            planto © all right reserve
          </div>
        </div>
      </footer>
    </div>
  );
};

export default HomePage;
