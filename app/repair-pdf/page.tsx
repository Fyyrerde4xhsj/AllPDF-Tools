'use client';

import ToolPage from '@/components/ToolPage';
import { Wrench } from 'lucide-react';
import { PDFDocument } from 'pdf-lib';

export default function RepairPdfPage() {
  const handleProcess = async (files: File[]): Promise<Blob | null> => {
    if (files.length === 0) {
      throw new Error('Please select a PDF file.');
    }

    try {
      const arrayBuffer = await files[0].arrayBuffer();
      // Attempt to load with ignoreEncryption to see if it's readable
      const pdfDoc = await PDFDocument.load(arrayBuffer, { ignoreEncryption: true });
      
      // Saving it can sometimes fix minor corruption by rebuilding the cross-reference table.
      const pdfBytes = await pdfDoc.save();
      
      return new Blob([new Uint8Array(pdfBytes) as any], { type: 'application/pdf' });
    } catch (error) {
      console.error('Error repairing PDF:', error);
      throw new Error('Failed to repair PDF. This document might be too damaged for our online tool.');
    }
  };

  const seoContent = (
    <>
      <h2>Repair Damaged PDF Online Free</h2>
      <p>
        Is your PDF file corrupted or won&apos;t open? Our <strong>Repair PDF Online Free</strong> 
        tool can help you recover data from damaged PDF documents. Whether it&apos;s a broken 
        cross-reference table or a minor syntax error, our system attempts to rebuild 
        the PDF structure so you can access your content again.
      </p>
      <h3>How to Fix a Corrupt PDF</h3>
      <p>
        Simply upload your damaged PDF and click the &quot;Repair PDF&quot; button. Our tool 
        will analyze the file and attempt to restore its structure. While not all 
        severely damaged files can be recovered, many common corruption issues 
        can be fixed in seconds.
      </p>
    </>
  );

  return (
    <ToolPage
      title="Repair PDF"
      description="Repair a damaged PDF and recover data from corrupt PDF documents."
      icon={Wrench}
      actionText="Repair PDF"
      accept={{ 'application/pdf': ['.pdf'] }}
      multiple={false}
      onProcess={handleProcess}
      downloadFilename="repaired-document.pdf"
      seoContent={seoContent}
    />
  );
}
