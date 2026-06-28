import React, { useState, useEffect } from "react";
import AdminSidebar from "../../components/admin/AdminSidebar";
import "../../css/Admin.css";

function Settings() {
  const [settings, setSettings] = useState({
    adminName: "",
    adminEmail: "",
    adminPassword: "",
    storeName: "",
    whatsapp: "",
  });

  useEffect(() => {
    const savedSettings =
      JSON.parse(
        localStorage.getItem("mobiworld_settings")
      ) || {
        adminName: "Mobi World Admin",
        adminEmail: "admin@mobiworld.com",
        adminPassword: "admin123",
        storeName: "Mobi World",
        whatsapp: "919999999999",
      };

    setSettings(savedSettings);
  }, []);

  const handleChange = (e) => {
    setSettings({
      ...settings,
      [e.target.name]: e.target.value,
    });
  };

  const saveSettings = (e) => {
    e.preventDefault();

    localStorage.setItem(
      "mobiworld_settings",
      JSON.stringify(settings)
    );

    alert("Settings Updated Successfully");
  };

  const resetSettings = () => {
    localStorage.removeItem("mobiworld_settings");

    alert("Settings Reset Successfully");

    window.location.reload();
  };

  return (
    <section className="admin-panel">
      <AdminSidebar />

      <div className="admin-content">
        <h1>Settings</h1>

        <form
          className="add-product-form"
          onSubmit={saveSettings}
        >
          <input
            type="text"
            name="adminName"
            placeholder="Admin Name"
            value={settings.adminName}
            onChange={handleChange}
          />

          <input
            type="email"
            name="adminEmail"
            placeholder="Admin Email"
            value={settings.adminEmail}
            onChange={handleChange}
          />

          <input
            type="password"
            name="adminPassword"
            placeholder="Admin Password"
            value={settings.adminPassword}
            onChange={handleChange}
          />

          <input
            type="text"
            name="storeName"
            placeholder="Store Name"
            value={settings.storeName}
            onChange={handleChange}
          />

          <input
            type="text"
            name="whatsapp"
            placeholder="WhatsApp Number"
            value={settings.whatsapp}
            onChange={handleChange}
          />

          <button type="submit">
            Save Settings
          </button>

          <button
            type="button"
            className="delete-btn"
            onClick={resetSettings}
          >
            Reset Settings
          </button>
        </form>
      </div>
    </section>
  );
}

export default Settings;