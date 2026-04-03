import { 
  Shield, 
  Share2, 
  Lock, 
  RefreshCcw, 
  CheckCircle2, 
  AlertCircle, 
  ArrowRight,
  Database,
  Cpu,
  Fingerprint,
  Server as ServerCrash
} from 'lucide-react';
import { motion } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

const stats = [
  { title: 'Total Shares', value: '1,248', icon: Share2, color: 'text-blue-400', bg: 'bg-blue-500/10' },
  { title: 'Valid Shares', value: '1,192', icon: CheckCircle2, color: 'text-emerald-400', bg: 'bg-emerald-500/10' },
  { title: 'Decoy Shares', value: '56', icon: AlertCircle, color: 'text-rose-400', bg: 'bg-rose-500/10' },
  { title: 'Reconstructions', value: '412', icon: RefreshCcw, color: 'text-indigo-400', bg: 'bg-indigo-500/10' },
];

const workflowSteps = [
  { id: 1, title: 'Secret Input', description: 'Sensitive health data or AES key', icon: Fingerprint },
  { id: 2, title: 'Birkhoff Poly', description: 'f(x) construction with derivatives', icon: Cpu },
  { id: 3, title: 'Share Generation', description: 'n shares distributed to nodes', icon: Share2 },
  { id: 4, title: 'Deception Server', description: 'Mixing valid & decoy shares', icon: Shield },
  { id: 5, title: 'Reconstruction', description: 'k shares collected & interpolated', icon: RefreshCcw },
  { id: 6, title: 'AES Decryption', description: 'Original data retrieval', icon: Lock },
];

export default function Dashboard() {
  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-bold tracking-tight text-white">System Overview</h1>
        <p className="text-slate-400 max-w-2xl">
          Real-time monitoring of Birkhoff-based secret sharing and AES encryption workflow for secure medical data retrieval.
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat, i) => (
          <motion.div
            key={stat.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
          >
            <Card className="bg-slate-900/40 border-slate-800/50 backdrop-blur-sm hover:bg-slate-900/60 transition-colors group">
              <CardContent className="p-6 flex items-center justify-between">
                <div className="space-y-1">
                  <p className="text-sm font-medium text-slate-500">{stat.title}</p>
                  <p className="text-2xl font-bold text-white tracking-tight">{stat.value}</p>
                </div>
                <div className={`p-3 rounded-xl ${stat.bg} group-hover:scale-110 transition-transform`}>
                  <stat.icon className={`h-6 w-6 ${stat.color}`} />
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Workflow Visualization */}
      <Card className="bg-slate-900/40 border-slate-800/50 backdrop-blur-sm overflow-hidden">
        <CardHeader className="pb-2">
          <CardTitle className="text-xl font-bold flex items-center gap-2">
            <RefreshCcw className="h-5 w-5 text-blue-400" />
            End-to-End Workflow
          </CardTitle>
          <CardDescription>
            Visual representation of the secure retrieval pipeline
          </CardDescription>
        </CardHeader>
        <CardContent className="p-8">
          <div className="relative flex flex-col lg:flex-row items-center justify-between gap-8 lg:gap-4">
            {/* Connecting Line (Desktop) */}
            <div className="absolute top-1/2 left-0 w-full h-0.5 bg-gradient-to-r from-blue-500/0 via-blue-500/20 to-blue-500/0 -translate-y-1/2 hidden lg:block" />
            
            {workflowSteps.map((step, i) => (
              <div key={step.id} className="relative z-10 flex flex-col items-center text-center max-w-[160px] group">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: i * 0.1, type: 'spring', stiffness: 260, damping: 20 }}
                  className={`
                    h-16 w-16 rounded-2xl flex items-center justify-center mb-4 transition-all duration-300
                    bg-slate-950 border border-slate-800 shadow-xl group-hover:border-blue-500/50 group-hover:shadow-blue-500/10
                  `}
                >
                  <step.icon className="h-7 w-7 text-blue-400 group-hover:text-blue-300 transition-colors" />
                </motion.div>
                <h4 className="text-sm font-bold text-white mb-1">{step.title}</h4>
                <p className="text-xs text-slate-500 leading-relaxed">{step.description}</p>
                
                {i < workflowSteps.length - 1 && (
                  <div className="mt-4 lg:hidden">
                    <ArrowRight className="h-5 w-5 text-slate-700 rotate-90" />
                  </div>
                )}
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Recent Activity & System Health */}
      <div className="grid gap-6 md:grid-cols-2">
        <Card className="bg-slate-900/40 border-slate-800/50 backdrop-blur-sm">
          <CardHeader>
            <CardTitle className="text-lg font-bold flex items-center gap-2">
              <Database className="h-5 w-5 text-indigo-400" />
              Storage Nodes
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {[1, 2, 3, 4].map((node) => (
              <div key={node} className="flex items-center justify-between p-3 rounded-xl bg-slate-950/50 border border-slate-800/50">
                <div className="flex items-center gap-3">
                  <div className="h-8 w-8 rounded-lg bg-slate-900 flex items-center justify-center">
                    <ServerCrash className="h-4 w-4 text-slate-400" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-white">Node-0{node}.secure.health</p>
                    <p className="text-xs text-slate-500">Latency: {12 + node * 4}ms</p>
                  </div>
                </div>
                <Badge variant="outline" className="bg-emerald-500/10 text-emerald-400 border-emerald-500/20">
                  Online
                </Badge>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card className="bg-slate-900/40 border-slate-800/50 backdrop-blur-sm">
          <CardHeader>
            <CardTitle className="text-lg font-bold flex items-center gap-2">
              <History className="h-5 w-5 text-amber-400" />
              Recent Logs
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {[
              { action: 'Key Reconstruction', status: 'Success', time: '2m ago' },
              { action: 'Decoy Share Filtered', status: 'Warning', time: '14m ago' },
              { action: 'AES Encryption', status: 'Success', time: '1h ago' },
              { action: 'Share Distribution', status: 'Success', time: '3h ago' },
            ].map((log, i) => (
              <div key={i} className="flex items-center justify-between p-3 rounded-xl hover:bg-slate-800/30 transition-colors">
                <div className="flex items-center gap-3">
                  <div className={`h-2 w-2 rounded-full ${log.status === 'Success' ? 'bg-emerald-500' : 'bg-amber-500'}`} />
                  <p className="text-sm text-slate-300">{log.action}</p>
                </div>
                <span className="text-xs text-slate-500">{log.time}</span>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

function History(props: any) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
      <path d="M3 3v5h5" />
      <path d="M12 7v5l4 2" />
    </svg>
  );
}
