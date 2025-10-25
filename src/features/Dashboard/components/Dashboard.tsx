import React from 'react';
import { FaArrowTrendUp, FaArrowTrendDown } from "react-icons/fa6";
import './Dashboard.css';
// import SalesReport from './SalesReport';
// import ChatBox from './ChatBox';

const Dashboard: React.FC = () => {
  return (
    <main className="dashboard__main">
      <h1 className="main__title">Dashboard</h1>
      <ul className="main__breadcrumbs">
        <li><a href="#">Home</a></li>
        <li className="main__divider">/</li>
        <li><a href="#" className="main__active">Dashboard</a></li>
      </ul>

      <div className="main__info-data">
      {[
        { value: 1500, label: "Traffic", progress: "40%", trend: "up" },
        { value: 234, label: "Sales", progress: "60%", trend: "down" },
        { value: 465, label: "Pageviews", progress: "30%", trend: "up" },
        { value: 235, label: "Visitors", progress: "80%", trend: "up" },
      ].map((card, i) => (
        <div key={i} className="main__card">
          <div className="main__head">
            <div>
              <h2>{card.value}</h2>
              <p>{card.label}</p>
            </div>

            {/* Ícono dinámico según tendencia */}
            {card.trend === "up" ? (
              <FaArrowTrendUp className="icon up" />
            ) : (
              <FaArrowTrendDown className="icon down" />
            )}
          </div>
          <span className="main__progress" data-value={card.progress} style={{ "--value": card.progress } as React.CSSProperties}></span>
          <span className="main__label">{card.progress}</span>
        </div>
      ))}
    </div>

      {/* <div className="data">
        <SalesReport />
        <ChatBox />
      </div> */}
    </main>
  );
};

export default Dashboard;
