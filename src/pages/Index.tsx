
import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { QrCodeGenerator } from '@/components/QrCodeGenerator';
import { GroupsList } from '@/components/GroupsList';
import { ExcelDownloader } from '@/components/ExcelDownloader';
import { ConnectionStatus } from '@/components/ConnectionStatus';
import { Smartphone, Users, Download, RefreshCw } from 'lucide-react';

const Index = () => {
  const [connectionStatus, setConnectionStatus] = useState<'disconnected' | 'connecting' | 'connected' | 'error'>('disconnected');
  const [groups, setGroups] = useState([]);
  const [showQr, setShowQr] = useState(false);

  // Simular processo de conexão WhatsApp
  const handleConnect = () => {
    setShowQr(true);
    setConnectionStatus('connecting');
    
    // Simular escaneamento do QR e conexão
    setTimeout(() => {
      setConnectionStatus('connected');
      setShowQr(false);
      loadGroups();
    }, 3000);
  };

  const loadGroups = () => {
    // Dados simulados dos grupos WhatsApp
    const mockGroups = [
      {
        id: '1',
        name: 'Família Silva',
        memberCount: 8,
        members: [
          { name: 'João Silva', phone: '+55 11 99999-1234' },
          { name: 'Maria Silva', phone: '+55 11 99999-5678' },
          { name: 'Pedro Silva', phone: '+55 11 99999-9012' },
          { name: 'Ana Silva', phone: '+55 11 99999-3456' },
          { name: 'Carlos Silva', phone: '+55 11 99999-7890' },
          { name: 'Lucia Silva', phone: '+55 11 99999-2345' },
          { name: 'Roberto Silva', phone: '+55 11 99999-6789' },
          { name: 'Fernanda Silva', phone: '+55 11 99999-0123' }
        ]
      },
      {
        id: '2',
        name: 'Trabalho - Equipe Dev',
        memberCount: 12,
        members: [
          { name: 'Alexandre Santos', phone: '+55 11 98888-1111' },
          { name: 'Beatriz Costa', phone: '+55 11 98888-2222' },
          { name: 'Cláudio Lima', phone: '+55 11 98888-3333' },
          { name: 'Daniela Rocha', phone: '+55 11 98888-4444' },
          { name: 'Eduardo Ferreira', phone: '+55 11 98888-5555' },
          { name: 'Fabiana Alves', phone: '+55 11 98888-6666' },
          { name: 'Gabriel Oliveira', phone: '+55 11 98888-7777' },
          { name: 'Helena Martins', phone: '+55 11 98888-8888' },
          { name: 'Igor Souza', phone: '+55 11 98888-9999' },
          { name: 'Juliana Pereira', phone: '+55 11 98888-0000' },
          { name: 'Leonardo Castro', phone: '+55 11 98888-1122' },
          { name: 'Mariana Ribeiro', phone: '+55 11 98888-3344' }
        ]
      },
      {
        id: '3',
        name: 'Amigos da Faculdade',
        memberCount: 15,
        members: [
          { name: 'André Vieira', phone: '+55 11 97777-1111' },
          { name: 'Bruna Cardoso', phone: '+55 11 97777-2222' },
          { name: 'Caio Mendes', phone: '+55 11 97777-3333' },
          { name: 'Diana Campos', phone: '+55 11 97777-4444' },
          { name: 'Erick Barbosa', phone: '+55 11 97777-5555' },
          { name: 'Flávia Monteiro', phone: '+55 11 97777-6666' },
          { name: 'Gustavo Reis', phone: '+55 11 97777-7777' },
          { name: 'Isabela Torres', phone: '+55 11 97777-8888' },
          { name: 'João Pedro Dias', phone: '+55 11 97777-9999' },
          { name: 'Karen Lopes', phone: '+55 11 97777-0000' },
          { name: 'Lucas Araújo', phone: '+55 11 97777-1122' },
          { name: 'Natália Freitas', phone: '+55 11 97777-3344' },
          { name: 'Otávio Nunes', phone: '+55 11 97777-5566' },
          { name: 'Paula Moreira', phone: '+55 11 97777-7788' },
          { name: 'Rafael Teixeira', phone: '+55 11 97777-9900' }
        ]
      },
      {
        id: '4',
        name: 'Condomínio Bloco A',
        memberCount: 6,
        members: [
          { name: 'Antônio Carvalho', phone: '+55 11 96666-1111' },
          { name: 'Bárbara Nascimento', phone: '+55 11 96666-2222' },
          { name: 'César Gomes', phone: '+55 11 96666-3333' },
          { name: 'Débora Pinto', phone: '+55 11 96666-4444' },
          { name: 'Evandro Macedo', phone: '+55 11 96666-5555' },
          { name: 'Giovana Farias', phone: '+55 11 96666-6666' }
        ]
      }
    ];
    
    setGroups(mockGroups);
  };

  const handleDisconnect = () => {
    setConnectionStatus('disconnected');
    setGroups([]);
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
