// src/components/Sidebar.jsx
import React from "react";
import "./Sidebar.css";
import { MdMenu, MdReceiptLong, MdShoppingCart, MdInventory2, MdPeopleAlt,
  MdStorefront, MdBusiness, MdLayers, MdSettings, MdInfo, MdFeedback, MdApps } from "react-icons/md";

function Sidebar({ isOpen = true, activeKey = "purchase", onNavigate = () => {}, onToggle = () => {} }) {
  const menuItems = [
    { key: "purchase", label: "Purchase", icon: MdShoppingCart },
    { key: "invoices", label: "Invoices", icon: MdReceiptLong },
    { key: "transaction-entry", label: "Transaction Entry", icon: MdInventory2 },
    { key: "products", label: "Products", icon: MdInventory2 },
    { key: "customers", label: "Customers", icon: MdPeopleAlt },
    { key: "vendors", label: "Vendors", icon: MdStorefront },
    { key: "company-profile", label: "Company Profile", icon: MdBusiness },
    { key: "platforms", label: "Platforms", icon: MdLayers },
    { key: "settings", label: "Settings", icon: MdSettings },
    { key: "about", label: "About", icon: MdInfo },
    { key: "feedback", label: "Feedback", icon: MdFeedback },
    { key: "app-gallery", label: "App Gallery", icon: MdApps },
  ];

  return (
    <aside className={`sidebar ${isOpen ? "open" : "closed"}`}>
      <div className="sidebar-spacer" />

      {/* ======= MAIN (มีปุ่ม hamburger อยู่ข้างหน้า) ======= */}
      <div className="sidebar-group">
        <div className="sidebar-section-row">
            <div className="sidebar-item sb-toggle-item" onClick={onToggle}>
            <MdMenu className="sidebar-icon" size={20} />
            {isOpen && (<span className="sidebar-label">Menu</span>)
            }
        </div>
        </div>

        {menuItems.slice(0, 7).map(({ key, label, icon: Icon }) => (
          <div
            key={key}
            className={`sidebar-item ${activeKey === key ? "active" : ""}`}
            onClick={() => onNavigate(key)}
          >
            <Icon className="sidebar-icon" size={22} />
            {isOpen && <span className="sidebar-label">{label}</span>}
          </div>
        ))}
      </div>

      {/* ======= GENERAL ======= */}
      <div className="sidebar-group">
        <div className="sidebar-section-row muted">
          <span className="sidebar-section-title-text">GENERAL</span>
        </div>

        {menuItems.slice(7).map(({ key, label, icon: Icon }) => (
          <div
            key={key}
            className={`sidebar-item ${activeKey === key ? "active" : ""}`}
            onClick={() => onNavigate(key)}
          >
            <Icon className="sidebar-icon" size={22} />
            {isOpen && <span className="sidebar-label">{label}</span>}
          </div>
        ))}
      </div>
    </aside>
  );
}

export default Sidebar;
