exports.mapSeverity = (impact) => {
  const levels = {
    critical: 'High',
    serious: 'Medium',
    moderate: 'Low',
    minor: 'Info',
  };
  return levels[impact] || 'Unknown';
};