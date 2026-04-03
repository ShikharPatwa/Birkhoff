import { Share } from '../types';

// Mock Birkhoff Interpolation Logic
export const generateMockShares = (secret: string, k: number, n: number): { polynomial: string, shares: Share[] } => {
  const coeffs = [parseInt(secret) || 42, ...Array(k - 1).fill(0).map(() => Math.floor(Math.random() * 100))];
  
  const polyStr = coeffs
    .map((c, i) => `${c}${i === 0 ? '' : i === 1 ? 'x' : `x^${i}`}`)
    .join(' + ');

  const shares: Share[] = [];
  for (let i = 1; i <= n; i++) {
    const xi = i;
    // f(x) = sum(ci * x^i)
    const fxi = coeffs.reduce((acc, c, idx) => acc + c * Math.pow(xi, idx), 0);
    // f'(x) = sum(i * ci * x^(i-1))
    const dfxi = coeffs.reduce((acc, c, idx) => acc + (idx * c * Math.pow(xi, Math.max(0, idx - 1))), 0);
    
    const isValid = Math.random() > 0.2; // 80% valid
    
    shares.push({
      id: `SH-${Math.random().toString(36).substr(2, 5).toUpperCase()}`,
      xi,
      fxi: isValid ? fxi : fxi + Math.floor(Math.random() * 50) + 1,
      dfxi: isValid ? dfxi : dfxi + Math.floor(Math.random() * 50) + 1,
      status: isValid ? 'valid' : 'fake',
      timestamp: new Date().toISOString(),
    });
  }

  return { polynomial: polyStr, shares };
};

// Mock AES Encryption
export const mockEncrypt = (data: string): { ciphertext: string, key: string } => {
  const key = Math.random().toString(36).substring(2, 18).toUpperCase();
  const ciphertext = btoa(data).split('').reverse().join(''); // Simple mock "encryption"
  return { ciphertext, key };
};

export const mockDecrypt = (ciphertext: string, key: string): string => {
  try {
    return atob(ciphertext.split('').reverse().join(''));
  } catch {
    return "DECRYPTION_ERROR: Invalid Key or Corrupted Data";
  }
};
