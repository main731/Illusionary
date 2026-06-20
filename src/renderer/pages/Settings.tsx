import React from 'react';
import { motion } from 'framer-motion';
import './Settings.css';

const Settings: React.FC = () => {
  return (
    <motion.div
      className="settings"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <div className="page-header">
        <h1>Settings</h1>
        <p>Configure Illusionary and system preferences</p>
      </div>

      <div className="placeholder-card">
        <p>Settings Panel - Coming Soon</p>
        <p>Customize application behavior, appearance, and advanced options</p>
      </div>
    </motion.div>
  );
};

export default Settings;
