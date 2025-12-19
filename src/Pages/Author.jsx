import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import PostCard from '../Components/PostCard';

const Author = () => {
  const { authorSlug } = useParams();
  const [posts, setPosts] = useState([]);
  const [authorPosts, setAuthorPosts] = useState([]);

  const author = decodeURIComponent(authorSlug);

  useEffect(() => {
    fetch('/posts.json')
      .then(response => response.json())
      .then(data => {
        setPosts(data);
      })
      .catch(error => console.error('Error fetching posts:', error));
  }, []);

  useEffect(() => {
    if (posts.length > 0) {
      const filtered = posts.filter(post => post.author === author);
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setAuthorPosts(filtered);
    }    
  }, [posts, author]);

  return (
    <div>
      <h1>Posts by {author}</h1>
      <div className="posts">
        {authorPosts.map(post => (
          <PostCard key={post.id} post={post} />
        ))}
      </div>
    </div>
  );
};

export default Author;