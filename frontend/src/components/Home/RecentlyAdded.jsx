/* eslint-disable react-hooks/exhaustive-deps */
import React, { useEffect, useState } from "react";
import axios from "axios";
import BookCard from "../BookCard/BookCard";
import Loader from "../Loader/Loader";

const RecentlyAdded = () => {
  const apiUrl = import.meta.env.VITE_API_URL;
  const [Book, setBook] = useState([]);
  useEffect(() => {
    const fetch = async () => {
      const res = await axios.get(`${apiUrl}/book/getRecent`);
      setBook(res.data.data);
    };
    const timer = setTimeout(fetch, 300);

    return () => {
      clearTimeout(timer);
    };
  }, [Book]);

  return (
    <div className="mt-8 px-8">
      <h4 className="text-3xl text-yellow-200">Recently Added Books</h4>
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

export default RecentlyAdded;
