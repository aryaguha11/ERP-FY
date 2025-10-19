import React from 'react';
import styled from 'styled-components';
import { FaBolt, FaUserPlus, FaCalendarCheck, FaBell, FaChartBar, FaFileAlt, FaBook, FaClock, FaDollarSign } from 'react-icons/fa';
import { Widget, WidgetHeader, WidgetContent, QuickActions, ActionBtn } from '../styles/AppStyles';
import { useAuthStore } from '../store';
import toast from 'react-hot-toast';

const QuickActions = () => {
  const { user } = useAuthStore();

  const getRoleBasedActions = () => {
    const role = user?.role?.toLowerCase();

    const actionsConfig = {
      admin: [
        { icon: FaUserPlus, text: 'Add Student', action: 'addStudent' },
        { icon: FaCalendarCheck, text: 'Add Faculty', action: 'addFaculty' },
        { icon: FaBell, text: 'Send Notification', action: 'sendNotification' },
        { icon: FaChartBar, text: 'Generate Report', action: 'generateReport' }
      ],
      faculty: [
        { icon: FaCalendarCheck, text: 'Mark Attendance', action: 'markAttendance' },
        { icon: FaFileAlt, text: 'Enter Grades', action: 'enterGrades' },
        { icon: FaBook, text: 'View Students', action: 'viewStudents' },
        { icon: FaClock, text: 'View Schedule', action: 'viewSchedule' }
      ],
      student: [
        { icon: FaCalendarCheck, text: 'View Attendance', action: 'viewAttendance' },
        { icon: FaFileAlt, text: 'View Grades', action: 'viewGrades' },
        { icon: FaBook, text: 'View Courses', action: 'viewCourses' },
        { icon: FaDollarSign, text: 'Pay Fees', action: 'payFees' }
      ]
    };

    return actionsConfig[role] || actionsConfig.admin;
  };

  const handleQuickAction = (action) => {
    toast.success(`Quick action: ${action}`);
  };

  const actions = getRoleBasedActions();

  return (
    <Widget>
      <WidgetHeader>
        <h3>Quick Actions</h3>
        <FaBolt />
      </WidgetHeader>
      <WidgetContent>
        <QuickActions>
          {actions.map((action, index) => {
            const IconComponent = action.icon;
            return (
              <ActionBtn
                key={index}
                onClick={() => handleQuickAction(action.action)}
              >
                <IconComponent />
                <span>{action.text}</span>
              </ActionBtn>
            );
          })}
        </QuickActions>
      </WidgetContent>
    </Widget>
  );
};

export default QuickActions;
