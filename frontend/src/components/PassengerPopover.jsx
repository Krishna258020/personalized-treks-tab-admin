import React from 'react';

const PassengerPopover = ({ passengers }) => {
  return (
    <div className="passenger-popover">
      <div className="popover-header">Passenger Details</div>
      <ul>
        {passengers.map((p, index) => (
          <li key={index}>
            <strong>{p.name}</strong> ({p.age}, {p.gender})
          </li>
        ))}
      </ul>
    </div>
  );
};

export default PassengerPopover;
