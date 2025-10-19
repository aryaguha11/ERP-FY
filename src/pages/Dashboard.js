import React, { useEffect } from 'react';
import styled from 'styled-components';
import { useDashboardStore } from '../store';
import { StatsGrid, StatCard, StatIcon, StatInfo, StatChange, WidgetsGrid, Widget, WidgetHeader, WidgetContent } from '../styles/AppStyles';
import { FaUserGraduate, FaChalkboardTeacher, FaBuilding, FaBook } from 'react-icons/fa';
import RecentActivities from '../components/Widgets/RecentActivities';
import QuickActions from '../components/Widgets/QuickActions';
import AttendanceOverview from '../components/Widgets/AttendanceOverview';
import FinancialSummary from '../components/Widgets/FinancialSummary';
import UpcomingEvents from '../components/Widgets/UpcomingEvents';
import LibraryStatus from '../components/Widgets/LibraryStatus';
import LoadingSpinner from '../components/Common/LoadingSpinner';

const DashboardContainer = styled.div`
  max-width: 1200px;
`;

const Dashboard = () => {
  const { 
    stats, 
    isLoading, 
    fetchDashboardData 
  } = useDashboardStore();

  useEffect(() => {
    fetchDashboardData();
  }, [fetchDashboardData]);

  const getRoleBasedStats = () => {
    const { user } = useDashboardStore.getState();
    const role = user?.role?.toLowerCase();

    const statsConfig = {
      admin: [
        { 
          icon: FaUserGraduate, 
          value: stats.totalStudents, 
          label: 'Total Students', 
          change: '+5.2%',
          gradient: 'linear-gradient(135deg, #667eea, #764ba2)'
        },
        { 
          icon: FaChalkboardTeacher, 
          value: stats.totalFaculty, 
          label: 'Faculty Members', 
          change: '+2.1%',
          gradient: 'linear-gradient(135deg, #f093fb, #f5576c)'
        },
        { 
          icon: FaBuilding, 
          value: stats.totalDepartments, 
          label: 'Departments', 
          change: '0%',
          gradient: 'linear-gradient(135deg, #4facfe, #00f2fe)'
        },
        { 
          icon: FaBook, 
          value: stats.totalCourses, 
          label: 'Active Courses', 
          change: '+3.7%',
          gradient: 'linear-gradient(135deg, #43e97b, #38f9d7)'
        }
      ],
      faculty: [
        { 
          icon: FaUserGraduate, 
          value: 120, 
          label: 'My Students', 
          change: '+3.2%',
          gradient: 'linear-gradient(135deg, #f093fb, #f5576c)'
        },
        { 
          icon: FaBook, 
          value: 4, 
          label: 'Courses Teaching', 
          change: '0%',
          gradient: 'linear-gradient(135deg, #4facfe, #00f2fe)'
        },
        { 
          icon: FaChalkboardTeacher, 
          value: '92%', 
          label: 'Avg Attendance', 
          change: '+1.5%',
          gradient: 'linear-gradient(135deg, #43e97b, #38f9d7)'
        },
        { 
          icon: FaBuilding, 
          value: 15, 
          label: 'Pending Evaluations', 
          change: '-2',
          gradient: 'linear-gradient(135deg, #667eea, #764ba2)'
        }
      ],
      student: [
        { 
          icon: FaBook, 
          value: 6, 
          label: 'Enrolled Courses', 
          change: '0%',
          gradient: 'linear-gradient(135deg, #4facfe, #00f2fe)'
        },
        { 
          icon: FaChalkboardTeacher, 
          value: '88%', 
          label: 'My Attendance', 
          change: '+2.1%',
          gradient: 'linear-gradient(135deg, #43e97b, #38f9d7)'
        },
        { 
          icon: FaUserGraduate, 
          value: '3.8', 
          label: 'Current GPA', 
          change: '+0.2',
          gradient: 'linear-gradient(135deg, #f093fb, #f5576c)'
        },
        { 
          icon: FaBuilding, 
          value: '₹15,000', 
          label: 'Fees Due', 
          change: 'Due Soon',
          gradient: 'linear-gradient(135deg, #667eea, #764ba2)'
        }
      ]
    };

    return statsConfig[role] || statsConfig.admin;
  };

  if (isLoading) {
    return <LoadingSpinner />;
  }

  const roleBasedStats = getRoleBasedStats();

  return (
    <DashboardContainer>
      <StatsGrid>
        {roleBasedStats.map((stat, index) => {
          const IconComponent = stat.icon;
          const changeType = stat.change.startsWith('+') ? 'positive' : 
                           stat.change.startsWith('-') ? 'negative' : 'neutral';
          
          return (
            <StatCard key={index}>
              <StatIcon gradient={stat.gradient}>
                <IconComponent />
              </StatIcon>
              <StatInfo>
                <h3>{stat.value}</h3>
                <p>{stat.label}</p>
                <StatChange type={changeType}>{stat.change}</StatChange>
              </StatInfo>
            </StatCard>
          );
        })}
      </StatsGrid>

      <WidgetsGrid>
        <RecentActivities />
        <QuickActions />
        <AttendanceOverview />
        <FinancialSummary />
        <UpcomingEvents />
        <LibraryStatus />
      </WidgetsGrid>
    </DashboardContainer>
  );
};

export default Dashboard;
