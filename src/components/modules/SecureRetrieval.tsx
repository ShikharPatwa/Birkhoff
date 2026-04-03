import { useState } from 'react';
import { 
  Search, 
  User, 
  Calendar, 
  Activity, 
  FileText, 
  ShieldCheck, 
  ArrowRight, 
  Loader2, 
  CheckCircle2, 
  Lock, 
  Unlock,
  ChevronRight,
  Database
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';

const patientData = {
  id: 'P-1024',
  name: 'Johnathan Doe',
  age: 45,
  diagnosis: 'Chronic Hypertension',
  treatment: 'Lisinopril 20mg, Daily',
  lastVisit: '2026-03-15',
};

export default function SecureRetrieval() {
  const [patientId, setPatientId] = useState('');
  const [isFetching, setIsFetching] = useState(false);
  const [step, setStep] = useState(0);
  const [record, setRecord] = useState<typeof patientData | null>(null);

  const handleFetch = async () => {
    if (!patientId) return;
    setIsFetching(true);
    setRecord(null);
    setStep(1);
    
    // Step 1: Query Deception Server
    await new Promise(resolve => setTimeout(resolve, 1200));
    setStep(2);
    
    // Step 2: Filter Valid Shares
    await new Promise(resolve => setTimeout(resolve, 1500));
    setStep(3);
    
    // Step 3: Reconstruct AES Key
    await new Promise(resolve => setTimeout(resolve, 1200));
    setStep(4);
    
    // Step 4: Decrypt Data
    await new Promise(resolve => setTimeout(resolve, 1000));
    setRecord(patientData);
    setIsFetching(false);
  };

  const steps = [
    { id: 1, label: 'Querying Deception Server', icon: Database },
    { id: 2, label: 'Filtering Valid Shares', icon: ShieldCheck },
    { id: 3, label: 'Reconstructing AES Key', icon: Unlock },
    { id: 4, label: 'Decrypting Patient Record', icon: FileText },
  ];

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-bold tracking-tight text-white">Secure Data Retrieval</h1>
        <p className="text-slate-400 max-w-2xl">
          Authorized query-based retrieval of patient health records using the Birkhoff-AES secure pipeline.
        </p>
      </div>

      <div className="max-w-3xl mx-auto space-y-8">
        {/* Search Bar */}
        <div className="relative group">
          <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
            <Search className="h-5 w-5 text-slate-500 group-focus-within:text-blue-500 transition-colors" />
          </div>
          <Input 
            value={patientId}
            onChange={(e) => setPatientId(e.target.value)}
            placeholder="Enter Patient ID (e.g. P-1024)..."
            className="h-14 pl-12 pr-32 bg-slate-900/40 border-slate-800 focus:border-blue-500/50 rounded-2xl text-lg font-medium tracking-tight shadow-2xl"
          />
          <Button 
            onClick={handleFetch}
            disabled={isFetching || !patientId}
            className="absolute right-2 top-2 h-10 bg-blue-600 hover:bg-blue-500 text-white font-bold px-6 rounded-xl shadow-lg"
          >
            {isFetching ? <Loader2 className="h-4 w-4 animate-spin" /> : 'Fetch Record'}
          </Button>
        </div>

        {/* Retrieval Pipeline */}
        <AnimatePresence>
          {isFetching && (
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="space-y-6"
            >
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                {steps.map((s) => (
                  <div 
                    key={s.id} 
                    className={`
                      p-4 rounded-2xl border transition-all duration-300 flex flex-col items-center text-center gap-3
                      ${step === s.id ? 'bg-blue-500/10 border-blue-500/30 shadow-[0_0_20px_rgba(59,130,246,0.1)]' : ''}
                      ${step > s.id ? 'bg-emerald-500/5 border-emerald-500/20 opacity-60' : ''}
                      ${step < s.id ? 'bg-slate-950 border-slate-800/50 opacity-40' : ''}
                    `}
                  >
                    <div className={`
                      h-10 w-10 rounded-full flex items-center justify-center
                      ${step === s.id ? 'bg-blue-500/20 text-blue-400' : ''}
                      ${step > s.id ? 'bg-emerald-500/20 text-emerald-400' : ''}
                      ${step < s.id ? 'bg-slate-900 text-slate-600' : ''}
                    `}>
                      {step > s.id ? <CheckCircle2 className="h-5 w-5" /> : <s.icon className="h-5 w-5" />}
                    </div>
                    <span className="text-[10px] font-bold uppercase tracking-widest text-slate-500">Step 0{s.id}</span>
                    <p className="text-xs font-medium text-slate-300 leading-tight">{s.label}</p>
                  </div>
                ))}
              </div>
              
              <div className="flex items-center justify-center gap-4 py-8">
                <div className="h-1.5 w-48 bg-slate-900 rounded-full overflow-hidden">
                  <motion.div 
                    className="h-full bg-blue-500"
                    initial={{ width: '0%' }}
                    animate={{ width: `${(step / 4) * 100}%` }}
                  />
                </div>
                <span className="text-sm font-mono text-blue-400">{Math.round((step / 4) * 100)}% Complete</span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Patient Record Card */}
        <AnimatePresence>
          {record && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="relative"
            >
              <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-3xl blur opacity-20" />
              <Card className="relative bg-slate-950 border-slate-800/50 rounded-3xl overflow-hidden shadow-2xl">
                <CardHeader className="bg-gradient-to-r from-slate-900 to-slate-950 border-b border-slate-800/50 p-8">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="h-16 w-16 rounded-2xl bg-blue-600/10 border border-blue-500/20 flex items-center justify-center">
                        <User className="h-8 w-8 text-blue-400" />
                      </div>
                      <div>
                        <CardTitle className="text-2xl font-bold text-white">{record.name}</CardTitle>
                        <CardDescription className="flex items-center gap-2 text-slate-400">
                          <Badge variant="outline" className="bg-blue-500/10 text-blue-400 border-blue-500/20">{record.id}</Badge>
                          <Separator orientation="vertical" className="h-4 bg-slate-800" />
                          <span>Age: {record.age}</span>
                        </CardDescription>
                      </div>
                    </div>
                    <Badge className="bg-emerald-500/10 text-emerald-400 border-emerald-500/20 px-3 py-1">
                      <ShieldCheck className="h-3.5 w-3.5 mr-1.5" />
                      SECURELY RETRIEVED
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent className="p-8 space-y-8">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="space-y-4">
                      <div className="flex items-center gap-2 text-sm font-bold text-slate-500 uppercase tracking-wider">
                        <Activity className="h-4 w-4" />
                        Medical Diagnosis
                      </div>
                      <p className="text-lg text-slate-200 font-medium leading-relaxed">
                        {record.diagnosis}
                      </p>
                    </div>
                    <div className="space-y-4">
                      <div className="flex items-center gap-2 text-sm font-bold text-slate-500 uppercase tracking-wider">
                        <FileText className="h-4 w-4" />
                        Current Treatment
                      </div>
                      <p className="text-lg text-slate-200 font-medium leading-relaxed">
                        {record.treatment}
                      </p>
                    </div>
                  </div>

                  <Separator className="bg-slate-800/50" />

                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2 text-sm text-slate-500">
                      <Calendar className="h-4 w-4" />
                      Last Visit: {record.lastVisit}
                    </div>
                    <Button variant="ghost" className="text-blue-400 hover:text-blue-300 hover:bg-blue-500/5">
                      View Full History
                      <ChevronRight className="h-4 w-4 ml-1" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
