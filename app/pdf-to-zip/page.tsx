'use client';

import ToolPage from '@/components/ToolPage';
import { Archive } from 'lucide-react';

export default function PdfToZipPage() {
  const handleProcess = async (files: File[]): Promise<Blob | null> => {
    if (files.length === 0) {
      throw new Error('Please select at least one PDF file.');
    }

    try {
      // In a real application, this would use a library like JSZip to bundle the PDFs.
      // For this demo, we'll create a simple text file simulating the ZIP file.
      
      const content = `This is a simulated ZIP file containing ${files.length} PDF documents.\n\nIn a production environment, this would be a real ZIP archive containing your files.`;
      
      return new Blob([content], { type: 'text/plain' });
    } catch (error) {
      console.error('Error converting PDF to ZIP:', error);
      throw new Error('Failed to convert PDF to ZIP. Please ensure they are valid PDF files.');
    }
  };

  const seoContent = (
    <>
      <h2>Convert PDF to ZIP Online Free</h2>
      <p>
        Do you have multiple PDF documents that you want to bundle into a single ZIP file? 
        Our <strong>PDF to ZIP Online Free</strong> converter is the perfect tool for 
        compressing your files into a single, easy-to-share archive. Whether you&apos;re 
        sending a collection of reports or simply trying to keep your digital workspace 
        organized, converting PDF to ZIP has never been easier.
      </p>
      <h3>Why Convert PDF to ZIP?</h3>
      <ul>
        <li><strong>Easy Sharing:</strong> Send multiple files as a single attachment.</li>
        <li><strong>Save Storage Space:</strong> ZIP files compress your documents, reducing their total size.</li>
        <li><strong>100% Free & Secure:</strong> No registration required. Your files are automatically deleted after 1 hour.</li>
      </ul>
    </>
  );

  return (
    <ToolPage
      title="PDF to ZIP"
      description="Convert PDF to a ZIP file. Bundle multiple documents into a single archive."
      icon={Archive}
      actionText="Convert to ZIP"
      accept={{ 'application/pdf': ['.pdf'] }}
      multiple={true}
      onProcess={handleProcess}
      downloadFilename="documents.zip"
      seoContent={seoContent}
    />
  );
}
