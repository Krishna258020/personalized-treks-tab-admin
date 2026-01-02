import React, { useState, useMemo } from 'react';
import { userRequests } from '../data/mockData';
import StatusBadge from '../components/StatusBadge';
import CopyButton from '../components/CopyButton';
import ViewLogsModal from '../components/ViewLogsModal';

const UserDetailsView = () => {
  const [viewingLogsFor, setViewingLogsFor] = useState(null);
  const [statusFilter, setStatusFilter] = useState('all');
  const [searchFilter, setSearchFilter] = useState('');
  const [dateFilter, setDateFilter] = useState('all');

  const processedUserRequests = useMemo(() => {
    const now = new Date();
    now.setHours(0, 0, 0, 0); // Compare dates only
    return userRequests.map(user => {
      const preferredDate = new Date(user.preferredDate);
      if (user.status !== 'Deal Completed' && preferredDate < now) {
        return { ...user, status: 'Cancelled' };
      }
      return user;
    });
  }, []);

  const dateAndSearchFilteredRequests = useMemo(() => {
    const now = new Date();
    const todayStart = new Date(now.getFullYear(), now.getMonth(), now.getDate());

    const isDateInFilter = (dateStr) => {
      const itemDate = new Date(dateStr);
      if (dateFilter === 'all') return true;
      if (dateFilter === 'today') {
        return itemDate >= todayStart && itemDate < new Date(todayStart.getTime() + 24 * 60 * 60 * 1000);
      }
      if (dateFilter === 'week') {
        const weekStart = new Date(todayStart);
        weekStart.setDate(todayStart.getDate() - todayStart.getDay());
        const weekEnd = new Date(weekStart);
        weekEnd.setDate(weekStart.getDate() + 7);
        return itemDate >= weekStart && itemDate < weekEnd;
      }
      if (dateFilter === 'month') {
        return itemDate.getFullYear() === todayStart.getFullYear() && itemDate.getMonth() === todayStart.getMonth();
      }
      return false;
    };

    return processedUserRequests
      .filter(user => 
        user.name.toLowerCase().includes(searchFilter.toLowerCase()) ||
        user.userId.toLowerCase().includes(searchFilter.toLowerCase()) ||
        user.phone.includes(searchFilter) ||
        user.email.toLowerCase().includes(searchFilter.toLowerCase())
      )
      .filter(user => isDateInFilter(user.submittedAt));
  }, [searchFilter, dateFilter, processedUserRequests]);

  const analytics = useMemo(() => {
    const total = dateAndSearchFilteredRequests.length;
    const assigned = dateAndSearchFilteredRequests.filter(u => u.status === 'Assigned').length;
    const dealsCompleted = dateAndSearchFilteredRequests.filter(u => u.status === 'Deal Completed').length;
    const cancelled = dateAndSearchFilteredRequests.filter(u => u.status === 'Cancelled').length;
    return { total, assigned, dealsCompleted, cancelled };
  }, [dateAndSearchFilteredRequests]);

  const filteredUserRequests = useMemo(() => {
    return dateAndSearchFilteredRequests
      .filter(user => statusFilter === 'all' || user.status.toLowerCase().replace(/ /g, '-') === statusFilter)
      .sort((a, b) => new Date(b.submittedAt).getTime() - new Date(a.submittedAt).getTime());
  }, [statusFilter, dateAndSearchFilteredRequests]);

  return (
    <div>
      <div className="analytics-grid">
        <div className="stat-card">
          <div className="stat-card-icon">
            <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" fill="currentColor" viewBox="0 0 16 16">
              <path d="M1 14s-1 0-1-1 1-4 6-4 6 3 6 4-1 1-1 1H1zm5-6a3 3 0 1 0 0-6 3 3 0 0 0 0 6z"/>
              <path fillRule="evenodd" d="M13.5 5a.5.5 0 0 1 .5.5v2a.5.5 0 0 1-.5.5h-2a.5.5 0 0 1 0-1H13V5.5a.5.5 0 0 1 .5-.5z"/>
            </svg>
          </div>
          <div className="title">Total Requests</div>
          <div className="value">{analytics.total}</div>
        </div>
        <div className="stat-card">
          <div className="stat-card-icon">
            <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" fill="currentColor" viewBox="0 0 16 16">
              <path d="M15.854 8.354a.5.5 0 0 0 0-.708l-3-3a.5.5 0 0 0-.708.708L14.293 8l-2.147 2.146a.5.5 0 0 0 .708.708l3-3zM1 8a.5.5 0 0 0 .5.5h11.793l-2.147-2.146a.5.5 0 0 0-.708.708L11.707 8l-2.147 2.146a.5.5 0 0 0 .708.708L12.5 8.5H1.5A.5.5 0 0 0 1 8z"/>
            </svg>
          </div>
          <div className="title">Assigned</div>
          <div className="value">{analytics.assigned}</div>
        </div>
        <div className="stat-card">
          <div className="stat-card-icon">
            <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" fill="currentColor" viewBox="0 0 16 16">
              <path d="M12.5 1a.5.5 0 0 1 .5.5v1a.5.5 0 0 1-.5.5h-1a.5.5 0 0 1-.5-.5v-1a.5.5 0 0 1 .5-.5h1zm-3 0a.5.5 0 0 1 .5.5v1a.5.5 0 0 1-.5.5h-1a.5.5 0 0 1-.5-.5v-1a.5.5 0 0 1 .5-.5h1zm-3 0a.5.5 0 0 1 .5.5v1a.5.5 0 0 1-.5.5h-1a.5.5 0 0 1-.5-.5v-1a.5.5 0 0 1 .5-.5h1z"/>
              <path d="M14 3a1 1 0 0 1 1 1v8a1 1 0 0 1-1 1H2a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h12zM2 4a.5.5 0 0 0-.5.5v7a.5.5 0 0 0 .5.5h12a.5.5 0 0 0 .5-.5v-7a.5.5 0 0 0-.5-.5H2z"/>
              <path d="M2.5 8.28a.5.5 0 0 1 .5-.5h2a.5.5 0 0 1 0 1h-2a.5.5 0 0 1-.5-.5zm0 2a.5.5 0 0 1 .5-.5h2a.5.5 0 0 1 0 1h-2a.5.5 0 0 1-.5-.5zm5-2a.5.5 0 0 1 .5-.5h4a.5.5 0 0 1 0 1h-4a.5.5 0 0 1-.5-.5zm0 2a.5.5 0 0 1 .5-.5h4a.5.5 0 0 1 0 1h-4a.5.5 0 0 1-.5-.5z"/>
            </svg>
          </div>
          <div className="title">Deals Completed</div>
          <div className="value">{analytics.dealsCompleted}</div>
        </div>
        <div className="stat-card">
          <div className="stat-card-icon">
            <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" fill="currentColor" viewBox="0 0 16 16">
              <path d="M8 15A7 7 0 1 1 8 1a7 7 0 0 1 0 14zm0 1A8 8 0 1 0 8 0a8 8 0 0 0 0 16z"/>
              <path d="M4.646 4.646a.5.5 0 0 1 .708 0L8 7.293l2.646-2.647a.5.5 0 0 1 .708.708L8.707 8l2.647 2.646a.5.5 0 0 1-.708.708L8 8.707l-2.646 2.647a.5.5 0 0 1-.708-.708L7.293 8 4.646 5.354a.5.5 0 0 1 0-.708z"/>
            </svg>
          </div>
          <div className="title">Cancelled</div>
          <div className="value">{analytics.cancelled}</div>
        </div>
      </div>
      
      <div className="card" style={{marginTop: '24px'}}>
        <div className="filters">
          <div className="filter-group">
            <button className={statusFilter === 'all' ? 'active' : ''} onClick={() => setStatusFilter('all')}>All</button>
            <button className={statusFilter === 'assigned' ? 'active' : ''} onClick={() => setStatusFilter('assigned')}>Assigned</button>
            <button className={statusFilter === 'deal-completed' ? 'active' : ''} onClick={() => setStatusFilter('deal-completed')}>Deal Completed</button>
            <button className={statusFilter === 'cancelled' ? 'active' : ''} onClick={() => setStatusFilter('cancelled')}>Cancelled</button>
          </div>
          <div className="filter-group">
            <label>Date:</label>
            <select value={dateFilter} onChange={e => setDateFilter(e.target.value)}>
              <option value="all">All Time</option>
              <option value="today">Today</option>
              <option value="week">This Week</option>
              <option value="month">This Month</option>
            </select>
          </div>
          <input 
            type="text" 
            placeholder="Search by name, ID, phone, or email..." 
            value={searchFilter} 
            onChange={e => setSearchFilter(e.target.value)} 
          />
        </div>
        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>Submitted At</th>
                <th>User Details</th>
                <th>Contact</th>
                <th>Trek Details</th>
                <th>Preferred Date</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredUserRequests.map(user => (
                <tr key={user.id}>
                  <td>{new Date(user.submittedAt).toLocaleString('en-IN', { dateStyle: 'medium', timeStyle: 'short' })}</td>
                  <td>
                    <div className="info-cell">
                      <span className="main-info">{user.name}, {user.age}, {user.gender}</span>
                      <span className="sub-info id-color">{user.userId}</span>
                    </div>
                  </td>
                  <td>
                    <div className="info-cell">
                      <span className="main-info">{user.phone} <CopyButton textToCopy={user.phone} /></span>
                      <span className="sub-info">{user.email} <CopyButton textToCopy={user.email} /></span>
                    </div>
                  </td>
                  <td>
                    <div className="info-cell">
                      <span className="main-info">{user.from} to {user.to}</span>
                      <span className="sub-info">From {user.state}</span>
                    </div>
                  </td>
                  <td>{new Date(user.preferredDate).toLocaleDateString('en-IN')}</td>
                  <td><StatusBadge status={user.status} /></td>
                  <td>
                    <button className="action-button" onClick={() => setViewingLogsFor(user)}>
                      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16">
                        <path d="M4.5 12a.5.5 0 0 1-.5-.5v-2a.5.5 0 0 1 .5-.5h1a.5.5 0 0 1 .5.5v2a.5.5 0 0 1-.5-.5h-1zm3 0a.5.5 0 0 1-.5-.5v-4a.5.5 0 0 1 .5-.5h1a.5.5 0 0 1 .5.5v4a.5.5 0 0 1-.5.5h-1zm3 0a.5.5 0 0 1-.5-.5v-6a.5.5 0 0 1 .5-.5h1a.5.5 0 0 1 .5.5v6a.5.5 0 0 1-.5.5h-1z"/>
                        <path d="M14 2H2a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V3a1 1 0 0 0-1-1zM2 1a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V3a2 2 0 0 0-2-2H2z"/>
                      </svg>
                      View Logs
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      {viewingLogsFor && <ViewLogsModal user={viewingLogsFor} onClose={() => setViewingLogsFor(null)} />}
    </div>
  );
};

export default UserDetailsView;
