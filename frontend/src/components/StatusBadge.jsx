import React from 'react';

const StatusBadge = ({ status }) => {
  const statusClass = status.toLowerCase().replace(/ /g, '-');
  return <span className={`status-badge status-${statusClass}`}>{status}</span>;
};

export default StatusBadge;
