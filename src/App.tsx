import { useState } from 'react';
import { ProjectProvider } from './context/ProjectContext';
import AppLayout from './components/layout/AppLayout';
import Dashboard from './components/dashboard/Dashboard';
import SecretSharing from './components/modules/SecretSharing';
import Encryption from './components/modules/Encryption';
import DeceptionServer from './components/modules/DeceptionServer';
import Reconstruction from './components/modules/Reconstruction';
import SecureRetrieval from './components/modules/SecureRetrieval';
import Logs from './components/modules/Logs';

export default function App() {
  const [activeTab, setActiveTab] = useState('dashboard');

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <Dashboard />;
      case 'shares':
        return <SecretSharing />;
      case 'encryption':
        return <Encryption />;
      case 'deception':
        return <DeceptionServer />;
      case 'reconstruction':
        return <Reconstruction />;
      case 'retrieval':
        return <SecureRetrieval />;
      case 'logs':
        return <Logs />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <ProjectProvider>
      <AppLayout activeTab={activeTab} setActiveTab={setActiveTab}>
        {renderContent()}
      </AppLayout>
    </ProjectProvider>
  );
}
