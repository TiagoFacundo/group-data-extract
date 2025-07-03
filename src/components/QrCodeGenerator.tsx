
import React, { useEffect, useRef } from 'react';
import QRCode from 'qrcode';
import { Loader2 } from 'lucide-react';

export const QrCodeGenerator = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (canvasRef.current) {
      // Gerar QR code simulado para WhatsApp Web
      const qrData = `whatsapp-web-session-${Date.now()}`;
      
      QRCode.toCanvas(canvasRef.current, qrData, {
        width: 256,
        margin: 2,
        color: {
          dark: '#000000',
          light: '#FFFFFF'
        }
      }, (error) => {
        if (error) console.error('Error generating QR code:', error);
      });
    }
  }, []);

  return (
    <div className="flex flex-col items-center space-y-6">
      <div className="p-6 bg-white rounded-2xl shadow-lg border">
        <canvas ref={canvasRef} className="block" />
      </div>
      
      <div className="flex items-center space-x-2 text-green-600">
        <Loader2 className="h-5 w-5 animate-spin" />
        <span className="text-lg font-medium">Aguardando escaneamento...</span>
      </div>
      
      <div className="text-center max-w-md text-gray-600">
        <p className="text-sm">
          1. Abra o WhatsApp no seu celular<br/>
          2. Toque em Menu (⋮) e selecione "Aparelhos conectados"<br/>
          3. Toque em "Conectar um aparelho"<br/>
          4. Aponte seu celular para esta tela para capturar o código
        </p>
      </div>
    </div>
  );
};
