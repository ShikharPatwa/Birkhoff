import { 
  History, 
  CheckCircle2, 
  AlertCircle, 
  ShieldCheck, 
  Share2, 
  Lock, 
  RefreshCcw as RefreshIcon, 
  Search,
  ArrowUpRight,
  Download
} from 'lucide-react';
import { motion } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from '@/components/ui/table';
import { Button } from '@/components/ui/button';

const logs = [
  { id: 'LOG-8234', action: 'Key Reconstruction', module: 'Reconstruction', status: 'success', details: 'Secret f(0)=42 recovered using 3 shares', time: '2m ago' },
  { id: 'LOG-8233', action: 'Decoy Share Filtered', module: 'Deception Server', status: 'warning', details: 'Invalid share S2 from Node-02 blocked', time: '14m ago' },
  { id: 'LOG-8232', action: 'AES Encryption', module: 'Encryption', status: 'success', details: 'Patient record P-1024 encrypted', time: '1h ago' },
  { id: 'LOG-8231', action: 'Share Distribution', module: 'Secret Sharing', status: 'success', details: '5 shares distributed to storage nodes', time: '3h ago' },
  { id: 'LOG-8230', action: 'System Audit', module: 'Security', status: 'success', details: 'All 4 storage nodes verified online', time: '5h ago' },
  { id: 'LOG-8229', action: 'Unauthorized Access Attempt', module: 'Security', status: 'failure', details: 'Blocked request from 192.168.1.205', time: '8h ago' },
  { id: 'LOG-8228', action: 'Polynomial Generation', module: 'Secret Sharing', status: 'success', details: 'Degree 2 polynomial constructed', time: '12h ago' },
  { id: 'LOG-8227', action: 'Database Backup', module: 'System', status: 'success', details: 'Encrypted backup completed', time: '1d ago' },
];

