"use client";
import Image from "next/image";
import "./globals.css";
import { useState } from "react";
export default function Home() {
  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const [isRegisterOpen, setIsRegisterOpen] = useState(false);
  function register() {
    alert("Successfully registered");
  }
  function login() {
    alert("Successfully logined");
  }
  return (
    <div className="relative min-h-screnn">
      <header className="flex justify-between items-center bg-slate-50 py-4 px-8 shadow-sm">
        <div className="flex items-center">
          <Image
            src="/triangle-leaf-logo-for-sale.png"
            alt="Creative Solutions Logo"
            width={50}
            height={50}
          />
          <h3 className="uppercase text-[20px]">creative solutions</h3>
        </div>
        <div className="flex gap-[40px] items-center">
          <nav>
            <ul className="flex gap-[12px]">
              <li>
                <a href="#" className="text-[16px] hover:border-b-[2px]">
                  Home
                </a>
              </li>
              <li>
                <a href="#" className="text-[16px] hover:border-b-[2px]">
                  Gallery
                </a>
              </li>
              <li>
                <a href="#" className="text-[16px] hover:border-b-[2px]">
                  About US
                </a>
              </li>
              <li>
                <a href="#" className="text-[16px] hover:border-b-[2px]">
                  Documentation
                </a>
              </li>
            </ul>
          </nav>
          <div className="flex gap-[12px]">
            <button
              onClick={() => setIsLoginOpen(true)}
              className="cursor-pointer border-2 border-black-500 rounded-[8px] px-[3px] py-[3px] hover:bg-black hover:text-white text-[16px]"
            >
              Log In
            </button>
            <button
              onClick={() => setIsRegisterOpen(true)}
              className="cursor-pointer border-2 border-black-500 rounded-[8px] px-[3px] py-[3px] hover:bg-black hover:text-white text-[16px]"
            >
              Register
            </button>
          </div>
        </div>
      </header>
      <main className="p-8">
        <h1>აქ იქნება მთავარი კონტენტი...</h1>
      </main>
      {/* This is Login panel window painted function */}
      {isLoginOpen && (
        <div className="fixed inset-0 bg-black/50 flex justify-center items-center z-50 ">
          <div className="bg-white p-8 rounded-xl shadow-xl w-96 relative">
            <button
              onClick={() => setIsLoginOpen(false)}
              className="absolute top-4 right-4 text-gray-500 hover:text-black font-bold text-xl"
            >
              X
            </button>
            <h2 className="text-2xl font-bold mb-6 text-center">Log In</h2>
            <div className="flex flex-col gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-70 mb-1">
                  Email
                </label>
                <input
                  type="email"
                  className="w-full border boder-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:border-blue-500 "
                  placeholder="your@gmail.com"
                ></input>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Password
                </label>
                <input
                  type="password"
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:border-blue-500"
                  placeholder="••••••••"
                />
              </div>

              <button
                onClick={login}
                className="bg-blue-600 text-white py-2 rounded-lg mt-4 hover:bg-blue-700 transition font-medium"
              >
                Sign In
              </button>
            </div>
          </div>
        </div>
      )}
      {/* This is Register windows paint */}
      {isRegisterOpen && (
        <div className="fixed inset-0 bg-black/50 flex justify-center items-center z-50 ">
          <div className="bg-white p-8 rounded-xl shadow-xl w-96 relative">
            <button
              onClick={() => setIsRegisterOpen(false)}
              className="absolute top-4 right-4 text-gray-500 hover:text-black font-bold text-xl"
            >
              X
            </button>
            <h2 className="text-2xl font-bold mb-6 text-center">Register</h2>
            <div className="flex flex-col gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-70 mb-1">
                  Email
                </label>
                <input
                  type="email"
                  className="w-full border boder-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:border-blue-500 "
                  placeholder="your@gmail.com"
                ></input>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Password
                </label>
                <input
                  type="password"
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:border-blue-500"
                  placeholder="••••••••"
                />
              </div>

              <button
                onClick={register}
                className="bg-blue-600 text-white py-2 rounded-lg mt-4 hover:bg-blue-700 transition font-medium"
              >
                Register
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
