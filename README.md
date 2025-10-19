# Educational ERP System - MERN Stack Frontend

A comprehensive Educational ERP System built with React, featuring role-based access control, modern UI components, and full integration with MongoDB, Express.js, and Node.js backend.

## 🚀 Features

### 📊 Dashboard
- **Role-based dashboards** (Admin, Faculty, Student)
- **Real-time statistics** with animated counters
- **Interactive widgets** for quick actions
- **Recent activities** feed
- **Financial summaries** and attendance overviews
- **Upcoming events** calendar
- **Library status** tracking

### 👥 User Management
- **Multi-role authentication** (Admin, Faculty, Student)
- **Role-based navigation** and permissions
- **User profile management**
- **Secure login/logout** with JWT tokens

### 📚 Academic Management
- **Student Management** - Complete CRUD operations
- **Faculty Management** - Staff information and course assignments
- **Course Management** - Academic program structure
- **Subject Management** - Course curriculum organization
- **Department Management** - Organizational structure

### 📊 Administration
- **Attendance Tracking** - Student presence monitoring
- **Examination Management** - Exam scheduling and results
- **Grade Management** - Academic performance tracking

### 🏠 Facilities
- **Hostel Management** - Room allocation and resident tracking
- **Library Management** - Book inventory and issue tracking

### 💰 Financial
- **Finance Management** - Fee collection and tracking
- **Payroll Management** - Faculty salary processing

### 🔔 Communication
- **Notification System** - Multi-channel messaging (Email, SMS, WhatsApp)

## 🛠️ Tech Stack

### Frontend
- **React 18** - Modern React with hooks
- **React Router 6** - Client-side routing
- **Styled Components** - CSS-in-JS styling
- **Zustand** - State management
- **React Query** - Server state management
- **React Hook Form** - Form handling
- **Axios** - HTTP client
- **React Hot Toast** - Notifications
- **React Icons** - Icon library
- **Framer Motion** - Animations

### Backend Integration Ready
- **RESTful API** integration
- **JWT Authentication** support
- **File upload** capabilities
- **Real-time updates** ready
- **Error handling** and loading states

## 📁 Project Structure

```
src/
├── components/
│   ├── Auth/
│   │   └── RoleSelection.js
│   ├── Common/
│   │   └── LoadingSpinner.js
│   ├── Layout/
│   │   ├── Navbar.js
│   │   └── Sidebar.js
│   └── Widgets/
│       ├── AttendanceOverview.js
│       ├── FinancialSummary.js
│       ├── LibraryStatus.js
│       ├── QuickActions.js
│       ├── RecentActivities.js
│       └── UpcomingEvents.js
├── pages/
│   ├── Dashboard.js
│   ├── Login.js
│   ├── Students.js
│   └── index.js (placeholder pages)
├── services/
│   └── api.js
├── store/
│   └── index.js
├── styles/
│   └── AppStyles.js
├── App.js
├── index.js
└── index.css
```

## 🚀 Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn
- MongoDB (for backend)
- Express.js backend server

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd educational-erp-frontend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Environment Setup**
   Create a `.env` file in the root directory:
   ```env
   REACT_APP_API_URL=http://localhost:5000/api
   REACT_APP_ENVIRONMENT=development
   ```

4. **Start the development server**
   ```bash
   npm start
   ```

5. **Build for production**
   ```bash
   npm run build
   ```

## 🔧 Configuration

### API Integration
The frontend is configured to work with a Node.js/Express backend. Update the API base URL in `src/services/api.js`:

```javascript
const api = axios.create({
  baseURL: process.env.REACT_APP_API_URL || 'http://localhost:5000/api',
  // ... other config
});
```

### State Management
The application uses Zustand for state management with the following stores:
- `useAuthStore` - Authentication and user data
- `useDashboardStore` - Dashboard statistics and activities
- `useStudentsStore` - Student management
- `useFacultyStore` - Faculty management
- `useCoursesStore` - Course management
- `useAttendanceStore` - Attendance tracking
- `useFinanceStore` - Financial data

## 🎨 UI Components

### Styled Components
All UI components use styled-components for consistent styling:
- Responsive design with mobile-first approach
- Modern gradient backgrounds and shadows
- Smooth animations and transitions
- Role-based color schemes

### Widget System
Modular widget system for dashboard customization:
- `RecentActivities` - Activity feed
- `QuickActions` - Role-based action buttons
- `AttendanceOverview` - Circular progress charts
- `FinancialSummary` - Financial data display
- `UpcomingEvents` - Event calendar
- `LibraryStatus` - Library statistics

## 🔐 Authentication & Authorization

### Role-Based Access Control
- **Admin**: Full system access
- **Faculty**: Academic management, attendance, grades
- **Student**: Personal data, grades, attendance

### Security Features
- JWT token authentication
- Automatic token refresh
- Protected routes
- Role-based navigation
- Secure API calls with interceptors

## 📱 Responsive Design

The application is fully responsive with breakpoints:
- **Mobile**: < 768px
- **Tablet**: 768px - 1024px
- **Desktop**: > 1024px

## 🔌 API Integration

### Available API Endpoints
- **Authentication**: Login, logout, register, refresh token
- **Dashboard**: Stats, activities, notifications
- **Students**: CRUD operations, filtering, search
- **Faculty**: Staff management, course assignments
- **Courses**: Program management, enrollment
- **Subjects**: Curriculum organization
- **Departments**: Organizational structure
- **Attendance**: Tracking, reporting
- **Examinations**: Scheduling, results
- **Hostel**: Room management, allocations
- **Library**: Book management, issues
- **Finance**: Transactions, payments
- **Payroll**: Salary processing
- **Notifications**: Multi-channel messaging

## 🚀 Deployment

### Production Build
```bash
npm run build
```

### Environment Variables
Set the following environment variables for production:
```env
REACT_APP_API_URL=https://your-api-domain.com/api
REACT_APP_ENVIRONMENT=production
```

### Deployment Options
- **Netlify**: Connect GitHub repository for automatic deployments
- **Vercel**: Zero-config deployment with GitHub integration
- **AWS S3**: Static website hosting
- **Heroku**: Full-stack deployment

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🆘 Support

For support and questions:
- Create an issue in the repository
- Contact the development team
- Check the documentation

## 🔮 Future Enhancements

- **Real-time notifications** with WebSocket integration
- **Advanced reporting** with charts and analytics
- **Mobile app** with React Native
- **Offline support** with service workers
- **Multi-language support** with i18n
- **Advanced search** with Elasticsearch
- **File management** system
- **Calendar integration**
- **Email templates** customization
- **Advanced user permissions** system

---

Built with ❤️ for educational institutions worldwide.