export default function Logs() {
  return (
    <div className="space-y-8">
      <div className="flex flex-row items-center justify-between gap-4">
        <div className="flex flex-col gap-2">
          <h1 className="text-3xl font-bold tracking-tight text-white">Activity Logs</h1>
          <p className="text-slate-400 max-w-2xl">
            Audit trail of all cryptographic operations, security events, and data retrieval requests.
          </p>
        </div>
        <Button variant="outline" className="bg-slate-900/40 border-slate-800/50 text-slate-300 hover:text-white">
          <Download className="h-4 w-4 mr-2" />
          Export Logs
        </Button>
      </div>

      <Card className="bg-slate-900/40 border-slate-800/50 backdrop-blur-sm">
        <CardHeader className="pb-0">
          <div className="flex items-center justify-between">
            <CardTitle className="text-xl font-bold flex items-center gap-2">
              <History className="h-5 w-5 text-amber-400" />
              System Audit Trail
            </CardTitle>
            <div className="flex gap-2">
              <Badge variant="outline" className="bg-emerald-500/10 text-emerald-400 border-emerald-500/20">6 Success</Badge>
              <Badge variant="outline" className="bg-amber-500/10 text-amber-400 border-amber-500/20">1 Warning</Badge>
              <Badge variant="outline" className="bg-rose-500/10 text-rose-400 border-rose-500/20">1 Failure</Badge>
            </div>
          </div>
          <CardDescription className="mt-2">Showing last 8 operations across all modules</CardDescription>
        </CardHeader>
        <CardContent className="p-6">
          <div className="rounded-2xl border border-slate-800/50 overflow-hidden">
            <Table>
              <TableHeader className="bg-slate-950/50">
                <TableRow className="border-slate-800 hover:bg-transparent">
                  <TableHead className="text-slate-400 w-[100px]">Log ID</TableHead>
                  <TableHead className="text-slate-400">Operation</TableHead>
                  <TableHead className="text-slate-400">Module</TableHead>
                  <TableHead className="text-slate-400">Status</TableHead>
                  <TableHead className="text-slate-400">Details</TableHead>
                  <TableHead className="text-right text-slate-400">Time</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {logs.map((log, i) => (
                  <motion.tr
                    key={log.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.05 }}
                    className="border-slate-800 hover:bg-slate-800/20 transition-colors group"
                  >
                    <TableCell className="font-mono text-xs text-slate-500">{log.id}</TableCell>
                    <TableCell className="font-medium text-slate-200">
                      <div className="flex items-center gap-2">
                        {log.action === 'Key Reconstruction' && <RefreshIcon className="h-3.5 w-3.5 text-indigo-400" />}
                        {log.action === 'AES Encryption' && <Lock className="h-3.5 w-3.5 text-blue-400" />}
                        {log.action === 'Share Distribution' && <Share2 className="h-3.5 w-3.5 text-emerald-400" />}
                        {log.action === 'Unauthorized Access Attempt' && <ShieldCheck className="h-3.5 w-3.5 text-rose-400" />}
                        {log.action === 'Decoy Share Filtered' && <Search className="h-3.5 w-3.5 text-amber-400" />}
                        {log.action}
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge variant="secondary" className="bg-slate-800 text-slate-400 border-none text-[10px] uppercase tracking-wider">
                        {log.module}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        {log.status === 'success' && <CheckCircle2 className="h-4 w-4 text-emerald-500" />}
                        {log.status === 'warning' && <AlertCircle className="h-4 w-4 text-amber-500" />}
                        {log.status === 'failure' && <AlertCircle className="h-4 w-4 text-rose-500" />}
                        <span className={`text-xs font-bold uppercase ${
                          log.status === 'success' ? 'text-emerald-500' : 
                          log.status === 'warning' ? 'text-amber-500' : 'text-rose-500'
                        }`}>
                          {log.status}
                        </span>
                      </div>
                    </TableCell>
                    <TableCell className="text-slate-400 text-sm max-w-[300px] truncate">
                      {log.details}
                    </TableCell>
                    <TableCell className="text-right text-slate-500 text-xs font-mono">
                      {log.time}
                    </TableCell>
                  </motion.tr>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>

      {/* System Health Summary */}
      <div className="grid gap-6 md:grid-cols-3">
        <Card className="bg-slate-900/40 border-slate-800/50 backdrop-blur-sm p-6 flex items-center gap-4">
          <div className="h-12 w-12 rounded-2xl bg-emerald-500/10 flex items-center justify-center">
            <ShieldCheck className="h-6 w-6 text-emerald-400" />
          </div>
          <div>
            <p className="text-xs text-slate-500 font-bold uppercase tracking-wider">Security Score</p>
            <p className="text-2xl font-bold text-white">98.4%</p>
          </div>
          <ArrowUpRight className="ml-auto h-5 w-5 text-emerald-500" />
        </Card>
        
        <Card className="bg-slate-900/40 border-slate-800/50 backdrop-blur-sm p-6 flex items-center gap-4">
          <div className="h-12 w-12 rounded-2xl bg-blue-500/10 flex items-center justify-center">
            <Lock className="h-6 w-6 text-blue-400" />
          </div>
          <div>
            <p className="text-xs text-slate-500 font-bold uppercase tracking-wider">Encryption Uptime</p>
            <p className="text-2xl font-bold text-white">99.99%</p>
          </div>
          <ArrowUpRight className="ml-auto h-5 w-5 text-blue-500" />
        </Card>

        <Card className="bg-slate-900/40 border-slate-800/50 backdrop-blur-sm p-6 flex items-center gap-4">
          <div className="h-12 w-12 rounded-2xl bg-indigo-500/10 flex items-center justify-center">
            <RefreshIcon className="h-6 w-6 text-indigo-400" />
          </div>
          <div>
            <p className="text-xs text-slate-500 font-bold uppercase tracking-wider">Avg Reconstruction</p>
            <p className="text-2xl font-bold text-white">1.2s</p>
          </div>
          <ArrowUpRight className="ml-auto h-5 w-5 text-indigo-500" />
        </Card>
      </div>
    </div>
  );
}
