import React, { useState, useRef } from "react";
import { MdOutlineImage } from "react-icons/md";
import { BsFillPatchCheckFill } from "react-icons/bs";
const Home = () => {
  const [post, setPost] = useState("");
  const [imagem, setImagem] = useState(null);
  const fileInputRef = useRef(null);
  const [lista, setLista] = useState([]);

  const handleUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const imageUrl = URL.createObjectURL(file);
      setImagem(imageUrl);
    }
  };

  const addPost = () => {
    if (post.trim() === ""  && !imagem) return;
    const novoItem = {texto: post, imagem};
    setLista([novoItem, ...lista]);
    setPost("");
    setImagem(null)
  };

  return (
    <div className="bg-black min-h-screen w-full flex justify-start items-center p-10 flex-col">
      <div
        className="w-150 max-200 border-[0.5px] border-[#657786] pt-5 pl-5 pr-5"
        id="card-chat"
      >
        <div className="flex gap-5">
          <img
            src="https://images.pexels.com/photos/1681010/pexels-photo-1681010.jpeg"
            alt=""
            className="w-10 h-10 rounded-full object-cover"
          />
          <input
            type="text"
            className="text-white border-0 outline-none focus:ring-0 w-100"
            value={post}
            placeholder="O que está acontecendo?"
            onChange={(e) => setPost(e.target.value)}
          />
        </div>
        <div className="justify-between flex items-center">
          <MdOutlineImage
            className="text-[#1DA1F2] cursor-pointer"
            size={25}
            onClick={() => fileInputRef.current.click()}
          />

          <input
            type="file"
            accept="image/*"
            ref={fileInputRef}
            style={{ display: "none" }}
            onChange={handleUpload}
          />
          <button
            className="text-black bg-[#787a7a] focus:outline-none font-medium rounded-full text-sm px-5 py-2.5 text-center me-2 mb-2 cursor-pointer"
            onClick={addPost}
          >
            Postar
          </button>
        </div>
        {imagem && (
          <div className="mt-3">
            <img src={imagem} alt="preview" className="w-32 rounded-lg mb-5" />
          </div>
        )}
      </div>
      {/* Chat */}
      <ul className="w-150 max-200 border-[0.5px] border-[#657786] flex flex-col">
        {lista.map((item, index) => (
          <li
            key={index}
            className="text-white flex gap-3 border-b-[0.5px] border-[#657786] p-5 flex-col"
          >
            <div className="flex gap-3 items-start">
                <img
              src="https://images.pexels.com/photos/1681010/pexels-photo-1681010.jpeg"
              alt=""
              className="w-10 h-10 rounded-full object-cover"
            />
            <div className="flex flex-col w-full">
            <div className="flex items-center gap-1">
                <h2 className="font-bold">Tata</h2>
            <BsFillPatchCheckFill color="#1DA1F2"/>
            </div>
            <span className="break-words w-full pr-15">{item.texto}</span>

            </div>
            </div>
            {item.imagem && (
                <img src={item.imagem}
                alt="post"
                className="w-full rounded-lg" />
            )}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Home;
