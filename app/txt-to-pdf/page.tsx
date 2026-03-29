'use client';

import ToolPage from '@/components/ToolPage';
import { FileText } from 'lucide-react';
import { PDFDocument, StandardFonts, rgb } from 'pdf-lib';

export default function TxtToPdfPage() {
  const handleProcess = async (files: File[]): Promise<Blob | null> => {
    if (files.length === 0) {
      throw new Error('Please select a TXT file.');
    }

    try {
      const text = await files[0].text();
      const pdfDoc = await PDFDocument.create();
      const font = await pdfDoc.embedFont(StandardFonts.Helvetica);
      const fontSize = 12;
      const margin = 50;
      
      const page = pdfDoc.addPage();
      const { width, height } = page.getSize();
      
      const lines = text.split('\n');
      let y = height - margin;
      
      for (const line of lines) {
        if (y < margin) {
          const newPage = pdfDoc.addPage();
          y = height - margin;
          newPage.drawText(line, { x: margin, y, size: fontSize, font, color: rgb(0, 0, 0) });
        } else {
          page.drawText(line, { x: margin, y, size: fontSize, font, color: rgb(0, 0, 0) });
        }
        y -= fontSize + 5;
      }
      
      const pdfBytes = await pdfDoc.save();
      return new Blob([new Uint8Array(pdfBytes) as any], { type: 'application/pdf' });
    } catch (error) {
      console.error('Error converting TXT to PDF:', error);
      throw new Error('Failed to convert TXT to PDF. Please ensure it is a valid text file.');
    }
  };

  const seoContent = (
    <>
      <h2>Convert TXT to PDF Online Free</h2>
      <p>
        Do you have a simple text file that you want to turn into a professional PDF document? 
        Our <strong>TXT to PDF Online Free</strong> converter is the perfect tool for 
        turning your plain text into a multi-page PDF document. Whether you&apos;re 
        creating a report, a script, or simply trying to keep your notes organized, 
        converting TXT to PDF has never been easier.
      </p>
      <h3>Why Convert TXT to PDF?</h3>
      <ul>
        <li><strong>Professional Presentation:</strong> PDFs are the standard for sharing documents and reports.</li>
        <li><strong>Easy to Share:</strong> Send a single PDF file instead of multiple text attachments.</li>
        <li><strong>100% Free & Secure:</strong> No registration required. Your files are automatically deleted after 1 hour.</li>
      </ul>
    </>
  );

  return (
    <ToolPage
      title="TXT to PDF"
      description="Convert TXT documents to PDF in seconds. Fast, secure, and 100% free."
      icon={FileText}
      actionText="Convert to PDF"
      accept={{ 'text/plain': ['.txt'] }}
      multiple={false}
      onProcess={handleProcess}
      downloadFilename="converted-document.pdf"
      seoContent={seoContent}
    />
  );
}
