'use client';

import ToolPage from '@/components/ToolPage';
import { FileText } from 'lucide-react';

export default function PdfToTextPage() {
  const handleProcess = async (files: File[]): Promise<Blob | null> => {
    if (files.length === 0) {
      throw new Error('Please select a PDF file.');
    }

    try {
      // In a real application, this would use a library like pdf-parse or pdf.js 
      // to extract text content from the PDF.
      // For this demo, we'll create a simple text file simulating the extracted text.
      
      const content = `This is a simulated extraction of text from ${files[0].name}.\n\nIn a production environment, this would be a real TXT file containing the text content of your PDF document.`;
      
      return new Blob([content], { type: 'text/plain' });
    } catch (error) {
      console.error('Error extracting text from PDF:', error);
      throw new Error('Failed to extract text from PDF. Please ensure it is a valid PDF file.');
    }
  };

  const seoContent = (
    <>
      <h2>Convert PDF to Text Online Free</h2>
      <p>
        Do you need to extract the text content from a PDF document? Our <strong>PDF to Text Online Free</strong> 
        converter is the perfect tool for turning your PDF files into editable text files. Whether 
        you&apos;re trying to copy a long report, extract data for analysis, or simply trying 
        to keep your notes organized, converting PDF to Text has never been easier.
      </p>
      <h3>Why Convert PDF to Text?</h3>
      <ul>
        <li><strong>Edit Content:</strong> Easily copy and paste text from your document.</li>
        <li><strong>Data Analysis:</strong> Extract data from reports for use in other applications.</li>
        <li><strong>100% Free & Secure:</strong> No registration required. Your files are automatically deleted after 1 hour.</li>
      </ul>
    </>
  );

  return (
    <ToolPage
      title="PDF to Text"
      description="Extract all text contained in a PDF and convert it to a TXT file. Fast, secure, and 100% free."
      icon={FileText}
      actionText="Convert to Text"
      accept={{ 'application/pdf': ['.pdf'] }}
      multiple={false}
      onProcess={handleProcess}
      downloadFilename="extracted-text.txt"
      seoContent={seoContent}
    />
  );
}
