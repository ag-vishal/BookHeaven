/* eslint-disable react-hooks/exhaustive-deps */
import Loader from "../components/Loader/Loader";
import BookCard from "../components/BookCard/BookCard";
import { useState, useEffect } from "react";
import axios from "axios";

const AllBooks = () => {
  const apiUrl = import.meta.env.VITE_API_URL;
  const [Book, setBook] = useState();
  useEffect(() => {
    const fetch = async () => {
      const res = await axios.get(`${apiUrl}/book/getAll`);
      setBook(res.data.data);
    };
    fetch();
  }, []);
  return (
    <div className="bg-zinc-600 px-12 py-8 h-auto min-h-screen">
      <h4 className="text-3xl text-yellow-200">All Books</h4>
      {!Book && (
        <div className="flex items-center justify-center my-8">
          <Loader />
        </div>
      )}
      <div className="my-8 grid grid-cols-1 sm:grid-cols-3 md:grid-cols-4 gap-8">
        {Book &&
          Book.map((item, i) => {
            return (
              <div key={i}>
                <BookCard data={item} />{" "}
              </div>
            );
          })}
      </div>
    </div>
  );
};

export default AllBooks;
