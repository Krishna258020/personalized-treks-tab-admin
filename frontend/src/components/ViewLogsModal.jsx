import React, { useMemo } from 'react';
import { vendors } from '../data/mockData';
import { LOG_ACTIONS } from '../utils/logActions';
import './ViewLogsModal.css';

const ViewLogsModal = ({ user, onClose }) => {
  const events = useMemo(() => {
    if (!user) return [];
    
    const allEvents = [];
    const submissionTime = new Date(user.submittedAt);
    
    allEvents.push({ type: 'submitted', timestamp: submissionTime.toISOString() });
    
    // This event is programmatically added to ensure it always appears after submission.
    const assignedVendors = vendors.filter(v => v.location === user.state);
    if (assignedVendors.length > 0) {
      const assignmentTime = new Date(submissionTime.getTime() + 1000); // 1 second after submission
      allEvents.push({
        type: 'assigned_to_vendors',
        timestamp: assignmentTime.toISOString(),
        vendors: assignedVendors
      });
    }
    
    user.logs.forEach(log => {
      allEvents.push({
        type: log.action,
        timestamp: log.timestamp,
        vendorId: log.vendorId
      });
    });
    
    if (user.status === 'Cancelled') {
      const cancellationDate = new Date(user.preferredDate);
      cancellationDate.setDate(cancellationDate.getDate() + 1);
      allEvents.push({ type: 'auto_cancelled', timestamp: cancellationDate.toISOString() });
    }
    
    return allEvents.sort((a,b) => new Date(a.timestamp).getTime() - new Date(b.timestamp).getTime());
  }, [user]);

  if (!user) return null;
  
  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={e => e.stopPropagation()}>
        <div className="modal-header">
          <h2>Activity Logs for {user.name} ({user.userId})</h2>
          <button onClick={onClose} className="close-button">&times;</button>
        </div>
        <div className="modal-body">
          <div className="log-timeline">
            {events.map((event, index) => {
              const vendor = vendors.find(v => v.id === event.vendorId);
              const actionDetails = LOG_ACTIONS[event.type];
              return (
                <div className="log-entry" key={`${event.type}-${index}`}>
                  <div className={`log-icon ${event.type}`}>
                    {actionDetails?.icon}
                  </div>
                  <div className="log-details">
                    <span className="action-text">
                      {actionDetails?.text(vendor?.name)}
                    </span>
                    {event.type === 'assigned_to_vendors' && event.vendors.length > 0 && (
                      <div className="assigned-vendor-list">
                        <div className="assigned-vendor-list-header">Assigned Vendors:</div>
                        <ul>
                          {event.vendors.map(v => <li key={v.id}>{v.name} ({v.location})</li>)}
                        </ul>
                      </div>
                    )}
                    <span className="timestamp">{new Date(event.timestamp).toLocaleString('en-IN', { dateStyle: 'medium', timeStyle: 'short' })}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ViewLogsModal;
