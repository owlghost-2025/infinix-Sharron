import React, { useState } from 'react';
import './MagPower5.css';
import DeviceShowcase from './DeviceShowcase';

function MagPower5() {
  const [activeTab, setActiveTab] = useState('overview');

  return (
    <div className="magpower-container">
      {/* Header */}
      <header className="magpower-header">
        <div className="header-content">
          <h1>MAGPOWER 5</h1>
          <nav className="header-nav">
            <button 
              className={`nav-tab ${activeTab === 'overview' ? 'active' : ''}`}
              onClick={() => setActiveTab('overview')}
            >
              Gambaran
            </button>
            <button 
              className={`nav-tab ${activeTab === 'specs' ? 'active' : ''}`}
              onClick={() => setActiveTab('specs')}
            >
              Spesifikasi
            </button>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-content">
          <div className="hero-text">
            <h2>Wireless MagPower</h2>
            <p className="hero-subtitle">20W Max Wireless Charge</p>
            <p className="hero-description">
              Masa depan pengisian daya nirkabel dengan gaya mutakhir, ultra tipis dan dibuat dari paduan aluminium bermutu tinggi yang dibuat khusus.
            </p>
            <button className="buy-btn">Beli Sekarang</button>
          </div>
          <div className="hero-image">
            <img src="/images/magpower5-hero.svg" alt="MAGPOWER 5" className="product-hero-image" />
          </div>
        </div>
      </section>

      {/* Key Features */}
      <section className="features-section">
        <div className="features-grid">
          <div className="feature-card">
            <div className="feature-icon">🎨</div>
            <h3>1cm Premium Aluminum Alloy Design</h3>
            <p>Desain ergonomis portabel sempurna di genggaman</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">⚡</div>
            <h3>Dual Wired & Wireless Charging</h3>
            <p>Nikmati kebebasan pengisian daya mode ganda</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">🔋</div>
            <h3>5000mAh Capacity</h3>
            <p>Daya tahan yang luar biasa untuk perjalanan</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">🛡️</div>
            <h3>Safe & Secure Certification</h3>
            <p>Overvoltage, Electrostatic & Short-circuit Protection</p>
          </div>
        </div>
      </section>

      {/* Main Features Section */}
      <section className="main-features">
        {/* Ultra Slim & Design */}
        <div className="feature-block">
          <div className="feature-block-content">
            <h3>Ultra Slim Crafted from Aluminum Alloy</h3>
            <p>Bahan ringan menawarkan kekuatan yang sangat tinggi dan tahan lama. Desain ergonomis portabel sempurna di genggaman.</p>
          </div>
          <div className="feature-block-image">
            <img src="/images/specs-design.svg" alt="Ultra Slim Design" className="feature-image" />
          </div>
        </div>

        {/* Charge Cycles */}
        <div className="feature-block reverse">
          <div className="feature-block-image">
            <img src="/images/phone-charging.svg" alt="Charge Cycles" className="feature-image" />
          </div>
          <div className="feature-block-content">
            <h3>Daya Tahan Siklus Pengecasan yang Revolusioner</h3>
            <p>600+Times Charge Cycles - Bank daya magnetis nirkabel 5000mAh pertama di dunia yang mencapai 600+ siklus pengisian daya, semuanya dalam desain yang ringkas.</p>
          </div>
        </div>

        {/* Wireless Charge */}
        <div className="feature-block">
          <div className="feature-block-content">
            <h3>Pengisian Tanpa Kabel Lebih Cepat</h3>
            <p>Wireless Charge Max 20W dengan teknologi pengisian daya yang terus ditingkatkan untuk performa optimal.</p>
            <div className="charging-comparison">
              <div className="comparison-item">
                <span className="device-name">Note50 Pro+ 5G</span>
                <span className="charging-time">1h 35min</span>
              </div>
              <div className="comparison-item">
                <span className="device-name">Other Phone*</span>
                <span className="charging-time">2h 9min</span>
              </div>
              <p className="comparison-note">*Data based on internal lab testing.</p>
            </div>
          </div>
          <div className="feature-block-image">
            <img src="/images/phone-charging.svg" alt="Wireless Charging" className="feature-image" />
          </div>
        </div>

        {/* AI Power Management */}
        <div className="feature-block reverse">
          <div className="feature-block-image">
            <img src="/images/specs-design.svg" alt="AI Power Management" className="feature-image" />
          </div>
          <div className="feature-block-content">
            <h3>AI Charging Power Management</h3>
            <p>Teknologi daya nirkabel AI milik Infinix menghadirkan efisiensi lebih tinggi melalui modul aluminium konduktif tinggi yang memastikan pengisian cepat yang konsisten dan manajemen panas yang unggul.</p>
          </div>
        </div>

        {/* Dual Mode */}
        <div className="feature-block">
          <div className="feature-block-content">
            <h3>Dual Mode untuk Wireless & Cable</h3>
            <p>Wireless Cable Mode Ganda untuk Pengisian Kabel dan Tanpa Kabel. Nikmati kebebasan pengisian daya mode ganda, nyalakan perangkat secara nirkabel atau dengan kabel.</p>
          </div>
          <div className="feature-block-image">
            <img src="/images/phone-charging.svg" alt="Dual Mode Charging" className="feature-image" />
          </div>
        </div>

        {/* Safety */}
        <div className="feature-block reverse">
          <div className="feature-block-image">
            <img src="/images/safety-certification.svg" alt="Safety Certification" className="feature-image" />
          </div>
          <div className="feature-block-content">
            <h3>Keamanan Tingkat Tinggi</h3>
            <div className="safety-items">
              <div className="safety-item">
                <span>✓</span> Perlindungan Tegangan Lebih
              </div>
              <div className="safety-item">
                <span>✓</span> Perlindungan Elektrostatis
              </div>
              <div className="safety-item">
                <span>✓</span> Perlindungan Sirkuit Pendek
              </div>
              <div className="safety-item">
                <span>✓</span> Perlindungan Suhu
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Specifications Section */}
      <section className="specs-section">
        <h2>Spesifikasi Teknis</h2>
        <div className="specs-grid">
          <div className="spec-item">
            <h4>Wireless Maximum Power</h4>
            <p className="spec-value">20W</p>
          </div>
          <div className="spec-item">
            <h4>Type-C Input</h4>
            <p className="spec-value">15W</p>
          </div>
          <div className="spec-item">
            <h4>Type-C Output</h4>
            <p className="spec-value">12V</p>
          </div>
          <div className="spec-item">
            <h4>Cell Capacity</h4>
            <p className="spec-value">5000mAh</p>
          </div>
          <div className="spec-item">
            <h4>Charge Cycles</h4>
            <p className="spec-value">600+</p>
          </div>
          <div className="spec-item">
            <h4>Colour</h4>
            <p className="spec-value">Titanium Grey</p>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="benefits-section">
        <div className="benefit-item">
          <h3>🌍 Kompatibilitas Universal</h3>
          <p>Satu powerbank untuk semua perangkat pengisi daya nirkabel Anda—isi daya semuanya dengan mudah.</p>
        </div>
        <div className="benefit-item">
          <h3>📱 Terintegrasi dengan Mulus</h3>
          <p>Ikon khusus di status bar mobile menunjukkan tingkat baterai MagPower 5, yang tetap mengontrol daya Anda.</p>
        </div>
        <div className="benefit-item">
          <h3>✈️ Nyalakan di Mana Saja</h3>
          <p>Baik saat dalam penerbangan, bersantai di sofa, atau saat bermain game, bank daya nirkabel magnetik menjaga perangkat Anda tetap terisi daya dan siap digunakan.</p>
        </div>
      </section>

      {/* CTA Button */}
      <section className="cta-section">
        <button className="cta-button">Beli MAGPOWER 5 Sekarang</button>
      </section>

      {/* Device Showcase */}
      <DeviceShowcase />

      {/* Footer */}
      <footer className="magpower-footer">
        <p>&copy; 2026 Infinix. All rights reserved.</p>
        <div className="footer-links">
          <a href="#privacy">Kebijakan Privasi</a>
          <a href="#terms">Syarat Pengguna</a>
          <a href="#contact">Hubungi Kami</a>
        </div>
      </footer>
    </div>
  );
}

export default MagPower5;
