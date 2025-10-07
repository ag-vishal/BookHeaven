/* eslint-disable react-hooks/exhaustive-deps */
import Loader from "../Loader/Loader";
import { useState, useEffect } from "react";
import axios from "axios";
import { Link, useNavigate, useParams } from "react-router-dom";
import { GrLanguage } from "react-icons/gr";
import { FaEdit, FaHeart, FaShoppingCart } from "react-icons/fa";
import { MdDelete } from "react-icons/md";
import { useSelector } from "react-redux";

const ViewBookDetails = () => {
  const apiUrl = import.meta.env.VITE_API_URL;
  const { id } = useParams();
  const [Book, setBook] = useState();
  const navigate = useNavigate()
  const isLoggedIn = useSelector((state) => state.auth.isLoggedIn);
  const role = useSelector((state) => state.auth.role);
  useEffect(() => {
    const fetch = async () => {
      const res = await axios.get(`${apiUrl}/book/getBook/${id}`);
      setBook(res.data.data);
    };
    const timer = setTimeout(fetch, 300);

    return () => {
      clearTimeout(timer);
    };
  }, [id]);

  const headers = {
    id: localStorage.getItem("id"),
    authorization: `Bearer ${localStorage.getItem("token")}`,
    bookid: id,
  };

  const handleFavourite = async () => {
    const res = await axios.put(
      `${apiUrl}/fav/addBook`,
      {},
      { headers }
    );
    alert(res.data.message);
  };

  const handleCart = async () => {
    const res = await axios.put(
      `${apiUrl}/cart/addBook`,
      {},
      { headers }
    );
    alert(res.data.message);
  };

  const deleteBook = async () => {
    const res = await axios.delete(`${apiUrl}/book/delBook`, {
      headers,
    });
    alert(res.data.message)
    navigate("/allBooks")
  };

  return (
    <>
      {Book && (
        <div className="px-6 md:px-12 py-8 bg-zinc-900 flex gap-8 flex-col md:flex-row justify-center items-center">
          <div className="bg-zinc-800 rounded-3xl p-12 w-full lg:w-3/6 flex flex-col lg:flex-row justify-center gap-6">
            <img
              src={Book.url}
              alt="#Book Image"
              className="h-[40vh] md:h-[60vh] lg:h-[75vh] w-[70vh] rounded-2xl"
            />
            {isLoggedIn && role === "user" && (
              <div className="flex lg:flex-col mt-5 gap-4">
                <button
                  className="text-white rounded-full text-2xl p-3 bg-red-500 cursor-pointer transition-all duration-300 hover:scale-125"
                  onClick={() => handleFavourite()}
                >
                  <FaHeart />
                </button>
                <button
                  className="text-white rounded-full text-2xl p-3 lg:mt-4 bg-blue-600 cursor-pointer transition-all duration-300 hover:scale-125"
                  onClick={() => handleCart()}
                >
                  <FaShoppingCart />
                </button>
              </div>
            )}
            {isLoggedIn && role === "admin" && (
              <div className="flex lg:flex-col mt-5 gap-4">
                <Link to={`/updateBook/${id}`} className="text-white rounded-full text-2xl p-3 bg-blue-600 cursor-pointer transition-all duration-300 hover:scale-125">
                  <FaEdit />
                </Link>
                <button
                  className="text-white rounded-full text-2xl p-3 lg:mt-4 bg-red-700 cursor-pointer transition-all duration-300 hover:scale-125"
                  onClick={deleteBook}
                >
                  <MdDelete />
                </button>
              </div>
            )}
          </div>

          {/*Book Details*/}
          <div className="p-4 w-full lg:w-3/6">
            <h1 className="text-4xl text-zinc-300 font-semibold">
              {Book.title}
            </h1>
            <p className="text-zinc-400 mt-1">by {Book.author}</p>
            <p className="text-zinc-500 mt-4 text-xl">{Book.desc}</p>
            <p className="flex mt-4 items-center justify-start text-zinc-400">
              <GrLanguage className="me-3" />
              {Book.language}
            </p>
            <p className="mt-4 text-zinc-100 text-3xl font-semibold">
              Price : ₹ {Book.price}
            </p>
          </div>
        </div>
      )}

      {!Book && (
        <div className="h-screen bg-zinc-900 flex items-center justify-center">
          <Loader />
        </div>
      )}
    </>
  );
};

export default ViewBookDetails;
