import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";

const SignUp = () => {
  const apiUrl = import.meta.env.VITE_API_URL;
  const [Values, setValues] = useState({
    username: "",
    password: "",
    email: "",
    address: "",
  });

  const navigate = useNavigate()
  let change = (e) => {
    setValues({ ...Values, [e.target.name]: e.target.value });
  };

  const submit = async () => {
    try {
      if (
        Values.username === "" ||
        Values.email === "" ||
        Values.password === "" ||
        Values.address === ""
      ) {
        alert("All Fields are Required");
      } else {
        const res = await axios.post(`${apiUrl}/register`, Values);
        alert(res.data.message);
        navigate("/login")
      }
    } catch (error) {
      alert(error.response.data.message);
    }
  };

  return (
    <div className="min-h-screen bg-zinc-900 px-12 py-8 flex items-center justify-center">
      <div className="bg-zinc-800 rounded-lg px-8 py-5 w-full md:w-3/6 lg:w-2/6">
        <p className="text-zinc-200 text-xl">Sign Up</p>
        <div className="mt-4">
          <div>
            <label htmlFor="" className="text-zinc-400">
              Username
            </label>
            <input
              type="text"
              className="w-full mt-2 bg-zinc-900 text-zinc-100 p-2 outline-none"
              placeholder="Username"
              name="username"
              value={Values.username}
              onChange={(e) => {
                change(e);
              }}
              required
            />
          </div>
          <div className="mt-4">
            <label htmlFor="" className="text-zinc-400">
              Email
            </label>
            <input
              type="text"
              className="w-full mt-2 bg-zinc-900 text-zinc-100 p-2 outline-none"
              placeholder="xyz@example.com"
              name="email"
              value={Values.email}
              onChange={(e) => {
                change(e);
              }}
              required
            />
          </div>
          <div className="mt-4">
            <label htmlFor="" className="text-zinc-400">
              Password
            </label>
            <input
              type="password"
              className="w-full mt-2 bg-zinc-900 text-zinc-100 p-2 outline-none"
              placeholder="Password"
              name="password"
              value={Values.password}
              onChange={(e) => {
                change(e);
              }}
              required
            />
          </div>
          <div className="mt-4">
            <label htmlFor="" className="text-zinc-400">
              Address
            </label>
            <textarea
              type="password"
              className="w-full mt-2 bg-zinc-900 text-zinc-100 p-2 outline-none"
              rows={5}
              placeholder="Address"
              name="address"
              value={Values.address}
              onChange={(e) => {
                change(e);
              }}
              required
            />
          </div>
          <div className="mt-4">
            <button
              className="w-full cursor-pointer bg-blue-500 hover:bg-blue-800 text-white font-semibold py-2 rounded"
              onClick={() => {
                submit();
              }}
            >
              Sign Up
            </button>
          </div>
          <p className="flex mt-4 items-center justify-center text-zinc-200 font-semibold">
            Or
          </p>
          <p className="flex mt-4 items-center justify-center text-zinc-400 font-semibold">
            Already have an account? &nbsp;
            <Link
              to="/login"
              className="hover:text-blue-800 underline transition-all hover:scale-125 duration-300"
            >
              Login
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default SignUp;
