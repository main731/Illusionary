import React from 'react';
import { motion } from 'framer-motion';
import './Dashboard.css';

const Dashboard: React.FC = () => {
  return (
    <motion.div
      className="dashboard"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <div className="dashboard-header">
        <h1>Dashboard</h1>
        <p>Welcome to Illusionary - Next-Generation Roblox Bootstrapper</p>
      </div>

      <div className="dashboard-grid">
        <motion.div
          className="dashboard-card"
          whileHover={{ scale: 1.02, y: -4 }}
          whileTap={{ scale: 0.98 }}
        >
          <div className="card-icon">🚀</div>
          <h3>Quick Launch</h3>
          <p>Launch Roblox with one click</p>
        </motion.div>

        <motion.div
          className="dashboard-card"
          whileHover={{ scale: 1.02, y: -4 }}
          whileTap={{ scale: 0.98 }}
        >
          <div className="card-icon">⚡</div>
          <h3>FastFlags</h3>
          <p>Optimize performance and graphics</p>
        </motion.div>

        <motion.div
          className="dashboard-card"
          whileHover={{ scale: 1.02, y: -4 }}
          whileTap={{ scale: 0.98 }}
        >
          <div className="card-icon">🎨</div>
          <h3>Modifications</h3>
          <p>Customize fonts, cursors, and sounds</p>
        </motion.div>

        <motion.div
          className="dashboard-card"
          whileHover={{ scale: 1.02, y: -4 }}
          whileTap={{ scale: 0.98 }}
        >
          <div className="card-icon">🔌</div>
          <h3>Plugins</h3>
          <p>Extend functionality with plugins</p>
        </motion.div>
      </div>

      <motion.div
        className="dashboard-status"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
      >
        <h2>System Status</h2>
        <div className="status-grid">
          <div className="status-item">
            <span>Roblox Version</span>
            <strong>Checking...</strong>
          </div>
          <div className="status-item">
            <span>Last Launch</span>
            <strong>Never</strong>
          </div>
          <div className="status-item">
            <span>Mods Active</span>
            <strong>0</strong>
          </div>
          <div className="status-item">
            <span>Plugins Loaded</span>
            <strong>0</strong>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default Dashboard;
