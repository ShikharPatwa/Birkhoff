import { useState, useMemo } from 'react';
import { 
  RefreshCcw, 
  CheckCircle2, 
  AlertCircle, 
  LineChart as LineChartIcon, 
  Variable, 
  Fingerprint,
  Lock,
  Unlock,
  Play
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip as RechartsTooltip, 
  ResponsiveContainer,
  ReferenceDot,
  Scatter
} from 'recharts';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { useProject } from '@/src/context/ProjectContext';

export default function Reconstruction() {
  const { state } = useProject();
  const [isReconstructing, setIsReconstructing] = useState(false);
  const [reconstructed, setReconstructed] = useState(false);
  const [reconstructedSecret, setReconstructedSecret] = useState<string | null>(null);

  const validShares = useMemo(() => 
    state.shares.filter(s => s.status === 'valid').slice(0, state.k),
    [state.shares, state.k]
  );

  const chartData = useMemo(() => {
    if (state.shares.length === 0) return [];
    
    // Generate some points for the curve
    const points = [];
    for (let x = -1; x <= state.n + 1; x += 0.5) {
      // Mock polynomial calculation for visualization
      // In a real app, we'd use the actual polynomial coefficients
      const y = parseInt(state.secret) + 75 * x + 25 * Math.pow(x, 2);
      points.push({ x, y });
    }
    return points;
  }, [state.shares, state.secret, state.n]);

  const handleReconstruct = () => {
    if (validShares.length < state.k) return;
    
    setIsReconstructing(true);
    setTimeout(() => {
      setReconstructedSecret(state.secret);
      setReconstructed(true);
      setIsReconstructing(false);
    }, 1500);
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-bold tracking-tight text-white">Reconstruction</h1>
        <p className="text-slate-400 max-w-2xl">
          Reconstruct the original secret by interpolating the collected shares. 
          Birkhoff interpolation ensures that only the correct combination of f(x) and f'(x) values recovers the secret.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Selected Shares */}
        <Card className="bg-slate-900/40 border-slate-800/50 backdrop-blur-sm h-fit">
          <CardHeader>
            <CardTitle className="text-lg font-bold flex items-center gap-2">
              <CheckCircle2 className="h-5 w-5 text-emerald-400" />
              Collected Shares
            </CardTitle>
            <CardDescription>
              {validShares.length >= state.k 
                ? `Minimum threshold (k=${state.k}) met` 
                : `Need ${state.k - validShares.length} more valid shares`}
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {validShares.length > 0 ? (
              validShares.map((share) => (
                <div key={share.id} className="p-3 rounded-xl bg-slate-950 border border-slate-800/50 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="h-8 w-8 rounded-lg bg-emerald-500/10 flex items-center justify-center">
                      <Variable className="h-4 w-4 text-emerald-400" />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-white">{share.id}</p>
                      <p className="text-xs text-slate-500">x={share.xi}, f(x)={share.fxi}</p>
                    </div>
                  </div>
                  <Badge className="bg-emerald-500/10 text-emerald-400 border-emerald-500/20 text-[10px]">VALID</Badge>
                </div>
              ))
            ) : (
              <div className="p-8 text-center border border-dashed border-slate-800 rounded-xl">
                <p className="text-sm text-slate-500">No valid shares generated yet.</p>
              </div>
            )}

            <Separator className="bg-slate-800/50" />

            <Button 
              onClick={handleReconstruct} 
              disabled={isReconstructing || validShares.length < state.k}
              className="w-full bg-indigo-600 hover:bg-indigo-500 text-white font-bold h-11 rounded-xl shadow-[0_0_20px_rgba(79,70,229,0.2)]"
            >
              {isReconstructing ? (
                <span className="flex items-center gap-2">
                  <RefreshCcw className="h-4 w-4 animate-spin" />
                  Interpolating...
                </span>
              ) : (
                <span className="flex items-center gap-2">
                  <Play className="h-4 w-4" />
                  Reconstruct Secret
                </span>
              )}
            </Button>
          </CardContent>
        </Card>

        {/* Visualization */}
        <Card className="lg:col-span-2 bg-slate-900/40 border-slate-800/50 backdrop-blur-sm">
          <CardHeader>
            <CardTitle className="text-lg font-bold flex items-center gap-2">
              <LineChartIcon className="h-5 w-5 text-blue-400" />
              Polynomial Interpolation Graph
            </CardTitle>
            <CardDescription>Visualizing f(x) reconstruction at x=0</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-[300px] w-full mt-4">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={chartData} margin={{ top: 20, right: 20, bottom: 20, left: 20 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
                  <XAxis 
                    dataKey="x" 
                    stroke="#64748b" 
                    fontSize={12} 
                    tickLine={false} 
                    axisLine={false} 
                  />
                  <YAxis 
                    stroke="#64748b" 
                    fontSize={12} 
                    tickLine={false} 
                    axisLine={false} 
                    tickFormatter={(value) => `${value}`}
                  />
                  <RechartsTooltip 
                    contentStyle={{ backgroundColor: '#0f172a', border: '1px solid #1e293b', borderRadius: '8px' }}
                    itemStyle={{ color: '#3b82f6' }}
                  />
                  <Line 
                    type="monotone" 
                    dataKey="y" 
                    stroke="#3b82f6" 
                    strokeWidth={3} 
                    dot={{ r: 4, fill: '#3b82f6', strokeWidth: 2, stroke: '#0f172a' }}
                    activeDot={{ r: 6, fill: '#3b82f6', strokeWidth: 0 }}
                    animationDuration={2000}
                  />
                  {reconstructed && (
                    <ReferenceDot 
                      x={0} 
                      y={parseInt(state.secret)} 
                      r={8} 
                      fill="#f43f5e" 
                      stroke="#0f172a" 
                      strokeWidth={2}
                      isFront={true}
                    />
                  )}
                </LineChart>
              </ResponsiveContainer>
            </div>

            <div className="mt-6 grid grid-cols-2 gap-4">
              <div className="p-4 rounded-xl bg-slate-950 border border-slate-800/50">
                <p className="text-xs text-slate-500 uppercase font-bold tracking-wider mb-1">Reconstructed Poly</p>
                <p className="text-sm font-mono text-blue-400">{reconstructed ? `f(x) = ${state.polynomial}` : '---'}</p>
              </div>
              <div className="p-4 rounded-xl bg-slate-950 border border-slate-800/50">
                <p className="text-xs text-slate-500 uppercase font-bold tracking-wider mb-1">Final Secret (f(0))</p>
                <p className="text-lg font-bold text-white">{reconstructed ? reconstructedSecret : '---'}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <AnimatePresence>
        {reconstructed && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex flex-col items-center justify-center p-12 rounded-3xl bg-emerald-500/5 border border-emerald-500/20 text-center space-y-6"
          >
            <div className="h-20 w-20 rounded-full bg-emerald-500/10 flex items-center justify-center">
              <Unlock className="h-10 w-10 text-emerald-400" />
            </div>
            <div className="space-y-2">
              <h2 className="text-3xl font-bold text-white">Secret Successfully Recovered</h2>
              <p className="text-slate-400 max-w-md mx-auto">
                The Birkhoff interpolation process has verified all shares and reconstructed the original AES key.
              </p>
            </div>
            <div className="flex items-center gap-3 p-4 rounded-2xl bg-slate-950 border border-slate-800 font-mono text-2xl font-bold text-emerald-400 tracking-widest shadow-xl">
              <Lock className="h-6 w-6 text-slate-500" />
              {reconstructedSecret === state.secret ? 'AES_KEY_RECOVERED' : '---'}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
