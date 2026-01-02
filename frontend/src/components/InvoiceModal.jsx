import React from 'react';
import './InvoiceModal.css';

const InvoiceModal = ({ invoiceUrl, onClose }) => {
  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="invoice-modal-content" onClick={e => e.stopPropagation()}>
        <div className="modal-header">
          <h2>View Invoice</h2>
          <button onClick={onClose} className="close-button">&times;</button>
        </div>
        <div className="modal-body">
          <img src={invoiceUrl} alt="Trek Invoice" className="invoice-image" />
        </div>
      </div>
    </div>
  );
};

export default InvoiceModal;
