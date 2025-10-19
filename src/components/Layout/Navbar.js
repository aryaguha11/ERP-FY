import React from 'react';
import styled from 'styled-components';
import { FaGraduationCap, FaBell, FaChevronDown } from 'react-icons/fa';
import { useAuthStore } from '../store';

const NavbarContainer = styled.nav`
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  padding: 1rem 0;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 1000;
`;

const NavContent = styled.div`
  max-width: 1400px;
  margin: 0 auto;
  padding: 0 2rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

const Brand = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-size: 1.5rem;
  font-weight: 700;

  svg {
    font-size: 2rem;
  }
`;

const NavMenu = styled.div`
  display: flex;
  align-items: center;
  gap: 2rem;
`;

const NavItem = styled.div`
  position: relative;
  cursor: pointer;
  padding: 0.5rem;
  border-radius: 8px;
  transition: background-color 0.3s ease;

  &:hover {
    background-color: rgba(255, 255, 255, 0.1);
  }
`;

const NotificationBadge = styled.span`
  position: absolute;
  top: -5px;
  right: -5px;
  background-color: #ef4444;
  color: white;
  border-radius: 50%;
  width: 20px;
  height: 20px;
  font-size: 0.75rem;
  display: flex;
  align-items: center;
  justify-content: center;
`;

const UserProfile = styled.div`
  display: flex;
  align-items: center;
  gap: 0.75rem;
  cursor: pointer;
`;

const ProfileImg = styled.img`
  width: 40px;
  height: 40px;
  border-radius: 50%;
  object-fit: cover;
`;

const UserInfo = styled.div`
  display: flex;
  flex-direction: column;

  @media (max-width: 480px) {
    display: none;
  }
`;

const UserName = styled.span`
  font-weight: 600;
  font-size: 0.9rem;
`;

const UserRole = styled.span`
  font-size: 0.8rem;
  opacity: 0.8;
`;

const Navbar = () => {
  const { user } = useAuthStore();

  return (
    <NavbarContainer>
      <NavContent>
        <Brand>
          <FaGraduationCap />
          <span>EduERP</span>
        </Brand>
        
        <NavMenu>
          <NavItem>
            <FaBell />
            <NotificationBadge>3</NotificationBadge>
          </NavItem>
          
          <UserProfile>
            <ProfileImg 
              src="https://via.placeholder.com/40" 
              alt="Profile" 
            />
            <UserInfo>
              <UserName>{user?.name || 'User'}</UserName>
              <UserRole>{user?.role || 'Role'}</UserRole>
            </UserInfo>
            <FaChevronDown />
          </UserProfile>
        </NavMenu>
      </NavContent>
    </NavbarContainer>
  );
};

export default Navbar;
