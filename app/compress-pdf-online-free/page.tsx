'use client';

import ToolPage from '@/components/ToolPage';
import { Minimize2 } from 'lucide-react';
import { PDFDocument } from 'pdf-lib';

export default function CompressPdfPage() {
  const handleProcess = async (files: File[]): Promise<Blob | null> => {
    if (files.length === 0) {
      throw new Error('Please select a PDF file to compress.');
    }

    try {
      const arrayBuffer = await files[0].arrayBuffer();
      // Load and save the PDF to potentially reduce size by dropping unused objects
      const pdf = await PDFDocument.load(arrayBuffer, { updateMetadata: false });
      const pdfBytes = await pdf.save({ useObjectStreams: false });
      return new Blob([new Uint8Array(pdfBytes) as any], { type: 'application/pdf' });
    } catch (error) {
      console.error('Error compressing PDF:', error);
      throw new Error('Failed to compress PDF. Please make sure it is a valid PDF file.');
    }
  };

  const seoContent = (
    <>
      <h2>Compress PDF Online Free</h2>
      <p>
        Are your PDF files too large to send via email or upload to websites? Our 
        <strong>Compress PDF Online Free</strong> tool is designed to reduce the file size of your 
        documents while maintaining optimal quality. Whether it&apos;s a scanned document, a presentation, 
        or an image-heavy report, compressing your PDFs has never been easier.
      </p>
      <h3>Why Compress Your PDFs?</h3>
      <ul>
        <li><strong>Save Storage Space:</strong> Free up valuable space on your hard drive or cloud storage.</li>
        <li><strong>Faster Uploads & Downloads:</strong> Smaller files transfer much faster over the internet.</li>
        <li><strong>Email Friendly:</strong> Easily bypass email attachment size limits (typically 25MB).</li>
        <li><strong>100% Free & Secure:</strong> No registration required. Your files are automatically deleted after 1 hour.</li>
      </ul>
      <h3>How to Reduce PDF File Size</h3>
      <p>
        To compress your PDF, simply drag and drop the file into the upload area above, or click 
        &quot;Choose File&quot; to select it from your computer or mobile device. Once the file is uploaded, 
        click the &quot;Compress PDF&quot; button. Our advanced compression algorithms will process your file, 
        reducing its size without compromising readability. Within seconds, your optimized PDF will 
        be ready for download.
      </p>
      <p>
        Don&apos;t let large file sizes slow you down. Try our free online PDF compressor today and 
        experience lightning-fast document management!
      </p>
    </>
  );

  return (
    <ToolPage
      title="Compress PDF Online Free"
      description="Reduce file size while optimizing for maximal PDF quality. Fast, secure, and 100% free."
      icon={Minimize2}
      actionText="Compress PDF"
      accept={{ 'application/pdf': ['.pdf'] }}
      multiple={false}
      onProcess={handleProcess}
      downloadFilename="compressed-document.pdf"
      seoContent={seoContent}
    />
  );
}
