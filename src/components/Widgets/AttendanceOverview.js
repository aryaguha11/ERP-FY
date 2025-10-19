import React from 'react';
import styled from 'styled-components';
import { FaChartPie } from 'react-icons/fa';
import { Widget, WidgetHeader, WidgetContent, AttendanceChart, ChartCircle, CircleProgress, Percentage, AttendanceStats, StatItem } from '../styles/AppStyles';

const AttendanceOverview = () => {
  const attendanceData = {
    percentage: 85,
    present: 1062,
    absent: 188,
    leave: 25
  };

  return (
    <Widget>
      <WidgetHeader>
        <h3>Attendance Overview</h3>
        <FaChartPie />
      </WidgetHeader>
      <WidgetContent>
        <AttendanceChart>
          <ChartCircle>
            <CircleProgress percentage={attendanceData.percentage}>
              <Percentage>{attendanceData.percentage}%</Percentage>
            </CircleProgress>
          </ChartCircle>
          <AttendanceStats>
            <StatItem>
              <span>Present</span>
              <span>{attendanceData.present}</span>
            </StatItem>
            <StatItem>
              <span>Absent</span>
              <span>{attendanceData.absent}</span>
            </StatItem>
            <StatItem>
              <span>Leave</span>
              <span>{attendanceData.leave}</span>
            </StatItem>
          </AttendanceStats>
        </AttendanceChart>
      </WidgetContent>
    </Widget>
  );
};

export default AttendanceOverview;
