'use client';

import ToolPage from '@/components/ToolPage';
import { LayoutGrid } from 'lucide-react';
import { PDFDocument } from 'pdf-lib';
import { useState } from 'react';

export default function OrganizePdfPage() {
  const [pageSequence, setPageSequence] = useState('');

  const handleProcess = async (files: File[]): Promise<Blob | null> => {
    if (files.length === 0) {
      throw new Error('Please select a PDF file.');
    }
    
    if (!pageSequence || pageSequence.trim() === '') {
      throw new Error('Please enter a new page sequence (e.g., 2, 1, 3).');
    }

    try {
      const arrayBuffer = await files[0].arrayBuffer();
      const pdfDoc = await PDFDocument.load(arrayBuffer);
      const totalPages = pdfDoc.getPageCount();
      
      // Parse page sequence
      const sequence: number[] = [];
      const parts = pageSequence.split(',');
      for (const part of parts) {
        const p = parseInt(part.trim());
        if (!isNaN(p) && p > 0 && p <= totalPages) sequence.push(p - 1);
      }

      if (sequence.length === 0) {
        throw new Error('No valid page numbers found in sequence.');
      }

      const newPdf = await PDFDocument.create();
      const copiedPages = await newPdf.copyPages(pdfDoc, sequence);
      copiedPages.forEach(page => newPdf.addPage(page));
      
      const pdfBytes = await newPdf.save();
      return new Blob([new Uint8Array(pdfBytes) as any], { type: 'application/pdf' });
    } catch (error: any) {
      console.error('Error organizing PDF:', error);
      throw new Error(error.message || 'Failed to organize PDF. Please ensure it is a valid PDF file.');
    }
  };

  const seoContent = (
    <>
      <h2>Organize PDF Pages Online Free</h2>
      <p>
        Do you need to reorder the pages in your PDF document? Our <strong>Organize PDF Online Free</strong> 
        tool allows you to sort, add, and delete pages from your PDF files. Whether you&apos;re 
        moving a cover page to the front or reordering a report, organizing your PDFs 
        has never been easier.
      </p>
      <h3>How to Sort PDF Pages</h3>
      <p>
        Simply upload your PDF, enter the new page sequence (e.g., &quot;2, 1, 3&quot;), 
        and click the &quot;Organize PDF&quot; button. Our system will generate a new PDF document 
        with the pages in the exact order you specified.
      </p>
    </>
  );

  return (
    <ToolPage
      title="Organize PDF"
      description="Sort, add and delete PDF pages. Reorder your document exactly how you want it."
      icon={LayoutGrid}
      actionText="Organize PDF"
      accept={{ 'application/pdf': ['.pdf'] }}
      multiple={false}
      onProcess={handleProcess}
      downloadFilename="organized-document.pdf"
      seoContent={seoContent}
    >
      <div className="max-w-xs mx-auto text-left">
        <label className="block text-sm font-medium text-slate-700 mb-2">
          New Page Sequence:
        </label>
        <input 
          type="text" 
          value={pageSequence}
          onChange={(e) => setPageSequence(e.target.value)}
          placeholder="e.g. 2, 1, 3, 4-6"
          className="w-full px-4 py-3 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 shadow-sm"
        />
        <p className="text-xs text-slate-500 mt-2">
          Enter the new order of page numbers separated by commas.
        </p>
      </div>
    </ToolPage>
  );
}
