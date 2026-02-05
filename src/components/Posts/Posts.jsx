import React, { useState, useEffect } from 'react';
import PostCard from '../PostCard/PostCard';
import './Posts.css';

const Posts = () => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        setLoading(true);
        const response = await fetch('https://jsonplaceholder.typicode.com/posts');
        if (!response.ok) {
          throw new Error('Ошибка при загрузке постов');
        }
        const data = await response.json();
        setPosts(data);
        setError(null);
      } catch (err) {
        setError(err.message);
        setPosts([]);
      } finally {
        setLoading(false);
      }
    };

    fetchPosts();
  }, []);

  if (loading) {
    return (
      <main className="posts">
        <div className="posts__container">
          <div className="posts__loading">Загрузка документов...</div>
        </div>
      </main>
    );
  }

  if (error) {
    return (
      <main className="posts">
        <div className="posts__container">
          <div className="posts__error">⚠️ Ошибка: {error}</div>
        </div>
      </main>
    );
  }

  return (
    <main className="posts">
      <div className="posts__container">
        <div className="posts__header">
          <p className="posts__count">Всего документов: <span>{posts.length}</span></p>
        </div>
        <div className="posts__grid">
          {posts.map((post) => (
            <PostCard 
              key={post.id} 
              id={post.id}
              title={post.title} 
              body={post.body}
            />
          ))}
        </div>
      </div>
    </main>
  );
};

export default Posts;
