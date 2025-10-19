import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import styled from 'styled-components';
import {
  FaTachometerAlt,
  FaUserGraduate,
  FaChalkboardTeacher,
  FaBook,
  FaClipboardList,
  FaBuilding,
  FaCalendarCheck,
  FaFileAlt,
  FaBed,
  FaBookOpen,
  FaDollarSign,
  FaMoneyCheckAlt,
  FaBell
} from 'react-icons/fa';
import { useAuthStore } from '../store';

const SidebarContainer = styled.aside`
  position: fixed;
  left: 0;
  top: 80px;
  width: 280px;
  height: calc(100vh - 80px);
  background: white;
  box-shadow: 2px 0 10px rgba(0, 0, 0, 0.1);
  overflow-y: auto;
  z-index: 999;
  transition: transform 0.3s ease;

  @media (max-width: 1024px) {
    transform: translateX(-100%);
    
    &.open {
      transform: translateX(0);
    }
  }
`;

const SidebarMenu = styled.div`
  padding: 2rem 0;
`;

const MenuSection = styled.div`
  margin-bottom: 2rem;
`;

const SectionTitle = styled.h3`
  padding: 0 1.5rem;
  margin-bottom: 1rem;
  font-size: 0.8rem;
  font-weight: 600;
  text-transform: uppercase;
  color: #64748b;
  letter-spacing: 0.5px;
`;

const MenuItem = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: 0.75rem 1.5rem;
  cursor: pointer;
  transition: all 0.3s ease;
  border-left: 3px solid transparent;
  color: ${props => props.active ? '#667eea' : '#374151'};
  background-color: ${props => props.active ? '#e0e7ff' : 'transparent'};
  border-left-color: ${props => props.active ? '#667eea' : 'transparent'};

  &:hover {
    background-color: #f1f5f9;
    border-left-color: #667eea;
  }

  svg {
    width: 20px;
    text-align: center;
  }

  span {
    font-weight: ${props => props.active ? '600' : '400'};
  }
`;

const Sidebar = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { user } = useAuthStore();

  const menuItems = [
    {
      id: 'dashboard',
      path: '/dashboard',
      icon: FaTachometerAlt,
      label: 'Dashboard',
      section: 'main'
    },
    {
      id: 'students',
      path: '/students',
      icon: FaUserGraduate,
      label: 'Students',
      section: 'academic'
    },
    {
      id: 'faculty',
      path: '/faculty',
      icon: FaChalkboardTeacher,
      label: 'Faculty',
      section: 'academic'
    },
    {
      id: 'courses',
      path: '/courses',
      icon: FaBook,
      label: 'Courses',
      section: 'academic'
    },
    {
      id: 'subjects',
      path: '/subjects',
      icon: FaClipboardList,
      label: 'Subjects',
      section: 'academic'
    },
    {
      id: 'departments',
      path: '/departments',
      icon: FaBuilding,
      label: 'Departments',
      section: 'administration'
    },
    {
      id: 'attendance',
      path: '/attendance',
      icon: FaCalendarCheck,
      label: 'Attendance',
      section: 'administration'
    },
    {
      id: 'examinations',
      path: '/examinations',
      icon: FaFileAlt,
      label: 'Examinations',
      section: 'administration'
    },
    {
      id: 'hostel',
      path: '/hostel',
      icon: FaBed,
      label: 'Hostel Management',
      section: 'facilities'
    },
    {
      id: 'library',
      path: '/library',
      icon: FaBookOpen,
      label: 'Library',
      section: 'facilities'
    },
    {
      id: 'finance',
      path: '/finance',
      icon: FaDollarSign,
      label: 'Finance',
      section: 'financial'
    },
    {
      id: 'payroll',
      path: '/payroll',
      icon: FaMoneyCheckAlt,
      label: 'Payroll',
      section: 'financial'
    },
    {
      id: 'notifications',
      path: '/notifications',
      icon: FaBell,
      label: 'Notifications',
      section: 'communication'
    }
  ];

  const sections = {
    main: 'Main',
    academic: 'Academic Management',
    administration: 'Administration',
    facilities: 'Facilities',
    financial: 'Financial',
    communication: 'Communication'
  };

  const isModuleVisibleForRole = (moduleId) => {
    const rolePermissions = {
      admin: ['dashboard', 'students', 'faculty', 'courses', 'subjects', 'departments', 'attendance', 'examinations', 'hostel', 'library', 'finance', 'payroll', 'notifications'],
      faculty: ['dashboard', 'students', 'courses', 'subjects', 'attendance', 'examinations', 'notifications'],
      student: ['dashboard', 'attendance', 'examinations', 'notifications']
    };

    return rolePermissions[user?.role?.toLowerCase()]?.includes(moduleId) || false;
  };

  const handleMenuClick = (path) => {
    navigate(path);
  };

  const groupedMenuItems = menuItems.reduce((acc, item) => {
    if (!isModuleVisibleForRole(item.id)) return acc;
    
    if (!acc[item.section]) {
      acc[item.section] = [];
    }
    acc[item.section].push(item);
    return acc;
  }, {});

  return (
    <SidebarContainer>
      <SidebarMenu>
        {Object.entries(groupedMenuItems).map(([sectionKey, items]) => (
          <MenuSection key={sectionKey}>
            <SectionTitle>{sections[sectionKey]}</SectionTitle>
            {items.map((item) => {
              const IconComponent = item.icon;
              const isActive = location.pathname === item.path || 
                             (item.path === '/dashboard' && location.pathname === '/');
              
              return (
                <MenuItem
                  key={item.id}
                  active={isActive}
                  onClick={() => handleMenuClick(item.path)}
                >
                  <IconComponent />
                  <span>{item.label}</span>
                </MenuItem>
              );
            })}
          </MenuSection>
        ))}
      </SidebarMenu>
    </SidebarContainer>
  );
};

export default Sidebar;
