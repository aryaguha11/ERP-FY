import React from 'react';
import styled from 'styled-components';
import { FaCalendarAlt } from 'react-icons/fa';
import { Widget, WidgetHeader, WidgetContent, EventsList, EventItem, EventDate, EventDetails } from '../styles/AppStyles';

const UpcomingEvents = () => {
  const events = [
    {
      id: 1,
      day: '15',
      month: 'Dec',
      title: 'Mid-term Examinations',
      description: 'Computer Science Department'
    },
    {
      id: 2,
      day: '20',
      month: 'Dec',
      title: 'Faculty Meeting',
      description: 'All Departments'
    },
    {
      id: 3,
      day: '25',
      month: 'Dec',
      title: 'Holiday - Christmas',
      description: 'Institute Holiday'
    },
    {
      id: 4,
      day: '30',
      month: 'Dec',
      title: 'New Year Celebration',
      description: 'Student Event'
    }
  ];

  return (
    <Widget>
      <WidgetHeader>
        <h3>Upcoming Events</h3>
        <FaCalendarAlt />
      </WidgetHeader>
      <WidgetContent>
        <EventsList>
          {events.map((event) => (
            <EventItem key={event.id}>
              <EventDate>
                <span className="day">{event.day}</span>
                <span className="month">{event.month}</span>
              </EventDate>
              <EventDetails>
                <h4>{event.title}</h4>
                <p>{event.description}</p>
              </EventDetails>
            </EventItem>
          ))}
        </EventsList>
      </WidgetContent>
    </Widget>
  );
};

export default UpcomingEvents;
