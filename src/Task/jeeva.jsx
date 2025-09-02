import { useState } from "react";

export default function Jeeva() {
  const images = [
    "https://travelogyindia.b-cdn.net/blog/wp-content/uploads/2016/03/Agra-Taj_Mahal.jpg",
    "https://triponzy.com/blog/wp-content/uploads/2019/02/jaipur.jpg",
    "https://theculturetrip.com/wp-content/uploads/2018/04/efh039.jpg",
    "https://blogs.revv.co.in/blogs/wp-content/uploads/2020/05/Thanjavur.jpg",
    "https://static-blog.treebo.com/wp-content/uploads/2022/10/Ramappa-Temple-1024x675.jpg"
  ];

  const [num, setNum] = useState(0);

  const handleClick = () => {
    setNum((prev) => (prev + 1) % images.length);
  };
  const secondClick = () => {
    setNum((prev) => (prev - 1 + images.length) % images.length);
  };

  return (
    <>
      <img
        src={images[num]}
        alt={`Image ${num + 1}`}
        style={{ width: "100%", height: "100%", borderRadius: "12px", marginBottom: "10px" }}
      />
      <div>
        <button onClick={secondClick} style={{ marginRight: "10px" }}>Prev Image</button>
        <button onClick={handleClick}>Next Image</button>
      </div>
    </>
  );
}