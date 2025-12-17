import { useEffect, useState } from "react";
import Spinner from "../component/Spinner";
import Product from "../component/Product";

const Home = () => {
  const API_URL = "https://fakestoreapi.com/products";
const [loading , setloading] =useState(false);
const [posts , setposts] =useState([]);

async function fetchProductData(){
  setloading(true);
  try{
const res =await fetch(API_URL);
const data = await res.json();
setposts(data);
console.log("Printing Data" , data);
  }
  catch{
console.log("error aa gya jaoo shi kro");
setposts([]);
  }
  setloading(false)
}

useEffect(()=>{
  fetchProductData();
},[])
  return (

    <div >
    {
      loading ? <Spinner/> :
      posts.length>0 ?
      (<div className="grid xs:grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 max-w-6xl space-y-10 p-2 mx-auto space-x-5 min-h-[80vh]">
          {
            posts.map((post)=>(
              <Product key={post.id} post={post}/>
            ))
          }
        </div> ):
        <div className="flex justify-center items-center" >
          <p>No Data Found</p>
        </div>
      
    }
      </div>
  )
  
 


};

export default Home;
