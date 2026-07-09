import React, { useState } from 'react'

const Feed = () => {

    const [posts, setPosts] = useState([

        {
            _id:1,
            image:"https://plus.unsplash.com/premium_photo-1700391547500-1fff3d4b6234?q=80&w=987&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
            caption:"Beautiful scenery"
        }
    ])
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