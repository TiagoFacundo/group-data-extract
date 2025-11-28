import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { QrCodeGenerator } from '@/components/QrCodeGenerator';
import { GroupsList } from '@/components/GroupsList';
import { ExcelDownloader } from '@/components/ExcelDownloader';
import { ConnectionStatus } from '@/components/ConnectionStatus';
import { Smartphone, Users, Download, RefreshCw } from 'lucide-react';
import { useWhatsAppConnection } from '@/hooks/useWhatsAppConnection';
import { useWhatsAppGroups } from '@/hooks/useWhatsAppGroups';

const Index = () => {
  const [showQr, setShowQr] = useState(false);
  const { connectionStatus, connectionId, connect, disconnect } = useWhatsAppConnection();
  const { groups, loading } = useWhatsAppGroups(connectionId);

  const handleConnect = () => {
    setShowQr(true);
    connect();
    
    setTimeout(() => {
      setShowQr(false);
    }, 3000);
  };

  const handleDisconnect = () => {
    disconnect();
    setShowQr(false);
  };

  const totalMembers = groups.reduce((acc, group) => acc + group.memberCount, 0);

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-green-50 p-4">
      <div className="max-w-6xl mx-auto space-y-6">
        {/* Header */}
        <div className="text-center space-y-4 py-8">
          <div className="flex items-center justify-center space-x-3">
            <div className="p-3 bg-green-500 rounded-full">
              <Smartphone className="h-8 w-8 text-white" />
            </div>
            <h1 className="text-4xl font-bold bg-gradient-to-r from-green-600 to-green-800 bg-clip-text text-transparent">
              WhatsApp Groups Manager
            </h1>
          </div>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Conecte-se ao WhatsApp, extraia dados dos seus grupos e exporte para Excel de forma simples e segura.
          </p>
        </div>

        {/* Status e Estatísticas */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card className="border-0 shadow-lg bg-white/80 backdrop-blur">
            <CardContent className="p-6">
              <div className="flex items-center space-x-3">
                <ConnectionStatus status={connectionStatus} />
              </div>
            </CardContent>
          </Card>
          
          <Card className="border-0 shadow-lg bg-white/80 backdrop-blur">
            <CardContent className="p-6">
              <div className="flex items-center space-x-3">
                <Users className="h-8 w-8 text-blue-500" />
                <div>
                  <p className="text-sm text-gray-600">Grupos</p>
                  <p className="text-2xl font-bold text-blue-600">{groups.length}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-0 shadow-lg bg-white/80 backdrop-blur">
            <CardContent className="p-6">
              <div className="flex items-center space-x-3">
                <Users className="h-8 w-8 text-purple-500" />
                <div>
                  <p className="text-sm text-gray-600">Total Membros</p>
                  <p className="text-2xl font-bold text-purple-600">{totalMembers}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-0 shadow-lg bg-white/80 backdrop-blur">
            <CardContent className="p-6">
              <div className="flex items-center space-x-3">
                <Download className="h-8 w-8 text-green-500" />
                <div>
                  <p className="text-sm text-gray-600">Status</p>
                  <Badge variant={groups.length > 0 ? "default" : "secondary"} className="bg-green-500">
                    {groups.length > 0 ? "Pronto" : "Aguardando"}
                  </Badge>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Área Principal */}
        {connectionStatus === 'disconnected' && (
          <Card className="border-0 shadow-xl bg-white/90 backdrop-blur">
            <CardHeader className="text-center pb-6">
              <CardTitle className="text-2xl text-gray-800">Conectar ao WhatsApp</CardTitle>
              <p className="text-gray-600">
                Clique no botão abaixo para gerar o QR Code e conectar sua conta do WhatsApp
              </p>
            </CardHeader>
            <CardContent className="text-center">
              <Button 
                onClick={handleConnect}
                size="lg"
                className="bg-green-500 hover:bg-green-600 text-white px-8 py-3 text-lg font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all duration-300"
              >
                <Smartphone className="mr-2 h-5 w-5" />
                Conectar WhatsApp
              </Button>
            </CardContent>
          </Card>
        )}

        {/* QR Code */}
        {showQr && (
          <Card className="border-0 shadow-xl bg-white/90 backdrop-blur">
            <CardHeader className="text-center">
              <CardTitle className="text-2xl text-gray-800">Escaneie o QR Code</CardTitle>
              <p className="text-gray-600">
                Abra o WhatsApp no seu celular e escaneie o código abaixo
              </p>
            </CardHeader>
            <CardContent>
              <QrCodeGenerator />
            </CardContent>
          </Card>
        )}

        {/* Controles Conectado */}
        {connectionStatus === 'connected' && (
          <div className="flex justify-between items-center">
            <div className="flex items-center space-x-4">
              <Badge className="bg-green-500 text-white px-3 py-1">
                ✓ Conectado ao WhatsApp
              </Badge>
              {groups.length > 0 && (
                <ExcelDownloader groups={groups} />
              )}
            </div>
            <Button 
              variant="outline" 
              onClick={handleDisconnect}
              className="border-red-300 text-red-600 hover:bg-red-50"
            >
              <RefreshCw className="mr-2 h-4 w-4" />
              Desconectar
            </Button>
          </div>
        )}

        {/* Lista de Grupos */}
        {connectionStatus === 'connected' && groups.length > 0 && (
          <GroupsList groups={groups} />
        )}
      </div>
    </div>
  );
};

export default Index;
