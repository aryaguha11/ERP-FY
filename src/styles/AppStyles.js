import styled from 'styled-components';

export const AppContainer = styled.div`
  display: flex;
  flex-direction: column;
  min-height: 100vh;
  background-color: #f8fafc;
`;

export const MainContent = styled.main`
  margin-left: 280px;
  margin-top: 80px;
  padding: 2rem;
  min-height: calc(100vh - 80px);
  transition: margin-left 0.3s ease;

  @media (max-width: 1024px) {
    margin-left: 0;
  }
`;

export const ContentHeader = styled.div`
  margin-bottom: 2rem;
`;

export const PageTitle = styled.h1`
  font-size: 2rem;
  font-weight: 700;
  color: #1e293b;
  margin-bottom: 0.5rem;
`;

export const Breadcrumb = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  color: #64748b;
  font-size: 0.9rem;
`;

export const StatsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 1.5rem;
  margin-bottom: 2rem;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;

export const StatCard = styled.div`
  background: white;
  padding: 1.5rem;
  border-radius: 12px;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
  display: flex;
  align-items: center;
  gap: 1rem;
  transition: transform 0.3s ease, box-shadow 0.3s ease;

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
  }
`;

export const StatIcon = styled.div`
  width: 60px;
  height: 60px;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.5rem;
  color: white;
  background: ${props => props.gradient || 'linear-gradient(135deg, #667eea, #764ba2)'};
`;

export const StatInfo = styled.div`
  flex: 1;

  h3 {
    font-size: 2rem;
    font-weight: 700;
    color: #1e293b;
    margin-bottom: 0.25rem;
  }

  p {
    color: #64748b;
    font-size: 0.9rem;
    margin-bottom: 0.5rem;
  }
`;

export const StatChange = styled.span`
  font-size: 0.8rem;
  font-weight: 600;
  padding: 0.25rem 0.5rem;
  border-radius: 6px;
  background-color: ${props => {
    if (props.type === 'positive') return '#dcfce7';
    if (props.type === 'negative') return '#fef2f2';
    return '#f1f5f9';
  }};
  color: ${props => {
    if (props.type === 'positive') return '#166534';
    if (props.type === 'negative') return '#dc2626';
    return '#64748b';
  }};
`;

export const WidgetsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
  gap: 1.5rem;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;

export const Widget = styled.div`
  background: white;
  border-radius: 12px;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
  overflow: hidden;
  transition: transform 0.3s ease, box-shadow 0.3s ease;

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
  }
`;

export const WidgetHeader = styled.div`
  padding: 1.5rem;
  border-bottom: 1px solid #e2e8f0;
  display: flex;
  justify-content: space-between;
  align-items: center;

  h3 {
    font-size: 1.1rem;
    font-weight: 600;
    color: #1e293b;
  }

  i {
    color: #667eea;
    font-size: 1.2rem;
  }
`;

export const WidgetContent = styled.div`
  padding: 1.5rem;
`;

export const ActivityItem = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: 1rem 0;
  border-bottom: 1px solid #f1f5f9;

  &:last-child {
    border-bottom: none;
  }
`;

export const ActivityIcon = styled.div`
  width: 40px;
  height: 40px;
  border-radius: 8px;
  background: linear-gradient(135deg, #667eea, #764ba2);
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-size: 0.9rem;
`;

export const ActivityDetails = styled.div`
  flex: 1;

  p {
    font-weight: 500;
    color: #1e293b;
    margin-bottom: 0.25rem;
  }

  span {
    font-size: 0.8rem;
    color: #64748b;
  }
`;

export const QuickActions = styled.div`
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 1rem;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;

export const ActionBtn = styled.button`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.5rem;
  padding: 1rem;
  border: 2px solid #e2e8f0;
  border-radius: 8px;
  background: white;
  cursor: pointer;
  transition: all 0.3s ease;

  &:hover {
    border-color: #667eea;
    background-color: #f8fafc;
  }

  i {
    font-size: 1.5rem;
    color: #667eea;
  }

  span {
    font-size: 0.9rem;
    font-weight: 500;
    color: #1e293b;
  }
`;

export const AttendanceChart = styled.div`
  display: flex;
  align-items: center;
  gap: 2rem;

  @media (max-width: 768px) {
    flex-direction: column;
    text-align: center;
  }
`;

export const ChartCircle = styled.div`
  position: relative;
  width: 120px;
  height: 120px;
