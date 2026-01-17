import { useState } from "react";
import "./App.css";
import { useCallback } from "react";
import { useEffect } from "react";
import { useRef } from "react";

function App() {
  const [length, setLength] = useState(8);
  const [passwordGenerator, setPasswordGenerator] = useState("");
  const [numberAllowed, setNumberAllowed] = useState(false);
  const [characterAllowed, setCharectorAllowed] = useState(false);

  // useRef
  const passwordRef = useRef(null);

  const passwordGenerators = useCallback(() => {
    let password = "";
    let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";

    if (numberAllowed) str += "0123456789";

    if (characterAllowed) str += "!@#$%&*()?_-+=<~{}[]";

    for (let i = 1; i <= length; i++) {
      let char = Math.floor(Math.random() * str.length + 1);
      password += str.charAt(char);
    }
    setPasswordGenerator(password);
  }, [numberAllowed, characterAllowed, length]);

  const copyPasswordBtn = useCallback(() => {
    passwordRef.current?.select();
    window.navigator.clipboard.writeText(passwordGenerator);
  }, [passwordGenerator]);
  useEffect(() => {
    passwordGenerators();
  }, [numberAllowed, length, characterAllowed]);

  return (
    <>
      <div className="bg-gray-600 max-w-2xl text-center text-white mx-auto rounded-2xl">
        <div>
          <h1 className="text-3xl"> Password Generator</h1>

          <div>
            <input
              type="text"
              placeholder=" password generate"
              className="bg-white text-black w-98 p-2 
              rounded-l-2xl mt-2 outline-none"
              value={passwordGenerator}
              ref={passwordRef}
              readOnly
            />
            <button
              onClick={copyPasswordBtn}
              className="bg-blue-700 p-2 rounded-r-2xl font-bold cursor-pointer"
            >
              copy
            </button>
          </div>
          <div className="flex justify-evenly mt-3">
            <div className="flex ">
              <input
                type="range"
                min={0}
                max={100}
                className="mr-1"
                value={length}
                onChange={(e) => setLength(e.target.value)}
              />
              <label className=" font-medium">Length : {length} </label>
            </div>
            <div>
              <input
                type="checkbox"
                className="outline-none mr-1 "
                onChange={() => setNumberAllowed((pre) => !pre)}
              />
              <label htmlFor="" className="font-medium">
                Number
              </label>
            </div>
            <div>
              <input
                type="checkbox"
                className="outline-none mr-1"
                onChange={() => setCharectorAllowed((pre) => !pre)}
              />
              <label htmlFor="" className="font-medium">
                Characters
              </label>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default App;
