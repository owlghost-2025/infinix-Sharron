import React from 'react';
import './DeviceShowcase.css';

function DeviceShowcase() {
    const devices = [
    {
    id: 1,
    name: 'MAGPOWER 5',
    type: 'Power Bank',
    icon: '🔋'
    },
    {
    id: 2,
    name: 'Note 50 Pro',
    type: 'Smartphone',
    icon: '📱'
    },
    {
    id: 3,
    name: 'Buds 3',
    type: 'Earbuds',
    icon: '🎧'
    },
    {
    id: 4,
    name: 'XPad',
    type: 'Tablet',
    icon: '📲'
    },
    {
    id: 5,
    name: 'XBook 12',
    type: 'Laptop',
    icon: '💻'
    },
    {
    id: 6,
    name: 'Watch 5',
    type: 'Smartwatch',
    icon: '⌚'
    },
    {
      id: 7,
      name: 'Cable Pro',
      type: 'Accessories',
      icon: '🔌'
    },
    {
      id: 8,
      name: 'Case Ultra',
      type: 'Accessories',
      icon: '📦'
    },
    {
      id: 9,
      name: 'Speaker X',
      type: 'Audio',
      icon: '🔊'
    },
    {
      id: 10,
      name: 'Charger 65W',
      type: 'Charger',
      icon: '⚡'
    },
    {
      id: 11,
      name: 'Hub Type-C',
      type: 'Accessories',
      icon: '🔗'
    },
    {
      id: 12,
      name: 'Screen Pro',
      type: 'Monitor',
      icon: '🖥️'
    }
  ];

  return (
    <section className="device-showcase-section">
      <div className="showcase-container">
        <h2 className="showcase-title">Produk Infinix Lainnya</h2>
        <p className="showcase-subtitle">Jelajahi seluruh rangkaian produk inovatif kami</p>
        
        <div className="devices-grid">
          {devices.map((device) => (
            <div key={device.id} className="device-card">
              <div className="device-image">
                <div className="device-icon">{device.icon}</div>
              </div>
              <h3 className="device-name">{device.name}</h3>
              <p className="device-type">{device.type}</p>
              <button className="device-btn">Lihat Detail</button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default DeviceShowcase;
