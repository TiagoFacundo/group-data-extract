import { useState, useEffect } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { useToast } from '@/hooks/use-toast';

export type ConnectionStatus = 'disconnected' | 'connecting' | 'connected' | 'error';

export const useWhatsAppConnection = () => {
  const [connectionStatus, setConnectionStatus] = useState<ConnectionStatus>('disconnected');
  const [connectionId, setConnectionId] = useState<string | null>(null);
  const { toast } = useToast();

  useEffect(() => {
    checkExistingConnection();
  }, []);

  const checkExistingConnection = async () => {
    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) return;

      const { data, error } = await supabase
        .from('whatsapp_connections')
        .select('*')
        .eq('user_id', user.id)
        .eq('is_active', true)
        .maybeSingle();

      if (error) throw error;

      if (data) {
        setConnectionId(data.id);
        setConnectionStatus('connected');
      }
    } catch (error) {
      console.error('Error checking connection:', error);
    }
  };

  const connect = async () => {
    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) {
        toast({
          title: "Erro de autenticação",
          description: "Você precisa estar logado para conectar",
          variant: "destructive"
        });
        return;
      }

      setConnectionStatus('connecting');

      // Simular escaneamento do QR (em produção, isso seria via websocket)
      setTimeout(async () => {
        const { data, error } = await supabase
          .from('whatsapp_connections')
          .insert({
            user_id: user.id,
            phone_number: '+55 11 99999-0000', // Placeholder
            is_active: true
          })
          .select()
          .single();

        if (error) {
          setConnectionStatus('error');
          toast({
            title: "Erro ao conectar",
            description: error.message,
            variant: "destructive"
          });
          return;
        }

        setConnectionId(data.id);
        setConnectionStatus('connected');
        toast({
          title: "Conectado!",
          description: "WhatsApp conectado com sucesso"
        });
      }, 3000);
    } catch (error) {
      setConnectionStatus('error');
      console.error('Error connecting:', error);
    }
  };

  const disconnect = async () => {
    try {
      if (!connectionId) return;

      const { error } = await supabase
        .from('whatsapp_connections')
        .update({ is_active: false })
        .eq('id', connectionId);

      if (error) throw error;

      setConnectionStatus('disconnected');
      setConnectionId(null);
      toast({
        title: "Desconectado",
        description: "WhatsApp desconectado com sucesso"
      });
    } catch (error) {
      console.error('Error disconnecting:', error);
      toast({
        title: "Erro ao desconectar",
        description: "Erro ao desconectar do WhatsApp",
        variant: "destructive"
      });
    }
  };

  return {
    connectionStatus,
    connectionId,
    connect,
    disconnect
  };
};
