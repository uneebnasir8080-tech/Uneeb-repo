import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { bggg } from "../assets/assets";

const Login = () => {
  const [email, setemail] = useState("");
  const [password, setpassword] = useState("");
  const [handleError, sethandleError] = useState({});
  const [IsSubmit, setIsSubmit] = useState(false);

  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    sethandleError(validation(email, password));
    setIsSubmit(true);
  };

  useEffect(() => {
    if (Object.keys(handleError).length === 0 && IsSubmit) {
      navigate("/");
    }
  }, [handleError]);
  const validation = (email, password) => {
    const errors = {};
    if (!email) {
      errors.email = "email not be empty";
    }
    if (!password) {
      errors.password = "Password not be empty";
    } else if (password.length < 4) {
      errors.password = "invalid password";
    }
    return errors;
  };

  return (
    <div>
      <div className="bg-[url('/src/assets/bg-1.jpg')] bg-no-repeat bg-cover bg-center h-screen  flex items-center ">
        <div className=" h-auto bg-white w-100 mx-5 md:mx-auto rounded-lg  p-3  -drop-shadow-xl">
          <h1 className="text-center text-2xl font-semibold my-8 ">
            Login here
          </h1>
          <form action="" onSubmit={handleSubmit}>
            <div className="flex flex-col mx-2 my-6">
              <label className="text-lg font-semibold my-1">Email:</label>
              <input
                type="email"
                name="email"
                value={email}
                required
                onChange={(e) => setemail(e.currentTarget.value)}
                placeholder="Enter your email"
                className=" border-b px-1 hover:border-b-2 outline-none"
              />
              <p className="text-red-500 underline">{handleError.email}</p>
            </div>

            <div className="flex flex-col  mx-2 my-8">
              <label className="text-lg font-semibold my-1">Password:</label>
              <input
                type="password"
                name="password"
                value={password}
                required
                onChange={(e) => setpassword(e.currentTarget.value)}
                placeholder="Enter your password"
                className=" border-b px-1 hover:border-b-2 outline-none"
              />
              <p className="text-red-500 underline">{handleError.password}</p>
            </div>

            <div className="w-full">
              <button
                className="bg-green-600 w-full py-2 rounded-xl font-semibold hover:scale-101 hover:font-bold duration-400 "
                type="submit"
              >
                Login
              </button>
            </div>
            <p className="text-center text-sm my-4">
              If you didn't have account,{" "}
              <a href="/register" className="text-green-600 underline">
                Register here
              </a>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Login;
