import React, {useEffect, useState} from "react";
import axios from 'axios';
import Spinner from "./Spinner";
import useGif from "../hooks/useGif";

// const API_KEY =process.env.REACT_APP_GIPHY_API_KEY;
export default function Tag() {
  
  const [tag,setTag] = useState("Relax");
  // const [gif,setGif] = useState(" ");  
  // const [loading,setLoading] = useState(false);
  // async function fetchData() {
  //   setLoading(true);
  //   let index = randomNumberGenerator();
  //   const url = `https://api.giphy.com/v1/gifs/search?api_key=${API_KEY}&q=${tag}`;
    
  //   const {data} = await axios.get(url);

  //   const imageSrc = data.data[index].images.downsized_large.url;
  //   setGif(imageSrc);

  //   console.log(data)
  //   console.log(index);
  //   setLoading(false);
  // }
  // function randomNumberGenerator(){
  //   let rndmNumber = Math.floor(Math.random()*50);
  //   return rndmNumber;
  // }

  // useEffect(()=>{
  //   fetchData(tag);
  // },[])
  
  // function clickHandler(){
  //   fetchData();
  // }


  const {gif,loading,fetchData} =useGif(tag);

  function changeHandler(event){
    setTag(event.target.value);
  }

  return (
    <div className="w-1/2  bg-blue-500 rounded-md border flex flex-col items-center
    gap-y-5 mt-[15px] border-blue-700">
      <h1 className="text-2xl underline uppercase font-medium mt-3">Random {tag} GIF</h1>

      {
        loading? (<Spinner/>) : (<img src={gif} width='450'/>)
      }
      
      <input onChange={changeHandler} value={tag}
       className="w-10/12 text-center rounded-lg mb-3 text-lg first-letter:uppercase"/>
      <button className="w-10/12 bg-blue-200 rounded-lg py-2 px-3 font-medium uppercase text-lg mb-10" 
      onClick={()=>fetchData(tag)}>
        Generate
      </button>
    </div>
    )
}
