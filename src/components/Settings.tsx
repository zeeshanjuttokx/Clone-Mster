import { useStore } from '../store/useStore';
import { Moon, Sun, Monitor, Trash2, Shield, Info, Download, Smartphone } from 'lucide-react';
import { cn } from '../lib/utils';
import { usePWAInstall } from '../hooks/usePWAInstall';

export const Settings = () => {
  const { theme, setTheme, clones } = useStore();
  const { isInstallable, install } = usePWAInstall();

  const handleClearData = () => {
    if (window.confirm('Are you sure you want to delete all clones and settings? This cannot be undone.')) {
      localStorage.removeItem('clone-master-storage');
      window.location.reload();
    }
  };

  const themeOptions = [
    { id: 'light', label: 'Light', icon: Sun },
    { id: 'dark', label: 'Dark', icon: Moon },
    { id: 'system', label: 'System', icon: Monitor },
  ] as const;

  return (
    <div className="max-w-3xl mx-auto space-y-8">
      <div>
        <h2 className="text-2xl font-bold mb-2">Settings</h2>
        <p className="text-gray-500 dark:text-gray-400">
          Manage your Clone Master preferences.
        </p>
      </div>

      {isInstallable && (
        <section className="bg-gradient-to-r from-blue-500 to-purple-600 rounded-2xl p-6 shadow-md text-white">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div>
              <h3 className="text-xl font-bold mb-1 flex items-center">
                <Download className="w-5 h-5 mr-2" />
                Install Clone Master
              </h3>
              <p className="text-blue-100 text-sm">
                Install this app on your device for full-screen access, offline support, and a native app experience.
              </p>
            </div>
            <button
              onClick={install}
              className="px-6 py-3 bg-white text-blue-600 hover:bg-blue-50 font-bold rounded-xl transition-colors whitespace-nowrap shadow-sm"
            >
              Add to Home Screen
            </button>
          </div>
        </section>
      )}

      <section className="bg-white dark:bg-gray-950 border border-gray-200 dark:border-gray-800 rounded-2xl p-6 shadow-sm">
        <h3 className="text-lg font-semibold mb-4 flex items-center">
          <Monitor className="w-5 h-5 mr-2 text-blue-500" />
          Appearance
        </h3>
        
        <div className="grid grid-cols-3 gap-3">
          {themeOptions.map((option) => (
            <button
              key={option.id}
              onClick={() => setTheme(option.id)}
              className={cn(
                "flex flex-col items-center justify-center p-4 rounded-xl border-2 transition-all",
                theme === option.id
                  ? "border-blue-500 bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400"
                  : "border-gray-200 dark:border-gray-800 hover:border-gray-300 dark:hover:border-gray-700 text-gray-600 dark:text-gray-400"
              )}
            >
              <option.icon className="w-6 h-6 mb-2" />
              <span className="text-sm font-medium">{option.label}</span>
            </button>
          ))}
        </div>
      </section>

      <section className="bg-white dark:bg-gray-950 border border-gray-200 dark:border-gray-800 rounded-2xl p-6 shadow-sm">
        <h3 className="text-lg font-semibold mb-4 flex items-center">
          <Shield className="w-5 h-5 mr-2 text-green-500" />
          Privacy & Data
        </h3>
        
        <div className="space-y-4">
          <div className="flex justify-between items-center p-4 bg-gray-50 dark:bg-gray-900 rounded-xl">
            <div>
              <p className="font-medium">Total Clones</p>
              <p className="text-sm text-gray-500">{clones.length} apps configured</p>
            </div>
          </div>
          
          <div className="flex justify-between items-center p-4 bg-gray-50 dark:bg-gray-900 rounded-xl">
            <div>
              <p className="font-medium text-red-600 dark:text-red-400">Clear All Data</p>
              <p className="text-sm text-gray-500">Remove all clones and reset settings</p>
            </div>
            <button 
              onClick={handleClearData}
              className="p-2 text-red-600 hover:bg-red-100 dark:hover:bg-red-900/30 rounded-lg transition-colors"
            >
              <Trash2 size={20} />
            </button>
          </div>
        </div>
      </section>

      <section className="bg-white dark:bg-gray-950 border border-gray-200 dark:border-gray-800 rounded-2xl p-6 shadow-sm">
        <h3 className="text-lg font-semibold mb-4 flex items-center">
          <Smartphone className="w-5 h-5 mr-2 text-orange-500" />
          How to Install on Mobile
        </h3>
        <div className="space-y-4 text-sm text-gray-600 dark:text-gray-400">
          <div className="p-4 bg-gray-50 dark:bg-gray-900 rounded-xl">
            <h4 className="font-bold text-gray-900 dark:text-gray-100 mb-2">Chrome for Android</h4>
            <ol className="list-decimal list-inside space-y-1">
              <li>Tap the menu icon (3 dots in upper right-hand corner)</li>
              <li>Tap <strong>Add to Home screen</strong> or <strong>Install app</strong></li>
              <li>Follow the onscreen instructions</li>
            </ol>
          </div>
          <div className="p-4 bg-gray-50 dark:bg-gray-900 rounded-xl">
            <h4 className="font-bold text-gray-900 dark:text-gray-100 mb-2">Safari for iOS</h4>
            <ol className="list-decimal list-inside space-y-1">
              <li>Tap the Share button (square with an arrow pointing up)</li>
              <li>Scroll down and tap <strong>Add to Home Screen</strong></li>
              <li>Tap <strong>Add</strong> in the top right corner</li>
            </ol>
          </div>
        </div>
      </section>

      <section className="bg-white dark:bg-gray-950 border border-gray-200 dark:border-gray-800 rounded-2xl p-6 shadow-sm">
        <h3 className="text-lg font-semibold mb-4 flex items-center">
          <Info className="w-5 h-5 mr-2 text-purple-500" />
          About Clone Master
        </h3>
        <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed mb-4">
          Clone Master is a Progressive Web App (PWA) that allows you to manage multiple instances of your favorite web applications. 
          By creating clones, you can easily switch between different accounts for the same service without logging out.
        </p>
      </section>
    </div>
  );
};
