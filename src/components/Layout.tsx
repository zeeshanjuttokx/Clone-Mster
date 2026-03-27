import { useState, useEffect } from 'react';
import { LayoutDashboard, PlusCircle, Settings, Download, Smartphone, X } from 'lucide-react';
import { cn } from '../lib/utils';
import { useStore } from '../store/useStore';

interface LayoutProps {
  children: React.ReactNode;
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

export const Layout = ({ children, activeTab, setActiveTab }: LayoutProps) => {
  const { theme } = useStore();
  const [deferredPrompt, setDeferredPrompt] = useState<any>(null);
  const [isInstalled, setIsInstalled] = useState(false);
  const [showInstructions, setShowInstructions] = useState(false);

  useEffect(() => {
    const root = window.document.documentElement;
    root.classList.remove('light', 'dark');
    
    if (theme === 'system') {
      const systemTheme = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
      root.classList.add(systemTheme);
    } else {
      root.classList.add(theme);
    }
  }, [theme]);

  useEffect(() => {
    // Check if already installed
    if (window.matchMedia('(display-mode: standalone)').matches || (window.navigator as any).standalone === true) {
      setIsInstalled(true);
    }

    const handleBeforeInstallPrompt = (e: Event) => {
      // Prevent the mini-infobar from appearing on mobile
      e.preventDefault();
      // Stash the event so it can be triggered later.
      setDeferredPrompt(e);
    };

    window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt);

    return () => {
      window.removeEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
    };
  }, []);

  const handleInstallClick = async () => {
    if (!deferredPrompt) {
      // If the browser doesn't support the programmatic prompt (like iOS Safari)
      // or the event hasn't fired, show manual instructions.
      setShowInstructions(true);
      return;
    }
    
    // Show the install prompt
    deferredPrompt.prompt();
    
    // Wait for the user to respond to the prompt
    const { outcome } = await deferredPrompt.userChoice;
    
    if (outcome === 'accepted') {
      setIsInstalled(true);
    }
    
    // We've used the prompt, and can't use it again, throw it away
    setDeferredPrompt(null);
  };

  const navItems = [
    { id: 'dashboard', label: 'Clones', icon: LayoutDashboard },
    { id: 'store', label: 'Add App', icon: PlusCircle },
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  return (
    <div className="flex h-screen w-full bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-gray-100 overflow-hidden transition-colors duration-200">
      {/* Desktop Sidebar */}
      <aside className="hidden md:flex flex-col w-64 border-r border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-950">
        <div className="p-6">
          <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-500 to-purple-600 bg-clip-text text-transparent">
            Clone Master
          </h1>
        </div>
        <nav className="flex-1 px-4 space-y-2">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={cn(
                "flex items-center w-full px-4 py-3 rounded-xl transition-all duration-200",
                activeTab === item.id 
                  ? "bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 font-medium" 
                  : "hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-600 dark:text-gray-400"
              )}
            >
              <item.icon className="w-5 h-5 mr-3" />
              {item.label}
            </button>
          ))}
        </nav>
        
        {/* Desktop Install Button (Always visible now so you can find it) */}
        {!isInstalled && (
          <div className="p-4 mt-auto border-t border-gray-200 dark:border-gray-800">
            <button
              onClick={handleInstallClick}
              className="w-full flex items-center justify-center px-4 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-medium transition-colors shadow-sm"
            >
              <Download className="w-5 h-5 mr-2" />
              Install App
            </button>
          </div>
        )}
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col h-full overflow-hidden relative">
        <div className="md:hidden p-4 border-b border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-950 flex justify-between items-center">
          <h1 className="text-xl font-bold bg-gradient-to-r from-blue-500 to-purple-600 bg-clip-text text-transparent">
            Clone Master
          </h1>
          
          {/* Mobile Install Button (Header) */}
          {!isInstalled && (
            <button
              onClick={handleInstallClick}
              className="flex items-center px-3 py-1.5 bg-blue-600 hover:bg-blue-700 text-white text-sm rounded-lg font-medium transition-colors shadow-sm"
            >
              <Download className="w-4 h-4 mr-1.5" />
              Install
            </button>
          )}
        </div>

        {/* Mobile Install Banner */}
        {!isInstalled && (
          <div className="md:hidden bg-blue-50 dark:bg-blue-900/20 border-b border-blue-100 dark:border-blue-800/50 p-3 flex items-center justify-between">
            <div className="flex items-center text-blue-800 dark:text-blue-300">
              <Smartphone className="w-5 h-5 mr-2" />
              <span className="text-sm font-medium">Get the native experience</span>
            </div>
            <button
              onClick={handleInstallClick}
              className="px-3 py-1.5 bg-blue-600 text-white text-sm rounded-lg font-medium shadow-sm"
            >
              Install
            </button>
          </div>
        )}

        <div className="flex-1 overflow-y-auto p-4 md:p-8 pb-24 md:pb-8">
          {children}
        </div>
      </main>

      {/* Mobile Bottom Nav */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-white dark:bg-gray-950 border-t border-gray-200 dark:border-gray-800 pb-safe">
        <div className="flex justify-around items-center p-2">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={cn(
                "flex flex-col items-center p-2 rounded-lg min-w-[64px] transition-colors duration-200",
                activeTab === item.id 
                  ? "text-blue-600 dark:text-blue-400" 
                  : "text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-100"
              )}
            >
              <item.icon className={cn("w-6 h-6 mb-1", activeTab === item.id && "fill-blue-100 dark:fill-blue-900/30")} />
              <span className="text-[10px] font-medium">{item.label}</span>
            </button>
          ))}
        </div>
      </nav>

      {/* Manual Install Instructions Modal */}
      {showInstructions && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
          <div className="bg-white dark:bg-gray-900 rounded-2xl p-6 w-full max-w-sm shadow-xl relative">
            <button 
              onClick={() => setShowInstructions(false)}
              className="absolute top-4 right-4 p-2 text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full"
            >
              <X size={20} />
            </button>
            <h3 className="text-xl font-bold mb-4">Install Clone Master</h3>
            <div className="space-y-4 text-sm text-gray-600 dark:text-gray-300">
              <p>To install this app on your device for the best experience:</p>
              
              <div className="bg-gray-50 dark:bg-gray-800 p-4 rounded-xl">
                <p className="font-semibold text-gray-900 dark:text-white mb-1">📱 iOS (Safari)</p>
                <ol className="list-decimal pl-4 space-y-1">
                  <li>Tap the <strong>Share</strong> button at the bottom.</li>
                  <li>Scroll down and tap <strong>Add to Home Screen</strong>.</li>
                </ol>
              </div>

              <div className="bg-gray-50 dark:bg-gray-800 p-4 rounded-xl">
                <p className="font-semibold text-gray-900 dark:text-white mb-1">🤖 Android (Chrome)</p>
                <ol className="list-decimal pl-4 space-y-1">
                  <li>Tap the <strong>Menu</strong> (⋮) icon.</li>
                  <li>Tap <strong>Install app</strong> or <strong>Add to Home screen</strong>.</li>
                </ol>
              </div>
              
              <div className="bg-gray-50 dark:bg-gray-800 p-4 rounded-xl">
                <p className="font-semibold text-gray-900 dark:text-white mb-1">💻 Desktop</p>
                <p>Click the install icon (⊕ or ↓) in your browser's address bar.</p>
              </div>
            </div>
            <button
              onClick={() => setShowInstructions(false)}
              className="w-full mt-6 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-xl transition-colors"
            >
              Got it
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
