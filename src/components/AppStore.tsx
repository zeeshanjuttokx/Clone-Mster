import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useStore } from '../store/useStore';
import { AVAILABLE_APPS } from '../data/apps';
import { Icon } from './ui/Icon';
import { Plus, X, Globe } from 'lucide-react';

export const AppStore = () => {
  const { addClone } = useStore();
  const [selectedApp, setSelectedApp] = useState<string | null>(null);
  const [cloneName, setCloneName] = useState('');
  const [cloneColor, setCloneColor] = useState('');
  const [customUrl, setCustomUrl] = useState('');

  const openCloneModal = (app: any) => {
    setSelectedApp(app.id);
    setCloneName(app.id === 'custom' ? 'My Custom App' : `${app.name} Clone`);
    setCloneColor(app.color);
    setCustomUrl('');
  };

  const handleCreateClone = () => {
    if (selectedApp && cloneName.trim()) {
      if (selectedApp === 'custom' && !customUrl.trim()) return;
      
      addClone(
        selectedApp, 
        cloneName.trim(), 
        cloneColor, 
        selectedApp === 'custom' ? customUrl.trim() : undefined,
        selectedApp === 'custom' ? 'Globe' : undefined
      );
      setSelectedApp(null);
    }
  };

  return (
    <div className="max-w-6xl mx-auto">
      <div className="mb-8">
        <h2 className="text-2xl font-bold mb-2">Available Apps</h2>
        <p className="text-gray-500 dark:text-gray-400">
          Select an app to create a new isolated instance, or add your own custom web app.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {/* Custom App Card */}
        <motion.div
          whileHover={{ y: -4 }}
          className="bg-gradient-to-br from-blue-50 to-purple-50 dark:from-blue-900/10 dark:to-purple-900/10 border border-blue-200 dark:border-blue-800/50 rounded-2xl p-5 shadow-sm hover:shadow-md transition-all cursor-pointer flex flex-col items-center text-center"
          onClick={() => openCloneModal({ id: 'custom', name: 'Custom App', color: '#8b5cf6' })}
        >
          <div 
            className="w-16 h-16 rounded-2xl flex items-center justify-center mb-4 shadow-inner bg-white dark:bg-gray-900"
          >
            <Globe size={32} className="text-purple-500" />
          </div>
          <h3 className="font-semibold text-lg mb-1">Custom Web App</h3>
          <p className="text-xs text-gray-500 dark:text-gray-400 mb-4 truncate w-full">
            Add any website URL
          </p>
          <button className="w-full py-2 bg-purple-100 hover:bg-purple-200 dark:bg-purple-900/30 dark:hover:bg-purple-900/50 text-purple-700 dark:text-purple-300 font-medium rounded-xl flex items-center justify-center transition-colors">
            <Plus size={18} className="mr-1" />
            Add Custom
          </button>
        </motion.div>

        {AVAILABLE_APPS.map((app) => (
          <motion.div
            whileHover={{ y: -4 }}
            key={app.id}
            className="bg-white dark:bg-gray-950 border border-gray-200 dark:border-gray-800 rounded-2xl p-5 shadow-sm hover:shadow-md transition-all cursor-pointer flex flex-col items-center text-center"
            onClick={() => openCloneModal(app)}
          >
            <div 
              className="w-16 h-16 rounded-2xl flex items-center justify-center mb-4 shadow-inner"
              style={{ backgroundColor: `${app.color}15` }}
            >
              <Icon name={app.icon} size={32} color={app.color} />
            </div>
            <h3 className="font-semibold text-lg mb-1">{app.name}</h3>
            <p className="text-xs text-gray-500 dark:text-gray-400 mb-4 truncate w-full">
              {app.url}
            </p>
            <button className="w-full py-2 bg-blue-50 hover:bg-blue-100 dark:bg-blue-900/20 dark:hover:bg-blue-900/40 text-blue-600 dark:text-blue-400 font-medium rounded-xl flex items-center justify-center transition-colors">
              <Plus size={18} className="mr-1" />
              Clone App
            </button>
          </motion.div>
        ))}
      </div>

      {/* Clone Modal */}
      <AnimatePresence>
        {selectedApp && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white dark:bg-gray-900 rounded-2xl p-6 w-full max-w-md shadow-xl"
            >
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-xl font-bold">
                  {selectedApp === 'custom' ? 'Add Custom App' : 'Create Clone'}
                </h3>
                <button onClick={() => setSelectedApp(null)} className="p-2 text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full">
                  <X size={20} />
                </button>
              </div>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    App Name
                  </label>
                  <input
                    type="text"
                    value={cloneName}
                    onChange={(e) => setCloneName(e.target.value)}
                    className="w-full px-4 py-2 bg-gray-50 dark:bg-gray-950 border border-gray-200 dark:border-gray-800 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                    placeholder="e.g. Work Twitter"
                  />
                </div>

                {selectedApp === 'custom' && (
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                      Website URL
                    </label>
                    <input
                      type="url"
                      value={customUrl}
                      onChange={(e) => setCustomUrl(e.target.value)}
                      className="w-full px-4 py-2 bg-gray-50 dark:bg-gray-950 border border-gray-200 dark:border-gray-800 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                      placeholder="https://example.com"
                    />
                  </div>
                )}
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Theme Color
                  </label>
                  <div className="flex items-center space-x-3">
                    <input
                      type="color"
                      value={cloneColor}
                      onChange={(e) => setCloneColor(e.target.value)}
                      className="w-10 h-10 rounded cursor-pointer border-0 p-0"
                    />
                    <span className="text-sm text-gray-500 font-mono">{cloneColor}</span>
                  </div>
                </div>
                
                <button
                  onClick={handleCreateClone}
                  disabled={!cloneName.trim() || (selectedApp === 'custom' && !customUrl.trim())}
                  className="w-full py-3 mt-4 bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white font-medium rounded-xl transition-colors"
                >
                  {selectedApp === 'custom' ? 'Add App' : 'Create Clone'}
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};
