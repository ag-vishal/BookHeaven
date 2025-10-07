import React from "react";
import axios from "axios";
import { Link } from "react-router-dom";

const BookCard = ({ data, favourite }) => {
  const apiUrl = import.meta.env.VITE_API_URL;
  const headers = {
    id: localStorage.getItem("id"),
    authorization: `Bearer ${localStorage.getItem("token")}`,
    bookid: data._id,
  };
  const handleRemoveBook = async () => {
    await axios.put(`${apiUrl}/fav/delBook`, {}, { headers });
  };
  return (
    <div className="bg-zinc-800 rounded p-4 flex flex-col">
      <Link to={`/getBook/${data._id}`}>
        <div className="bg-zinc-800 rounded p-2 md:p-4 flex flex-col md:h-[60vh]">
          <div className="bg-zinc-900 rounded flex items-center justify-center">
            <img src={data.url} alt="/#" className="h-[30vh]" />
          </div>
          <h2 className="mt-4 text-xl text-white font-semibold">
            {data.title}
          </h2>
          <p className="mt-2 font-semibold text-zinc-400">By {data.author}</p>
          <p className="mt-2 font-semibold text-zinc-200 text-xl ">
            ₹ {data.price}
          </p>
        </div>
      </Link>
      {favourite && (
        <button
          className="bg-yellow-50 px-2 py-4 rounded border border-yellow-500 text-yellow-500 mt-4 cursor-pointer"
          onClick={handleRemoveBook}
        >
          Remove from Favourite
        </button>
      )}
    </div>
  );
};

export default BookCard;
