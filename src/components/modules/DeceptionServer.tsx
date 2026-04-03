import { useState, useEffect } from 'react';
import { 
  Shield, 
  ShieldAlert, 
  ShieldCheck, 
  Search, 
  Filter, 
  ArrowRight, 
  CheckCircle2, 
  XCircle,
  Loader2,
  Database,
  Server
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ScrollArea } from '@/components/ui/scroll-area';

interface IncomingShare {
  id: string;
  source: string;
  isValid: boolean;
  data: string;
  status: 'pending' | 'processing' | 'valid' | 'fake';
}

const initialShares: IncomingShare[] = [
  { id: 'S1', source: 'Node-01', isValid: true, data: 'f(1)=142, f\'(1)=24', status: 'pending' },
  { id: 'S2', source: 'Node-02', isValid: false, data: 'f(2)=999, f\'(2)=0', status: 'pending' },
  { id: 'S3', source: 'Node-03', isValid: true, data: 'f(3)=312, f\'(3)=56', status: 'pending' },
  { id: 'S4', source: 'Node-04', isValid: false, data: 'f(4)=0, f\'(4)=12', status: 'pending' },
  { id: 'S5', source: 'Node-05', isValid: true, data: 'f(5)=582, f\'(5)=98', status: 'pending' },
  { id: 'S6', source: 'Node-06', isValid: true, data: 'f(6)=952, f\'(6)=150', status: 'pending' },
];

