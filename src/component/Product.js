import React from 'react'
import { useSelector } from 'react-redux'
import { useDispatch } from 'react-redux';
import {toast} from "react-hot-toast"
import { remove } from '../redux/Slices/cartSlice';
import { add  } from '../redux/Slices/cartSlice';

const Product = ({post}) => {
    const {cart} =useSelector((state)=> state);
    const dispatch  = useDispatch();
    const addCartHandler =()=>{
        dispatch(add(post));
        toast.success("item added to Cart")
        
    }
    const removeCartHandler =(()=>{
        dispatch(remove(post.id));
        toast.error("Item removed form Cart");
    })
  return  (
    <div className='flex flex-col items-center justify-between hover:scale-110 transition duration-300 ease-in gap-3 p-4 mt-10 rounded-xl outline'>
<div>
<p className='text-gray-700 font-semibold text-lg text-left truncate w-40'>{post.title}</p>
</div>
<div>

<p className='w-40 text-gray-400 font-normal text-[10px] text-left'>{post.description.split(" ").slice(0,10).join(" ")+"..."}</p>
</div>
<div className='h-[180px]'>
<img src={post.image} className='h-full w-full' alt="" />
</div>

<div className='flex justify-between gap-12 items-center w-full mt-5'>
    
<div className='text-green-600 font-semibold '>
    <p>
      $  {post.price}
    </p>
</div>

{
cart.some((p)=> p.id===post.id)?
(<button
className=' text-gray-700 border-2 border-gray-700 rounded-full font-semibold text-[12px] p-1 px-3 uppercase hover:bg-gray-700 hover:text-white transition duration-300 ease-in'
onClick={removeCartHandler}
>
        Remove Item
    </button> ):
    ( <button 
        className=' text-gray-700 border-2 border-gray-700 rounded-full font-semibold text-[12px] p-1 px-3 uppercase hover:bg-gray-700 hover:text-white transition duration-300 ease-in'
    onClick={addCartHandler}
    >
            Add To Cart
        </button>
    )
}
</div>


    </div>
  )
}

export default Product