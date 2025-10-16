import React, { useState } from 'react';
import '@/styles/EngagementsCard.css';



const EngagementCard = ({ title, desc, icon }) => (
  <div className="engagement-card-container">
    <div className="engagement-card-left">
      <h2>{title}</h2>
      <p>{desc}</p>
    </div>
    <div className="engagement-card-right">
      <img src={icon} alt="" />
    </div>
  </div>
);

export default EngagementCard;