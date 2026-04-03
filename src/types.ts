export interface Share {
  id: string;
  xi: number;
  fxi: number;
  dfxi: number; // derivative for Birkhoff
  status: 'valid' | 'fake';
  timestamp: string;
}

export interface LogEntry {
  id: string;
  action: string;
  module: string;
  status: 'success' | 'failure' | 'warning';
  details: string;
  timestamp: string;
}

export interface PatientRecord {
  id: string;
  name: string;
  age: number;
  diagnosis: string;
  treatment: string;
  lastVisit: string;
}

export interface CryptoState {
  secret: string;
  k: number;
  n: number;
  polynomial: string;
  shares: Share[];
  encryptedData: string;
  aesKey: string;
  isKeyVisible: boolean;
}
