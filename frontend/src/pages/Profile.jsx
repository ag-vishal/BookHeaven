import React, { useEffect, useState } from "react";
import Sidebar from "../components/Profile/Sidebar";
import { Outlet } from "react-router-dom";
import axios from "axios";
import Loader from "../components/Loader/Loader";
import MobileNav from "../components/Profile/MobileNav";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

const Profile = () => {
  const apiUrl = import.meta.env.VITE_API_URL;
  const [Profile, setProfile] = useState();
  const role = useSelector((state)=>state.auth.role)
  const navigate = useNavigate()
  useEffect(() => {
    if(role === ""){
      navigate("/")
    }
  });
  const headers = {
    id: localStorage.getItem("id"),
    authorization: `Bearer ${localStorage.getItem("token")}`,
  };

  useEffect(() => {
    const fetch = async () => {
      const res = await axios.get(`${apiUrl}/getUser`, { headers });
      setProfile(res.data);
    };
    fetch();
  });

  return (
    <div className="bg-zinc-900 flex flex-col md:flex-row md:px-12 px-2 min-h-screen md:h-auto py-8 gap-4 text-white md:relative">
      {!Profile && <Loader />}
      {Profile && (
        <>
          <div className="w-full md:w-1/6 md:h-screen md:sticky md:top-0">
            <Sidebar data={Profile} />
            <MobileNav/>
          </div>
          <div className="w-full md:w-5/6">
            <Outlet />
          </div>
        </>
      )}
    </div>
  );
};

export default Profile;
