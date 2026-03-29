'use client';

import ToolPage from '@/components/ToolPage';
import { Trash2 } from 'lucide-react';
import { PDFDocument } from 'pdf-lib';
import { useState } from 'react';

export default function RemovePagesPage() {
  const [pagesToRemove, setPagesToRemove] = useState('');

  const handleProcess = async (files: File[]): Promise<Blob | null> => {
    if (files.length === 0) {
      throw new Error('Please select a PDF file.');
    }
    
    if (!pagesToRemove || pagesToRemove.trim() === '') {
      throw new Error('Please enter page numbers to remove (e.g., 1, 3-5).');
    }

    try {
      const arrayBuffer = await files[0].arrayBuffer();
      const pdfDoc = await PDFDocument.load(arrayBuffer);
      const totalPages = pdfDoc.getPageCount();
      
      // Parse pages to remove
      const pages = new Set<number>();
      const parts = pagesToRemove.split(',');
      for (const part of parts) {
        const range = part.trim().split('-');
        if (range.length === 1) {
          const p = parseInt(range[0]);
          if (!isNaN(p) && p > 0 && p <= totalPages) pages.add(p - 1);
        } else if (range.length === 2) {
          const start = parseInt(range[0]);
          const end = parseInt(range[1]);
          if (!isNaN(start) && !isNaN(end)) {
            for (let i = Math.min(start, end); i <= Math.max(start, end); i++) {
              if (i > 0 && i <= totalPages) pages.add(i - 1);
            }
          }
        }
      }

      if (pages.size === 0) {
        throw new Error('No valid page numbers found.');
      }

      if (pages.size >= totalPages) {
        throw new Error('You cannot remove all pages from the PDF.');
      }

      const newPdf = await PDFDocument.create();
      const allIndices = Array.from({ length: totalPages }, (_, i) => i);
      const indicesToKeep = allIndices.filter(i => !pages.has(i));
      
      const copiedPages = await newPdf.copyPages(pdfDoc, indicesToKeep);
      copiedPages.forEach(page => newPdf.addPage(page));
      
      const pdfBytes = await newPdf.save();
      return new Blob([new Uint8Array(pdfBytes) as any], { type: 'application/pdf' });
    } catch (error: any) {
      console.error('Error removing pages:', error);
      throw new Error(error.message || 'Failed to remove pages. Please ensure it is a valid PDF file.');
    }
  };

  const seoContent = (
    <>
      <h2>Remove PDF Pages Online Free</h2>
      <p>
        Do you have a PDF document with unnecessary pages? Our <strong>Remove PDF Pages Online Free</strong> 
        tool allows you to quickly delete specific pages from your PDF files. Whether it&apos;s a blank page, 
        an outdated section, or sensitive information you want to exclude, removing pages has never been easier.
      </p>
      <h3>How to Delete Pages from PDF</h3>
      <p>
        Simply upload your PDF, enter the page numbers you want to remove (e.g., &quot;1, 3, 5-8&quot;), 
        and click the &quot;Remove Pages&quot; button. Our system will generate a new PDF document 
        containing only the pages you want to keep.
      </p>
    </>
  );

  return (
    <ToolPage
      title="Remove Pages"
      description="Remove pages from a PDF document. Fast, secure, and 100% free."
      icon={Trash2}
      actionText="Remove Pages"
      accept={{ 'application/pdf': ['.pdf'] }}
      multiple={false}
      onProcess={handleProcess}
      downloadFilename="modified-document.pdf"
      seoContent={seoContent}
    >
      <div className="max-w-xs mx-auto text-left">
        <label className="block text-sm font-medium text-slate-700 mb-2">
          Pages to Remove:
        </label>
        <input 
          type="text" 
          value={pagesToRemove}
          onChange={(e) => setPagesToRemove(e.target.value)}
          placeholder="e.g. 1, 3, 5-8"
          className="w-full px-4 py-3 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 shadow-sm"
        />
        <p className="text-xs text-slate-500 mt-2">
          Enter page numbers or ranges separated by commas.
        </p>
      </div>
    </ToolPage>
  );
}
