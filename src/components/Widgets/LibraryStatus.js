import React from 'react';
import styled from 'styled-components';
import { FaBookOpen } from 'react-icons/fa';
import { Widget, WidgetHeader, WidgetContent, LibraryStats, LibraryItem } from '../styles/AppStyles';

const LibraryStatus = () => {
  const libraryData = {
    totalBooks: 15000,
    available: 12500,
    issued: 2500,
    overdue: 45
  };

  return (
    <Widget>
      <WidgetHeader>
        <h3>Library Status</h3>
        <FaBookOpen />
      </WidgetHeader>
      <WidgetContent>
        <LibraryStats>
          <LibraryItem>
            <span>Total Books</span>
            <span>{libraryData.totalBooks.toLocaleString()}</span>
          </LibraryItem>
          <LibraryItem>
            <span>Available</span>
            <span>{libraryData.available.toLocaleString()}</span>
          </LibraryItem>
          <LibraryItem>
            <span>Issued</span>
            <span>{libraryData.issued.toLocaleString()}</span>
          </LibraryItem>
          <LibraryItem>
            <span>Overdue</span>
            <span warning>{libraryData.overdue}</span>
          </LibraryItem>
        </LibraryStats>
      </WidgetContent>
    </Widget>
  );
};

export default LibraryStatus;
