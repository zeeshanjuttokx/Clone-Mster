import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useStore } from '../store/useStore';
import { AVAILABLE_APPS } from '../data/apps';
import { Icon } from './ui/Icon';
import { Play, Trash2, Edit2, MoreVertical, X } from 'lucide-react';

export const Dashboard = () => {
  const { clones, removeClone, updateClone } = useStore();
  const [editingClone, setEditingClone] = useState<string | null>(null);
  const [editName, setEditName] = useState('');
  const [editColor, setEditColor] = useState('');
  const [editUrl, setEditUrl] = useState('');

  const handleLaunch = (url: string) => {
    // In a real PWA, we might use a window.open with specific features
    // or an iframe if the site allows it. For this demo, we open a new tab.
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const startEdit = (clone: any) => {
    setEditingClone(clone.id);
    setEditName(clone.customName);
    setEditColor(clone.colorTint);
    setEditUrl(clone.customUrl || '');
  };

  const saveEdit = () => {
    if (editingClone && editName.trim()) {
      const clone = clones.find(c => c.id === editingClone);
      if (clone?.baseAppId === 'custom' && !editUrl.trim()) return;
      
      updateClone(editingClone, editName.trim(), editColor, clone?.baseAppId === 'custom' ? editUrl.trim() : undefined);
      setEditingClone(null);
    }
  };

  if (clones.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center h-full text-center max-w-md mx-auto">
        <div className="w-24 h-24 bg-blue-100 dark:bg-blue-900/30 rounded-full flex items-center justify-center mb-6">
          <Icon name="Copy" size={48} className="text-blue-500 dark:text-blue-400" />
        </div>
        <h2 className="text-2xl font-bold mb-2">No Clones Yet</h2>
        <p className="text-gray-500 dark:text-gray-400 mb-8">
          You haven't cloned any apps yet. Go to the Add App tab to create your first clone.
        </p>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto">
      <h2 className="text-2xl font-bold mb-6">Your Cloned Apps</h2>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        <AnimatePresence>
          {clones.map((clone) => {
            const isCustom = clone.baseAppId === 'custom';
            const baseApp = isCustom 
              ? { name: 'Custom Web App', icon: clone.customIcon || 'Globe', url: clone.customUrl || '#' }
              : AVAILABLE_APPS.find(a => a.id === clone.baseAppId);
              
            if (!baseApp) return null;

            return (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                key={clone.id}
                className="bg-white dark:bg-gray-950 border border-gray-200 dark:border-gray-800 rounded-2xl p-5 shadow-sm hover:shadow-md transition-shadow relative group"
              >
                <div className="flex items-start justify-between mb-4">
                  <div 
                    className="w-14 h-14 rounded-2xl flex items-center justify-center shadow-inner"
                    style={{ backgroundColor: `${clone.colorTint}20` }}
                  >
                    <Icon name={baseApp.icon} size={28} color={clone.colorTint} />
                  </div>
                  
                  <div className="flex space-x-1 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button 
                      onClick={() => startEdit(clone)}
                      className="p-2 text-gray-400 hover:text-blue-500 hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded-lg transition-colors"
                    >
                      <Edit2 size={16} />
                    </button>
                    <button 
                      onClick={() => removeClone(clone.id)}
                      className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
                
                <h3 className="font-semibold text-lg truncate" title={clone.customName}>
                  {clone.customName}
                </h3>
                <p className="text-sm text-gray-500 dark:text-gray-400 mb-6 truncate" title={baseApp.url}>
                  {isCustom ? baseApp.url : baseApp.name}
                </p>
                
                <button
                  onClick={() => handleLaunch(baseApp.url)}
                  className="w-full py-2.5 bg-gray-100 hover:bg-gray-200 dark:bg-gray-800 dark:hover:bg-gray-700 text-gray-900 dark:text-gray-100 font-medium rounded-xl flex items-center justify-center transition-colors"
                >
                  <Play size={16} className="mr-2" />
                  Launch App
                </button>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>

      {/* Edit Modal */}
      <AnimatePresence>
        {editingClone && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              className="bg-white dark:bg-gray-900 rounded-2xl p-6 w-full max-w-md shadow-xl"
            >
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-xl font-bold">Edit Clone</h3>
                <button onClick={() => setEditingClone(null)} className="p-2 text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full">
                  <X size={20} />
                </button>
              </div>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Clone Name
                  </label>
                  <input
                    type="text"
                    value={editName}
                    onChange={(e) => setEditName(e.target.value)}
                    className="w-full px-4 py-2 bg-gray-50 dark:bg-gray-950 border border-gray-200 dark:border-gray-800 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                    placeholder="e.g. Work Twitter"
                  />
                </div>

                {clones.find(c => c.id === editingClone)?.baseAppId === 'custom' && (
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                      Website URL
                    </label>
                    <input
                      type="url"
                      value={editUrl}
                      onChange={(e) => setEditUrl(e.target.value)}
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
                      value={editColor}
                      onChange={(e) => setEditColor(e.target.value)}
                      className="w-10 h-10 rounded cursor-pointer border-0 p-0"
                    />
                    <span className="text-sm text-gray-500 font-mono">{editColor}</span>
                  </div>
                </div>
                
                <button
                  onClick={saveEdit}
                  disabled={!editName.trim() || (clones.find(c => c.id === editingClone)?.baseAppId === 'custom' && !editUrl.trim())}
                  className="w-full py-3 mt-4 bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white font-medium rounded-xl transition-colors"
                >
                  Save Changes
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};
