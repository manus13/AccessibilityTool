import React, { useState } from 'react';

const ScanForm = ({ onScan }) => {
  const [url, setUrl] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (url) onScan(url);
  };

  return (
    <form onSubmit={handleSubmit} style={{ marginBottom: '20px' }}>
      <input
        type="text"
        value={url}
        onChange={(e) => setUrl(e.target.value)}
        placeholder="Enter URL (e.g. http://localhost:8080/page.html)"
        style={{ width: '70%', padding: '10px' }}
      />
      <button type="submit" style={{ padding: '10px 20px' }}>Scan</button>
    </form>
  );
};

export default ScanForm;
