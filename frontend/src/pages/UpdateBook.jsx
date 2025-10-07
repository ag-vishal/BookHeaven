/* eslint-disable react-hooks/exhaustive-deps */
import axios from "axios";
import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";

const UpdateBook = () => {
  const apiUrl = import.meta.env.VITE_API_URL;
  const { id } = useParams();
  const navigate = useNavigate()
  const [Data, setData] = useState({
    url: "",
    title: "",
    author: "",
    price: "",
    desc: "",
    language: "",
  });

  useEffect(() => {
    const fetch = async () => {
      const res = await axios.get(`${apiUrl}/book/getBook/${id}`);
      setData(res.data.data);
    };
    fetch();
  }, []);

  const headers = {
    id: localStorage.getItem("id"),
    authorization: `Bearer ${localStorage.getItem("token")}`,
    bookid: id,
  };

  const change = (e) => {
    setData({ ...Data, [e.target.name]: e.target.value });
  };

  const submitData = async () => {
    try {
      if (
        Data.url === "" ||
        Data.title === "" ||
        Data.desc === "" ||
        Data.language === "" ||
        Data.price === "" ||
        Data.author === ""
      ) {
        alert("All fields are required");
      } else {
        const res = await axios.put(
          `${apiUrl}/book/updBook`,
          Data,
          { headers }
        );
        alert(res.data.message);
        navigate(`/getBook/${id}`)
      }
    } catch (err) {
      console.log(err.response.data.message);
    }
  };

  return (
    <div className="bg-zinc-900 min-h-screen p-0 md:p-4">
      <h1 className="text-3xl md:text-5xl font-semibold text-zinc-500 mb-5">
        Update Book
      </h1>
      <div className="p-4 bg-zinc-800 rounded flex flex-col">
        <div>
          <label htmlFor="" className="text-zinc-400">
            Image
          </label>
          <input
            type="text"
            className="w-full mt-2 bg-zinc-900 text-zinc-100 p-2 outline-none"
            placeholder="Url of Image"
            name="url"
            required
            value={Data.url}
            onChange={(e) => {
              change(e);
            }}
          />
        </div>
        <div className="mt-4">
          <label htmlFor="" className="text-zinc-400">
            Title
          </label>
          <input
            type="text"
            className="w-full mt-2 bg-zinc-900 text-zinc-100 p-2 outline-none"
            placeholder="Book Title"
            name="title"
            required
            value={Data.title}
            onChange={(e) => {
              change(e);
            }}
          />
        </div>
        <div className="mt-4">
          <label htmlFor="" className="text-zinc-400">
            Author
          </label>
          <input
            type="text"
            className="w-full mt-2 bg-zinc-900 text-zinc-100 p-2 outline-none"
            placeholder="Author of Book"
            name="author"
            required
            value={Data.author}
            onChange={(e) => {
              change(e);
            }}
          />
        </div>
        <div className="mt-4 flex gap-4">
          <div className="w-3/6">
            <label htmlFor="" className="text-zinc-400">
              Language
            </label>
            <input
              type="text"
              className="w-full mt-2 bg-zinc-900 text-zinc-100 p-2 outline-none"
              placeholder="Language of Book"
              name="language"
              required
              value={Data.language}
              onChange={(e) => {
                change(e);
              }}
            />
          </div>
          <div className="w-3/6">
            <label htmlFor="" className="text-zinc-400">
              Price
            </label>
            <input
              type="number"
              className="w-full mt-2 bg-zinc-900 text-zinc-100 p-2 outline-none"
              placeholder="Price of Book"
              name="price"
              required
              value={Data.price}
              onChange={(e) => {
                change(e);
              }}
            />
          </div>
        </div>

        <div className="mt-4">
          <label htmlFor="" className="text-zinc-400">
            Description
          </label>
          <textarea
            className="w-full mt-2 bg-zinc-900 text-zinc-100 p-2 outline-none"
            rows={5}
            placeholder="Description of Book"
            name="desc"
            required
            value={Data.desc}
            onChange={(e) => {
              change(e);
            }}
          />
        </div>
        <button
          className="mt-4 w-fit px-8 bg-blue-500 font-semibold py-2 rounded hover:bg-blue-700 transition-all duration-300 hover:scale-110 cursor-pointer"
          onClick={submitData}
        >
          Update Book
        </button>
      </div>
    </div>
  );
};

export default UpdateBook;
