import React from 'react';

function WalletGenerator({ onGenerate, isGenerating }) {
  return (
    <div className="wallet-generator">
      <div className="generator-card">
        <h2>Генератор кошельков</h2>
        <p className="description">
          Создавайте новые Ethereum кошельки с полной безопасностью. 
          Каждый кошелек содержит уникальный адрес, приватный ключ и мнемоническую фразу.
        </p>
        
        <div className="security-info">
          <div className="security-item">
            <span className="security-icon">🔒</span>
            <span>Приватные ключи генерируются локально</span>
          </div>
          <div className="security-item">
            <span className="security-icon">🛡️</span>
            <span>Данные не передаются в интернет</span>
          </div>
          <div className="security-item">
            <span className="security-icon">⚡</span>
            <span>Мгновенная генерация</span>
          </div>
        </div>

        <button 
          className={`generate-btn ${isGenerating ? 'generating' : ''}`}
          onClick={onGenerate}
          disabled={isGenerating}
        >
          {isGenerating ? (
            <>
              <span className="spinner"></span>
              Генерация...
            </>
          ) : (
            <>
              <span className="btn-icon">✨</span>
              Создать новый кошелек
            </>
          )}
        </button>
      </div>
    </div>
  );
}

export default WalletGenerator;
