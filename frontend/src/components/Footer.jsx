import React from "react";
import { Link } from "react-router-dom";
import {
  FaFacebookF,
  FaTwitter,
  FaLinkedinIn,
  FaInstagram,
  FaLink,
} from "react-icons/fa";

const footer = () => {
  const scrollToTop = () => {
    alert("테스트");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <h3 className="text-xl font-bold mb-4">회사 소개</h3>
            <p className="text-gray-400">설명</p>
          </div>

          <div>
            <h3 className="text-xl font-bold mb-4">빠른 링크</h3>
            <ul className="space-y-2">
              <li>
                <Link
                  to="/"
                  className="hover:text-white transition-colors"
                  onClick={scrollToTop}
                >
                  홈
                </Link>
              </li>
              <li>
                <Link
                  to="/about"
                  className="hover:text-white transition-colors"
                  onClick={scrollToTop}
                >
                  회사 정보
                </Link>
              </li>
              <li>
                <Link
                  to="/leader"
                  className="hover:text-white transition-colors"
                  onClick={scrollToTop}
                >
                  임원소개
                </Link>
              </li>
              <li>
                <Link
                  to="/board"
                  className="hover:text-white transition-colors"
                  onClick={scrollToTop}
                >
                  업무소개판
                </Link>
              </li>
              <li>
                <Link
                  to="/service"
                  className="hover:text-white transition-colors"
                  onClick={scrollToTop}
                >
                  제공 기술
                </Link>
              </li>
              <li>
                <Link
                  to="/contact"
                  className="hover:text-white transition-colors"
                  onClick={scrollToTop}
                >
                  문의
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="text-xl font-bold mb-4">연락처</h3>
            <ul className="space-y-2 text-gray-400">
              <li>경기도 김포시</li>
              <li>장기동 10085</li>
              <li>전화 : </li>
              <li>이메일 : </li>
            </ul>
          </div>
          <div>
            <h3 className="text-xl font-bold mb-4">소셜미디어</h3>
            <div className="flex space-x-4">
              <a
                href="#"
                className="text-gray-400 hover:text-white transition-colors"
              >
                <FaFacebookF />
              </a>
              <a
                href="#"
                className="text-gray-400 hover:text-white transition-colors"
              >
                <FaInstagram />
              </a>
              <a
                href="#"
                className="text-gray-400 hover:text-white transition-colors"
              >
                <FaTwitter />
              </a>
              <a
                href="#"
                className="text-gray-400 hover:text-white transition-colors"
              >
                <FaLinkedinIn />
              </a>
            </div>
          </div>
        </div>
        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
          <p>&copy; 2024 ABC Company. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default footer;
