import React from 'react';
import axios from 'axios';

const api = axios.create({
  baseURL: process.env.REACT_APP_API_URL || 'http://localhost:5000/api',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('auth-token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

api.interceptors.response.use(
  (response) => {
    return response;
  },
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('auth-token');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

export const authAPI = {
  login: (credentials) => api.post('/auth/login', credentials),
  logout: () => api.post('/auth/logout'),
  register: (userData) => api.post('/auth/register', userData),
  refreshToken: () => api.post('/auth/refresh'),
  forgotPassword: (email) => api.post('/auth/forgot-password', { email }),
  resetPassword: (token, password) => api.post('/auth/reset-password', { token, password }),
};

export const dashboardAPI = {
  getStats: () => api.get('/dashboard/stats'),
  getActivities: () => api.get('/dashboard/activities'),
  getNotifications: () => api.get('/dashboard/notifications'),
};

export const studentsAPI = {
  getAll: (params) => api.get('/students', { params }),
  getById: (id) => api.get(`/students/${id}`),
  create: (studentData) => api.post('/students', studentData),
  update: (id, studentData) => api.put(`/students/${id}`, studentData),
  delete: (id) => api.delete(`/students/${id}`),
  getByDepartment: (departmentId) => api.get(`/students/department/${departmentId}`),
  getByCourse: (courseId) => api.get(`/students/course/${courseId}`),
};

export const facultyAPI = {
  getAll: (params) => api.get('/faculty', { params }),
  getById: (id) => api.get(`/faculty/${id}`),
  create: (facultyData) => api.post('/faculty', facultyData),
  update: (id, facultyData) => api.put(`/faculty/${id}`, facultyData),
  delete: (id) => api.delete(`/faculty/${id}`),
  getByDepartment: (departmentId) => api.get(`/faculty/department/${departmentId}`),
  getCourses: (id) => api.get(`/faculty/${id}/courses`),
};

export const coursesAPI = {
  getAll: (params) => api.get('/courses', { params }),
  getById: (id) => api.get(`/courses/${id}`),
  create: (courseData) => api.post('/courses', courseData),
  update: (id, courseData) => api.put(`/courses/${id}`, courseData),
  delete: (id) => api.delete(`/courses/${id}`),
  getSubjects: (id) => api.get(`/courses/${id}/subjects`),
  getStudents: (id) => api.get(`/courses/${id}/students`),
};

export const subjectsAPI = {
  getAll: (params) => api.get('/subjects', { params }),
  getById: (id) => api.get(`/subjects/${id}`),
  create: (subjectData) => api.post('/subjects', subjectData),
  update: (id, subjectData) => api.put(`/subjects/${id}`, subjectData),
  delete: (id) => api.delete(`/subjects/${id}`),
  getByCourse: (courseId) => api.get(`/subjects/course/${courseId}`),
  getByFaculty: (facultyId) => api.get(`/subjects/faculty/${facultyId}`),
};

export const departmentsAPI = {
  getAll: (params) => api.get('/departments', { params }),
  getById: (id) => api.get(`/departments/${id}`),
  create: (departmentData) => api.post('/departments', departmentData),
  update: (id, departmentData) => api.put(`/departments/${id}`, departmentData),
  delete: (id) => api.delete(`/departments/${id}`),
  getFaculty: (id) => api.get(`/departments/${id}/faculty`),
  getStudents: (id) => api.get(`/departments/${id}/students`),
};

export const attendanceAPI = {
  getAll: (params) => api.get('/attendance', { params }),
  getById: (id) => api.get(`/attendance/${id}`),
  create: (attendanceData) => api.post('/attendance', attendanceData),
  update: (id, attendanceData) => api.put(`/attendance/${id}`, attendanceData),
  delete: (id) => api.delete(`/attendance/${id}`),
  getByStudent: (studentId) => api.get(`/attendance/student/${studentId}`),
  getBySubject: (subjectId) => api.get(`/attendance/subject/${subjectId}`),
  getByDate: (date) => api.get(`/attendance/date/${date}`),
  markAttendance: (attendanceData) => api.post('/attendance/mark', attendanceData),
};

export const examinationsAPI = {
  getAll: (params) => api.get('/examinations', { params }),
  getById: (id) => api.get(`/examinations/${id}`),
  create: (examData) => api.post('/examinations', examData),
  update: (id, examData) => api.put(`/examinations/${id}`, examData),
  delete: (id) => api.delete(`/examinations/${id}`),
  getByStudent: (studentId) => api.get(`/examinations/student/${studentId}`),
  getBySubject: (subjectId) => api.get(`/examinations/subject/${subjectId}`),
  getResults: (examId) => api.get(`/examinations/${examId}/results`),
  publishResults: (examId) => api.post(`/examinations/${examId}/publish`),
};

export const hostelAPI = {
  getAll: (params) => api.get('/hostels', { params }),
  getById: (id) => api.get(`/hostels/${id}`),
  create: (hostelData) => api.post('/hostels', hostelData),
  update: (id, hostelData) => api.put(`/hostels/${id}`, hostelData),
  delete: (id) => api.delete(`/hostels/${id}`),
  getRooms: (id) => api.get(`/hostels/${id}/rooms`),
  getResidents: (id) => api.get(`/hostels/${id}/residents`),
  allocateRoom: (allocationData) => api.post('/hostels/allocate', allocationData),
};

export const libraryAPI = {
  getBooks: (params) => api.get('/library/books', { params }),
  getBookById: (id) => api.get(`/library/books/${id}`),
  addBook: (bookData) => api.post('/library/books', bookData),
  updateBook: (id, bookData) => api.put(`/library/books/${id}`, bookData),
  deleteBook: (id) => api.delete(`/library/books/${id}`),
  getIssues: (params) => api.get('/library/issues', { params }),
  issueBook: (issueData) => api.post('/library/issues', issueData),
  returnBook: (issueId) => api.post(`/library/issues/${issueId}/return`),
  getOverdue: () => api.get('/library/overdue'),
};

export const financeAPI = {
  getTransactions: (params) => api.get('/finance/transactions', { params }),
  getTransactionById: (id) => api.get(`/finance/transactions/${id}`),
  createTransaction: (transactionData) => api.post('/finance/transactions', transactionData),
  updateTransaction: (id, transactionData) => api.put(`/finance/transactions/${id}`, transactionData),
  deleteTransaction: (id) => api.delete(`/finance/transactions/${id}`),
  getSummary: () => api.get('/finance/summary'),
  getPendingFees: () => api.get('/finance/pending-fees'),
  processPayment: (paymentData) => api.post('/finance/process-payment', paymentData),
};

export const payrollAPI = {
  getAll: (params) => api.get('/payroll', { params }),
  getById: (id) => api.get(`/payroll/${id}`),
  create: (payrollData) => api.post('/payroll', payrollData),
  update: (id, payrollData) => api.put(`/payroll/${id}`, payrollData),
  delete: (id) => api.delete(`/payroll/${id}`),
  getByFaculty: (facultyId) => api.get(`/payroll/faculty/${facultyId}`),
  processPayroll: (month) => api.post('/payroll/process', { month }),
  getPending: () => api.get('/payroll/pending'),
};

export const notificationsAPI = {
  getAll: (params) => api.get('/notifications', { params }),
  getById: (id) => api.get(`/notifications/${id}`),
  create: (notificationData) => api.post('/notifications', notificationData),
  update: (id, notificationData) => api.put(`/notifications/${id}`, notificationData),
  delete: (id) => api.delete(`/notifications/${id}`),
  sendNotification: (notificationData) => api.post('/notifications/send', notificationData),
  markAsRead: (id) => api.post(`/notifications/${id}/read`),
  getUnread: () => api.get('/notifications/unread'),
};

export const fileAPI = {
  upload: (file, type) => {
    const formData = new FormData();
    formData.append('file', file);
    formData.append('type', type);
    return api.post('/files/upload', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
  },
  delete: (fileId) => api.delete(`/files/${fileId}`),
  download: (fileId) => api.get(`/files/${fileId}/download`),
};

export const reportsAPI = {
  generateReport: (reportType, params) => api.post('/reports/generate', { reportType, params }),
  getReport: (reportId) => api.get(`/reports/${reportId}`),
  downloadReport: (reportId) => api.get(`/reports/${reportId}/download`),
  getAvailableReports: () => api.get('/reports/available'),
};

export default api;
