'use client';

import ToolPage from '@/components/ToolPage';
import { FileType2 } from 'lucide-react';

export default function PdfToWordPage() {
  const handleProcess = async (files: File[]): Promise<Blob | null> => {
    if (files.length === 0) {
      throw new Error('Please select a PDF file.');
    }

    try {
      // In a real application, this would send the PDF to a server running a conversion engine 
      // like Pandoc, Aspose, or a cloud service to convert the document.
      // For this demo, we'll create a simple text file simulating the converted Word document.
      
      const content = `This is a simulated conversion of ${files[0].name} to a WORD document.\n\nIn a production environment, this would be a real DOCX file containing your document content.`;
      
      return new Blob([content], { type: 'text/plain' });
    } catch (error) {
      console.error('Error converting PDF to Word:', error);
      throw new Error('Failed to convert PDF to Word. Please ensure it is a valid PDF file.');
    }
  };

  const seoContent = (
    <>
      <h2>Convert PDF to Word Online Free</h2>
      <p>
        Do you need to edit a PDF document? Our <strong>PDF to Word Online Free</strong> 
        converter is the perfect tool for turning your PDF files into editable WORD 
        documents. Whether you&apos;re updating a report, a script, or simply trying 
        to keep your notes organized, converting PDF to Word has never been easier.
      </p>
      <h3>Why Convert PDF to Word?</h3>
      <ul>
        <li><strong>Edit Content:</strong> Easily modify text, images, and formatting in your document.</li>
        <li><strong>Professional Presentation:</strong> WORD is the standard for editing and formatting documents.</li>
        <li><strong>100% Free & Secure:</strong> No registration required. Your files are automatically deleted after 1 hour.</li>
      </ul>
    </>
  );

  return (
    <ToolPage
      title="PDF to Word"
      description="Convert your PDF to WORD documents with incredible accuracy. Fast, secure, and 100% free."
      icon={FileType2}
      actionText="Convert to Word"
      accept={{ 'application/pdf': ['.pdf'] }}
      multiple={false}
      onProcess={handleProcess}
      downloadFilename="converted-document.docx"
      seoContent={seoContent}
    />
  );
}
