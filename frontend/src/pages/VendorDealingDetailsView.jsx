import React, { useState, useMemo } from 'react';
import { vendorDeals, userRequests } from '../data/mockData';
import StatusBadge from '../components/StatusBadge';
import CopyButton from '../components/CopyButton';
import InvoiceModal from '../components/InvoiceModal';

const VendorDealingDetailsView = () => {
  const [viewingInvoiceFor, setViewingInvoiceFor] = useState(null);
  const [statusFilter, setStatusFilter] = useState('all');
  const [searchFilter, setSearchFilter] = useState('');
  const [dateFilter, setDateFilter] = useState('all');

  const getTrekStatus = (departureDateStr, durationDays) => {
    const now = new Date();
    const departureDate = new Date(departureDateStr);
    const endDate = new Date(departureDate);
    endDate.setDate(endDate.getDate() + durationDays);

    now.setHours(0, 0, 0, 0);
    departureDate.setHours(0, 0, 0, 0);
    endDate.setHours(0, 0, 0, 0);

    if (endDate < now) {
      return 'Completed';
    } else if (departureDate <= now && endDate >= now) {
      return 'Ongoing';
    } else {
      return 'Upcoming';
    }
  };
  
  const processedDeals = useMemo(() => {
    return vendorDeals.map(deal => {
      const request = userRequests.find(r => r.userId === deal.userDetails.userId);
      const trekStatus = getTrekStatus(deal.departureDate, deal.duration);
      return {
        ...deal,
        submittedAt: request ? request.submittedAt : null,
        trekStatus: trekStatus,
      };
    });
  }, []);
  
  const dateAndSearchFilteredDeals = useMemo(() => {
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
    
    const lowercasedSearch = searchFilter.toLowerCase();
    return processedDeals
      .filter(deal => 
        deal.trekId.toLowerCase().includes(lowercasedSearch) ||
        deal.vendorName.toLowerCase().includes(lowercasedSearch) ||
        deal.userDetails.name.toLowerCase().includes(lowercasedSearch) ||
        deal.userDetails.userId.toLowerCase().includes(lowercasedSearch) ||
        deal.userDetails.phone.includes(searchFilter) ||
        deal.userDetails.email.toLowerCase().includes(lowercasedSearch)
      )
      .filter(deal => isDateInFilter(deal.dealClosedDate));
  }, [searchFilter, dateFilter, processedDeals]);

  const analytics = useMemo(() => {
    const totalRevenue = dateAndSearchFilteredDeals.reduce((sum, deal) => sum + deal.invoiceAmount, 0);
    const upcoming = dateAndSearchFilteredDeals.filter(d => d.trekStatus === 'Upcoming').length;
    const ongoing = dateAndSearchFilteredDeals.filter(d => d.trekStatus === 'Ongoing').length;
    const completed = dateAndSearchFilteredDeals.filter(d => d.trekStatus === 'Completed').length;
    return { totalRevenue, upcoming, ongoing, completed };
  }, [dateAndSearchFilteredDeals]);

  const finalDeals = useMemo(() => {
    return dateAndSearchFilteredDeals
      .filter(deal => statusFilter === 'all' || deal.trekStatus.toLowerCase() === statusFilter)
      .sort((a, b) => new Date(b.dealClosedDate).getTime() - new Date(a.dealClosedDate).getTime());
  }, [statusFilter, dateAndSearchFilteredDeals]);

  const formatDuration = (days) => {
    if (!days || days <= 0) return '-';
    if (days === 1) return '1d';
    return `${days}d / ${days - 1}n`;
  };

  const calculateArrivalDate = (departureStr, duration) => {
    const arrival = new Date(departureStr);
    arrival.setDate(arrival.getDate() + duration - 1);
    arrival.setHours(17, 0, 0); // Default arrival time 5 PM
    return arrival;
  };

  return (
    <div>
      <div className="analytics-grid">
        <div className="stat-card">
          <div className="stat-card-icon">
            <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" fill="currentColor" viewBox="0 0 16 16">
              <path d="M1 3a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1H1zm12 1a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H2a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1h12zM2 6v9h12V6H2zm4 3.5a.5.5 0 0 1 .5-.5h3a.5.5 0 0 1 0 1h-3a.5.5 0 0 1-.5-.5z"/>
            </svg>
          </div>
          <div className="title">Total Revenue</div>
          <div className="value">₹{analytics.totalRevenue.toLocaleString('en-IN')}</div>
        </div>
        <div className="stat-card">
          <div className="stat-card-icon">
            <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" fill="currentColor" viewBox="0 0 16 16">
              <path d="M8.5 5.5a.5.5 0 0 0-1 0v3.34L6.03 9.6a.5.5 0 0 0 .74.67L8 8.86V5.5z"/>
              <path d="M8 16A8 8 0 1 0 8 0a8 8 0 0 0 0 16zm7-8A7 7 0 1 1 1 8a7 7 0 0 1 14 0z"/>
            </svg>
          </div>
          <div className="title">Upcoming Treks</div>
          <div className="value">{analytics.upcoming}</div>
        </div>
        <div className="stat-card">
          <div className="stat-card-icon">
            <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" fill="currentColor" viewBox="0 0 16 16">
              <path d="M8.354 1.146a.5.5 0 0 0-.708 0l-6 6A.5.5 0 0 0 1.5 7.5V14.5a.5.5 0 0 0 .5.5h4a.5.5 0 0 0 .5-.5V11h2v3.5a.5.5 0 0 0 .5.5h4a.5.5 0 0 0 .5-.5V7.5a.5.5 0 0 0-.146-.354L8.354 1.146zM15 14.5V7.707l-7-7-7 7V14.5H4V9h8v5.5h3z"/>
            </svg>
          </div>
          <div className="title">Ongoing Treks</div>
          <div className="value">{analytics.ongoing}</div>
        </div>
        <div className="stat-card">
          <div className="stat-card-icon">
            <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" fill="currentColor" viewBox="0 0 16 16">
              <path fillRule="evenodd" d="M10.854 4.146a.5.5 0 0 1 0 .708l-3 3a.5.5 0 0 1-.708 0l-1.5-1.5a.5.5 0 1 1 .708-.708L7.5 6.793l2.646-2.647a.5.5 0 0 1 .708 0z"/>
              <path d="M3.5 0a.5.5 0 0 1 .5.5V1h8V.5a.5.5 0 0 1 1 0V1h1a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2H2a2 2 0 0 1-2-2V3a2 2 0 0 1 2-2h1V.5a.5.5 0 0 1 .5-.5zM1 4v10a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V4H1z"/>
            </svg>
          </div>
          <div className="title">Completed Treks</div>
          <div className="value">{analytics.completed}</div>
        </div>
      </div>
      
      <div className="card" style={{marginTop: '24px'}}>
        <div className="filters">
          <div className="filter-group">
            <button className={statusFilter === 'all' ? 'active' : ''} onClick={() => setStatusFilter('all')}>All</button>
            <button className={statusFilter === 'upcoming' ? 'active' : ''} onClick={() => setStatusFilter('upcoming')}>Upcoming</button>
            <button className={statusFilter === 'ongoing' ? 'active' : ''} onClick={() => setStatusFilter('ongoing')}>Ongoing</button>
            <button className={statusFilter === 'completed' ? 'active' : ''} onClick={() => setStatusFilter('completed')}>Completed</button>
          </div>
          <div className="filter-group">
            <label>Date Closed:</label>
            <select value={dateFilter} onChange={e => setDateFilter(e.target.value)}>
              <option value="all">All Time</option>
              <option value="today">Today</option>
              <option value="week">This Week</option>
              <option value="month">This Month</option>
            </select>
          </div>
          <input 
            type="text" 
            placeholder="Search Trek ID, vendor, user name/ID..." 
            value={searchFilter} 
            onChange={e => setSearchFilter(e.target.value)} 
          />
        </div>
        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>Submitted At</th>
                <th>Trek ID</th>
                <th>Vendor Details</th>
                <th>Submitter Details</th>
                <th>Deal For</th>
                <th>From</th>
                <th>To</th>
                <th>Departure Date</th>
                <th>Arrival Date</th>
                <th>Duration</th>
                <th>Passengers</th>
                <th>Invoice Amount</th>
                <th>Deal Closed</th>
                <th>Trek Status</th>
                <th>Invoice</th>
              </tr>
            </thead>
            <tbody>
              {finalDeals.map(deal => {
                const arrivalDate = calculateArrivalDate(deal.departureDate, deal.duration);
                return (
                  <tr key={deal.trekId}>
                    <td>{deal.submittedAt ? new Date(deal.submittedAt).toLocaleString('en-IN', { dateStyle: 'medium', timeStyle: 'short' }) : 'N/A'}</td>
                    <td><span className="trek-id">{deal.trekId}</span></td>
                    <td>
                      <div className="info-cell">
                        <span className="main-info">{deal.vendorName}</span>
                        <span className="sub-info id-color">{deal.vendorId}</span>
                        <span className="sub-info">{deal.vendorPhone} <CopyButton textToCopy={deal.vendorPhone} /></span>
                        <span className="sub-info">{deal.vendorEmail} <CopyButton textToCopy={deal.vendorEmail} /></span>
                      </div>
                    </td>
                    <td>
                      <div className="info-cell">
                        <span className="main-info">{deal.userDetails.name}, {deal.userDetails.age}, {deal.userDetails.gender}</span>
                        <span className="sub-info id-color">{deal.userDetails.userId}</span>
                        <span className="sub-info">{deal.userDetails.phone} <CopyButton textToCopy={deal.userDetails.phone} /></span>
                        <span className="sub-info">{deal.userDetails.email} <CopyButton textToCopy={deal.userDetails.email} /></span>
                      </div>
                    </td>
                    <td>
                      <div className="info-cell">
                        <span className="main-info">{deal.dealFor.type}</span>
                        {deal.dealFor.type === 'New User' && deal.dealFor.details && (
                          <div className="sub-info">
                            {deal.dealFor.details.name}, {deal.dealFor.details.age}, {deal.dealFor.details.gender}
                          </div>
                        )}
                        {deal.isCorporate && deal.entityDetails && (
                          <div className="sub-info corporate-badge">
                            <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" fill="currentColor" viewBox="0 0 16 16" style={{ flexShrink: 0 }}>
                              <path d="M1 3a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1H1zm7 8a2 2 0 1 0 0-4 2 2 0 0 0 0 4z"/>
                              <path d="M0 5a1 1 0 0 1 1-1h14a1 1 0 0 1 1 1v8a1 1 0 0 1-1 1H1a1 1 0 0 1-1-1V5zm3 0a2 2 0 0 1-2 2v4a2 2 0 0 1 2 2h10a2 2 0 0 1 2-2V7a2 2 0 0 1-2-2H3z"/>
                            </svg>
                            {deal.entityDetails.name}
                          </div>
                        )}
                      </div>
                    </td>
                    <td>{deal.from}</td>
                    <td>{deal.to}</td>
                    <td>{new Date(deal.departureDate).toLocaleDateString('en-IN')}</td>
                    <td>{arrivalDate.toLocaleDateString('en-IN')}</td>
                    <td>{formatDuration(deal.duration)}</td>
                    <td>
                      <span className="passenger-count">
                        {deal.passengers}
                        {deal.passengersDetails.length > 0 && (
                          <span className="passenger-tooltip">
                            <div className="passenger-popover">
                              <div className="popover-header">Passenger Details</div>
                              <ul>
                                {deal.passengersDetails.map((p, index) => (
                                  <li key={index}>
                                    <strong>{p.name}</strong> ({p.age}, {p.gender})
                                  </li>
                                ))}
                              </ul>
                            </div>
                          </span>
                        )}
                      </span>
                    </td>
                    <td className="amount">₹{deal.invoiceAmount.toLocaleString('en-IN')}</td>
                    <td>{new Date(deal.dealClosedDate).toLocaleDateString('en-IN')}</td>
                    <td><StatusBadge status={deal.trekStatus} /></td>
                    <td>
                      <button className="action-button" onClick={() => setViewingInvoiceFor(deal.invoiceUrl)}>
                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16">
                          <path d="M1.5 0A1.5 1.5 0 0 0 0 1.5v13A1.5 1.5 0 0 0 1.5 16h13a1.5 1.5 0 0 0 1.5-1.5v-13A1.5 1.5 0 0 0 14.5 0h-13zM1 1.5a.5.5 0 0 1 .5-.5h13a.5.5 0 0 1 .5.5v13a.5.5 0 0 1-.5.5h-13a.5.5 0 0 1-.5-.5v-13z"/>
                          <path d="M8 11.5a.5.5 0 0 1-.5-.5V5.707L5.354 7.854a.5.5 0 1 1-.708-.708l3-3a.5.5 0 0 1 .708 0l3 3a.5.5 0 0 1-.708.708L8.5 5.707V11a.5.5 0 0 1-.5.5z"/>
                        </svg>
                        View
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
      {viewingInvoiceFor && <InvoiceModal invoiceUrl={viewingInvoiceFor} onClose={() => setViewingInvoiceFor(null)} />}
    </div>
  );
};

export default VendorDealingDetailsView;
