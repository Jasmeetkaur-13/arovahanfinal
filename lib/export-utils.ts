// Export utilities for CSV, XLSX, and PDF

export interface ExportOptions {
  filename?: string;
  format: 'csv' | 'xlsx' | 'pdf';
}

// CSV Export
export function exportToCSV(data: any[], filename: string = 'export') {
  if (data.length === 0) return;

  // Get headers from first object
  const headers = Object.keys(data[0]);
  
  // Create CSV content
  const csvContent = [
    headers.join(','),
    ...data.map(row => 
      headers.map(header => {
        const value = row[header];
        // Handle nested objects and arrays
        if (typeof value === 'object' && value !== null) {
          return JSON.stringify(value);
        }
        // Escape commas and quotes
        return `"${String(value).replace(/"/g, '""')}"`;
      }).join(',')
    )
  ].join('\n');

  // Create blob and download
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const link = document.createElement('a');
  const url = URL.createObjectURL(blob);
  link.setAttribute('href', url);
  link.setAttribute('download', `${filename}.csv`);
  link.style.visibility = 'hidden';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

// XLSX Export (simplified - in production, use a library like xlsx)
export function exportToXLSX(data: any[], filename: string = 'export') {
  // For now, fallback to CSV
  // In production, use: import * as XLSX from 'xlsx';
  // const ws = XLSX.utils.json_to_sheet(data);
  // const wb = XLSX.utils.book_new();
  // XLSX.utils.book_append_sheet(wb, ws, 'Sheet1');
  // XLSX.writeFile(wb, `${filename}.xlsx`);
  
  exportToCSV(data, filename);
}

// PDF Export (simplified - in production, use a library like jsPDF or pdfmake)
export function exportToPDF(data: any[], filename: string = 'export') {
  // For now, create a simple HTML table and print
  // In production, use: import jsPDF from 'jspdf';
  // import 'jspdf-autotable';
  
  const headers = Object.keys(data[0]);
  const tableHtml = `
    <table border="1" style="border-collapse: collapse; width: 100%;">
      <thead>
        <tr>
          ${headers.map(h => `<th>${h}</th>`).join('')}
        </tr>
      </thead>
      <tbody>
        ${data.map(row => 
          `<tr>${headers.map(header => `<td>${row[header]}</td>`).join('')}</tr>`
        ).join('')}
      </tbody>
    </table>
  `;
  
  const printWindow = window.open('', '_blank');
  if (printWindow) {
    printWindow.document.write(`
      <html>
        <head><title>${filename}</title></head>
        <body>${tableHtml}</body>
      </html>
    `);
    printWindow.document.close();
    printWindow.print();
  }
}

// Main export function
export function exportData(data: any[], options: ExportOptions) {
  const filename = options.filename || 'export';
  
  switch (options.format) {
    case 'csv':
      exportToCSV(data, filename);
      break;
    case 'xlsx':
      exportToXLSX(data, filename);
      break;
    case 'pdf':
      exportToPDF(data, filename);
      break;
    default:
      exportToCSV(data, filename);
  }
}

