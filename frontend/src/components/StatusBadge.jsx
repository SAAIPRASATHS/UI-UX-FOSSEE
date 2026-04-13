import React from 'react';

const StatusBadge = ({ status }) => {
  const config = {
    pending: { label: 'Pending', className: 'badge--pending' },
    accepted: { label: 'Accepted', className: 'badge--accepted' },
    rejected: { label: 'Rejected', className: 'badge--rejected' },
  };

  const current = config[status?.toLowerCase()] || {
    label: status || 'Unknown',
    className: 'badge--default',
  };

  return (
    <span className={`badge ${current.className}`}>
      {current.label}
    </span>
  );
};

export default StatusBadge;
