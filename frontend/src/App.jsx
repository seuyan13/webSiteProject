import "./App.css";
import Navbar from "./components/Navbar.jsx";
import Footer from "./components/Footer.jsx";
import AdminNavbar from "./components/AdminNavbar.jsx";

//메인 페이지 라우터
import {
  createBrowserRouter,
  RouterProvider,
  Outlet,
  Navigate,
} from "react-router-dom";
import Home from "./components/Page/Main/Home.jsx";
import Board from "./components/Page/Board.jsx";
import Service from "./components/Page/Service.jsx";
import Contact from "./components/Page/Contact.jsx";
import About from "./components/Page/About.jsx";
import Leader from "./components/Page/leader.jsx";

// 관리자 페이지
import AdminLogin from "./components/Page/Admin/AdminLogin.jsx";
import AdminEditPosts from "./components/Page/Admin/AdminEditPosts.jsx";
import AdminContacts from "./components/Page/Admin/AdminContacts.jsx";
import AdminCreatePost from "./components/Page/Admin/AdminCreatePost.jsx";
import AdminPosts from "./components/Page/Admin/AdminPosts.jsx";

import axios from "axios";
import { useState, useEffect } from "react";

function AuthRedirection() {
  const [isAuthenticated, setIsAuthenticated] = useState(null);

  useEffect(() => {
    const verify = async () => {
      try {
        const response = await axios.post(
          "http://localhost:3000/api/auth/verify",
          {},
          { withCredentials: true }
        );
        setIsAuthenticated(true);
      } catch (err) {
        console.log("토큰 인증 실패 ", err);
        setIsAuthenticated(false);
      }
    };
    verify();
  }, []);

  if (isAuthenticated === null) {
    return null;
  }

  return isAuthenticated ? <Navigate to="/admin/posts" replace /> : <Outlet />;
}

function ProtectedRoute() {
  const [isAuthenticated, setIsAuthenticated] = useState(null);
  const [user, setUser] = useState(null);

  useEffect(() => {
    const verify = async () => {
      try {
        const response = await axios.post(
          "http://localhost:3000/api/auth/verify",
          {},
          { withCredentials: true }
        );
        setIsAuthenticated(response.data.isValid);
        setUser(response.data.user);
      } catch (err) {
        console.log("토큰 인증 실패 ", err);
        setIsAuthenticated(false);
        setUser(null);
      }
    };
    verify();
  }, []);

  if (isAuthenticated == null) {
    return null;
  }

  return isAuthenticated ? (
    <Outlet context={{ user }} />
  ) : (
    <Navigate to="/admin" replace /> // replace 함수 => 히스토리 쌓이지 않게 (뒤로가기 시 로그인 페이지로 돌아오지 않음)
  );
}

function Layout() {
  return (
    <>
      <Navbar />
      <Outlet />
      <Footer />
    </>
  );
}

function AdminLayout() {
  return (
    <>
      <AdminNavbar />
      <Outlet />
    </>
  );
}

const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      {
        index: true,
        element: <Home />,
      },
      {
        path: "/about",
        element: <About />,
      },
      {
        path: "/leader",
        element: <Leader />,
      },
      {
        path: "/board",
        element: <Board />,
      },
      {
        path: "/service",
        element: <Service />,
      },
      {
        path: "/contact",
        element: <Contact />,
      },
    ],
  },
  {
    path: "/admin",
    element: <AuthRedirection />,
    children: [{ index: true, element: <AdminLogin /> }],
  },
  {
    path: "/admin",
    element: <ProtectedRoute />,
    children: [
      {
        element: <AdminLayout />,
        children: [
          {
            path: "posts",
            element: <AdminPosts />,
          },
          ,
          {
            path: "create-post",
            element: <AdminCreatePost />,
          },
          {
            path: "edit-post/:id",
            element: <AdminEditPosts />,
          },
          {
            path: "contacts",
            element: <AdminContacts />,
          },
        ],
      },
    ],
  },
]);

function App() {
  return <RouterProvider router={router} />;
}

export default App;
