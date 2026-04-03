import { useState } from 'react';
import { 
  Lock, 
  Unlock, 
  Eye, 
  EyeOff, 
  ShieldCheck, 
  FileJson, 
  Copy, 
  CheckCircle2,
  Database,
  RefreshCcw
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { mockEncrypt } from '@/src/lib/crypto-utils';
import { useProject } from '@/src/context/ProjectContext';

export default function Encryption() {
  const { state, setState } = useProject();
  const [data, setData] = useState('{"patientId": "P-1024", "diagnosis": "Hypertension", "medication": "Lisinopril"}');
  const [isEncrypting, setIsEncrypting] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleEncrypt = () => {
    setIsEncrypting(true);
    setTimeout(() => {
      const result = mockEncrypt(data);
      setState(prev => ({
        ...prev,
        encryptedData: result.ciphertext,
        aesKey: result.key
      }));
      setIsEncrypting(false);
    }, 1000);
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-bold tracking-tight text-white">AES Encryption</h1>
        <p className="text-slate-400 max-w-2xl">
          Secure your sensitive health data using Advanced Encryption Standard (AES). 
          The generated key will be split using Birkhoff interpolation for secure retrieval.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Input Section */}
        <Card className="bg-slate-900/40 border-slate-800/50 backdrop-blur-sm">
          <CardHeader>
            <CardTitle className="text-lg font-bold flex items-center gap-2">
              <FileJson className="h-5 w-5 text-blue-400" />
              Health Data (JSON)
            </CardTitle>
            <CardDescription>Enter the data you wish to encrypt</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <textarea
              value={data}
              onChange={(e) => setData(e.target.value)}
              className="w-full h-48 bg-slate-950 border border-slate-800 rounded-xl p-4 font-mono text-sm text-blue-300 focus:border-blue-500/50 outline-none transition-colors"
              placeholder='{"patientId": "...", ...}'
            />
            <Button 
              onClick={handleEncrypt} 
              disabled={isEncrypting || !data}
              className="w-full bg-indigo-600 hover:bg-indigo-500 text-white font-bold h-11 rounded-xl shadow-[0_0_20px_rgba(79,70,229,0.2)]"
            >
              {isEncrypting ? (
                <span className="flex items-center gap-2">
                  <RefreshCcw className="h-4 w-4 animate-spin" />
                  Encrypting...
                </span>
              ) : (
                <span className="flex items-center gap-2">
                  <Lock className="h-4 w-4" />
                  Encrypt Data
                </span>
              )}
            </Button>
          </CardContent>
        </Card>

        {/* Output Section */}
        <Card className="bg-slate-900/40 border-slate-800/50 backdrop-blur-sm">
          <CardHeader>
            <CardTitle className="text-lg font-bold flex items-center gap-2">
              <ShieldCheck className="h-5 w-5 text-emerald-400" />
              Encryption Output
            </CardTitle>
            <CardDescription>Secure ciphertext and AES key</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <label className="text-sm font-medium text-slate-400">Ciphertext</label>
                <Badge variant="outline" className="bg-emerald-500/10 text-emerald-400 border-emerald-500/20">
                  AES-256-GCM
                </Badge>
              </div>
              <div className="relative group">
                <div className="w-full h-24 bg-slate-950 border border-slate-800 rounded-xl p-4 font-mono text-xs text-slate-400 break-all overflow-y-auto">
                  {state.encryptedData || 'No data encrypted yet...'}
                </div>
                {state.encryptedData && (
                  <Button 
                    variant="ghost" 
                    size="icon" 
                    className="absolute top-2 right-2 h-8 w-8 text-slate-500 hover:text-white"
                    onClick={() => copyToClipboard(state.encryptedData)}
                  >
                    {copied ? <CheckCircle2 className="h-4 w-4 text-emerald-500" /> : <Copy className="h-4 w-4" />}
                  </Button>
                )}
              </div>
            </div>

            <Separator className="bg-slate-800/50" />

            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <label className="text-sm font-medium text-slate-400">AES Key</label>
                <Button 
                  variant="ghost" 
                  size="sm" 
                  className="h-7 text-xs text-slate-500 hover:text-white"
                  onClick={() => setState(prev => ({ ...prev, isKeyVisible: !prev.isKeyVisible }))}
                >
                  {state.isKeyVisible ? <EyeOff className="h-3 w-3 mr-1" /> : <Eye className="h-3 w-3 mr-1" />}
                  {state.isKeyVisible ? 'Hide' : 'Show'}
                </Button>
              </div>
              <div className="flex items-center gap-2">
                <div className="flex-1 h-11 bg-slate-950 border border-slate-800 rounded-xl px-4 flex items-center font-mono text-blue-400 tracking-widest">
                  {state.aesKey ? (state.isKeyVisible ? state.aesKey : '••••••••••••••••') : '----------------'}
                </div>
                <Button 
                  variant="outline" 
                  size="icon" 
                  className="h-11 w-11 border-slate-800 bg-slate-950 hover:bg-slate-900"
                  onClick={() => copyToClipboard(state.aesKey)}
                  disabled={!state.aesKey}
                >
                  <Copy className="h-4 w-4 text-slate-500" />
                </Button>
              </div>
            </div>

            <AnimatePresence>
              {state.aesKey && (
                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="p-4 rounded-xl bg-indigo-500/5 border border-indigo-500/10 flex items-center gap-3"
                >
                  <div className="h-10 w-10 rounded-full bg-indigo-500/10 flex items-center justify-center">
                    <Database className="h-5 w-5 text-indigo-400" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-indigo-300">Key Ready for Sharing</p>
                    <p className="text-xs text-slate-500">Proceed to Secret Sharing module to distribute this key.</p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
