import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export const useAuthStore = create(
  persist(
    (set, get) => ({
      user: null,
      isAuthenticated: false,
      token: null,
      
      login: (userData, token) => {
        set({
          user: userData,
          isAuthenticated: true,
          token: token,
        });
      },
      
      logout: () => {
        set({
          user: null,
          isAuthenticated: false,
          token: null,
        });
      },
      
      updateUser: (userData) => {
        set((state) => ({
          user: { ...state.user, ...userData },
        }));
      },
      
      setRole: (role) => {
        set((state) => ({
          user: { ...state.user, role },
        }));
      },
    }),
    {
      name: 'auth-storage',
      partialize: (state) => ({
        user: state.user,
        isAuthenticated: state.isAuthenticated,
        token: state.token,
      }),
    }
  )
);

export const useDashboardStore = create((set, get) => ({
  stats: {
    totalStudents: 0,
    totalFaculty: 0,
    totalDepartments: 0,
    totalCourses: 0,
  },
  
  activities: [],
  notifications: [],
  isLoading: false,
  
  setStats: (stats) => set({ stats }),
  
  setActivities: (activities) => set({ activities }),
  
  setNotifications: (notifications) => set({ notifications }),
  
  setLoading: (isLoading) => set({ isLoading }),
  
  fetchDashboardData: async () => {
    set({ isLoading: true });
    try {
      const mockData = {
        stats: {
          totalStudents: 1250,
          totalFaculty: 85,
          totalDepartments: 12,
          totalCourses: 45,
        },
        activities: [
          {
            id: 1,
            icon: 'user-plus',
            text: 'New student enrolled in Computer Science',
            time: '2 hours ago',
          },
          {
            id: 2,
            icon: 'calendar-check',
            text: 'Attendance marked for Mathematics class',
            time: '4 hours ago',
          },
          {
            id: 3,
            icon: 'file-alt',
            text: 'Exam results published for Semester 3',
            time: '1 day ago',
          },
        ],
        notifications: [
          {
            id: 1,
            title: 'New assignment submission',
            message: 'Pending review for Data Structures assignment',
            type: 'warning',
            time: '1 hour ago',
          },
          {
            id: 2,
            title: 'Faculty meeting',
            message: 'Scheduled for tomorrow at 2 PM',
            type: 'info',
            time: '3 hours ago',
          },
        ],
      };
      
      set({
        stats: mockData.stats,
        activities: mockData.activities,
        notifications: mockData.notifications,
        isLoading: false,
      });
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
      set({ isLoading: false });
    }
  },
}));

export const useStudentsStore = create((set, get) => ({
  students: [],
  isLoading: false,
  filters: {
    search: '',
    department: '',
    status: '',
  },
  
  setStudents: (students) => set({ students }),
  
  setLoading: (isLoading) => set({ isLoading }),
  
  setFilters: (filters) => set({ filters }),
  
  fetchStudents: async () => {
    set({ isLoading: true });
    try {
      const mockStudents = [
        {
          id: 1,
          rollNumber: 'CS2024001',
          name: 'Alice Johnson',
          email: 'alice.johnson@university.edu',
          phone: '+91 9876543210',
          department: 'Computer Science',
          course: 'B.Tech CSE',
          semester: 3,
          status: 'ACTIVE',
          admissionYear: 2022,
        },
        {
          id: 2,
          rollNumber: 'CS2024002',
          name: 'Bob Smith',
          email: 'bob.smith@university.edu',
          phone: '+91 9876543211',
          department: 'Computer Science',
          course: 'B.Tech CSE',
          semester: 3,
          status: 'ACTIVE',
          admissionYear: 2022,
        },
      ];
      
      set({ students: mockStudents, isLoading: false });
    } catch (error) {
      console.error('Error fetching students:', error);
      set({ isLoading: false });
    }
  },
  
  addStudent: async (studentData) => {
    try {
      const newStudent = { ...studentData, id: Date.now() };
      set((state) => ({
        students: [...state.students, newStudent],
      }));
      return newStudent;
    } catch (error) {
      console.error('Error adding student:', error);
      throw error;
    }
  },
  
  updateStudent: async (id, studentData) => {
    try {
      set((state) => ({
        students: state.students.map((student) =>
          student.id === id ? { ...student, ...studentData } : student
        ),
      }));
    } catch (error) {
      console.error('Error updating student:', error);
      throw error;
    }
  },
  
  deleteStudent: async (id) => {
    try {
      set((state) => ({
        students: state.students.filter((student) => student.id !== id),
      }));
    } catch (error) {
      console.error('Error deleting student:', error);
      throw error;
    }
  },
}));

