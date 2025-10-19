import React, { useState } from 'react';
import styled from 'styled-components';
import { FaUserShield, FaChalkboardTeacher, FaUserGraduate } from 'react-icons/fa';
import { useAuthStore } from '../store';
import toast from 'react-hot-toast';

const ModalOverlay = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: rgba(0, 0, 0, 0.5);
  backdrop-filter: blur(4px);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 2000;
`;

const ModalContent = styled.div`
  background: white;
  border-radius: 12px;
  padding: 0;
  width: 90%;
  max-width: 600px;
  box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1);
  animation: modalSlideIn 0.3s ease;

  @keyframes modalSlideIn {
    from {
      opacity: 0;
      transform: translateY(-50px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }
`;

const ModalHeader = styled.div`
  padding: 1.5rem;
  border-bottom: 1px solid #e2e8f0;
  display: flex;
  justify-content: space-between;
  align-items: center;

  h2 {
    font-size: 1.5rem;
    font-weight: 600;
    color: #1e293b;
  }
`;

const ModalBody = styled.div`
  padding: 1.5rem;
`;

const RoleSelection = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
  gap: 1rem;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;

const RoleCard = styled.div`
  padding: 1.5rem;
  border: 2px solid #e2e8f0;
  border-radius: 8px;
  text-align: center;
  cursor: pointer;
  transition: all 0.3s ease;

  &:hover {
    border-color: #667eea;
    background-color: #f8fafc;
  }

  svg {
    font-size: 2rem;
    color: #667eea;
    margin-bottom: 1rem;
  }

  h3 {
    font-size: 1.1rem;
    font-weight: 600;
    color: #1e293b;
    margin-bottom: 0.5rem;
  }

  p {
    font-size: 0.9rem;
    color: #64748b;
    line-height: 1.4;
  }
`;

const RoleSelectionModal = () => {
  const { setRole } = useAuthStore();
  const [isOpen, setIsOpen] = useState(true);

  const roles = [
    {
      id: 'admin',
      icon: FaUserShield,
      title: 'Administrator',
      description: 'Manage departments, users, and system settings'
    },
    {
      id: 'faculty',
      icon: FaChalkboardTeacher,
      title: 'Faculty',
      description: 'Manage courses, attendance, and student records'
    },
    {
      id: 'student',
      icon: FaUserGraduate,
      title: 'Student',
      description: 'View grades, attendance, and academic information'
    }
  ];

  const handleRoleSelect = (roleId) => {
    setRole(roleId);
    setIsOpen(false);
    toast.success(`Switched to ${roleId} role`);
  };

  if (!isOpen) return null;

  return (
    <ModalOverlay>
      <ModalContent>
        <ModalHeader>
          <h2>Select Your Role</h2>
        </ModalHeader>
        <ModalBody>
          <RoleSelection>
            {roles.map((role) => {
              const IconComponent = role.icon;
              return (
                <RoleCard
                  key={role.id}
                  onClick={() => handleRoleSelect(role.id)}
                >
                  <IconComponent />
                  <h3>{role.title}</h3>
                  <p>{role.description}</p>
                </RoleCard>
              );
            })}
          </RoleSelection>
        </ModalBody>
      </ModalContent>
    </ModalOverlay>
  );
};

export default RoleSelectionModal;
