import React from 'react';
import styled from 'styled-components';
import { FaHistory } from 'react-icons/fa';
import { Widget, WidgetHeader, WidgetContent, ActivityItem, ActivityIcon, ActivityDetails } from '../styles/AppStyles';
import { useDashboardStore } from '../store';

const RecentActivities = () => {
  const { activities } = useDashboardStore();

  const getActivityIcon = (iconName) => {
    const iconMap = {
      'user-plus': 'fas fa-user-plus',
      'calendar-check': 'fas fa-calendar-check',
      'file-alt': 'fas fa-file-alt',
      'bell': 'fas fa-bell'
    };
    return iconMap[iconName] || 'fas fa-info-circle';
  };

  return (
    <Widget>
      <WidgetHeader>
        <h3>Recent Activities</h3>
        <FaHistory />
      </WidgetHeader>
      <WidgetContent>
        {activities.map((activity) => (
          <ActivityItem key={activity.id}>
            <ActivityIcon>
              <i className={getActivityIcon(activity.icon)}></i>
            </ActivityIcon>
            <ActivityDetails>
              <p>{activity.text}</p>
              <span>{activity.time}</span>
            </ActivityDetails>
          </ActivityItem>
        ))}
      </WidgetContent>
    </Widget>
  );
};

export default RecentActivities;