export default function DeceptionServer() {
  const [shares, setShares] = useState<IncomingShare[]>(initialShares);
  const [isFiltering, setIsFiltering] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);
  const [query, setQuery] = useState('FETCH_RECORD_P1024');

  const startFiltering = async () => {
    setIsFiltering(true);
    setCurrentStep(0);
    setShares(initialShares.map(s => ({ ...s, status: 'pending' })));

    for (let i = 0; i < shares.length; i++) {
      setCurrentStep(i + 1);
      setShares(prev => prev.map((s, idx) => 
        idx === i ? { ...s, status: 'processing' } : s
      ));
      
      await new Promise(resolve => setTimeout(resolve, 800));
      
      setShares(prev => prev.map((s, idx) => 
        idx === i ? { ...s, status: s.isValid ? 'valid' : 'fake' } : s
      ));
    }
    setIsFiltering(false);
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-bold tracking-tight text-white">Deception Server</h1>
        <p className="text-slate-400 max-w-2xl">
          The deception server acts as a proxy that filters out malicious or decoy shares 
          using Birkhoff interpolation consistency checks before reconstruction.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Query Panel */}
        <Card className="bg-slate-900/40 border-slate-800/50 backdrop-blur-sm h-fit">
          <CardHeader>
            <CardTitle className="text-lg font-bold flex items-center gap-2">
              <Search className="h-5 w-5 text-blue-400" />
              Incoming Query
            </CardTitle>
            <CardDescription>Request from authorized client</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 font-mono text-sm text-blue-400 flex items-center gap-3">
              <Database className="h-4 w-4 text-slate-500" />
              {query}
            </div>
            
            <div className="space-y-4">
              <div className="flex items-center justify-between text-sm">
                <span className="text-slate-500">Source IP</span>
                <span className="text-slate-300">192.168.1.104</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-slate-500">Auth Token</span>
                <Badge variant="outline" className="bg-emerald-500/10 text-emerald-400 border-emerald-500/20">Verified</Badge>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-slate-500">Encryption</span>
                <span className="text-slate-300">TLS 1.3</span>
              </div>
            </div>

            <Button 
              onClick={startFiltering} 
              disabled={isFiltering}
              className="w-full bg-blue-600 hover:bg-blue-500 text-white font-bold h-11 rounded-xl shadow-[0_0_20px_rgba(37,99,235,0.2)]"
            >
              {isFiltering ? (
                <span className="flex items-center gap-2">
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Filtering Shares...
                </span>
              ) : (
                <span className="flex items-center gap-2">
                  <Filter className="h-4 w-4" />
                  Process Query
                </span>
              )}
            </Button>
          </CardContent>
        </Card>

        {/* Processing Panel */}
        <Card className="lg:col-span-2 bg-slate-900/40 border-slate-800/50 backdrop-blur-sm">
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle className="text-lg font-bold flex items-center gap-2">
                <Server className="h-5 w-5 text-indigo-400" />
                Share Filtering Simulation
              </CardTitle>
              <CardDescription>Identifying valid shares vs. decoys</CardDescription>
            </div>
            {isFiltering && (
              <Badge className="bg-blue-600 animate-pulse">
                Processing {currentStep}/{shares.length}
              </Badge>
            )}
          </CardHeader>
          <CardContent>
            <ScrollArea className="h-[400px] pr-4">
              <div className="space-y-3">
                {shares.map((share, i) => (
                  <motion.div
                    key={share.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.1 }}
                    className={`
                      p-4 rounded-xl border transition-all duration-300 flex items-center justify-between
                      ${share.status === 'pending' ? 'bg-slate-950/50 border-slate-800/50 opacity-50' : ''}
                      ${share.status === 'processing' ? 'bg-blue-500/5 border-blue-500/30 shadow-[0_0_15px_rgba(59,130,246,0.1)]' : ''}
                      ${share.status === 'valid' ? 'bg-emerald-500/5 border-emerald-500/30' : ''}
                      ${share.status === 'fake' ? 'bg-rose-500/5 border-rose-500/30' : ''}
                    `}
                  >
                    <div className="flex items-center gap-4">
                      <div className={`
                        h-10 w-10 rounded-lg flex items-center justify-center
                        ${share.status === 'pending' ? 'bg-slate-900 text-slate-600' : ''}
                        ${share.status === 'processing' ? 'bg-blue-500/20 text-blue-400' : ''}
                        ${share.status === 'valid' ? 'bg-emerald-500/20 text-emerald-400' : ''}
                        ${share.status === 'fake' ? 'bg-rose-500/20 text-rose-400' : ''}
                      `}>
                        {share.status === 'pending' && <Database className="h-5 w-5" />}
                        {share.status === 'processing' && <Loader2 className="h-5 w-5 animate-spin" />}
                        {share.status === 'valid' && <ShieldCheck className="h-5 w-5" />}
                        {share.status === 'fake' && <ShieldAlert className="h-5 w-5" />}
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="text-sm font-bold text-white">{share.source}</span>
                          <span className="text-[10px] font-mono text-slate-500">ID: {share.id}</span>
                        </div>
                        <p className="text-xs text-slate-500 font-mono mt-0.5">{share.data}</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-3">
                      <AnimatePresence mode="wait">
                        {share.status === 'valid' && (
                          <motion.div 
                            initial={{ scale: 0 }} 
                            animate={{ scale: 1 }} 
                            className="flex items-center gap-1.5 text-emerald-400 text-xs font-bold"
                          >
                            <CheckCircle2 className="h-3.5 w-3.5" />
                            VALIDATED
                          </motion.div>
                        )}
                        {share.status === 'fake' && (
                          <motion.div 
                            initial={{ scale: 0 }} 
                            animate={{ scale: 1 }} 
                            className="flex items-center gap-1.5 text-rose-400 text-xs font-bold"
                          >
                            <XCircle className="h-3.5 w-3.5" />
                            DECOY DETECTED
                          </motion.div>
                        )}
                      </AnimatePresence>
                      
                      {share.status === 'valid' && (
                        <div className="h-8 w-8 rounded-full bg-emerald-500/10 flex items-center justify-center">
                          <ArrowRight className="h-4 w-4 text-emerald-500" />
                        </div>
                      )}
                    </div>
                  </motion.div>
                ))}
              </div>
            </ScrollArea>

            <div className="mt-6 p-4 rounded-xl bg-blue-500/5 border border-blue-500/10 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-full bg-blue-500/10 flex items-center justify-center">
                  <Shield className="h-5 w-5 text-blue-400" />
                </div>
                <div>
                  <p className="text-sm font-bold text-blue-300">Filtering Logic Active</p>
                  <p className="text-xs text-slate-500">Birkhoff consistency check: f'(x) must match polynomial derivative.</p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-xs text-slate-500 uppercase font-bold tracking-wider">Success Rate</p>
                <p className="text-lg font-bold text-white">100.0%</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
