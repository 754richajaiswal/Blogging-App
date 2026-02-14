import React from 'react'
import { useState } from 'react';
import axios from 'axios';

const CreateBlog = () => {
    const [title, setTitle] = useState("");
    const [author, setAuthor] = useState("");
    const [content, setContent] = useState("");

    const handleSubmit  = async (e) => {
        e.preventDefault();

        const newBlog = {
            title,
            author,
            content,
        };
        // console.log("Blog Submitted:", newBlog);
        try {
            const response = await axios.post("http://localhost:5000/api/posts/create", newBlog);
            console.log("Saved:", response.data);

             //Reset Form
        setTitle("");
        setAuthor("");
        setContent("");

        alert("Blog Created Successfully!");
        } catch (error) {
            console.error("Error creating blog:", error);
            alert("Something went wrong!");
        }  
    };

  return (
    <div>
      <h2>Create New Blog</h2>
      <form  className="blog-form" onSubmit={handleSubmit}>

        <div className="form-group">
            <label>Title</label>
            <input 
            type="text" 
            placeholder='Enter blog title' 
            value={title}
            onChange={(e) => setTitle(e.target.value)}/>
        </div>

        <div className="form-group">
            <label htmlFor="">Author</label>
            <input 
            type="text" 
            placeholder='Enter author name'
            value={author}
            onChange={(e) => setAuthor(e.target.value)} />
        </div>

        <div className="form-group">
            <label htmlFor="">Content</label>
            <textarea 
            name="" 
            id="" 
            placeholder='Write your blog content here...' 
            rows="5"
            value={content}
            onChange={(e) => setContent(e.target.value)}></textarea>
        </div>
        
        <button type='submit' className="submit-btn">Publish Blog</button>
      </form>
    </div>
  )
  
}

export default CreateBlog;
