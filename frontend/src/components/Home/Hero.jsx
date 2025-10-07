import React from "react";
import { Link } from "react-router-dom";

const Hero = () => {
  return (
    <div className="h-[75vh] flex flex-col md:flex-row gap-4 items-center justify-center">
      <div className="w-full lg:w-1/2 flex flex-col items-center lg:items-start justify-center">
        <h1 className="text-4xl lg:text-6xl font-semibold text-yellow-500 text-center lg:text-left">
          Discover Your Next Great Read
        </h1>
        <p className="mt-4 text-xl text-zinc-300 text-center lg:text-left">
          Uncover captivating stories, enriching knowledge, and endless
          inspiration in our curated collection of books
        </p>
        <div className="mt-8">
            <Link to={"/allBooks"}><button className="text-xl lg:text-2xl font-semibold text-yellow-200 border border-yellow-200 px-10 py-3 rounded-full hover:bg-zinc-800 hover:text-yellow-100 transition-all duration-300 hover:scale-110 cursor-pointer">
          Discover Books
        </button></Link>
        </div>
      </div>
      <div className="w-full lg:w-1/2 h-full flex justify-center items-center">
      <img src="./book-shelves.png" alt="#bookShelf" className="h-full w-4/5 rounded-br-4xl rounded-tl-4xl rounded-bl-2xl rounded-tr-2xl"/></div>
    </div>
  );
};

export default Hero;
