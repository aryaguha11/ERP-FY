// ERP Dashboard JavaScript
class ERPDashboard {
    constructor() {
        this.currentRole = 'faculty'; // Default role
        this.currentUser = {
            name: 'Dr. John Smith',
            role: 'Faculty',
            department: 'Computer Science',
            email: 'john.smith@university.edu'
        };
        
        this.init();
    }

    init() {
        this.setupEventListeners();
        this.loadDashboardData();
        this.updateRoleBasedContent();
        this.animateElements();
    }

    setupEventListeners() {
        // Menu item clicks
        document.querySelectorAll('.menu-item').forEach(item => {
            item.addEventListener('click', (e) => {
                this.handleMenuClick(e.currentTarget);
            });
        });

        // User profile dropdown
        document.querySelector('.user-profile').addEventListener('click', (e) => {
            this.toggleUserDropdown();
        });

        // Role selection modal
        document.getElementById('roleModal').addEventListener('click', (e) => {
            if (e.target.classList.contains('modal')) {
                this.closeModal('roleModal');
            }
        });

        // Quick action buttons
        document.querySelectorAll('.action-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                this.handleQuickAction(e.currentTarget);
            });
        });

        // Window resize for responsive behavior
        window.addEventListener('resize', () => {
            this.handleResize();
        });
    }

    handleMenuClick(menuItem) {
        // Remove active class from all menu items
        document.querySelectorAll('.menu-item').forEach(item => {
            item.classList.remove('active');
        });

        // Add active class to clicked item
        menuItem.classList.add('active');

        // Get module name
        const module = menuItem.dataset.module;
        
        // Show loading state
        this.showLoading();

        // Simulate navigation delay
        setTimeout(() => {
            this.navigateToModule(module);
            this.hideLoading();
        }, 500);
    }

    navigateToModule(module) {
        // Update breadcrumb
        const breadcrumb = document.querySelector('.breadcrumb');
        breadcrumb.innerHTML = `
            <span>Home</span>
            <i class="fas fa-chevron-right"></i>
            <span>${this.capitalizeFirst(module)}</span>
        `;

        // Update page title
        document.querySelector('.content-header h1').textContent = 
            `${this.capitalizeFirst(module)} Management`;

        // Show module-specific content
        this.showModuleContent(module);
    }

    showModuleContent(module) {
        const dashboardContent = document.querySelector('.dashboard-content');
        
        // Module-specific content based on ER diagram entities
        const moduleContent = {
            dashboard: this.getDashboardContent(),
            students: this.getStudentsContent(),
            faculty: this.getFacultyContent(),
            courses: this.getCoursesContent(),
            subjects: this.getSubjectsContent(),
            departments: this.getDepartmentsContent(),
            attendance: this.getAttendanceContent(),
            examinations: this.getExaminationsContent(),
            hostel: this.getHostelContent(),
            library: this.getLibraryContent(),
            finance: this.getFinanceContent(),
            payroll: this.getPayrollContent(),
            notifications: this.getNotificationsContent()
        };

        dashboardContent.innerHTML = moduleContent[module] || moduleContent.dashboard;
        
        // Re-attach event listeners for new content
        this.attachModuleEventListeners(module);
    }

    getDashboardContent() {
        return `
            <div class="stats-grid">
                ${this.getRoleBasedStats()}
            </div>
            <div class="widgets-grid">
                ${this.getRoleBasedWidgets()}
            </div>
        `;
    }

    getRoleBasedStats() {
        const stats = {
            admin: [
                { icon: 'fas fa-user-graduate', value: '1,250', label: 'Total Students', change: '+5.2%' },
                { icon: 'fas fa-chalkboard-teacher', value: '85', label: 'Faculty Members', change: '+2.1%' },
                { icon: 'fas fa-building', value: '12', label: 'Departments', change: '0%' },
                { icon: 'fas fa-dollar-sign', value: '₹2,45,000', label: 'Monthly Revenue', change: '+8.3%' }
            ],
            faculty: [
                { icon: 'fas fa-user-graduate', value: '120', label: 'My Students', change: '+3.2%' },
                { icon: 'fas fa-book', value: '4', label: 'Courses Teaching', change: '0%' },
                { icon: 'fas fa-calendar-check', value: '92%', label: 'Avg Attendance', change: '+1.5%' },
                { icon: 'fas fa-file-alt', value: '15', label: 'Pending Evaluations', change: '-2' }
            ],
            student: [
                { icon: 'fas fa-book', value: '6', label: 'Enrolled Courses', change: '0%' },
                { icon: 'fas fa-calendar-check', value: '88%', label: 'My Attendance', change: '+2.1%' },
                { icon: 'fas fa-file-alt', value: '3.8', label: 'Current GPA', change: '+0.2' },
                { icon: 'fas fa-dollar-sign', value: '₹15,000', label: 'Fees Due', change: 'Due Soon' }
            ]
        };

        return stats[this.currentRole].map((stat, index) => `
            <div class="stat-card">
                <div class="stat-icon">
                    <i class="${stat.icon}"></i>
                </div>
                <div class="stat-info">
                    <h3>${stat.value}</h3>
                    <p>${stat.label}</p>
                    <span class="stat-change ${stat.change.startsWith('+') ? 'positive' : stat.change.startsWith('-') ? 'negative' : 'neutral'}">${stat.change}</span>
                </div>
            </div>
        `).join('');
    }

    getRoleBasedWidgets() {
        const widgets = {
            admin: [
                this.getRecentActivitiesWidget(),
                this.getQuickActionsWidget(),
                this.getSystemOverviewWidget(),
                this.getFinancialSummaryWidget(),
                this.getUpcomingEventsWidget(),
                this.getUserManagementWidget()
            ],
            faculty: [
                this.getMyClassesWidget(),
                this.getAttendanceWidget(),
                this.getGradebookWidget(),
                this.getStudentProgressWidget(),
                this.getNotificationsWidget(),
                this.getScheduleWidget()
            ],
            student: [
                this.getMyCoursesWidget(),
                this.getAttendanceWidget(),
                this.getGradesWidget(),
                this.getScheduleWidget(),
                this.getFinanceWidget(),
                this.getLibraryWidget()
            ]
        };

        return widgets[this.currentRole].join('');
    }

    getRecentActivitiesWidget() {
        const activities = [
            { icon: 'fas fa-user-plus', text: 'New student enrolled in Computer Science', time: '2 hours ago' },
            { icon: 'fas fa-calendar-check', text: 'Attendance marked for Mathematics class', time: '4 hours ago' },
            { icon: 'fas fa-file-alt', text: 'Exam results published for Semester 3', time: '1 day ago' },
            { icon: 'fas fa-bell', text: 'System maintenance scheduled', time: '2 days ago' }
        ];

        return `
            <div class="widget">
                <div class="widget-header">
                    <h3>Recent Activities</h3>
                    <i class="fas fa-history"></i>
                </div>
                <div class="widget-content">
                    ${activities.map(activity => `
                        <div class="activity-item">
                            <div class="activity-icon">
                                <i class="${activity.icon}"></i>
                            </div>
                            <div class="activity-details">
                                <p>${activity.text}</p>
                                <span class="activity-time">${activity.time}</span>
                            </div>
                        </div>
                    `).join('')}
                </div>
            </div>
        `;
    }

    getQuickActionsWidget() {
        const actions = {
            admin: [
                { icon: 'fas fa-user-plus', text: 'Add Student', action: 'addStudent' },
                { icon: 'fas fa-chalkboard-teacher', text: 'Add Faculty', action: 'addFaculty' },
                { icon: 'fas fa-bell', text: 'Send Notification', action: 'sendNotification' },
                { icon: 'fas fa-chart-bar', text: 'Generate Report', action: 'generateReport' }
            ],
            faculty: [
                { icon: 'fas fa-calendar-check', text: 'Mark Attendance', action: 'markAttendance' },
                { icon: 'fas fa-file-alt', text: 'Enter Grades', action: 'enterGrades' },
                { icon: 'fas fa-book', text: 'View Students', action: 'viewStudents' },
                { icon: 'fas fa-clock', text: 'View Schedule', action: 'viewSchedule' }
            ],
            student: [
                { icon: 'fas fa-calendar-check', text: 'View Attendance', action: 'viewAttendance' },
                { icon: 'fas fa-file-alt', text: 'View Grades', action: 'viewGrades' },
                { icon: 'fas fa-book', text: 'View Courses', action: 'viewCourses' },
                { icon: 'fas fa-dollar-sign', text: 'Pay Fees', action: 'payFees' }
            ]
        };

        return `
            <div class="widget">
                <div class="widget-header">
                    <h3>Quick Actions</h3>
                    <i class="fas fa-bolt"></i>
                </div>
                <div class="widget-content">
                    <div class="quick-actions">
                        ${actions[this.currentRole].map(action => `
                            <button class="action-btn" onclick="dashboard.handleQuickAction('${action.action}')">
                                <i class="${action.icon}"></i>
                                <span>${action.text}</span>
                            </button>
                        `).join('')}
                    </div>
                </div>
            </div>
        `;
    }

    getSystemOverviewWidget() {
        return `
            <div class="widget">
                <div class="widget-header">
                    <h3>System Overview</h3>
                    <i class="fas fa-chart-pie"></i>
                </div>
                <div class="widget-content">
                    <div class="system-stats">
                        <div class="stat-item">
                            <span class="stat-label">Active Users</span>
                            <span class="stat-value">1,335</span>
                        </div>
                        <div class="stat-item">
                            <span class="stat-label">System Uptime</span>
                            <span class="stat-value">99.9%</span>
                        </div>
                        <div class="stat-item">
                            <span class="stat-label">Storage Used</span>
                            <span class="stat-value">2.4 GB</span>
                        </div>
                        <div class="stat-item">
                            <span class="stat-label">Last Backup</span>
                            <span class="stat-value">2 hours ago</span>
                        </div>
                    </div>
                </div>
            </div>
        `;
    }

    getFinancialSummaryWidget() {
        return `
            <div class="widget">
                <div class="widget-header">
                    <h3>Financial Summary</h3>
                    <i class="fas fa-dollar-sign"></i>
                </div>
                <div class="widget-content">
                    <div class="financial-summary">
                        <div class="financial-item">
                            <span class="financial-label">Total Revenue</span>
                            <span class="financial-value positive">₹2,45,000</span>
                        </div>
                        <div class="financial-item">
                            <span class="financial-label">Pending Fees</span>
                            <span class="financial-value warning">₹15,000</span>
                        </div>
                        <div class="financial-item">
                            <span class="financial-label">Payroll Due</span>
                            <span class="financial-value">₹1,20,000</span>
                        </div>
                        <div class="financial-item">
                            <span class="financial-label">Monthly Expenses</span>
                            <span class="financial-value">₹85,000</span>
                        </div>
                    </div>
                </div>
            </div>
        `;
    }

    getUpcomingEventsWidget() {
        const events = [
            { day: '15', month: 'Dec', title: 'Mid-term Examinations', desc: 'Computer Science Department' },
            { day: '20', month: 'Dec', title: 'Faculty Meeting', desc: 'All Departments' },
            { day: '25', month: 'Dec', title: 'Holiday - Christmas', desc: 'Institute Holiday' },
            { day: '30', month: 'Dec', title: 'New Year Celebration', desc: 'Student Event' }
        ];

        return `
            <div class="widget">
                <div class="widget-header">
                    <h3>Upcoming Events</h3>
                    <i class="fas fa-calendar-alt"></i>
                </div>
                <div class="widget-content">
                    <div class="events-list">
                        ${events.map(event => `
                            <div class="event-item">
                                <div class="event-date">
                                    <span class="day">${event.day}</span>
                                    <span class="month">${event.month}</span>
                                </div>
                                <div class="event-details">
                                    <h4>${event.title}</h4>
                                    <p>${event.desc}</p>
                                </div>
                            </div>
                        `).join('')}
                    </div>
                </div>
            </div>
        `;
    }

    getUserManagementWidget() {
        return `
            <div class="widget">
                <div class="widget-header">
                    <h3>User Management</h3>
                    <i class="fas fa-users"></i>
                </div>
                <div class="widget-content">
                    <div class="user-stats">
                        <div class="user-item">
                            <span class="user-label">New Registrations</span>
                            <span class="user-value">12</span>
                        </div>
                        <div class="user-item">
                            <span class="user-label">Pending Approvals</span>
                            <span class="user-value warning">5</span>
                        </div>
                        <div class="user-item">
                            <span class="user-label">Active Sessions</span>
                            <span class="user-value">245</span>
                        </div>
                        <div class="user-item">
                            <span class="user-label">Password Resets</span>
                            <span class="user-value">8</span>
                        </div>
                    </div>
                </div>
            </div>
        `;
    }

    getMyClassesWidget() {
        return `
            <div class="widget">
                <div class="widget-header">
                    <h3>My Classes</h3>
                    <i class="fas fa-chalkboard"></i>
                </div>
                <div class="widget-content">
                    <div class="classes-list">
                        <div class="class-item">
                            <h4>Data Structures & Algorithms</h4>
                            <p>CS-301 | 45 students | Mon, Wed, Fri</p>
                            <span class="class-status active">Active</span>
                        </div>
                        <div class="class-item">
                            <h4>Database Management</h4>
                            <p>CS-302 | 38 students | Tue, Thu</p>
                            <span class="class-status active">Active</span>
                        </div>
                        <div class="class-item">
                            <h4>Software Engineering</h4>
                            <p>CS-303 | 42 students | Mon, Wed</p>
                            <span class="class-status active">Active</span>
                        </div>
                    </div>
                </div>
            </div>
        `;
    }

    getAttendanceWidget() {
        return `
            <div class="widget">
                <div class="widget-header">
                    <h3>Attendance Overview</h3>
                    <i class="fas fa-chart-pie"></i>
                </div>
                <div class="widget-content">
                    <div class="attendance-chart">
                        <div class="chart-circle">
                            <div class="circle-progress" data-percentage="85">
                                <span class="percentage">85%</span>
                            </div>
                        </div>
                        <div class="attendance-stats">
                            <div class="stat-item">
                                <span class="stat-label">Present</span>
                                <span class="stat-value">1,062</span>
                            </div>
                            <div class="stat-item">
                                <span class="stat-label">Absent</span>
                                <span class="stat-value">188</span>
                            </div>
                            <div class="stat-item">
                                <span class="stat-label">Leave</span>
                                <span class="stat-value">25</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `;
    }

    getGradebookWidget() {
        return `
            <div class="widget">
                <div class="widget-header">
                    <h3>Gradebook</h3>
                    <i class="fas fa-file-alt"></i>
                </div>
                <div class="widget-content">
                    <div class="gradebook-summary">
                        <div class="grade-item">
                            <span class="grade-label">Pending Evaluations</span>
                            <span class="grade-value warning">15</span>
                        </div>
                        <div class="grade-item">
                            <span class="grade-label">Completed This Month</span>
                            <span class="grade-value">45</span>
                        </div>
                        <div class="grade-item">
                            <span class="grade-label">Average Grade</span>
                            <span class="grade-value">B+</span>
                        </div>
                        <div class="grade-item">
                            <span class="grade-label">Students Passed</span>
                            <span class="grade-value">92%</span>
                        </div>
                    </div>
                </div>
            </div>
        `;
    }

    getStudentProgressWidget() {
        return `
            <div class="widget">
                <div class="widget-header">
                    <h3>Student Progress</h3>
                    <i class="fas fa-chart-line"></i>
                </div>
                <div class="widget-content">
                    <div class="progress-chart">
                        <div class="progress-item">
                            <span class="progress-label">Excellent (A+)</span>
                            <div class="progress-bar">
                                <div class="progress-fill" style="width: 25%"></div>
                            </div>
                            <span class="progress-value">25%</span>
                        </div>
                        <div class="progress-item">
                            <span class="progress-label">Good (A-B+)</span>
                            <div class="progress-bar">
                                <div class="progress-fill" style="width: 45%"></div>
                            </div>
                            <span class="progress-value">45%</span>
                        </div>
                        <div class="progress-item">
                            <span class="progress-label">Average (B-C+)</span>
                            <div class="progress-bar">
                                <div class="progress-fill" style="width: 25%"></div>
                            </div>
                            <span class="progress-value">25%</span>
                        </div>
                        <div class="progress-item">
                            <span class="progress-label">Below Average</span>
                            <div class="progress-bar">
                                <div class="progress-fill" style="width: 5%"></div>
                            </div>
                            <span class="progress-value">5%</span>
                        </div>
                    </div>
                </div>
            </div>
        `;
    }

    getNotificationsWidget() {
        return `
            <div class="widget">
                <div class="widget-header">
                    <h3>Notifications</h3>
                    <i class="fas fa-bell"></i>
                </div>
                <div class="widget-content">
                    <div class="notifications-list">
                        <div class="notification-item unread">
                            <i class="fas fa-exclamation-circle"></i>
                            <div class="notification-content">
                                <p>New assignment submission pending review</p>
                                <span class="notification-time">1 hour ago</span>
                            </div>
                        </div>
                        <div class="notification-item">
                            <i class="fas fa-info-circle"></i>
                            <div class="notification-content">
                                <p>Faculty meeting scheduled for tomorrow</p>
                                <span class="notification-time">3 hours ago</span>
                            </div>
                        </div>
                        <div class="notification-item">
                            <i class="fas fa-check-circle"></i>
                            <div class="notification-content">
                                <p>Attendance marked successfully</p>
                                <span class="notification-time">5 hours ago</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `;
    }

    getScheduleWidget() {
        return `
            <div class="widget">
                <div class="widget-header">
                    <h3>Today's Schedule</h3>
                    <i class="fas fa-clock"></i>
                </div>
                <div class="widget-content">
                    <div class="schedule-list">
                        <div class="schedule-item">
                            <div class="schedule-time">09:00 AM</div>
                            <div class="schedule-details">
                                <h4>Data Structures & Algorithms</h4>
                                <p>Room 101 | CS-301</p>
                            </div>
                        </div>
                        <div class="schedule-item">
                            <div class="schedule-time">11:00 AM</div>
                            <div class="schedule-details">
                                <h4>Database Management</h4>
                                <p>Room 102 | CS-302</p>
                            </div>
                        </div>
                        <div class="schedule-item">
                            <div class="schedule-time">02:00 PM</div>
                            <div class="schedule-details">
                                <h4>Office Hours</h4>
                                <p>Faculty Office</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `;
    }

    getMyCoursesWidget() {
        return `
            <div class="widget">
                <div class="widget-header">
                    <h3>My Courses</h3>
                    <i class="fas fa-book"></i>
                </div>
                <div class="widget-content">
                    <div class="courses-list">
                        <div class="course-item">
                            <h4>Data Structures & Algorithms</h4>
                            <p>CS-301 | Dr. John Smith | 4 Credits</p>
                            <div class="course-progress">
                                <div class="progress-bar">
                                    <div class="progress-fill" style="width: 75%"></div>
                                </div>
                                <span class="progress-text">75% Complete</span>
                            </div>
                        </div>
                        <div class="course-item">
                            <h4>Database Management</h4>
                            <p>CS-302 | Dr. Jane Doe | 3 Credits</p>
                            <div class="course-progress">
                                <div class="progress-bar">
                                    <div class="progress-fill" style="width: 60%"></div>
                                </div>
                                <span class="progress-text">60% Complete</span>
                            </div>
                        </div>
                        <div class="course-item">
                            <h4>Software Engineering</h4>
                            <p>CS-303 | Dr. Mike Johnson | 4 Credits</p>
                            <div class="course-progress">
                                <div class="progress-bar">
                                    <div class="progress-fill" style="width: 45%"></div>
                                </div>
                                <span class="progress-text">45% Complete</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `;
    }

    getGradesWidget() {
        return `
            <div class="widget">
                <div class="widget-header">
                    <h3>My Grades</h3>
                    <i class="fas fa-file-alt"></i>
                </div>
                <div class="widget-content">
                    <div class="grades-summary">
                        <div class="grade-overview">
                            <div class="gpa-display">
                                <span class="gpa-label">Current GPA</span>
                                <span class="gpa-value">3.8</span>
                            </div>
                        </div>
                        <div class="grades-list">
                            <div class="grade-item">
                                <span class="grade-subject">Data Structures</span>
                                <span class="grade-score">A</span>
                            </div>
                            <div class="grade-item">
                                <span class="grade-subject">Database Management</span>
                                <span class="grade-score">B+</span>
                            </div>
                            <div class="grade-item">
                                <span class="grade-subject">Software Engineering</span>
                                <span class="grade-score">A-</span>
                            </div>
                            <div class="grade-item">
                                <span class="grade-subject">Computer Networks</span>
                                <span class="grade-score">B</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `;
    }

    getFinanceWidget() {
        return `
            <div class="widget">
                <div class="widget-header">
                    <h3>Finance Status</h3>
                    <i class="fas fa-dollar-sign"></i>
                </div>
                <div class="widget-content">
                    <div class="finance-summary">
                        <div class="finance-item">
                            <span class="finance-label">Tuition Fees</span>
                            <span class="finance-value">₹45,000</span>
                        </div>
                        <div class="finance-item">
                            <span class="finance-label">Hostel Fees</span>
                            <span class="finance-value">₹15,000</span>
                        </div>
                        <div class="finance-item">
                            <span class="finance-label">Exam Fees</span>
                            <span class="finance-value">₹5,000</span>
                        </div>
                        <div class="finance-item">
                            <span class="finance-label">Total Due</span>
                            <span class="finance-value warning">₹15,000</span>
                        </div>
                        <div class="finance-item">
                            <span class="finance-label">Due Date</span>
                            <span class="finance-value">Dec 31, 2024</span>
                        </div>
                    </div>
                </div>
            </div>
        `;
    }

    getLibraryWidget() {
        return `
            <div class="widget">
                <div class="widget-header">
                    <h3>Library Status</h3>
                    <i class="fas fa-book-open"></i>
                </div>
                <div class="widget-content">
                    <div class="library-summary">
                        <div class="library-item">
                            <span class="library-label">Books Borrowed</span>
                            <span class="library-value">3</span>
                        </div>
                        <div class="library-item">
                            <span class="library-label">Books Due</span>
                            <span class="library-value">1</span>
                        </div>
                        <div class="library-item">
                            <span class="library-label">Fine Amount</span>
                            <span class="library-value">₹50</span>
                        </div>
                        <div class="library-item">
                            <span class="library-label">Renewals Left</span>
                            <span class="library-value">2</span>
                        </div>
                    </div>
                    <div class="borrowed-books">
                        <h4>Currently Borrowed</h4>
                        <div class="book-item">
                            <span class="book-title">Introduction to Algorithms</span>
                            <span class="book-due">Due: Dec 20</span>
                        </div>
                        <div class="book-item">
                            <span class="book-title">Database Systems</span>
                            <span class="book-due">Due: Dec 25</span>
                        </div>
                    </div>
                </div>
            </div>
        `;
    }

    // Module-specific content methods
    getStudentsContent() {
        return `
            <div class="module-header">
                <h2>Student Management</h2>
                <button class="btn-primary">Add New Student</button>
            </div>
            <div class="module-filters">
                <input type="text" placeholder="Search students..." class="search-input">
                <select class="filter-select">
                    <option>All Departments</option>
                    <option>Computer Science</option>
                    <option>Mathematics</option>
                    <option>Physics</option>
                </select>
                <select class="filter-select">
                    <option>All Status</option>
                    <option>Active</option>
                    <option>Passed</option>
                    <option>Dropped</option>
                </select>
            </div>
            <div class="students-table">
                <table>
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
                        <tr>
                            <td>CS2024001</td>
                            <td>Alice Johnson</td>
                            <td>Computer Science</td>
                            <td>B.Tech CSE</td>
                            <td>3rd</td>
                            <td><span class="status-badge active">Active</span></td>
                            <td>
                                <button class="btn-sm">View</button>
                                <button class="btn-sm">Edit</button>
                            </td>
                        </tr>
                        <tr>
                            <td>CS2024002</td>
                            <td>Bob Smith</td>
                            <td>Computer Science</td>
                            <td>B.Tech CSE</td>
                            <td>3rd</td>
                            <td><span class="status-badge active">Active</span></td>
                            <td>
                                <button class="btn-sm">View</button>
                                <button class="btn-sm">Edit</button>
                            </td>
                        </tr>
                    </tbody>
                </table>
            </div>
        `;
    }

    getFacultyContent() {
        return `
            <div class="module-header">
                <h2>Faculty Management</h2>
                <button class="btn-primary">Add New Faculty</button>
            </div>
            <div class="faculty-grid">
                <div class="faculty-card">
                    <div class="faculty-avatar">
                        <img src="https://via.placeholder.com/80" alt="Faculty">
                    </div>
                    <div class="faculty-info">
                        <h3>Dr. John Smith</h3>
                        <p>Professor - Computer Science</p>
                        <p>Employee ID: EMP001</p>
                        <p>Email: john.smith@university.edu</p>
                        <div class="faculty-stats">
                            <span>4 Courses</span>
                            <span>120 Students</span>
                        </div>
                    </div>
                </div>
                <div class="faculty-card">
                    <div class="faculty-avatar">
                        <img src="https://via.placeholder.com/80" alt="Faculty">
                    </div>
                    <div class="faculty-info">
                        <h3>Dr. Jane Doe</h3>
                        <p>Associate Professor - Mathematics</p>
                        <p>Employee ID: EMP002</p>
                        <p>Email: jane.doe@university.edu</p>
                        <div class="faculty-stats">
                            <span>3 Courses</span>
                            <span>95 Students</span>
                        </div>
                    </div>
                </div>
            </div>
        `;
    }

    getCoursesContent() {
        return `
            <div class="module-header">
                <h2>Course Management</h2>
                <button class="btn-primary">Add New Course</button>
            </div>
            <div class="courses-grid">
                <div class="course-card">
                    <div class="course-header">
                        <h3>Bachelor of Technology - Computer Science</h3>
                        <span class="course-code">B.Tech CSE</span>
                    </div>
                    <div class="course-details">
                        <p><strong>Duration:</strong> 4 Years</p>
                        <p><strong>Total Semesters:</strong> 8</p>
                        <p><strong>Total Credits:</strong> 160</p>
                        <p><strong>Students Enrolled:</strong> 250</p>
                    </div>
                    <div class="course-actions">
                        <button class="btn-sm">View Subjects</button>
                        <button class="btn-sm">Edit Course</button>
                    </div>
                </div>
                <div class="course-card">
                    <div class="course-header">
                        <h3>Bachelor of Technology - Electronics</h3>
                        <span class="course-code">B.Tech ECE</span>
                    </div>
                    <div class="course-details">
                        <p><strong>Duration:</strong> 4 Years</p>
                        <p><strong>Total Semesters:</strong> 8</p>
                        <p><strong>Total Credits:</strong> 160</p>
                        <p><strong>Students Enrolled:</strong> 180</p>
                    </div>
                    <div class="course-actions">
                        <button class="btn-sm">View Subjects</button>
                        <button class="btn-sm">Edit Course</button>
                    </div>
                </div>
            </div>
        `;
    }

    getSubjectsContent() {
        return `
            <div class="module-header">
                <h2>Subject Management</h2>
                <button class="btn-primary">Add New Subject</button>
            </div>
            <div class="subjects-table">
                <table>
                    <thead>
                        <tr>
                            <th>Subject Code</th>
                            <th>Subject Name</th>
                            <th>Course</th>
                            <th>Semester</th>
                            <th>Credits</th>
                            <th>Faculty</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td>CS301</td>
                            <td>Data Structures & Algorithms</td>
                            <td>B.Tech CSE</td>
                            <td>3rd</td>
                            <td>4</td>
                            <td>Dr. John Smith</td>
                            <td>
                                <button class="btn-sm">View</button>
                                <button class="btn-sm">Edit</button>
                            </td>
                        </tr>
                        <tr>
                            <td>CS302</td>
                            <td>Database Management</td>
                            <td>B.Tech CSE</td>
                            <td>3rd</td>
                            <td>3</td>
                            <td>Dr. Jane Doe</td>
                            <td>
                                <button class="btn-sm">View</button>
                                <button class="btn-sm">Edit</button>
                            </td>
                        </tr>
                    </tbody>
                </table>
            </div>
        `;
    }

    getDepartmentsContent() {
        return `
            <div class="module-header">
                <h2>Department Management</h2>
                <button class="btn-primary">Add New Department</button>
            </div>
            <div class="departments-grid">
                <div class="department-card">
                    <div class="department-header">
                        <h3>Computer Science</h3>
                        <span class="dept-code">CS</span>
                    </div>
                    <div class="department-stats">
                        <div class="stat-item">
                            <span class="stat-label">Faculty</span>
                            <span class="stat-value">25</span>
                        </div>
                        <div class="stat-item">
                            <span class="stat-label">Students</span>
                            <span class="stat-value">450</span>
                        </div>
                        <div class="stat-item">
                            <span class="stat-label">Courses</span>
                            <span class="stat-value">8</span>
                        </div>
                    </div>
                    <div class="department-info">
                        <p><strong>HOD:</strong> Dr. John Smith</p>
                        <p><strong>Established:</strong> 1995</p>
                    </div>
                </div>
                <div class="department-card">
                    <div class="department-header">
                        <h3>Mathematics</h3>
                        <span class="dept-code">MATH</span>
                    </div>
                    <div class="department-stats">
                        <div class="stat-item">
                            <span class="stat-label">Faculty</span>
                            <span class="stat-value">15</span>
                        </div>
                        <div class="stat-item">
                            <span class="stat-label">Students</span>
                            <span class="stat-value">200</span>
                        </div>
                        <div class="stat-item">
                            <span class="stat-label">Courses</span>
                            <span class="stat-value">5</span>
                        </div>
                    </div>
                    <div class="department-info">
                        <p><strong>HOD:</strong> Dr. Jane Doe</p>
                        <p><strong>Established:</strong> 1990</p>
                    </div>
                </div>
            </div>
        `;
    }

    getAttendanceContent() {
        return `
            <div class="module-header">
                <h2>Attendance Management</h2>
                <button class="btn-primary">Mark Attendance</button>
            </div>
            <div class="attendance-filters">
                <select class="filter-select">
                    <option>All Subjects</option>
                    <option>Data Structures</option>
                    <option>Database Management</option>
                </select>
                <input type="date" class="date-input">
                <select class="filter-select">
                    <option>All Classes</option>
                    <option>CS-301</option>
                    <option>CS-302</option>
                </select>
            </div>
            <div class="attendance-summary">
                <div class="summary-card">
                    <h3>Today's Attendance</h3>
                    <div class="attendance-stats">
                        <div class="stat-item">
                            <span class="stat-label">Present</span>
                            <span class="stat-value">85</span>
                        </div>
                        <div class="stat-item">
                            <span class="stat-label">Absent</span>
                            <span class="stat-value">15</span>
                        </div>
                        <div class="stat-item">
                            <span class="stat-label">Percentage</span>
                            <span class="stat-value">85%</span>
                        </div>
                    </div>
                </div>
            </div>
        `;
    }

    getExaminationsContent() {
        return `
            <div class="module-header">
                <h2>Examination Management</h2>
                <button class="btn-primary">Schedule Exam</button>
            </div>
            <div class="exams-grid">
                <div class="exam-card">
                    <div class="exam-header">
                        <h3>Mid-term Examinations</h3>
                        <span class="exam-type">Internal</span>
                    </div>
                    <div class="exam-details">
                        <p><strong>Date:</strong> Dec 15, 2024</p>
                        <p><strong>Duration:</strong> 3 Hours</p>
                        <p><strong>Subjects:</strong> 5</p>
                        <p><strong>Students:</strong> 120</p>
                    </div>
                    <div class="exam-status">
                        <span class="status-badge scheduled">Scheduled</span>
                    </div>
                </div>
                <div class="exam-card">
                    <div class="exam-header">
                        <h3>Final Examinations</h3>
                        <span class="exam-type">External</span>
                    </div>
                    <div class="exam-details">
                        <p><strong>Date:</strong> Jan 20, 2025</p>
                        <p><strong>Duration:</strong> 3 Hours</p>
                        <p><strong>Subjects:</strong> 8</p>
                        <p><strong>Students:</strong> 120</p>
                    </div>
                    <div class="exam-status">
                        <span class="status-badge upcoming">Upcoming</span>
                    </div>
                </div>
            </div>
        `;
    }

    getHostelContent() {
        return `
            <div class="module-header">
                <h2>Hostel Management</h2>
                <button class="btn-primary">Add Room</button>
            </div>
            <div class="hostels-grid">
                <div class="hostel-card">
                    <div class="hostel-header">
                        <h3>Boys Hostel A</h3>
                        <span class="hostel-status">Active</span>
                    </div>
                    <div class="hostel-details">
                        <p><strong>Warden:</strong> Dr. Mike Johnson</p>
                        <p><strong>Total Rooms:</strong> 50</p>
                        <p><strong>Occupancy:</strong> 45/50</p>
                        <p><strong>Capacity:</strong> 2 per room</p>
                    </div>
                    <div class="hostel-rooms">
                        <h4>Room Status</h4>
                        <div class="room-stats">
                            <span class="room-occupied">45 Occupied</span>
                            <span class="room-available">5 Available</span>
                        </div>
                    </div>
                </div>
                <div class="hostel-card">
                    <div class="hostel-header">
                        <h3>Girls Hostel B</h3>
                        <span class="hostel-status">Active</span>
                    </div>
                    <div class="hostel-details">
                        <p><strong>Warden:</strong> Dr. Sarah Wilson</p>
                        <p><strong>Total Rooms:</strong> 40</p>
                        <p><strong>Occupancy:</strong> 38/40</p>
                        <p><strong>Capacity:</strong> 2 per room</p>
                    </div>
                    <div class="hostel-rooms">
                        <h4>Room Status</h4>
                        <div class="room-stats">
                            <span class="room-occupied">38 Occupied</span>
                            <span class="room-available">2 Available</span>
                        </div>
                    </div>
                </div>
            </div>
        `;
    }

    getLibraryContent() {
        return `
            <div class="module-header">
                <h2>Library Management</h2>
                <button class="btn-primary">Add Book</button>
            </div>
            <div class="library-summary">
                <div class="summary-card">
                    <h3>Library Statistics</h3>
                    <div class="library-stats">
                        <div class="stat-item">
                            <span class="stat-label">Total Books</span>
                            <span class="stat-value">15,000</span>
                        </div>
                        <div class="stat-item">
                            <span class="stat-label">Available</span>
                            <span class="stat-value">12,500</span>
                        </div>
                        <div class="stat-item">
                            <span class="stat-label">Issued</span>
                            <span class="stat-value">2,500</span>
                        </div>
                        <div class="stat-item">
                            <span class="stat-label">Overdue</span>
                            <span class="stat-value">45</span>
                        </div>
                    </div>
                </div>
            </div>
            <div class="recent-issues">
                <h3>Recent Book Issues</h3>
                <div class="issues-table">
                    <table>
                        <thead>
                            <tr>
                                <th>Student</th>
                                <th>Book</th>
                                <th>Issue Date</th>
                                <th>Return Date</th>
                                <th>Status</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td>Alice Johnson</td>
                                <td>Introduction to Algorithms</td>
                                <td>Dec 1, 2024</td>
                                <td>Dec 15, 2024</td>
                                <td><span class="status-badge active">Active</span></td>
                            </tr>
                            <tr>
                                <td>Bob Smith</td>
                                <td>Database Systems</td>
                                <td>Nov 25, 2024</td>
                                <td>Dec 10, 2024</td>
                                <td><span class="status-badge overdue">Overdue</span></td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>
        `;
    }

    getFinanceContent() {
        return `
            <div class="module-header">
                <h2>Finance Management</h2>
                <button class="btn-primary">Add Transaction</button>
            </div>
            <div class="finance-summary">
                <div class="summary-card">
                    <h3>Financial Overview</h3>
                    <div class="financial-stats">
                        <div class="stat-item">
                            <span class="stat-label">Total Revenue</span>
                            <span class="stat-value positive">₹2,45,000</span>
                        </div>
                        <div class="stat-item">
                            <span class="stat-label">Pending Fees</span>
                            <span class="stat-value warning">₹15,000</span>
                        </div>
                        <div class="stat-item">
                            <span class="stat-label">Payroll Due</span>
                            <span class="stat-value">₹1,20,000</span>
                        </div>
                        <div class="stat-item">
                            <span class="stat-label">Monthly Expenses</span>
                            <span class="stat-value">₹85,000</span>
                        </div>
                    </div>
                </div>
            </div>
            <div class="transactions-table">
                <h3>Recent Transactions</h3>
                <table>
                    <thead>
                        <tr>
                            <th>Student</th>
                            <th>Fee Type</th>
                            <th>Amount</th>
                            <th>Status</th>
                            <th>Date</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td>Alice Johnson</td>
                            <td>Tuition Fee</td>
                            <td>₹15,000</td>
                            <td><span class="status-badge paid">Paid</span></td>
                            <td>Dec 10, 2024</td>
                        </tr>
                        <tr>
                            <td>Bob Smith</td>
                            <td>Hostel Fee</td>
                            <td>₹5,000</td>
                            <td><span class="status-badge pending">Pending</span></td>
                            <td>Dec 12, 2024</td>
                        </tr>
                    </tbody>
                </table>
            </div>
        `;
    }

    getPayrollContent() {
        return `
            <div class="module-header">
                <h2>Payroll Management</h2>
                <button class="btn-primary">Process Payroll</button>
            </div>
            <div class="payroll-summary">
                <div class="summary-card">
                    <h3>Payroll Summary</h3>
                    <div class="payroll-stats">
                        <div class="stat-item">
                            <span class="stat-label">Total Faculty</span>
                            <span class="stat-value">85</span>
                        </div>
                        <div class="stat-item">
                            <span class="stat-label">Total Salary</span>
                            <span class="stat-value">₹1,20,000</span>
                        </div>
                        <div class="stat-item">
                            <span class="stat-label">Pending</span>
                            <span class="stat-value warning">5</span>
                        </div>
                        <div class="stat-item">
                            <span class="stat-label">Paid</span>
                            <span class="stat-value">80</span>
                        </div>
                    </div>
                </div>
            </div>
            <div class="payroll-table">
                <h3>Faculty Payroll</h3>
                <table>
                    <thead>
                        <tr>
                            <th>Faculty</th>
                            <th>Department</th>
                            <th>Salary</th>
                            <th>Deductions</th>
                            <th>Net Salary</th>
                            <th>Status</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td>Dr. John Smith</td>
                            <td>Computer Science</td>
                            <td>₹50,000</td>
                            <td>₹5,000</td>
                            <td>₹45,000</td>
                            <td><span class="status-badge paid">Paid</span></td>
                        </tr>
                        <tr>
                            <td>Dr. Jane Doe</td>
                            <td>Mathematics</td>
                            <td>₹45,000</td>
                            <td>₹4,500</td>
                            <td>₹40,500</td>
                            <td><span class="status-badge pending">Pending</span></td>
                        </tr>
                    </tbody>
                </table>
            </div>
        `;
    }

    getNotificationsContent() {
        return `
            <div class="module-header">
                <h2>Notification Management</h2>
                <button class="btn-primary">Send Notification</button>
            </div>
            <div class="notifications-summary">
                <div class="summary-card">
                    <h3>Notification Statistics</h3>
                    <div class="notification-stats">
                        <div class="stat-item">
                            <span class="stat-label">Total Sent</span>
                            <span class="stat-value">1,250</span>
                        </div>
                        <div class="stat-item">
                            <span class="stat-label">Pending</span>
                            <span class="stat-value warning">15</span>
                        </div>
                        <div class="stat-item">
                            <span class="stat-label">Failed</span>
                            <span class="stat-value">5</span>
                        </div>
                        <div class="stat-item">
                            <span class="stat-label">Success Rate</span>
                            <span class="stat-value">98.5%</span>
                        </div>
                    </div>
                </div>
            </div>
            <div class="notifications-table">
                <h3>Recent Notifications</h3>
                <table>
                    <thead>
                        <tr>
                            <th>Title</th>
                            <th>Type</th>
                            <th>Recipients</th>
                            <th>Sent At</th>
                            <th>Status</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td>Exam Schedule Update</td>
                            <td>Email</td>
                            <td>All Students</td>
                            <td>Dec 10, 2024</td>
                            <td><span class="status-badge sent">Sent</span></td>
                        </tr>
                        <tr>
                            <td>Faculty Meeting Reminder</td>
                            <td>SMS</td>
                            <td>All Faculty</td>
                            <td>Dec 12, 2024</td>
                            <td><span class="status-badge pending">Pending</span></td>
                        </tr>
                    </tbody>
                </table>
            </div>
        `;
    }

    // Event handlers
    handleQuickAction(action) {
        console.log(`Quick action: ${action}`);
        // Implement quick action logic
        this.showNotification(`Quick action: ${action}`, 'success');
    }

    switchRole(role) {
        this.currentRole = role;
        this.updateUserInfo(role);
        this.updateRoleBasedContent();
        this.closeModal('roleModal');
        this.showNotification(`Switched to ${role} role`, 'success');
    }

    updateUserInfo(role) {
        const userInfo = {
            admin: { name: 'Admin User', role: 'Administrator' },
            faculty: { name: 'Dr. John Smith', role: 'Faculty' },
            student: { name: 'Alice Johnson', role: 'Student' }
        };

        const user = userInfo[role];
        document.getElementById('userName').textContent = user.name;
        document.getElementById('userRole').textContent = user.role;
        
        // Update body class for role-specific styling
        document.body.className = `role-${role}`;
    }

    updateRoleBasedContent() {
        // Update sidebar menu based on role
        this.updateSidebarMenu();
        
        // Update dashboard content
        this.showModuleContent('dashboard');
    }

    updateSidebarMenu() {
        const menuItems = document.querySelectorAll('.menu-item');
        
        // Hide/show menu items based on role
        menuItems.forEach(item => {
            const module = item.dataset.module;
            const isVisible = this.isModuleVisibleForRole(module);
            item.style.display = isVisible ? 'flex' : 'none';
        });
    }

    isModuleVisibleForRole(module) {
        const rolePermissions = {
            admin: ['dashboard', 'students', 'faculty', 'courses', 'subjects', 'departments', 'attendance', 'examinations', 'hostel', 'library', 'finance', 'payroll', 'notifications'],
            faculty: ['dashboard', 'students', 'courses', 'subjects', 'attendance', 'examinations', 'notifications'],
            student: ['dashboard', 'attendance', 'examinations', 'notifications']
        };

        return rolePermissions[this.currentRole].includes(module);
    }

    toggleUserDropdown() {
        // Implement user dropdown toggle
        console.log('Toggle user dropdown');
    }

    openModal(modalId) {
        document.getElementById(modalId).style.display = 'block';
    }

    closeModal(modalId) {
        document.getElementById(modalId).style.display = 'none';
    }

    showLoading() {
        document.body.classList.add('loading');
    }

    hideLoading() {
        document.body.classList.remove('loading');
    }

    showNotification(message, type = 'info') {
        // Create notification element
        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        notification.innerHTML = `
            <i class="fas fa-${type === 'success' ? 'check-circle' : type === 'error' ? 'exclamation-circle' : 'info-circle'}"></i>
            <span>${message}</span>
        `;

        // Add to page
        document.body.appendChild(notification);

        // Show notification
        setTimeout(() => notification.classList.add('show'), 100);

        // Remove notification after 3 seconds
        setTimeout(() => {
            notification.classList.remove('show');
            setTimeout(() => notification.remove(), 300);
        }, 3000);
    }

    loadDashboardData() {
        // Simulate loading dashboard data
        console.log('Loading dashboard data...');
        
        // Update stats with animation
        this.animateStats();
    }

    animateStats() {
        const statValues = document.querySelectorAll('.stat-info h3');
        statValues.forEach(stat => {
            const finalValue = stat.textContent;
            stat.textContent = '0';
            
            // Animate to final value
            let currentValue = 0;
            const increment = parseInt(finalValue.replace(/[^\d]/g, '')) / 50;
            
            const timer = setInterval(() => {
                currentValue += increment;
                if (currentValue >= parseInt(finalValue.replace(/[^\d]/g, ''))) {
                    stat.textContent = finalValue;
                    clearInterval(timer);
                } else {
                    stat.textContent = Math.floor(currentValue).toString();
                }
            }, 50);
        });
    }

    animateElements() {
        // Add fade-in animation to elements
        const elements = document.querySelectorAll('.stat-card, .widget');
        elements.forEach((element, index) => {
            element.style.opacity = '0';
            element.style.transform = 'translateY(20px)';
            
            setTimeout(() => {
                element.style.transition = 'all 0.5s ease';
                element.style.opacity = '1';
                element.style.transform = 'translateY(0)';
            }, index * 100);
        });
    }

    handleResize() {
        // Handle responsive behavior
        const sidebar = document.querySelector('.sidebar');
        const mainContent = document.querySelector('.main-content');
        
        if (window.innerWidth <= 1024) {
            sidebar.classList.add('mobile-hidden');
        } else {
            sidebar.classList.remove('mobile-hidden');
        }
    }

    attachModuleEventListeners(module) {
        // Attach event listeners for module-specific content
        console.log(`Attaching event listeners for ${module} module`);
    }

    capitalizeFirst(str) {
        return str.charAt(0).toUpperCase() + str.slice(1);
    }
}

// Additional utility functions
function openModal(modalId) {
    dashboard.openModal(modalId);
}

function closeModal(modalId) {
    dashboard.closeModal(modalId);
}

function switchRole(role) {
    dashboard.switchRole(role);
}

// Initialize dashboard when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.dashboard = new ERPDashboard();
    
    // Show role selection modal on first load
    setTimeout(() => {
        dashboard.openModal('roleModal');
    }, 1000);
});

// Add notification styles
const notificationStyles = `
    .notification {
        position: fixed;
        top: 100px;
        right: 20px;
        background: white;
        padding: 1rem 1.5rem;
        border-radius: 8px;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
        display: flex;
        align-items: center;
        gap: 0.5rem;
        z-index: 3000;
        transform: translateX(400px);
        transition: transform 0.3s ease;
    }
    
    .notification.show {
        transform: translateX(0);
    }
    
    .notification-success {
        border-left: 4px solid #10b981;
    }
    
    .notification-error {
        border-left: 4px solid #ef4444;
    }
    
    .notification-info {
        border-left: 4px solid #3b82f6;
    }
`;

// Add notification styles to head
const styleSheet = document.createElement('style');
styleSheet.textContent = notificationStyles;
document.head.appendChild(styleSheet);
