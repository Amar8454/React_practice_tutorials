import React, { useContext, useState } from "react";
import userContext from "../context/UseContext";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const { setUser } = useContext(userContext);

  const handleSubmitBtn = (e) => {
    e.preventDefault();
    setUser({ email, password });
  };
  return (
    <div className="text-center mt-5 mb-7">
      <h1 className="text-2xl font-medium ">Login Form</h1>
      <div>
        <input
          onChange={(e) => setEmail(e.target.value)}
          type="text"
          placeholder="email"
          value={email}
          className="bg-gray-200 p-3 rounded-2xl outline-none w-1/2 m-5"
        />
      </div>
      <div>
        <input
          onChange={(e) => setPassword(e.target.value)}
          type="password"
          value={password}
          placeholder="password"
          className="bg-gray-200 p-3 rounded-2xl outline-none w-1/2"
        />
      </div>
      <div>
        <button
          onClick={handleSubmitBtn}
          className="bg-blue-600 text-l mt-5 hover:bg-blue-800 
        rounded-2xl p-2 text-white cursor-pointer w-1/6"
        >
          Submit
        </button>
      </div>
    </div>
  );
};

export default Login;
