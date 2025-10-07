/* eslint-disable react-hooks/exhaustive-deps */
import { useEffect, useState } from "react";
import axios from "axios";
import BookCard from "../BookCard/BookCard";

const Favourites = () => {
  const apiUrl = import.meta.env.VITE_API_URL;
  const [Favourite, setFavourite] = useState([]);

  useEffect(() => {
    const headers = {
      id: localStorage.getItem("id"),
      authorization: `Bearer ${localStorage.getItem("token")}`,
    };
    const fetch = async () => {
      const res = await axios.get(`${apiUrl}/fav/getAllBook`, {
        headers,
      });
      setFavourite(res.data.data);
    };
    fetch();
  }, [Favourite]);
  return (
    <>{Favourite.length === 0 && (
        <div className="text-5xl text-center font-semibold text-zinc-500 flex items-center justify-center md:w-full h-screen bg-zinc-600">No Favourite Book</div>
      )}
      
      <div className="flex gap-4 flex-col md:flex-row flex-wrap justify-center">
      
      {Favourite.length>0 &&
        Favourite.map((items, i) => {
          return (
            <div key={i} className="w-full md:w-[30%]">
              <BookCard data={items} favourite={true} />
            </div>
          );
        })}
    </div>
      </>
    
  );
};

export default Favourites;
