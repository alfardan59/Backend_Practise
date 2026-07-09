import React, { useState, useEffect } from 'react'
import axios from 'axios';
import { TailSpin } from "react-loader-spinner";

const Feed = () => {

    const [posts, setPosts] = useState([])
    const [loading, setLoading] = useState(true)

    useEffect(()=>{
        axios.get("http://localhost:3000/post")
        .then((res)=>{
            setPosts(res.data.posts)
        })
        .catch((err)=>console.log(err))
        .finally(()=>setLoading(false))
    },[])

    if(loading){
        return (
            <div className="spinner-container">
            <TailSpin
                height={50}
                width={50}
                color="#3498db"
                visible={true}
            />
            </div>
        )
    }
    
  return (
    <section className='feed-section'>
        {
            posts.length>0?(
                posts.map( (post)=>(
                    <div key={post._id} className='post-card'>
                        <img src={post.image} alt={post.caption} />
                        <p>{post.caption}</p>
                    </div>
                ))
            ):(
                <h1>No posts available.</h1>
            )
        }
    </section>
  )
}

export default Feed