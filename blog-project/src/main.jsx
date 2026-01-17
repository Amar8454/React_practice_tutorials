import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App.jsx";
import "./index.css";
import { Provider } from "react-redux";
import store from "./store/Store.js";
import { RouterProvider, createBrowserRouter } from "react-router-dom";
import Home from "./page/Home.jsx";
import { AuthProtected, Login } from "./component/index";
import AddPost from "./page/AddPost";
import Signup from "./page/Signup";
import EditPost from "./page/EditPost";
import Post from "./page/Post";
import AllPosts from "./page/AllPosts";

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      {
        path: "/",
        element: <Home />,
      },
      {
        path: "/login",
        element: (
          <AuthProtected authentication={false}>
            <Login />
          </AuthProtected>
        ),
      },
      {
        path: "/signup",
        element: (
          <AuthProtected authentication={false}>
            <Signup />
          </AuthProtected>
        ),
      },
      {
        path: "/all-post",
        element: (
          <AuthProtected authentication>
            {" "}
            <AllPosts />
          </AuthProtected>
        ),
      },
      {
        path: "/add-post",
        element: (
          <AuthProtected authentication>
            {" "}
            <AddPost />
          </AuthProtected>
        ),
      },
      {
        path: "/edit-post/:slug",
        element: (
          <AuthProtected authentication>
            {" "}
            <EditPost />
          </AuthProtected>
        ),
      },
      {
        path: "/post/:slug",
        element: <Post />,
      },
    ],
  },
]);

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <Provider store={store}>
      <RouterProvider router={router} />
    </Provider>
  </React.StrictMode>
);
