import React, { useState } from 'react';
import Header from './components/Header';
import WalletGenerator from './components/WalletGenerator';
import WalletDisplay from './components/WalletDisplay';
import './styles/App.css';

function App() {
  const [wallets, setWallets] = useState([]);
  const [isGenerating, setIsGenerating] = useState(false);

  const generateWallet = async () => {
    setIsGenerating(true);
    try {
      // Импортируем ethers динамически
      const { ethers } = await import('ethers');
      
      // Генерируем новый кошелек
      const wallet = ethers.Wallet.createRandom();
      
      const walletData = {
        id: Date.now(),
        address: wallet.address,
        privateKey: wallet.privateKey,
        mnemonic: wallet.mnemonic?.phrase || '',
        timestamp: new Date().toISOString()
      };

      setWallets(prev => [walletData, ...prev]);
    } catch (error) {
      console.error('Ошибка генерации кошелька:', error);
      alert('Ошибка при генерации кошелька: ' + error.message);
    } finally {
      setIsGenerating(false);
    }
  };

  const deleteWallet = (id) => {
    setWallets(prev => prev.filter(wallet => wallet.id !== id));
  };

  return (
    <div className="app">
      <Header />
      <div className="main-content">
        <WalletGenerator 
          onGenerate={generateWallet} 
          isGenerating={isGenerating} 
        />
        <WalletDisplay 
          wallets={wallets} 
          onDelete={deleteWallet} 
        />
      </div>
    </div>
  );
}

export default App;
