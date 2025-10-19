import React from 'react';
import styled from 'styled-components';
import { ModuleHeader } from '../../styles/AppStyles';
import toast from 'react-hot-toast';

const PlaceholderContainer = styled.div`
  max-width: 1200px;
`;

const PlaceholderContent = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 4rem 2rem;
  text-align: center;
  color: #64748b;

  svg {
    font-size: 4rem;
    margin-bottom: 1rem;
    color: #cbd5e1;
  }

  h2 {
    font-size: 1.5rem;
    font-weight: 600;
    margin-bottom: 0.5rem;
    color: #374151;
  }

  p {
    font-size: 1rem;
    margin-bottom: 2rem;
  }

  .btn {
    padding: 0.75rem 1.5rem;
    background-color: #667eea;
    color: white;
    border: none;
    border-radius: 0.375rem;
    font-size: 0.875rem;
    font-weight: 500;
    cursor: pointer;
    transition: background-color 0.15s ease-in-out;

    &:hover {
      background-color: #5a67d8;
    }
  }
`;

const createPlaceholderPage = (title, description, icon: React.ComponentType) => {
  return () => {
    const IconComponent = icon;

    const handleComingSoon = () => {
      toast.success(`${title} module coming soon!`);
    };

    return (
      <PlaceholderContainer>
        <ModuleHeader>
          <h2>{title}</h2>
          <button className="btn btn-primary" onClick={handleComingSoon}>
            Coming Soon
          </button>
        </ModuleHeader>

        <PlaceholderContent>
          <IconComponent />
          <h2>{title}</h2>
          <p>{description}</p>
          <button className="btn" onClick={handleComingSoon}>
            Learn More
          </button>
        </PlaceholderContent>
      </PlaceholderContainer>
    );
  };
};

import { FaChalkboardTeacher, FaBook, FaClipboardList, FaBuilding, FaCalendarCheck, FaFileAlt, FaBed, FaBookOpen, FaDollarSign, FaMoneyCheckAlt, FaBell } from 'react-icons/fa';
export const Faculty = createPlaceholderPage(
  'Faculty Management',
  'Manage faculty members, their courses, and academic responsibilities.',
  FaChalkboardTeacher
);

export const Courses = createPlaceholderPage(
  'Course Management',
  'Create and manage academic courses, their structure, and enrollment.',
  FaBook
);

export const Subjects = createPlaceholderPage(
  'Subject Management',
  'Organize subjects within courses and assign faculty members.',
  FaClipboardList
);

export const Departments = createPlaceholderPage(
  'Department Management',
  'Manage academic departments and their organizational structure.',
  FaBuilding
);

export const Attendance = createPlaceholderPage(
  'Attendance Management',
  'Track and manage student attendance across all subjects.',
  FaCalendarCheck
);

export const Examinations = createPlaceholderPage(
  'Examination Management',
  'Schedule exams, manage results, and track academic performance.',
  FaFileAlt
);

export const Hostel = createPlaceholderPage(
  'Hostel Management',
  'Manage hostel rooms, allocations, and resident information.',
  FaBed
);

export const Library = createPlaceholderPage(
  'Library Management',
  'Track books, manage issues, and monitor library resources.',
  FaBookOpen
);

export const Finance = createPlaceholderPage(
  'Finance Management',
  'Handle student fees, financial transactions, and revenue tracking.',
  FaDollarSign
);

export const Payroll = createPlaceholderPage(
  'Payroll Management',
  'Manage faculty salaries, deductions, and payment processing.',
  FaMoneyCheckAlt
);

export const Notifications = createPlaceholderPage(
  'Notification Management',
  'Send notifications via email, SMS, and WhatsApp to users.',
  FaBell
);
