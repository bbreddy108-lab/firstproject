import React, { useState } from "react";
import "./styles.css";

function App() {
  const [selected, setSelected] = useState(false);
  const [activeTab, setActiveTab] = useState("Details");
  const [showMoreClicked, setShowMoreClicked] = useState(false);

  const handleClick = () => {
    setSelected(true);
    setShowMoreClicked(true);
  };

  return (
    <div className="app-container">

      <div className="sidebar">
        <input type="text" placeholder=" Search" className="search-box" />

        <div className="card" onClick={handleClick}>

          <div className="card-header">
            <img src="./images/logo2.png" />
            <span className="title">New Project-1752577539</span>
          </div>

          <p className="desc">A project created by default as a result of your account creation.</p>

           <button className={`show-more ${showMoreClicked ? 'visited' : ''}`}> Show More <span>&#9654;</span> </button>
        </div>

      </div>

      {selected && (
        <div className="display-panel">

          <div className="header">
              <div className="header-right"> 
                <img src="./images/logo2.png"  />
                 <span className="title">New Project-1752577539</span>
              </div>
             <button className="close" onClick={() => { setSelected(false); setShowMoreClicked(false); }}>x</button>
          </div>

          <div className="tabs">
            <button className={activeTab === "Details"} onClick={() => setActiveTab("Details")}>Details</button>
            <button className={activeTab === "Credentials" } onClick={() => setActiveTab("Credentials")}>Credentials</button>
            <button className={activeTab === "Allocations"} onClick={() => setActiveTab("Allocations")}>Allocations</button>
            <button className={activeTab === "Timeline Reports"} onClick={() => setActiveTab("Timeline Reports")}>Timeline Reports</button>
          </div>

          {activeTab === "Details" && (
            <div className="details-body">
              <p><strong>Description :</strong> A project created by default as a result of your account creation.</p>
              <p><strong>Billing :</strong> FreePlan</p>
              <p><strong>Project Type:</strong> Free</p>
              <p><strong>Transaction Management Strategy:</strong> API Based</p>
              <p><strong>Device Fingerprint Discovery Limit:</strong> 0</p>
              <p><strong>Estimated Daily Usage:</strong> None</p>
              <p><strong>Estimated QPS:</strong> None</p>
            </div>
          )}

          {activeTab === "Credentials" && (
            <div className="credentials-body">
              <p><strong>Credentials Body:</strong> This is the credentials section.</p>
            </div>
          )}

          {activeTab === "Allocations" && (
            <div className="allocations-body">
              <p><strong>Allocations Body:</strong> This is the allocations section.</p>
            </div>
          )}

          {activeTab === "Timeline Reports" && (
            <div className="timelinereports-body">
              <p><strong>Timeline Reports Body:</strong> This is the timeline reports section.</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default App;
