import React from 'react'
import BlogCards  from  '../components/BlogCard';
import { useState, useEffect } from 'react';
import axios from 'axios';

const HomePage = () => {

    const [blogs, setBlogs] = useState([]);

    useEffect(() => {
      const fetchBlogs = async () => {
        try {
            const response = await axios.get("http://localhost:5000/api/posts/getall");
            setBlogs(response.data);
        } catch (error) {
            console.error("Error fetching blogs:", error);
        }
      };
      fetchBlogs();
    }, []);

  return (
    <div>
        <h2>All Blog Posts</h2>
        {blogs.map((blog) => (
            <BlogCards 
        key={blog.id}
        title={blog.title}
        content={blog.content}
        author={blog.author}
        date={blog.date}
        />
        ))}
    </div>
  )
}

export default HomePage;
