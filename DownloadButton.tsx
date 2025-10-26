import React from 'react';
import type { User } from './redux/slices/userSlice';

interface Props {
  users: User[];
}

const DownloadCSVButton: React.FC<Props> = ({ users }) => {
  const handleDownload = () => {
    if (!users || users.length === 0) {
      alert('No users to export');
      return;
    }

    const headers = ['Name', 'Email', 'Phone'];
    const rows = users.map((u) => [u.name, u.email, u.phone]);

    const csvContent =
      'data:text/csv;charset=utf-8,' +
      [headers, ...rows].map((e) => e.join(',')).join('\n');

    const link = document.createElement('a');
    link.href = encodeURI(csvContent);
    link.download = 'users.csv';
    link.click();
  };

  return (
    <button
      onClick={handleDownload}
      style={{
        marginBottom: '10px',
        padding: '8px 14px',
        cursor: 'pointer',
        background: '#1976d2',
        color: '#fff',
        border: 'none',
        borderRadius: '5px',
      }}
    >
      Download CSV
    </button>
  );
};

export default DownloadCSVButton;
