/* eslint-disable react-hooks/exhaustive-deps */
import axios from "axios";
import { useState, useEffect } from "react";
import Loader from "../components/Loader/Loader";
import { AiFillDelete } from "react-icons/ai";
import { useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";

const Cart = () => {
  const apiUrl = import.meta.env.VITE_API_URL;
  const [Cart, setCart] = useState([]);
  const [Total, setTotal] = useState(0);
  const navigate = useNavigate();

  const role = useSelector((state) => state.auth.role);
  useEffect(() => {
    if(role === ""){
      navigate("/")
    }
  });
  const headers = {
    id: localStorage.getItem("id"),
    authorization: `Bearer ${localStorage.getItem("token")}`,
  };

  const placeOrder = async () => {
    try {
      const res = await axios.post(
        `${apiUrl}/order/placeOrder`,
        { order: Cart },
        { headers }
      );
      alert(res.data.message);
      navigate("/profile/orderHistory");
    } catch (err) {
      console.log(err);
    }
  };

  const deleteItem = async (bookid) => {
    await axios.put(
      `${apiUrl}/cart/remBook/${bookid}`,
      {},
      { headers }
    );
  };
  useEffect(() => {
    const fetch = async () => {
      const res = await axios.get(`${apiUrl}/cart/getUserCart`, {
        headers,
      });
      setCart(res.data.data);
    };
    fetch();
  }, [Cart]);

  useEffect(() => {
    if (Cart.length > 0) {
      let total = 0;
      Cart.map((items) => {
        total += items.price;
      });
      setTotal(total);
    }
  }, [Cart]);
  return (
    <>
      {!Cart && (
        <div className="w-full h-[100%] flex items-center justify-center">
          <Loader />{" "}
        </div>
      )}
      {Cart.length === 0 && (
        <div className="h-screen bg-[rgb(235,235,235)]">
          <div className="h-[100%] flex items-center justify-center flex-col">
            <h1 className="text-5xl lg:text-6xl font-semibold text-zinc-600">
              Empty Cart
            </h1>
            <img
              src="./emptycart.webp"
              alt="empty cart"
              className="lg:h-[50vh]"
            />
          </div>
        </div>
      )}

      {Cart.length > 0 && (
        <>
          <div className="bg-zinc-900 px-12 min-h-screen py-8">
            <h1 className="text-5xl font-semibold text-zinc-500 mb-8 mt-4 ms-4">
              Your Cart
            </h1>
            {Cart.map((items, i) => (
              <div
                className="w-full my-4 rounded flex flex-col gap-4 md:flex-row p-4 bg-zinc-800 justify-center items-center"
                key={i}
              >
                <img
                  src={items.url}
                  alt="/"
                  className="h-[25vh] w-[20vh] md:h-[10vh] md:w-[10vh] object-cover"
                />
                <div className="w-full md:w-auto">
                  <h1 className="text-2xl text-zinc-100 font-semibold text-start mt-2 md:mt-0">
                    {items.title}
                  </h1>
                  <p className="text-zinc-300 mt-2 hidden lg:block">
                    {items.desc.slice(0, 100)}...
                  </p>
                  <p className="text-zinc-300 mt-2 hidden md:block lg:hidden">
                    {items.desc.slice(0, 65)}...
                  </p>
                  <p className="text-zinc-300 mt-2 md:hidden block">
                    {items.desc.slice(0, 45)}...
                  </p>
                </div>

                <div className="flex mt-4 w-full md:w-auto items-center justify-between">
                  <h2 className="text-zinc-100 text-3xl font-semibold flex">
                    ₹ {items.price}
                  </h2>
                  <button
                    className="bg-red-100 text-red-700 border border-red-700 rounded p-2 ms-12 cursor-pointer transition-all duration-300 hover:scale-125"
                    onClick={() => deleteItem(items._id)}
                  >
                    <AiFillDelete />
                  </button>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-1 mb-1 w-full flex items-center justify-center md:justify-end bg-zinc-700">
            <div className="p-5 w-full md:w-[50%] bg-zinc-800 rounded">
              <h1 className="text-3xl text-zinc-200 font-semibold">
                Total Amount
              </h1>
              <div className="mt-3 flex items-center justify-between text-xl text-zinc-200">
                <h2>{Cart.length} Books</h2>
                <h2> ₹ {Total}</h2>
              </div>
              <div className="w-[100%] mt-6">
                <button
                  className="bg-zinc-100 rounded px-4 py-2 flex justify-center w-full font-semibold hover:bg-zinc-400 hover:scale-105 cursor-pointer transition-all duration-300"
                  onClick={placeOrder}
                >
                  Place Your Order
                </button>
              </div>
            </div>
          </div>
        </>
      )}
    </>
  );
};

export default Cart;
