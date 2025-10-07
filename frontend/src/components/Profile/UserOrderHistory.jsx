/* eslint-disable react-hooks/exhaustive-deps */
import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

const UserOrderHistory = () => {
  const apiUrl = import.meta.env.VITE_API_URL;
  const [OrderHistory, setOrderHistory] = useState([]);
  const headers = {
    id: localStorage.getItem("id"),
    authorization: `Bearer ${localStorage.getItem("token")}`,
  };

  useEffect(() => {
    const fetch = async () => {
      const res = await axios.get(`${apiUrl}/order/orderHistory`, {
        headers,
      });
      setOrderHistory(res.data.data);
    };
    fetch();
  }, []);
  return (
    <>
      {OrderHistory.length === 0 && (
        <div className="text-5xl text-center font-semibold text-zinc-500 flex items-center justify-center md:w-full h-screen bg-zinc-600">
          No order yet
        </div>
      )}

      <div className="flex gap-4 flex-col w-fit md:flex-row flex-wrap justify-center">
        {OrderHistory.length > 0 && (
          <div className="h-[100%] w-full p-0 md:p-4 text-zinc-100">
            <h1 className="text-3xl md:text-5xl font-semibold text-zinc-500 mb-8">
              Your Order History
            </h1>
            <div className="mt-4 bg-zinc-800 w-full rounded py-2 px-4 flex gap-2">
              <div className="w-[3%]">
                <h1 className="text-center">Sr.</h1>
              </div>
              <div className="w-[22%]">
                <h1 className="">Books</h1>
              </div>
              <div className="w-[45%]">
                <h1 className="">Description</h1>
              </div>
              <div className="w-[9%]">
                <h1 className="">Price</h1>
              </div>
              <div className="w-[16%]">
                <h1 className="">Status</h1>
              </div>
              <div className="w-none md:w-[5%] hidden md:block">
                <h1 className="">Mode</h1>
              </div>
            </div>

            {OrderHistory.map((items, i) => (
              <div className="bg-zinc-800 text-white w-full rounded py-2 px-4 flex gap-4 hover:bg-zinc-900 hover:cursor-pointer">
                <div className="w-[3%]">
                  <h1 className="text-center">{i + 1}</h1>
                </div>
                <div className="w-[22%]">
                  <Link
                    to={`/getBook/${items.book._id}`}
                    className="hover:text-blue-300"
                  >
                    {items.book.title}
                  </Link>
                </div>
                <div className="w-[45%]">
                  <h1 className="">{items.book.desc.slice(0, 50)}...</h1>
                </div>
                <div className="w-[9%]">
                  <h1 className="">{items.book.price}</h1>
                </div>
                <div className="w-[16%]">
                  <h1 className="font-semibold text-green-500">
                    {items.status === "Order Placed" ? (
                      <div className="text-yellow-500 font-semibold">
                        {items.status}
                      </div>
                    ) : items.status === "Cancelled" ? (
                      <div className="text-red-500">{items.status}</div>
                    ) : (
                      items.status
                    )}
                  </h1>
                </div>
                <div className="w-none md:w-[5%] hidden md:block">
                  <h1 className="text-sm text-zinc-400">COD</h1>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </>
  );
};

export default UserOrderHistory;
