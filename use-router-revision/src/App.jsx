import { useState } from "react";
import AppRoutes from "./router/AppRoutes";
import { RouterProvider } from "react-router-dom";
import router from "./router/AppRoutes";

function App() {
  return (
    <>
      <RouterProvider router={router} />
    </>
  );
}

export default App;
