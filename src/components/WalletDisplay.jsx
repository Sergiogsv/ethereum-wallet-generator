import React, { useState } from 'react';
import QRCode from 'react-qr-code';

function WalletDisplay({ wallets, onDelete }) {
  const [showPrivateKey, setShowPrivateKey] = useState({});

  const togglePrivateKey = (id) => {
    setShowPrivateKey(prev => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  const saveWallet = async (wallet) => {
    try {
      const result = await window.electronAPI.saveWallet(wallet);
      if (result.success) {
        alert(`Кошелек сохранен в: ${result.filePath}`);
      } else {
        alert(`Ошибка сохранения: ${result.error}`);
      }
    } catch (error) {
      alert('Ошибка при сохранении кошелька: ' + error.message);
    }
  };

  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text);
    // Можно добавить уведомление о копировании
  };

  if (wallets.length === 0) {
    return (
      <div className="wallet-display">
        <div className="empty-state">
          <div className="empty-icon">💼</div>
          <h3>Кошельки не созданы</h3>
          <p>Создайте свой первый Ethereum кошелек, нажав кнопку выше</p>
        </div>
      </div>
    );
  }

  return (
    <div className="wallet-display">
      <h2>Созданные кошельки ({wallets.length})</h2>
      
      <div className="wallets-grid">
        {wallets.map((wallet) => (
          <div key={wallet.id} className="wallet-card">
            <div className="wallet-header">
              <div className="wallet-address">
                <span className="address-label">Адрес:</span>
                <span className="address-value">
                  {wallet.address.slice(0, 6)}...{wallet.address.slice(-4)}
                </span>
                <button 
                  className="copy-btn"
                  onClick={() => copyToClipboard(wallet.address)}
                  title="Копировать адрес"
                >
                  📋
                </button>
              </div>
              <button 
                className="delete-btn"
                onClick={() => onDelete(wallet.id)}
                title="Удалить кошелек"
              >
                🗑️
              </button>
            </div>

            <div className="wallet-qr">
              <QRCode 
                value={wallet.address}
                size={120}
                level="M"
                bgColor="#ffffff"
                fgColor="#000000"
              />
            </div>

            <div className="wallet-actions">
              <button 
                className="action-btn"
                onClick={() => togglePrivateKey(wallet.id)}
              >
                {showPrivateKey[wallet.id] ? 'Скрыть' : 'Показать'} приватный ключ
              </button>
              
              {showPrivateKey[wallet.id] && (
                <div className="private-key-section">
                  <div className="key-display">
                    <span className="key-label">Приватный ключ:</span>
                    <span className="key-value">{wallet.privateKey}</span>
                    <button 
                      className="copy-btn"
                      onClick={() => copyToClipboard(wallet.privateKey)}
                      title="Копировать приватный ключ"
                    >
                      📋
                    </button>
                  </div>
                  
                  {wallet.mnemonic && (
                    <div className="mnemonic-display">
                      <span className="key-label">Мнемоническая фраза:</span>
                      <span className="mnemonic-value">{wallet.mnemonic}</span>
                      <button 
                        className="copy-btn"
                        onClick={() => copyToClipboard(wallet.mnemonic)}
                        title="Копировать мнемоническую фразу"
                      >
                        📋
                      </button>
                    </div>
                  )}
                </div>
              )}

              <button 
                className="action-btn save-btn"
                onClick={() => saveWallet(wallet)}
              >
                💾 Сохранить в файл
              </button>
            </div>

            <div className="wallet-timestamp">
              Создан: {new Date(wallet.timestamp).toLocaleString('ru-RU')}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default WalletDisplay;
