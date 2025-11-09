import React, { useState } from 'react';
import ScanForm from '../components/ScanForm';
import ViolationTable from '../components/ViolationTable';
import { scanUrl } from '../services/api';

const Home = () => {
  const [violations, setViolations] = useState([]);
  const [loading, setLoading] = useState(false);

  const handleScan = async (url) => {
    setLoading(true);
    const data = await scanUrl(url);
    setViolations(data);
    setLoading(false);
  };

  return (
    <div style={{ padding: '2rem' }}>
      <h1>WCAG 2.2 Accessibility Scanner</h1>
      <ScanForm onScan={handleScan} />
      {loading ? <p>Scanning...</p> : <ViolationTable violations={violations} />}
    </div>
  );
};

export default Home;
