import React from 'react';
import { Event } from '../types/Event.ts';

type Props = {
  event: Event;
  onClick: () => void;
};

const EventMarker: React.FC<Props> = ({ event, onClick }) => (
  <article
    tabIndex={0}
    role="button"
    onClick={onClick}
    onKeyDown={e => { if (e.key === 'Enter' || e.key === ' ') onClick(); }}
    style={{
      background: 'linear-gradient(120deg, #fafdff 75%, #e0ecff 100%)',
      borderRadius: 12,
      boxShadow: '0 2px 18px rgba(0,116,217,0.07)',
      display: 'flex',
      flexDirection: 'column',
      overflow: 'hidden',
      transition: 'transform 0.18s, box-shadow 0.18s',
      border: '1.5px solid #e4ebf3',
      cursor: 'pointer',
      height: '100%'
    }}
  >
    <img
      src={event.imageURL}
      alt={event.title}
      style={{ width: '100%', height: 180, objectFit: 'cover', borderRadius: '8px 8px 0 0' }}
    />
    <div style={{ padding: '0.7rem 1rem 1rem' }}>
      <div style={{ color: '#0074d9', fontWeight: 'bold', fontSize: '1.12rem' }}>{event.year}</div>
      <div style={{ fontSize: '1.05rem', fontWeight: 'bold', marginBottom: '0.45rem' }}>{event.title}</div>
      <div style={{
        color: '#444',
        fontSize: '0.98rem',
        marginBottom: '0.42rem',
        display: '-webkit-box',
        WebkitLineClamp: 3,
        WebkitBoxOrient: 'vertical',
        overflow: 'hidden'
      }}>
        {event.description.length > 100 ? `${event.description.slice(0, 100)}…` : event.description}
      </div>
      <div style={{ fontSize: '0.87rem', color: '#aaa' }}>{event.category}</div>
    </div>
  </article>
);

export default EventMarker;
