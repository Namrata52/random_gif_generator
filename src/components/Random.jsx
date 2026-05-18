import { useEffect, useState } from "react";
import axios from 'axios';
import Spinner from "./Spinner";
import useGif from "../hooks/useGif";


export default function Random() {
  

  // const [gif,setGif] = useState(" ");
  
  // const [loading,setLoading] = useState(false);

  // async function fetchData() {
  //   setLoading(true);
  //   const url = `https://api.giphy.com/v1/gifs/random?api_key=${API_KEY}`;
    
  //   const {data} = await axios.get(url);
  //   const imageSrc = data.data.images.downsized_large.url;
  //   setGif(imageSrc);
  //   setLoading(false);
  // }

  // useEffect(()=>{
  //   // fetchData();
  // },[])

  const {gif,loading,fetchData} =useGif();

  // function clickHandler(){
  //   fetchData();
  // }
  return (
    <div className="w-1/2  bg-green-500 rounded-md border flex flex-col items-center
    gap-y-5 mt-[15px] border-green-950">
      <h1 className="text-2xl underline uppercase font-medium mt-3">Random GIF</h1>

      {
        loading? (<Spinner/>) : (<img src={gif} width='450'/>)
      }
      
      <button className="w-10/12 bg-green-100 rounded-lg py-2 px-3 font-medium uppercase text-lg mb-10" 
      onClick= {()=>fetchData() }>
        Generate
      </button>
    </div>
  );
}
