import React, { useState } from 'react';
import Sidebar from '../components/Sidebar';
import Navbar from '../components/Navbar';
import Dashboard from '../components/Dashboard';
import './DashboardView.css';

// import '../styles/style_dashboard.css';

const DashboardView: React.FC = () => {
  const [collapsed] = useState(false);
  return (
    <div className="dashboard-view">
      <Sidebar collapsed={collapsed} />
      <section id="section__content">
        <Navbar />
        <Dashboard />
      </section>
    </div>
  );
};

export default DashboardView;
