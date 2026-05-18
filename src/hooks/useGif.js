import React,{useState,useEffect} from 'react'
import axios from 'axios';
const API_KEY =process.env.REACT_APP_GIPHY_API_KEY;



const useGif = (tag) => {

  const [gif,setGif] = useState(" ");
  const [loading,setLoading] = useState(false);
  const randomUrl = `https://api.giphy.com/v1/gifs/random?api_key=${API_KEY}`;
const tagUrl = `https://api.giphy.com/v1/gifs/search?api_key=${API_KEY}&q=${tag}`;
  

  async function fetchData(tag) {
     //get index value for image
    

    setLoading(true);
    const {data} = await axios.get(tag ? tagUrl:(randomUrl));
    let index = randomNumberGenerator();

//    generate random index
    function randomNumberGenerator(){
    let rndmNumber = Math.floor(Math.random()*data.data.length);
    return rndmNumber;
  }

//   get image url
    const imageSrc = (tag? (data.data[index].images.downsized_large.url)
                        : (data.data.images.downsized_large.url));
    setGif(imageSrc); //set image
    console.log(data);
    setLoading(false);
  }

  useEffect(()=>{
    fetchData(tag);
  },[])
 
  return {gif,loading,fetchData};
}

export default useGif