`;

export const CircleProgress = styled.div`
  width: 100%;
  height: 100%;
  border-radius: 50%;
  background: conic-gradient(#667eea 0deg ${props => props.percentage * 3.6}deg, #e2e8f0 ${props => props.percentage * 3.6}deg 360deg);
  display: flex;
  align-items: center;
  justify-content: center;

  &::before {
    content: '';
    width: 80px;
    height: 80px;
    border-radius: 50%;
    background: white;
    position: absolute;
  }
`;

export const Percentage = styled.span`
  font-size: 1.5rem;
  font-weight: 700;
  color: #667eea;
  z-index: 1;
`;

export const AttendanceStats = styled.div`
  flex: 1;
`;

export const StatItem = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0.5rem 0;

  span:first-child {
    color: #64748b;
    font-size: 0.9rem;
  }

  span:last-child {
    font-weight: 600;
    color: #1e293b;
  }
`;

export const FinancialSummary = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
`;

export const FinancialItem = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0.75rem;
  background: #f8fafc;
  border-radius: 8px;

  span:first-child {
    color: #64748b;
    font-size: 0.9rem;
  }

  span:last-child {
    font-weight: 600;
    font-size: 1.1rem;
    color: ${props => {
      if (props.type === 'positive') return '#059669';
      if (props.type === 'warning') return '#d97706';
      return '#1e293b';
    }};
  }
`;

export const EventsList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
`;

export const EventItem = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: 1rem;
  background: #f8fafc;
  border-radius: 8px;
`;

export const EventDate = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  min-width: 50px;

  .day {
    font-size: 1.2rem;
    font-weight: 700;
    color: #667eea;
  }

  .month {
    font-size: 0.8rem;
    color: #64748b;
    text-transform: uppercase;
  }
`;

export const EventDetails = styled.div`
  flex: 1;

  h4 {
    font-size: 0.95rem;
    font-weight: 600;
    color: #1e293b;
    margin-bottom: 0.25rem;
  }

  p {
    font-size: 0.8rem;
    color: #64748b;
  }
`;

export const LibraryStats = styled.div`
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 1rem;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;

export const LibraryItem = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 1rem;
  background: #f8fafc;
  border-radius: 8px;

  span:first-child {
    font-size: 0.8rem;
    color: #64748b;
    margin-bottom: 0.5rem;
  }

  span:last-child {
    font-size: 1.5rem;
    font-weight: 700;
    color: ${props => props.warning ? '#d97706' : '#1e293b'};
  }
`;

export const ModuleHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 2rem;

  h2 {
    font-size: 1.875rem;
    font-weight: 700;
    color: #1e293b;
  }

  @media (max-width: 768px) {
    flex-direction: column;
    gap: 1rem;
    align-items: stretch;
  }
`;

export const ModuleFilters = styled.div`
  display: flex;
  gap: 1rem;
  margin-bottom: 2rem;
  flex-wrap: wrap;

  @media (max-width: 768px) {
    flex-direction: column;
  }
`;

export const SearchInput = styled.input`
  flex: 1;
  min-width: 200px;
  padding: 0.5rem 0.75rem;
  border: 1px solid #d1d5db;
  border-radius: 0.375rem;
  font-size: 0.875rem;

  &:focus {
    outline: none;
    border-color: #667eea;
    box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);
  }
`;

export const FilterSelect = styled.select`
  padding: 0.5rem 0.75rem;
  border: 1px solid #d1d5db;
  border-radius: 0.375rem;
  font-size: 0.875rem;
  background: white;
  cursor: pointer;

  &:focus {
    outline: none;
    border-color: #667eea;
    box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);
  }
`;

export const DataTable = styled.table`
  width: 100%;
  border-collapse: collapse;
  background: white;
  border-radius: 0.75rem;
  overflow: hidden;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);

  th,
  td {
    padding: 0.75rem;
    text-align: left;
    border-bottom: 1px solid #e5e7eb;
  }

  th {
    background-color: #f9fafb;
    font-weight: 600;
    color: #374151;
    font-size: 0.875rem;
  }

  tbody tr:hover {
    background-color: #f9fafb;
  }

  tbody tr:last-child td {
    border-bottom: none;
  }
`;

export const StatusBadge = styled.span`
  display: inline-flex;
  align-items: center;
  padding: 0.25rem 0.5rem;
  font-size: 0.75rem;
  font-weight: 500;
  border-radius: 0.375rem;
  background-color: ${props => {
    if (props.status === 'active') return '#dcfce7';
    if (props.status === 'pending') return '#fef3c7';
    if (props.status === 'paid') return '#dcfce7';
    if (props.status === 'overdue') return '#fee2e2';
    return '#f3f4f6';
  }};
  color: ${props => {
    if (props.status === 'active') return '#166534';
    if (props.status === 'pending') return '#92400e';
    if (props.status === 'paid') return '#166534';
    if (props.status === 'overdue') return '#991b1b';
    return '#374151';
  }};
`;

export const LoadingSpinner = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 2rem;

  .spinner {
    width: 2rem;
    height: 2rem;
    border: 3px solid #f3f3f3;
    border-top: 3px solid #667eea;
    border-radius: 50%;
    animation: spin 1s linear infinite;
  }

  @keyframes spin {
    0% { transform: rotate(0deg); }
    100% { transform: rotate(360deg); }
  }
`;

export const EmptyState = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 3rem;
  text-align: center;
  color: #64748b;

  i {
    font-size: 3rem;
    margin-bottom: 1rem;
    color: #cbd5e1;
  }

  h3 {
    font-size: 1.25rem;
    font-weight: 600;
    margin-bottom: 0.5rem;
    color: #374151;
  }

  p {
    font-size: 0.875rem;
    margin-bottom: 1.5rem;
  }
`;
