import React from "react";
import { useState } from "react";
import axios from "axios"; //npm install axios
import { useNavigate } from "react-router-dom";

const AdminLogin = () => {
  const [formData, setFormData] = useState({
    name: "",
    password: "",
  });

  const [err, setError] = useState("");

  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });

    //console.log(formData);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post(
        "http://localhost:3000/api/auth/login",
        formData,
        {
          // withCredentials 옵션을 true로 설정 => 프론트엔드에서 백엔드로 보내는 요청에 브라우저에 저장된 쿠키 정보가 자동으로 포함되어 전송 (인증 상태 유지에 중요)
          withCredentials: true,
        }
      );

      if (response.data.user) {
        navigate("/admin/posts");
      }
    } catch (err) {
      const errorMsg =
        err.response.data.message || "로그인 중 오류가 발생했습니다.";
      const remainingAttempts = err.response.data.remainingAttempts;

      setError({ message: errorMsg, remainingAttempts: remainingAttempts });
    }
  };

  return (
    <div className="min-h-screen bg-white flex items-center justify-center px-4">
      <div className="max-w-md w-full space-y-8 p-10 bg-white rounded-2xl shadow-xl">
        <div>
          <h2 className="mt-6 text-center text-3xl font-semibold text-gray-900">
            관리자 로그인
          </h2>
          <p className="mt-2 text-center text-lg text-gray-600">
            관리자 페이지
          </p>
        </div>

        <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
          <div className="space-y-4">
            <div>
              <label
                htmlFor="name"
                className="block text-sm font-medium text-gray-700"
              >
                관리자 아이디
              </label>
              <input
                id="name"
                name="name"
                type="text"
                value={formData.name}
                onChange={handleChange}
                required
                placeholder="관리자 아이디"
                className="mt-1 block w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus-ring-2 focus:ring-blue-500 focus-border-blue-500 transition-colors duration-300"
              />
            </div>
            <div>
              <label
                htmlFor="password"
                className="block text-sm font-medium text-gray-700"
              >
                관리자 비밀번호
              </label>
              <input
                id="password"
                name="password"
                type="password"
                value={formData.password}
                onChange={handleChange}
                required
                placeholder="관리자 비밀번호"
                className="mt-1 block w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus-ring-2 focus:ring-blue-500 focus-border-blue-500 transition-colors duration-300"
              />
            </div>
          </div>

          {err && (
            <div className="bg-red-50 text-red-500 p-4 rounded-lg text-base font-bold text-center">
              {typeof err === "string" ? err : err.message}
              {err.remainingAttempts !== undefined && (
                <div className="mt-1">
                  남은 시도 횟수: {err.remainingAttempts}회
                </div>
              )}
            </div>
          )}

          <button
            type="submit"
            className="w-full items-center px-4 py-3 border-transparent rounded-lg text-white bg-blue-600 hover:bg-blue-700 font-medium transition-colors duration-300"
          >
            로그인
          </button>
        </form>
      </div>
    </div>
  );
};

export default AdminLogin;
