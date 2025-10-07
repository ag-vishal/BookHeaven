/* eslint-disable react-hooks/exhaustive-deps */
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import { FaCheck, FaUserLarge } from "react-icons/fa6";
import { IoOpenOutline } from "react-icons/io5";
import SeeUserData from "./SeeUserData";

const AllOrders = () => {
  const apiUrl = import.meta.env.VITE_API_URL;
  const [AllOrders, setAllOrders] = useState([]);
  const [Options, setOptions] = useState(-1);
  const [Values, setValues] = useState({ status: "" });
  const [UserDiv, setUserDiv] = useState("hidden");
  const [UserDivData, setUserDivData] = useState();
  const headers = {
    id: localStorage.getItem("id"),
    authorization: `Bearer ${localStorage.getItem("token")}`,
  };

  useEffect(() => {
    const fetch = async () => {
      const res = await axios.get(`${apiUrl}/order/allOrders`, {
        headers,
      });
      setAllOrders(res.data.data);
    };
    fetch();
  }, [AllOrders]);

  const change = (e) => {
    setValues({ status: e.target.value });
  };

  const submitChanges = async (i) => {
    const id = AllOrders[i]._id;
    const res = await axios.put(
      `${apiUrl}/order/statusUpdate/${id}`,
      Values,
      { headers }
    );
    alert(res.data.message);
  };

  const setOptionsButton = (i) => {
    setOptions(i);
  };

  return (
    <>
      {AllOrders.length === 0 && (
        <div className="h-[100%] text-3xl md:text-5xl text-zinc-400 flex items-center justify-center">
          No Orders to Display
        </div>
      )}

      {AllOrders.length > 0 && (
        <>
          <div className="h-[100%] w-full p-0 md:p-4 text-zinc-100">
            <h1 className="text-3xl md:text-5xl font-semibold text-zinc-500 mb-8">
              All Orders
            </h1>
            <div className="mt-4 bg-zinc-800 w-full rounded py-2 px-4 flex gap-3 md:gap-2">
              <div className="w-[3%]">
                <h1 className="text-center">Sr.</h1>
              </div>
              <div className="w-[40%] md:w-[22%]">
                <h1 className="">Books</h1>
              </div>
              <div className="w-0 md:w-[45%] hidden md:block">
                <h1 className="">Description</h1>
              </div>
              <div className="w-[17%] md:w-[9%]">
                <h1 className="">Price</h1>
              </div>
              <div className="w-[30%] md:w-[16%]">
                <h1 className="">Status</h1>
              </div>
              <div className="w-[10%] md:w-[5%]">
                <h1 className="mt-1">
                  <FaUserLarge />
                </h1>
              </div>
            </div>

            {AllOrders.map((items, i) => (
              <div className="bg-zinc-800 w-full rounded py-2 px-4 flex gap-3 md:gap-2 hover:bg-zinc-900 cursor-pointer mt-2">
                <div className="w-[3%]">
                  <h1 className="text-center">{i + 1}</h1>
                </div>
                <div className="w-[40%] md:w-[22%]">
                  <Link
                    to={`/getBook/${items.book._id}`}
                    className="hover:text-blue-500 hover:underline"
                  >
                    {items.book.title}
                  </Link>
                </div>
                <div className="w-0 md:w-[45%] hidden md:block">
                  <h1 className="">{items.book.desc.slice(0, 45)}...</h1>
                </div>
                <div className="w-[17%] md:w-[9%]">
                  <h1 className="">{items.book.price}</h1>
                </div>
                <div className="w-[30%] md:w-[16%]">
                  <h1 className="font-semibold">
                    <button
                      className="hover:scale-105 transition-all duration-300 cursor-pointer"
                      onClick={() => setOptionsButton(i)}
                    >
                      {items.status === "Order Placed" ? (
                        <div className="text-yellow-500">{items.status}</div>
                      ) : items.status === "Cancelled" ? (
                        <div className="text-red-500">{items.status}</div>
                      ) : items.status === "Delivered" ? (
                        <div className="text-green-500">{items.status}</div>
                      ) : (
                        <div className="text-blue-700">{items.status}</div>
                      )}
                    </button>
                    <div className={`${Options === i ? "flex" : "hidden"}`}>
                      <select
                        name="status"
                        id=""
                        className="bg-gray-800 cursor-pointer w-full"
                        value={Values.status}
                        onChange={change}
                      >
                        {[
                          "Order Placed",
                          "Out For Delivery",
                          "Delivered",
                          "Cancelled",
                        ].map((items, ind) => (
                          <option value={items} key={ind}>
                            {items}
                          </option>
                        ))}
                      </select>
                      <button
                        className="text-green-500 hover:text-pink-600 mx-2 cursor-pointer"
                        onClick={() => {
                          setOptions(-1);
                          submitChanges(i);
                        }}
                      >
                        <FaCheck />
                      </button>
                    </div>
                  </h1>
                </div>
                <div className="w-[10%] md:w-[5%]">
                  <button
                    className="text-xl hover:text-orange-500 cursor-pointer"
                    onClick={() => {
                      setUserDiv("fixed");
                      setUserDivData(items.user);
                    }}
                  >
                    <IoOpenOutline />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </>
      )}

      {UserDivData && (
        <SeeUserData
          UserDivData={UserDivData}
          UserDiv={UserDiv}
          setUserDiv={setUserDiv}
        />
      )}
    </>
  );
};

export default AllOrders;
