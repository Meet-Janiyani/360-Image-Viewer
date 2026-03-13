import { useState } from "react";
import Viewer from "./Viewer";

export default function App() {

  const [image,setImage] = useState(null);

  const resizeImage = (file)=>{
    return new Promise((resolve)=>{

      const img = new Image();
      const canvas = document.createElement("canvas");
      const ctx = canvas.getContext("2d");

      img.onload = ()=>{

        const width = 4096;
        const height = 2048;

        canvas.width = width;
        canvas.height = height;

        ctx.drawImage(img,0,0,width,height);

        resolve(canvas.toDataURL("image/jpeg",0.9));
      };

      img.src = URL.createObjectURL(file);

    });
  };

  const handleUpload = async(e)=>{

    const file = e.target.files[0];
    if(!file) return;

    const resized = await resizeImage(file);

    setImage(resized);

  };

  return (

    <div style={{height:"100vh"}}>

      <div
        style={{
          position:"absolute",
          zIndex:10,
          background:"white",
          padding:"15px",
          borderRadius:"8px",
          margin:"20px"
        }}
      >
        <input type="file" onChange={handleUpload}/>
      </div>

      {image && <Viewer image={image}/>}

    </div>

  );
}