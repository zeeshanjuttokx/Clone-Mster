import { AppDefinition } from '../types';

export const AVAILABLE_APPS: AppDefinition[] = [
  { id: 'whatsapp', name: 'WhatsApp Web', url: 'https://web.whatsapp.com', icon: 'MessageCircle', color: '#25D366' },
  { id: 'telegram', name: 'Telegram Web', url: 'https://web.telegram.org', icon: 'Send', color: '#0088cc' },
  { id: 'twitter', name: 'X (Twitter)', url: 'https://twitter.com', icon: 'Twitter', color: '#1DA1F2' },
  { id: 'instagram', name: 'Instagram', url: 'https://instagram.com', icon: 'Instagram', color: '#E1306C' },
  { id: 'discord', name: 'Discord', url: 'https://discord.com/app', icon: 'MessageSquare', color: '#5865F2' },
  { id: 'gmail', name: 'Gmail', url: 'https://mail.google.com', icon: 'Mail', color: '#D44638' },
  { id: 'youtube', name: 'YouTube', url: 'https://youtube.com', icon: 'Youtube', color: '#FF0000' },
  { id: 'reddit', name: 'Reddit', url: 'https://reddit.com', icon: 'Globe', color: '#FF4500' },
  { id: 'github', name: 'GitHub', url: 'https://github.com', icon: 'Github', color: '#333333' },
  { id: 'linkedin', name: 'LinkedIn', url: 'https://linkedin.com', icon: 'Linkedin', color: '#0077b5' },
];
