import React, { useState } from 'react';
import { 
  LayoutDashboard, 
  Share2, 
  Lock, 
  ServerCrash, 
  RefreshCcw, 
  Search, 
  History,
  ShieldCheck,
  Menu,
  X,
  Save,
  Loader2,
  Check
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Separator } from '@/components/ui/separator';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { TooltipProvider, Tooltip, TooltipTrigger, TooltipContent } from '@/components/ui/tooltip';
import { useProject } from '@/src/context/ProjectContext';

interface AppLayoutProps {
  children: React.ReactNode;
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

const navItems = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'shares', label: 'Secret Sharing', icon: Share2 },
  { id: 'encryption', label: 'AES Encryption', icon: Lock },
  { id: 'deception', label: 'Deception Server', icon: ServerCrash },
  { id: 'reconstruction', label: 'Reconstruction', icon: RefreshCcw },
  { id: 'retrieval', label: 'Secure Retrieval', icon: Search },
  { id: 'logs', label: 'Activity Logs', icon: History },
];

export default function AppLayout({ children, activeTab, setActiveTab }: AppLayoutProps) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const { saveProject, isSaving, lastSaved } = useProject();

  return (
    <TooltipProvider>
      <div className="min-h-screen bg-[#020617] text-slate-200 font-sans selection:bg-blue-500/30">
        {/* Background Gradients */}
        <div className="fixed inset-0 overflow-hidden pointer-events-none">
          <div className="absolute -top-[10%] -left-[10%] w-[40%] h-[40%] bg-blue-900/20 blur-[120px] rounded-full" />
          <div className="absolute top-[20%] -right-[10%] w-[30%] h-[30%] bg-indigo-900/20 blur-[100px] rounded-full" />
          <div className="absolute -bottom-[10%] left-[20%] w-[50%] h-[50%] bg-slate-900/20 blur-[150px] rounded-full" />
        </div>

        {/* Navbar */}
        <header className="sticky top-0 z-50 w-full border-b border-slate-800/50 bg-slate-950/50 backdrop-blur-xl">
          <div className="flex h-16 items-center px-4 md:px-6">
            <Button 
              variant="ghost" 
              size="icon" 
              className="mr-4 md:hidden"
              onClick={() => setIsSidebarOpen(!isSidebarOpen)}
            >
              <Menu className="h-5 w-5" />
            </Button>
            
            <div className="flex items-center gap-2 mr-8">
              <div className="bg-blue-600 p-1.5 rounded-lg">
                <ShieldCheck className="h-6 w-6 text-white" />
              </div>
              <span className="font-bold text-xl tracking-tight hidden sm:inline-block bg-gradient-to-r from-white to-slate-400 bg-clip-text text-transparent">
                SecureHealth
              </span>
            </div>

            <div className="ml-auto flex items-center gap-4">
              <div className="flex items-center gap-2 mr-4">
                {lastSaved && (
                  <span className="text-[10px] text-slate-500 hidden sm:inline-block">
                    Last saved: {lastSaved}
                  </span>
                )}
                <Tooltip>
                  <TooltipTrigger asChild>
                    <Button 
                      onClick={saveProject} 
                      disabled={isSaving}
                      variant="outline"
                      size="sm"
                      className={`
                        h-9 px-4 rounded-xl border-slate-800 bg-slate-950/50 transition-all duration-300
                        ${isSaving ? 'opacity-70' : 'hover:bg-blue-600/10 hover:border-blue-500/50'}
                      `}
                    >
                      {isSaving ? (
                        <Loader2 className="h-4 w-4 animate-spin text-blue-400" />
                      ) : (
                        <div className="flex items-center gap-2">
                          <Save className="h-4 w-4 text-blue-400" />
                          <span className="text-sm font-medium">Save Progress</span>
                        </div>
                      )}
                    </Button>
                  </TooltipTrigger>
                  <TooltipContent>
                    <p>Persist current cryptographic state</p>
                  </TooltipContent>
                </Tooltip>
              </div>

              <div className="hidden md:flex flex-col items-end text-sm">
                <span className="font-medium">Dr. Shikhar Patwa</span>
                <span className="text-slate-500 text-xs">Chief Medical Officer</span>
              </div>
              <Avatar className="h-9 w-9 border border-slate-700">
                <AvatarImage src="https://github.com/shadcn.png" />
                <AvatarFallback>SP</AvatarFallback>
              </Avatar>
            </div>
          </div>
        </header>

        <div className="flex">
          {/* Sidebar */}
          <aside className={`
            fixed inset-y-0 left-0 z-40 w-64 border-r border-slate-800/50 bg-slate-950/50 backdrop-blur-xl transition-transform duration-300 ease-in-out md:sticky md:top-16 md:h-[calc(100vh-64px)]
            ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}
          `}>
            <ScrollArea className="h-full py-6 px-3">
              <div className="space-y-1">
                {navItems.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => setActiveTab(item.id)}
                    className={`
                      flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-all duration-200
                      ${activeTab === item.id 
                        ? 'bg-blue-600/10 text-blue-400 shadow-[inset_0_0_20px_rgba(37,99,235,0.1)]' 
                        : 'text-slate-400 hover:bg-slate-800/50 hover:text-slate-200'}
                    `}
                  >
                    <item.icon className={`h-5 w-5 ${activeTab === item.id ? 'text-blue-400' : ''}`} />
                    {item.label}
                    {activeTab === item.id && (
                      <motion.div 
                        layoutId="activeTab"
                        className="ml-auto h-1.5 w-1.5 rounded-full bg-blue-500 shadow-[0_0_8px_rgba(59,130,246,0.8)]"
                      />
                    )}
                  </button>
                ))}
              </div>
              
              <Separator className="my-6 bg-slate-800/50" />
              
              <div className="px-3 py-2">
                <h3 className="mb-2 px-2 text-xs font-semibold uppercase tracking-wider text-slate-500">
                  System Status
                </h3>
                <div className="space-y-3">
                  <div className="flex items-center gap-2 px-2 text-sm">
                    <div className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
                    <span className="text-slate-400">Network Secure</span>
                  </div>
                  <div className="flex items-center gap-2 px-2 text-sm">
                    <div className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
                    <span className="text-slate-400">Encryption Active</span>
                  </div>
                </div>
              </div>
            </ScrollArea>
          </aside>

          {/* Main Content */}
          <main className="flex-1 p-4 md:p-8 lg:p-10 overflow-x-hidden">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
                className="max-w-7xl mx-auto"
              >
                {children}
              </motion.div>
            </AnimatePresence>
          </main>
        </div>
      </div>
    </TooltipProvider>
  );
}
