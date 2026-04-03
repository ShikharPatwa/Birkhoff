import React, { createContext, useContext, useState, useEffect } from 'react';
import { CryptoState, Share } from '../types';

interface ProjectContextType {
  state: CryptoState;
  setState: React.Dispatch<React.SetStateAction<CryptoState>>;
  saveProject: () => Promise<void>;
  isSaving: boolean;
  lastSaved: string | null;
}

const initialState: CryptoState = {
  secret: '42',
  k: 3,
  n: 5,
  polynomial: '',
  shares: [],
  encryptedData: '',
  aesKey: '',
  isKeyVisible: false,
};

const ProjectContext = createContext<ProjectContextType | undefined>(undefined);

export function ProjectProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<CryptoState>(initialState);
  const [isSaving, setIsSaving] = useState(false);
  const [lastSaved, setLastSaved] = useState<string | null>(null);

  // Load initial state from backend or localStorage
  useEffect(() => {
    const loadData = async () => {
      try {
        const response = await fetch('/api/load');
        if (response.ok) {
          const data = await response.json();
          setState(data);
          setLastSaved('Loaded from server');
        } else {
          const saved = localStorage.getItem('secure_health_project');
          if (saved) {
            setState(JSON.parse(saved));
            setLastSaved('Loaded from local storage');
          }
        }
      } catch (e) {
        const saved = localStorage.getItem('secure_health_project');
        if (saved) {
          setState(JSON.parse(saved));
          setLastSaved('Loaded from local storage');
        }
      }
    };
    loadData();
  }, []);

  const saveProject = async () => {
    setIsSaving(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    localStorage.setItem('secure_health_project', JSON.stringify(state));
    
    // Also try to save to backend if available
    try {
      await fetch('/api/save', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(state),
      });
    } catch (e) {
      console.warn('Backend save failed, using local storage only');
    }

    setLastSaved(new Date().toLocaleTimeString());
    setIsSaving(false);
  };

  return (
    <ProjectContext.Provider value={{ state, setState, saveProject, isSaving, lastSaved }}>
      {children}
    </ProjectContext.Provider>
  );
}

export function useProject() {
  const context = useContext(ProjectContext);
  if (context === undefined) {
    throw new Error('useProject must be used within a ProjectProvider');
  }
  return context;
}
