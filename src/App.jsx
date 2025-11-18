// src/App.jsx
import Header from "./components/Header";
import Sidebar from "./components/Sidebar";          
import PersonList from "./components/PersonList";
import AddForm from "./components/AddForm";
import { useState, useEffect } from "react";
import PurchaseList from "./pages/PurchaseList";   // ✅ เพิ่มเข้ามา
import "./App.css";

function App() {
  const [theme, setTheme] = useState(localStorage.getItem("mode") || "light");
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [active, setActive] = useState("purchase");  

  useEffect(() => {
    localStorage.setItem("mode", theme);
  }, [theme]);

  return (
    <div className={theme}>
      <div className="App">

        <Header
          title="บริษัท เคไอที23 จำกัด"
          theme={theme}
          setTheme={setTheme}
          toggleSidebar={() => setIsSidebarOpen((s) => !s)}
        />

        <Sidebar
          isOpen={isSidebarOpen}
          activeKey={active}
          onNavigate={setActive}
          onToggle={() => setIsSidebarOpen((s) => !s)}
        />

        <main
          className={`main ${active === "purchase" ? "full-bleed" : ""}`}
          style={{
            marginLeft: isSidebarOpen ? 236 : 72,
            transition: "margin-left 160ms ease",
            padding: 16,
          }}
        >
          {active === "purchase" && <PurchaseList />}

        </main>
      </div>
    </div>
  );
}

export default App;

