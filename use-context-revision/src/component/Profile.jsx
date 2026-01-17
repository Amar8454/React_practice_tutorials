import React, { useContext } from "react";
import userContext from "../context/UseContext";

const Profile = () => {
  const { user } = useContext(userContext);
  if (!user) return <div className="text-center">Please Login</div>;
  return <p className="text-center">Your email is: {user?.email}</p>;
};

export default Profile;
