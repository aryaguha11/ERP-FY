import React from 'react';
import styled from 'styled-components';
import { FaDollarSign } from 'react-icons/fa';
import { Widget, WidgetHeader, WidgetContent, FinancialSummary, FinancialItem } from '../styles/AppStyles';

const FinancialSummaryWidget = () => {
  const financialData = {
    totalRevenue: 245000,
    pendingFees: 15000,
    payrollDue: 120000,
    monthlyExpenses: 85000
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(amount);
  };

  return (
    <Widget>
      <WidgetHeader>
        <h3>Financial Summary</h3>
        <FaDollarSign />
      </WidgetHeader>
      <WidgetContent>
        <FinancialSummary>
          <FinancialItem>
            <span>Total Revenue</span>
            <span type="positive">{formatCurrency(financialData.totalRevenue)}</span>
          </FinancialItem>
          <FinancialItem>
            <span>Pending Fees</span>
            <span type="warning">{formatCurrency(financialData.pendingFees)}</span>
          </FinancialItem>
          <FinancialItem>
            <span>Payroll Due</span>
            <span>{formatCurrency(financialData.payrollDue)}</span>
          </FinancialItem>
          <FinancialItem>
            <span>Monthly Expenses</span>
            <span>{formatCurrency(financialData.monthlyExpenses)}</span>
          </FinancialItem>
        </FinancialSummary>
      </WidgetContent>
    </Widget>
  );
};

export default FinancialSummaryWidget;
