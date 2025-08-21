import React from 'react';
import { Event } from '../types/Event';
import EventMarker from './EventMarker';

type Props = {
  events: Event[];
  onSelect: (event: Event) => void;
};

const Timeline: React.FC<Props> = ({ events, onSelect }) => (
  <section>
    {events.map(event => (
      <EventMarker key={event.title + event.year} event={event} onClick={() => onSelect(event)} />
    ))}
  </section>
);

export default Timeline;
