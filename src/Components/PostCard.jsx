import React from 'react';
import { Link } from 'react-router-dom';
import './PostCard.css';

const PostCard = ({ post }) => {
  return (
    <div className="post-card">
      <h2 className="post-title">{post.title}</h2>
      <p className="post-description">{post.description}</p>
      <div className="post-tags">
        {post.tags.map(tag => (
          <span key={tag} className="tag">#{tag}</span>
        ))}
      </div>
      <p className="post-author">
        By <Link to={`/author/${encodeURIComponent(post.author)}`} className="author-link">{post.author}</Link>
      </p>
    </div>
  );
};

export default PostCard;