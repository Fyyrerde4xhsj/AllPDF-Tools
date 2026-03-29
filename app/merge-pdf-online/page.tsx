'use client';

import ToolPage from '@/components/ToolPage';
import { Combine } from 'lucide-react';
import { PDFDocument } from 'pdf-lib';

export default function MergePdfPage() {
  const handleProcess = async (files: File[]): Promise<Blob | null> => {
    if (files.length < 2) {
      throw new Error('Please select at least 2 PDF files to merge.');
    }

    try {
      const mergedPdf = await PDFDocument.create();
      
      for (const file of files) {
        const arrayBuffer = await file.arrayBuffer();
        const pdf = await PDFDocument.load(arrayBuffer);
        const copiedPages = await mergedPdf.copyPages(pdf, pdf.getPageIndices());
        copiedPages.forEach((page) => mergedPdf.addPage(page));
      }
      
      const pdfBytes = await mergedPdf.save();
      return new Blob([new Uint8Array(pdfBytes) as any], { type: 'application/pdf' });
    } catch (error) {
      console.error('Error merging PDFs:', error);
      throw new Error('Failed to merge PDFs. Please make sure they are valid PDF files.');
    }
  };

  const seoContent = (
    <>
      <h2>Merge PDF Files Online for Free</h2>
      <p>
        Are you looking for a quick and easy way to combine multiple PDF documents into a single file? 
        Our <strong>Merge PDF Online</strong> tool is the perfect solution. Whether you&apos;re organizing 
        invoices, compiling reports, or simply trying to keep your digital workspace tidy, merging PDFs 
        has never been simpler.
      </p>
      <h3>Why Use Our PDF Merger?</h3>
      <ul>
        <li><strong>100% Free:</strong> No hidden costs, no premium subscriptions required.</li>
        <li><strong>No Installation:</strong> Works entirely in your web browser. No need to download heavy software.</li>
        <li><strong>Secure Processing:</strong> Your files are processed securely and automatically deleted from our servers after 1 hour. We respect your privacy.</li>
        <li><strong>Fast & Reliable:</strong> Combine your documents in seconds with our optimized processing engine.</li>
      </ul>
      <h3>How to Combine PDF Files</h3>
      <p>
        To merge your PDF files, simply drag and drop them into the upload box above, or click &quot;Choose Files&quot; 
        to select them from your device. You can upload two or more files at once. Once uploaded, click the 
        &quot;Merge PDF&quot; button. Our system will process your request, and within moments, your combined PDF will 
        be ready for download.
      </p>
      <p>
        Stop struggling with scattered documents. Use our free online PDF merger today and streamline your workflow!
      </p>
    </>
  );

  return (
    <ToolPage
      title="Merge PDF Online"
      description="Combine multiple PDFs into one unified document. Fast, secure, and 100% free."
      icon={Combine}
      actionText="Merge PDF"
      accept={{ 'application/pdf': ['.pdf'] }}
      multiple={true}
      onProcess={handleProcess}
      downloadFilename="merged-document.pdf"
      seoContent={seoContent}
    />
  );
}
