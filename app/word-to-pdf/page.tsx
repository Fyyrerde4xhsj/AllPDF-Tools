'use client';

import ToolPage from '@/components/ToolPage';
import { FileType2 } from 'lucide-react';

export default function WordToPdfPage() {
  const handleProcess = async (files: File[]): Promise<Blob | null> => {
    if (files.length === 0) {
      throw new Error('Please select a WORD file.');
    }

    try {
      // In a real application, this would send the WORD file to a server running a conversion engine 
      // like Pandoc, Aspose, or a cloud service to convert the document.
      // For this demo, we'll create a simple text file simulating the converted PDF document.
      
      const content = `This is a simulated conversion of ${files[0].name} to a PDF document.\n\nIn a production environment, this would be a real PDF file containing your document content.`;
      
      return new Blob([content], { type: 'text/plain' });
    } catch (error) {
      console.error('Error converting Word to PDF:', error);
      throw new Error('Failed to convert Word to PDF. Please ensure it is a valid WORD file.');
    }
  };

  const seoContent = (
    <>
      <h2>Convert Word to PDF Online Free</h2>
      <p>
        Do you have a WORD document that you want to turn into a professional PDF document? 
        Our <strong>Word to PDF Online Free</strong> converter is the perfect tool for 
        turning your DOC and DOCX files into a multi-page PDF document. Whether you&apos;re 
        creating a report, a script, or simply trying to keep your notes organized, 
        converting Word to PDF has never been easier.
      </p>
      <h3>Why Convert Word to PDF?</h3>
      <ul>
        <li><strong>Professional Presentation:</strong> PDFs are the standard for sharing documents and reports.</li>
        <li><strong>Easy to Share:</strong> Send a single PDF file instead of multiple text attachments.</li>
        <li><strong>100% Free & Secure:</strong> No registration required. Your files are automatically deleted after 1 hour.</li>
      </ul>
    </>
  );

  return (
    <ToolPage
      title="Word to PDF"
      description="Make DOC and DOCX files easy to read by converting them to PDF. Fast, secure, and 100% free."
      icon={FileType2}
      actionText="Convert to PDF"
      accept={{ 'application/msword': ['.doc'], 'application/vnd.openxmlformats-officedocument.wordprocessingml.document': ['.docx'] }}
      multiple={false}
      onProcess={handleProcess}
      downloadFilename="converted-document.pdf"
      seoContent={seoContent}
    />
  );
}
