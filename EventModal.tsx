import React from 'react';
import ReactDOM from 'react-dom';
import { Event } from '../types/Event.ts';

type Props = {
  event: Event;
  onClose: () => void;
};

const overlayStyle: React.CSSProperties = {
  position: 'fixed',
  top: 0, left: 0, right: 0, bottom: 0,
  background: 'rgba(0,0,0,0.50)',
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
  zIndex: 1000,
};

const modalStyle: React.CSSProperties = {
  background: 'white',
  borderRadius: 12,
  padding: '2rem 2rem 1rem',
  position: 'relative',
  maxWidth: 400,
  minWidth: 250,
  width: '95vw',
  boxShadow: '0 6px 40px rgba(0,0,0,0.18)',
};

const EventModal: React.FC<Props> = ({ event, onClose }) => {
  return ReactDOM.createPortal(
    <div style={overlayStyle} onClick={onClose} tabIndex={-1} aria-modal="true" role="dialog" >
      <div style={modalStyle} onClick={e => e.stopPropagation()}>
        <button
          aria-label="Close"
          onClick={onClose}
          style={{
            position: 'absolute',
            right: '1rem',
            top: '1rem',
            fontSize: '2rem',
            background: 'none',
            border: 'none',
            color: '#0074d9',
            cursor: 'pointer',
            zIndex: 20,
          }}
        >
          &times;
        </button>
        <img 
          src={event.imageURL} 
          alt={event.title} 
          style={{ width: '100%', maxHeight: 210, objectFit: 'cover', borderRadius: 7, marginBottom: '1rem' }} 
        />
        <h2 style={{ margin: 0 }}>{event.title} ({event.year})</h2>
        <div style={{ color: '#0074d9', marginBottom: '0.8rem' }}>{event.category}</div>
        <p>{event.description}</p>
      </div>
    </div>,
    document.body
  );
};

export default EventModal;
