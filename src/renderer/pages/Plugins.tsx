import React from 'react';
import { motion } from 'framer-motion';
import './Plugins.css';

const Plugins: React.FC = () => {
  return (
    <motion.div
      className="plugins"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <div className="page-header">
        <h1>Plugins</h1>
        <p>Extend functionality with plugins and extensions</p>
      </div>

      <div className="placeholder-card">
        <p>Plugins Manager - Coming Soon</p>
        <p>Install, manage, and develop plugins to extend Illusionary</p>
      </div>
    </motion.div>
  );
};

export default Plugins;
