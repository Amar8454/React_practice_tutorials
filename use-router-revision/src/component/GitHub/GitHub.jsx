import React, { useEffect, useState } from "react";

const GitHub = () => {
  const [data, setData] = useState();

  useEffect(() => {
    fetch("https://api.github.com/users/hiteshchoudhary")
      .then((response) => response.json())
      .then((data) => {
        console.log(data);
        setData(data);
      });
  }, []);
  return (
    <div className=" flex flex-col items-center justify-center">
      <h1 className="text-2xl font-bold mb-4">GitHub Account Details:</h1>

      <div className=" flex justify-between items-center ">
        <h1 className="text-xl">GitHub Followers: {data?.followers}</h1>
      </div>
      <div>
        <img
          src={data?.avatar_url}
          alt="avatar_url"
          className="w-32 rounded-2xl mb-7 mt-5 h-32"
        />
      </div>
    </div>
  );
};

export default GitHub;
