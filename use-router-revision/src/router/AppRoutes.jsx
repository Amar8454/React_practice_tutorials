import React from "react";
import { Routes, Route, createBrowserRouter } from "react-router-dom";
import Layout from "../layout/Layout";
import Home from "../component/Home/Home";
import About from "../component/About/About";
import Contect from "../component/Contect/Contect";
import GitHub from "../component/GitHub/GitHub";
import User from "../component/User/User";
import Login from "../component/Login/Login";

// const AppRoutes = () => {
//   return (
//     <Routes>
//       <Route path="/" element={<Layout />}>
//         <Route path="home" element={<Home />} />
//         <Route path="about" element={<About />} />
//         <Route path="contact" element={<Contect />} />
//         <Route path="github" element={<GitHub />} />
//         <Route path="user/:id" element={<User />} />
//         <Route path="login" element={<Login />} />
//       </Route>
//     </Routes>
//   );
// };

// export default AppRoutes;

//another way to define routes
const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      {
        path: "home",
        element: <Home />,
      },
      {
        path: "about",
        element: <About />,
      },
      {
        path: "contact",
        element: <Contect />,
      },
      {
        path: "user/:id",
        element: <User />,
      },
      {
        path: "login",
        element: <Login />,
      },
      {
        path: "github",
        element: <GitHub />,
      },
    ],
  },
]);

export default router;
