import React from 'react';
import './PostCard.css';

const PostCard = ({ title, body, id }) => {
  const excerpt = body.substring(0, 150) + (body.length > 150 ? '...' : '');
  
  return (
    <article className="post-card">
      <div className="post-card__header">
        <span className="post-card__id">#{String(id).padStart(4, '0')}</span>
        <span className="post-card__status">ПУБЛИЧНАЯ ИНФОРМАЦИЯ</span>
      </div>
      <div className="post-card__content">
        <h2 className="post-card__title">{title}</h2>
        <p className="post-card__excerpt">{excerpt}</p>
      </div>
      <div className="post-card__footer">
        <a href="#" className="post-card__link">Читать полный текст →</a>
      </div>
    </article>
  );
};

export default PostCard;
