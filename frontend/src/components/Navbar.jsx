import React, { useState } from "react";
import { Link } from "react-router-dom";
import { HiMenu, HiX } from "react-icons/hi";

const menu = [
  { path: "/", label: "홈" },
  { path: "/about", label: "회사 정보" },
  { path: "/leader", label: "임원소개" },
  { path: "/board", label: "업무 게시판" },
  { path: "/service", label: "서비스" },
  { path: "/contact", label: "문의" },
];

const Items = ({ path, label, onClick }) => (
  <li>
    <Link
      to={path}
      className="hover:text-blue-600 transition duration-300"
      onClick={onClick}
    >
      {label}
    </Link>
  </li>
);

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [language, setLanguage] = useState("kor");
  const toggleMenu = () => setIsOpen(!isOpen); //클릭시 토클 isOpen의 값 변경

  return (
    <nav className="fixed top-0 left-0 w-full bg-white text-black p-4 shadow-lg z-50">
      <div className="container mx-auto flex justify-between items-center">
        <h1 className="text-xl lg:text-2xl text-bold lg:left-12 lg:mr-8">
          <a href="/">Company</a>
        </h1>

        <div className="hidden lg:flex flex-1 justify-center">
          <ul className="flex gap-8 text-lg">
            {menu.map((item) => (
              <Items key={item.path} {...item} />
            ))}
          </ul>
        </div>

        <select
          value={language}
          onChange={(e) => setLanguage(e.target.value)}
          className="hidden lg:block px-3 ml-8 border rounded-md bg-white hover:border-blue-500 transition duration-300"
        >
          <option value="kor">한국어</option>
          <option value="eng">English</option>
        </select>

        <button
          className="lg:hidden text-2xl"
          onClick={toggleMenu}
          aria-label="메뉴"
        >
          {isOpen ? <HiX /> : <HiMenu />}
        </button>
      </div>
      <div
        className={`fixed top-0 right-0 h-full w-64 bg-white text-black transform transition-transform duration-300 ease-in-out z-50 ${
          isOpen ? "translate-x-0" : "translate-x-full"
        } lg:hidden`}
      >
        <div className="p-4">
          <button
            className="text-2xl mb-8 float-right"
            onClick={toggleMenu}
            aria-label="닫기"
          >
            <HiX />
          </button>
          <ul className="clear-both space-y-4 pt-8 text-lg">
            {menu.map((item) => (
              <Items
                key={item.path}
                {...item}
                onClick={() => {
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }}
              />
            ))}
          </ul>
          <select
            value={language}
            onChange={(e) => setLanguage(e.target.value)}
            className="mt-6 w-full px-3 py-1 border rounded-md bg-while hover:border-blue-500 transition duration-300"
          >
            <option value="kor">한국어</option>
            <option value="eng">영어</option>
            <option></option>
          </select>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
