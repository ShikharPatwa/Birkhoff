import { useState } from 'react';
import { 
  Share2, 
  Plus, 
  Play, 
  CheckCircle2, 
  AlertCircle, 
  Info,
  Cpu,
  Variable,
  RefreshCcw
} from 'lucide-react';
import { motion } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from '@/components/ui/table';
import { 
  Tooltip, 
  TooltipContent, 
  TooltipProvider, 
  TooltipTrigger 
} from '@/components/ui/tooltip';
import { generateMockShares } from '@/src/lib/crypto-utils';
import { useProject } from '@/src/context/ProjectContext';

export default function SecretSharing() {
  const { state, setState } = useProject();
  const [isGenerating, setIsGenerating] = useState(false);

  const handleGenerate = () => {
    setIsGenerating(true);
    setTimeout(() => {
      const result = generateMockShares(state.secret, state.k, state.n);
      setState(prev => ({
        ...prev,
        polynomial: result.polynomial,
        shares: result.shares
      }));
      setIsGenerating(false);
    }, 800);
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-bold tracking-tight text-white">Secret Sharing</h1>
        <p className="text-slate-400 max-w-2xl">
          Generate a polynomial and distribute shares using Birkhoff Interpolation. 
          This method uses both function values f(x) and derivatives f'(x) for enhanced security.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Configuration Card */}
        <Card className="bg-slate-900/40 border-slate-800/50 backdrop-blur-sm h-fit">
          <CardHeader>
            <CardTitle className="text-lg font-bold flex items-center gap-2">
              <Cpu className="h-5 w-5 text-blue-400" />
              Configuration
            </CardTitle>
            <CardDescription>Define parameters for sharing</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-300 flex items-center gap-2">
                Secret (S)
                <Tooltip>
                  <TooltipTrigger><Info className="h-3 w-3 text-slate-500" /></TooltipTrigger>
                  <TooltipContent>The value to be hidden (e.g., AES Key)</TooltipContent>
                </Tooltip>
              </label>
              <Input 
                value={state.secret} 
                onChange={(e) => setState(prev => ({ ...prev, secret: e.target.value }))}
                placeholder="Enter secret value..."
                className="bg-slate-950 border-slate-800 focus:border-blue-500/50"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-300">Threshold (k)</label>
                <Input 
                  type="number" 
                  value={state.k} 
                  onChange={(e) => setState(prev => ({ ...prev, k: parseInt(e.target.value) }))}
                  min={2}
                  max={state.n}
                  className="bg-slate-950 border-slate-800"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-300">Total Shares (n)</label>
                <Input 
                  type="number" 
                  value={state.n} 
                  onChange={(e) => setState(prev => ({ ...prev, n: parseInt(e.target.value) }))}
                  min={state.k}
                  max={10}
                  className="bg-slate-950 border-slate-800"
                />
              </div>
            </div>

            <Button 
              onClick={handleGenerate} 
              disabled={isGenerating}
              className="w-full bg-blue-600 hover:bg-blue-500 text-white font-bold h-11 rounded-xl shadow-[0_0_20px_rgba(37,99,235,0.2)]"
            >
              {isGenerating ? (
                <span className="flex items-center gap-2">
                  <RefreshCcw className="h-4 w-4 animate-spin" />
                  Generating...
                </span>
              ) : (
                <span className="flex items-center gap-2">
                  <Play className="h-4 w-4" />
                  Generate Polynomial
                </span>
              )}
            </Button>
          </CardContent>
        </Card>

        {/* Polynomial Display */}
        <Card className="lg:col-span-2 bg-slate-900/40 border-slate-800/50 backdrop-blur-sm">
          <CardHeader>
            <CardTitle className="text-lg font-bold flex items-center gap-2">
              <Variable className="h-5 w-5 text-indigo-400" />
              Generated Polynomial
            </CardTitle>
            <CardDescription>f(x) = a₀ + a₁x + a₂x² + ...</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="bg-slate-950/80 border border-slate-800/50 rounded-2xl p-8 flex items-center justify-center min-h-[160px]">
              {state.polynomial ? (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-2xl font-mono font-bold text-blue-400 tracking-wider text-center"
                >
                  f(x) = {state.polynomial}
                </motion.div>
              ) : (
                <p className="text-slate-600 italic">Configure parameters and click generate to view polynomial</p>
              )}
            </div>
            
            {state.polynomial && (
              <div className="mt-6 flex items-center gap-4 p-4 rounded-xl bg-blue-500/5 border border-blue-500/10">
                <div className="h-10 w-10 rounded-full bg-blue-500/10 flex items-center justify-center">
                  <CheckCircle2 className="h-5 w-5 text-blue-400" />
                </div>
                <div>
                  <p className="text-sm font-bold text-blue-300">Polynomial Constructed</p>
                  <p className="text-xs text-slate-500">Degree: {state.k-1} | Coefficients generated securely</p>
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Shares Table */}
      {state.shares.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <Card className="bg-slate-900/40 border-slate-800/50 backdrop-blur-sm">
            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                <CardTitle className="text-xl font-bold">Distributed Shares</CardTitle>
                <CardDescription>Shares distributed across the network nodes</CardDescription>
              </div>
              <Badge variant="outline" className="bg-blue-500/10 text-blue-400 border-blue-500/20">
                {state.shares.length} Shares Active
              </Badge>
            </CardHeader>
            <CardContent>
              <div className="rounded-xl border border-slate-800/50 overflow-hidden">
                <Table>
                  <TableHeader className="bg-slate-950/50">
                    <TableRow className="border-slate-800 hover:bg-transparent">
                      <TableHead className="text-slate-400">Share ID</TableHead>
                      <TableHead className="text-slate-400">xᵢ</TableHead>
                      <TableHead className="text-slate-400">f(xᵢ)</TableHead>
                      <TableHead className="text-slate-400">f'(xᵢ)</TableHead>
                      <TableHead className="text-slate-400">Status</TableHead>
                      <TableHead className="text-right text-slate-400">Timestamp</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {state.shares.map((share) => (
                      <TableRow key={share.id} className="border-slate-800 hover:bg-slate-800/20 transition-colors">
                        <TableCell className="font-mono font-medium text-blue-400">{share.id}</TableCell>
                        <TableCell className="text-slate-300">{share.xi}</TableCell>
                        <TableCell className="text-slate-300">{share.fxi}</TableCell>
                        <TableCell className="text-slate-300">{share.dfxi}</TableCell>
                        <TableCell>
                          <Badge 
                            className={`
                              ${share.status === 'valid' 
                                ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' 
                                : 'bg-rose-500/10 text-rose-400 border-rose-500/20'}
                            `}
                          >
                            {share.status === 'valid' ? (
                              <span className="flex items-center gap-1"><CheckCircle2 className="h-3 w-3" /> Valid</span>
                            ) : (
                              <span className="flex items-center gap-1"><AlertCircle className="h-3 w-3" /> Decoy</span>
                            )}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-right text-slate-500 text-xs">
                          {new Date(share.timestamp).toLocaleTimeString()}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      )}
    </div>
  );
}
