
import React from 'react';
import { Button } from '@/components/ui/button';
import { Download, FileSpreadsheet } from 'lucide-react';
import * as XLSX from 'exceljs';

interface Member {
  name: string;
  phone: string;
}

interface Group {
  id: string;
  name: string;
  memberCount: number;
  members: Member[];
}

interface ExcelDownloaderProps {
  groups: Group[];
}

export const ExcelDownloader: React.FC<ExcelDownloaderProps> = ({ groups }) => {
  const generateExcelFile = async () => {
    const workbook = new XLSX.Workbook();
    const worksheet = workbook.addWorksheet('Grupos WhatsApp');

    // Configurar cabeçalhos
    worksheet.columns = [
      { header: 'Nome do Grupo', key: 'groupName', width: 25 },
      { header: 'Nome do Contato', key: 'contactName', width: 25 },
      { header: 'Número de Telefone', key: 'phoneNumber', width: 20 }
    ];

    // Estilizar cabeçalho
    worksheet.getRow(1).font = { bold: true, color: { argb: 'FFFFFF' } };
    worksheet.getRow(1).fill = {
      type: 'pattern',
      pattern: 'solid',
      fgColor: { argb: '25D366' } // Verde WhatsApp
    };

    // Adicionar dados
    groups.forEach(group => {
      group.members.forEach(member => {
        worksheet.addRow({
          groupName: group.name,
          contactName: member.name,
          phoneNumber: member.phone
        });
      });
    });

    // Adicionar bordas e formatação
    worksheet.eachRow((row, rowNumber) => {
      row.eachCell((cell) => {
        cell.border = {
          top: { style: 'thin' },
          left: { style: 'thin' },
          bottom: { style: 'thin' },
          right: { style: 'thin' }
        };
        
        if (rowNumber > 1) {
          cell.fill = {
            type: 'pattern',
            pattern: 'solid',
            fgColor: { argb: rowNumber % 2 === 0 ? 'F8F9FA' : 'FFFFFF' }
          };
        }
      });
    });

    // Gerar arquivo e download
    const buffer = await workbook.xlsx.writeBuffer();
    const blob = new Blob([buffer], { 
      type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' 
    });
    
    const url = window.URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `grupos-whatsapp-${new Date().toISOString().split('T')[0]}.xlsx`;
    link.click();
    
    window.URL.revokeObjectURL(url);
  };

  const totalContacts = groups.reduce((acc, group) => acc + group.members.length, 0);

  return (
    <Button 
      onClick={generateExcelFile}
      className="bg-green-500 hover:bg-green-600 text-white font-semibold px-6 py-2 rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 flex items-center space-x-2"
    >
      <FileSpreadsheet className="h-5 w-5" />
      <Download className="h-4 w-4" />
      <span>Baixar Excel ({totalContacts} contatos)</span>
    </Button>
  );
};
