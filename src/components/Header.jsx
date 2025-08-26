import React from 'react';

function Header() {
  const showAbout = () => {
    if (window.electronAPI) {
      window.electronAPI.showAbout();
    }
  };

  return (
    <header className="header">
      <div className="header-content">
        <div className="logo">
          <div className="logo-icon">₿</div>
          <h1>Ethereum Wallet Generator</h1>
        </div>
        <div className="header-info">
          <span className="version">v1.0.0</span>
          <span className="platform">macOS</span>
          <button className="about-btn" onClick={showAbout}>
            ℹ️ О приложении
          </button>
        </div>
      </div>
    </header>
  );
}

export default Header;
