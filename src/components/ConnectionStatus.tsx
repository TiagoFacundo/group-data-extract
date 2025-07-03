
import React from 'react';
import { Wifi, WifiOff, Loader2, AlertCircle } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

interface ConnectionStatusProps {
  status: 'disconnected' | 'connecting' | 'connected' | 'error';
}

export const ConnectionStatus: React.FC<ConnectionStatusProps> = ({ status }) => {
  const getStatusConfig = () => {
    switch (status) {
      case 'disconnected':
        return {
          icon: <WifiOff className="h-5 w-5" />,
          text: 'Desconectado',
          color: 'bg-gray-500',
          textColor: 'text-gray-600'
        };
      case 'connecting':
        return {
          icon: <Loader2 className="h-5 w-5 animate-spin" />,
          text: 'Conectando...',
          color: 'bg-yellow-500',
          textColor: 'text-yellow-600'
        };
      case 'connected':
        return {
          icon: <Wifi className="h-5 w-5" />,
          text: 'Conectado',
          color: 'bg-green-500',
          textColor: 'text-green-600'
        };
      case 'error':
        return {
          icon: <AlertCircle className="h-5 w-5" />,
          text: 'Erro',
          color: 'bg-red-500',
          textColor: 'text-red-600'
        };
      default:
        return {
          icon: <WifiOff className="h-5 w-5" />,
          text: 'Desconectado',
          color: 'bg-gray-500',
          textColor: 'text-gray-600'
        };
    }
  };

  const config = getStatusConfig();

  return (
    <div className="flex items-center space-x-3">
      <div className={`p-2 rounded-full ${config.color.replace('bg-', 'bg-opacity-20 bg-')}`}>
        <div className={config.textColor}>
          {config.icon}
        </div>
      </div>
      <div>
        <p className="text-sm text-gray-600">Status</p>
        <p className={`text-lg font-semibold ${config.textColor}`}>
          {config.text}
        </p>
      </div>
    </div>
  );
};
