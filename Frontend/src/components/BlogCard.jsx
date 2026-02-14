import React from 'react'

const BlogCard = ({title, content, author, date}) => {
  return (
    <div className="blog-card">
        <h3>{title}</h3>
        <p className="blog-content">{content}</p>
       <div className="blog-footer">
         <span>By {author}</span>
         <span>{date}</span>
       </div>
    </div>
  )
}

export default BlogCard;
