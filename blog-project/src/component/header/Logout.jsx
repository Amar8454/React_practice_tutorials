import React from "react";
import userAccountService from "../../appwrite/auth";
import { useDispatch } from "react-redux";
import { logOut } from "../../featureSlice/AuthSlice";

const Logout = () => {
  const dispatch = useDispatch();

  const logoutHandler = () =>
    userAccountService
      .logOutUserAccount()
      .then(() => {
        dispatch(logOut());
      })
      .catch((error) => {
        console.log(error);
      });

  return (
    <button
      className="inline-block px-6 py-2 duration-200 hover:bg-blue-100 rounded-full"
      onClick={logoutHandler}
    >
      Logout
    </button>
  );
};

export default Logout;
