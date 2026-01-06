import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const Register = () => {
  const [name, setname] = useState("");
  const [email, setemail] = useState("");
  const [password, setpassword] = useState("");
  const [cPassword, setcPassword] = useState("");
  const [error, seterror] = useState({});
  const [IsSubmit, setIsSubmit] = useState(false);

  const navigate = useNavigate();

  // console.log(e.target.value)
  const handleSubmit = (e) => {
    e.preventDefault();
    seterror(validate(name, email, password, cPassword));
    setIsSubmit(true);
  };

  useEffect(() => {
    if (Object.keys(error).length === 0 && IsSubmit) {
      // console.log({ name, email, password, cPassword });
      navigate("/login");
    }
  }, [error]);

  const validate = (name, email, password, cPassword) => {
    const numberRegex = /\d/;
    const errors = {};
    if (!name) {
      errors.name = "Username is not be empty";
    } else if (numberRegex.test(name)) {
      errors.name = "username is not be a number";
    }
    if (!email) {
      errors.email = "email is not be empty";
    }
    if (password.length < 4) {
      errors.password = "Password must be 4 characters";
    }
    if (password !== cPassword) {
      errors.cPassword = "Password not matched";
    }
    // console.log(errors)
    return errors;
  };

  return (
    <div>
      <div className="bg-[url('/src/assets/bg-1.jpg')] bg-no-repeat bg-cover bg-center h-screen  flex items-center justify-center">
        <form action="/" onSubmit={handleSubmit}>
          <div className="bg-white drop-shadow-xl h-auto w-80 md:w-100 flex flex-col p-4 rounded-2xl mt-">
            <h1 className="text-center text-2xl font-semibold mb-10">
              Create an account
            </h1>

            <label htmlFor="name" className="text-lg">
              Username
            </label>
            <input
              type="text"
              name="name"
              id="name"
              value={name}
              onChange={(e) => setname(e.target.value)}
              className=" border-black border-b hover:border-b-2 outline-none py-1 px-1"
              required
            />
            <p className="text-red-500 underline mb-4">{error.name}</p>
            <label htmlFor="uEmail" className="text-lg">
              Email
            </label>
            <input
              type="email"
              name="email"
              id="uEmail"
              value={email}
              onChange={(e) => setemail(e.target.value)}
              className=" border-black border-b outline-none hover:border-b-2  
           py-1 px-1"
              required
            />
            <p className="text-red-500 underline mb-4">{error.email}</p>
            <label htmlFor="password" className="text-lg">
              Password
            </label>
            <input
              type="password"
              name="password"
              id="password"
              value={password}
              onChange={(e) => setpassword(e.target.value)}
              className=" border-black border-b hover:border-b-2 outline-none   py-1 px-1"
              required
            />
            <p className="text-red-500 underline mb-4">{error.password}</p>
            <label htmlFor="cpassword" className="text-lg">
              Confirm Password
            </label>
            <input
              type="password"
              name="cpassword"
              id="cpassword"
              value={cPassword}
              onChange={(e) => setcPassword(e.target.value)}
              className=" border-black border-b hover:border-b-2 outline-none py-1 px-1"
              required
            />
            <p className="text-red-500 underline mb-4">{error.cPassword}</p>
            <div className="flex gap-2 items-center my-4">
              <input
                type="checkbox"
                className="h-4 w-4  cursor-pointer "
                required
              />
              <label htmlFor="" className="">
                Terms & condition
              </label>
            </div>
            <button
              type="submit"
              className="bg-green-500 p-2 rounded-md font-semibold hover:scale-104 duration-200 cursor-pointer my-4"
            >
              Register
            </button>
            <p className="text-center text-sm ">
              If you have already have a acount,{" "}
              <a
                href="login"
                className="underline text-green-600 font-semibold"
              >
                Log in
              </a>
            </p>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Register;
