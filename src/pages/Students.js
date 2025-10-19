import React, { useEffect } from 'react';
import styled from 'styled-components';
import { useStudentsStore } from '../store';
import { ModuleHeader, ModuleFilters, SearchInput, FilterSelect, DataTable, StatusBadge, LoadingSpinner } from '../styles/AppStyles';
import toast from 'react-hot-toast';

const StudentsContainer = styled.div`
  max-width: 1200px;
`;

const StudentsTable = styled(DataTable)`
  margin-top: 1rem;
`;

const Students = () => {
  const { 
    students, 
    isLoading, 
    filters, 
    fetchStudents, 
    setFilters 
  } = useStudentsStore();

  useEffect(() => {
    fetchStudents();
  }, [fetchStudents]);

  const handleFilterChange = (filterType, value) => {
    setFilters({
      ...filters,
      [filterType]: value
    });
  };

  const handleAddStudent = () => {
    toast.success('Add Student functionality will be implemented');
  };

  const handleEditStudent = (studentId) => {
    toast.success(`Edit student ${studentId} functionality will be implemented`);
  };

  const handleViewStudent = (studentId) => {
    toast.success(`View student ${studentId} functionality will be implemented`);
  };

  if (isLoading) {
    return <LoadingSpinner />;
  }

  return (
    <StudentsContainer>
      <ModuleHeader>
        <h2>Student Management</h2>
        <button className="btn btn-primary" onClick={handleAddStudent}>
          Add New Student
        </button>
      </ModuleHeader>

      <ModuleFilters>
        <SearchInput
          type="text"
          placeholder="Search students..."
          value={filters.search}
          onChange={(e) => handleFilterChange('search', e.target.value)}
        />
        <FilterSelect
          value={filters.department}
          onChange={(e) => handleFilterChange('department', e.target.value)}
        >
          <option value="">All Departments</option>
          <option value="Computer Science">Computer Science</option>
          <option value="Mathematics">Mathematics</option>
          <option value="Physics">Physics</option>
        </FilterSelect>
        <FilterSelect
          value={filters.status}
          onChange={(e) => handleFilterChange('status', e.target.value)}
        >
          <option value="">All Status</option>
          <option value="ACTIVE">Active</option>
          <option value="PASSED">Passed</option>
          <option value="DROPPED">Dropped</option>
        </FilterSelect>
      </ModuleFilters>

      <StudentsTable>
        <thead>
          <tr>
            <th>Roll Number</th>
            <th>Name</th>
            <th>Department</th>
            <th>Course</th>
            <th>Semester</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {students.map((student) => (
            <tr key={student.id}>
              <td>{student.rollNumber}</td>
              <td>{student.name}</td>
              <td>{student.department}</td>
              <td>{student.course}</td>
              <td>{student.semester}</td>
              <td>
                <StatusBadge status={student.status.toLowerCase()}>
                  {student.status}
                </StatusBadge>
              </td>
              <td>
                <button 
                  className="btn btn-sm btn-outline"
                  onClick={() => handleViewStudent(student.id)}
                >
                  View
                </button>
                <button 
                  className="btn btn-sm btn-primary"
                  onClick={() => handleEditStudent(student.id)}
                >
                  Edit
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </StudentsTable>
    </StudentsContainer>
  );
};

export default Students;
