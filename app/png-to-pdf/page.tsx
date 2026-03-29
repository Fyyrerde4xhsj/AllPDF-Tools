'use client';

import ToolPage from '@/components/ToolPage';
import { FileImage } from 'lucide-react';
import { PDFDocument } from 'pdf-lib';

export default function PngToPdfPage() {
  const handleProcess = async (files: File[]): Promise<Blob | null> => {
    if (files.length === 0) {
      throw new Error('Please select at least one PNG image.');
    }

    try {
      const pdfDoc = await PDFDocument.create();
      
      for (const file of files) {
        const arrayBuffer = await file.arrayBuffer();
        const image = await pdfDoc.embedPng(arrayBuffer);
        const { width, height } = image.scale(1);
        const page = pdfDoc.addPage([width, height]);
        page.drawImage(image, { x: 0, y: 0, width, height });
      }
      
      const pdfBytes = await pdfDoc.save();
      return new Blob([new Uint8Array(pdfBytes) as any], { type: 'application/pdf' });
    } catch (error) {
      console.error('Error converting PNG to PDF:', error);
      throw new Error('Failed to convert PNG to PDF. Please ensure they are valid PNG files.');
    }
  };

  const seoContent = (
    <>
      <h2>Convert PNG to PDF Online Free</h2>
      <p>
        Do you have multiple PNG images that you want to combine into a single PDF document? 
        Our <strong>PNG to PDF Online Free</strong> converter is the perfect tool for 
        turning your images into a professional PDF file. Whether you&apos;re creating a 
        digital portfolio, a presentation, or simply trying to keep your files organized, 
        converting PNG to PDF has never been easier.
      </p>
      <h3>Why Convert PNG to PDF?</h3>
      <ul>
        <li><strong>Combine Multiple Images:</strong> Turn a series of PNGs into a single, multi-page PDF document.</li>
        <li><strong>Professional Presentation:</strong> PDFs are the standard for sharing documents and portfolios.</li>
        <li><strong>Easy to Share:</strong> Send a single PDF file instead of multiple image attachments.</li>
        <li><strong>100% Free & Secure:</strong> No registration required. Your files are automatically deleted after 1 hour.</li>
      </ul>
    </>
  );

  return (
    <ToolPage
      title="PNG to PDF"
      description="Convert PNG images to PDF in seconds. Fast, secure, and 100% free."
      icon={FileImage}
      actionText="Convert to PDF"
      accept={{ 'image/png': ['.png'] }}
      multiple={true}
      onProcess={handleProcess}
      downloadFilename="converted-images.pdf"
      seoContent={seoContent}
    />
  );
}
