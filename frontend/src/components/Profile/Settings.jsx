/* eslint-disable react-hooks/exhaustive-deps */
import React, { useEffect, useState } from "react";
import axios from "axios";
import Loader from "../Loader/Loader";

const Settings = () => {
  const apiUrl = import.meta.env.VITE_API_URL;
  const [Profile, setProfile] = useState({});
  const [Value, setValue] = useState({});
  const headers = {
    id: localStorage.getItem("id"),
    authorization: `Bearer ${localStorage.getItem("token")}`,
  };

  useEffect(() => {
    const fetch = async () => {
      const res = await axios.get(`${apiUrl}/getUser`, {
        headers,
      });
      setProfile(res.data);
      setValue({ address: res.data.address });
    };
    fetch();
  }, []);

  const updAddress = async () => {
    const res = await axios.put(`${apiUrl}/updAddress`, Value, {
      headers,
    });
    alert(res.data.message)
  };
  return (
    <>
      {!Profile && (
        <div className="w-full flex justify-center items-center">
          <Loader />
        </div>
      )}

      {Profile && (
        <div className="h-[100%] p-0 md:p-4 text-zinc-100">
          <h1 className="text-3xl md:text-5xl font-semibold text-zinc-500 mb-8">
            Settings
          </h1>
          <div className="flex gap-12">
            <div className="">
              <label htmlFor="">Username</label>
              <p className="p-2 rounded bg-zinc-800 mt-2 font-semibold">
                {Profile.username}
              </p>
            </div>
            <div className="">
              <label htmlFor="">Email</label>
              <p className="p-2 rounded bg-zinc-800 mt-2 font-semibold">
                {Profile.email}
              </p>
            </div>
          </div>
          <div className="mt-4 flex flex-col">
            <label htmlFor="">Address</label>
            <textarea
              name="address"
              value={Value.address}
              placeholder="Address"
              rows={5}
              className="p-2 rounded bg-zinc-800 mt-2 font-semibold"
              onChange={(e) => setValue({address:e.target.value})}
            />
          </div>
          <div className="mt-4 flex justify-end">
            <button
              className="bg-yellow-400 text-zinc-900 font-semibold px-3 py-2 rounded hover:bg-yellow-700 hover:text-zinc-100 hover:scale-110 transition-all duration-300 cursor-pointer"
              onClick={updAddress}
            >
              Update
            </button>
          </div>
        </div>
      )}
    </>
  );
};

export default Settings;