export const useFacultyStore = create((set, get) => ({
  faculty: [],
  isLoading: false,
  filters: {
    search: '',
    department: '',
    designation: '',
  },
  
  setFaculty: (faculty) => set({ faculty }),
  
  setLoading: (isLoading) => set({ isLoading }),
  
  setFilters: (filters) => set({ filters }),
  
  fetchFaculty: async () => {
    set({ isLoading: true });
    try {
      const mockFaculty = [
        {
          id: 1,
          empId: 'EMP001',
          name: 'Dr. John Smith',
          email: 'john.smith@university.edu',
          phone: '+91 9876543210',
          designation: 'Professor',
          department: 'Computer Science',
          salary: 50000,
          joiningDate: '2020-01-15',
          courses: 4,
          students: 120,
        },
        {
          id: 2,
          empId: 'EMP002',
          name: 'Dr. Jane Doe',
          email: 'jane.doe@university.edu',
          phone: '+91 9876543211',
          designation: 'Associate Professor',
          department: 'Mathematics',
          salary: 45000,
          joiningDate: '2018-06-01',
          courses: 3,
          students: 95,
        },
      ];
      
      set({ faculty: mockFaculty, isLoading: false });
    } catch (error) {
      console.error('Error fetching faculty:', error);
      set({ isLoading: false });
    }
  },
}));

export const useCoursesStore = create((set, get) => ({
  courses: [],
  isLoading: false,
  
  setCourses: (courses) => set({ courses }),
  
  setLoading: (isLoading) => set({ isLoading }),
  
  fetchCourses: async () => {
    set({ isLoading: true });
    try {
      const mockCourses = [
        {
          id: 1,
          courseName: 'Bachelor of Technology - Computer Science',
          courseCode: 'B.Tech CSE',
          durationYears: 4,
          totalSemesters: 8,
          totalCredits: 160,
          studentsEnrolled: 250,
        },
        {
          id: 2,
          courseName: 'Bachelor of Technology - Electronics',
          courseCode: 'B.Tech ECE',
          durationYears: 4,
          totalSemesters: 8,
          totalCredits: 160,
          studentsEnrolled: 180,
        },
      ];
      
      set({ courses: mockCourses, isLoading: false });
    } catch (error) {
      console.error('Error fetching courses:', error);
      set({ isLoading: false });
    }
  },
}));

export const useAttendanceStore = create((set, get) => ({
  attendance: [],
  isLoading: false,
  filters: {
    subject: '',
    date: '',
    class: '',
  },
  
  setAttendance: (attendance) => set({ attendance }),
  
  setLoading: (isLoading) => set({ isLoading }),
  
  setFilters: (filters) => set({ filters }),
  
  fetchAttendance: async () => {
    set({ isLoading: true });
    try {
      const mockAttendance = {
        summary: {
          present: 85,
          absent: 15,
          percentage: 85,
        },
        records: [
          {
            id: 1,
            studentName: 'Alice Johnson',
            rollNumber: 'CS2024001',
            subject: 'Data Structures',
            date: '2024-12-15',
            status: 'PRESENT',
          },
          {
            id: 2,
            studentName: 'Bob Smith',
            rollNumber: 'CS2024002',
            subject: 'Data Structures',
            date: '2024-12-15',
            status: 'ABSENT',
          },
        ],
      };
      
      set({ attendance: mockAttendance, isLoading: false });
    } catch (error) {
      console.error('Error fetching attendance:', error);
      set({ isLoading: false });
    }
  },
}));

export const useFinanceStore = create((set, get) => ({
  transactions: [],
  summary: {
    totalRevenue: 0,
    pendingFees: 0,
    payrollDue: 0,
    monthlyExpenses: 0,
  },
  isLoading: false,
  
  setTransactions: (transactions) => set({ transactions }),
  
  setSummary: (summary) => set({ summary }),
  
  setLoading: (isLoading) => set({ isLoading }),
  
  fetchFinanceData: async () => {
    set({ isLoading: true });
    try {
      const mockData = {
        summary: {
          totalRevenue: 245000,
          pendingFees: 15000,
          payrollDue: 120000,
          monthlyExpenses: 85000,
        },
        transactions: [
          {
            id: 1,
            studentName: 'Alice Johnson',
            feeType: 'TUITION',
            amount: 15000,
            status: 'PAID',
            date: '2024-12-10',
          },
          {
            id: 2,
            studentName: 'Bob Smith',
            feeType: 'HOSTEL',
            amount: 5000,
            status: 'PENDING',
            date: '2024-12-12',
          },
        ],
      };
      
      set({
        summary: mockData.summary,
        transactions: mockData.transactions,
        isLoading: false,
      });
    } catch (error) {
      console.error('Error fetching finance data:', error);
      set({ isLoading: false });
    }
  },
}));
