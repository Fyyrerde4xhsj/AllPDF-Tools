'use client';

import ToolPage from '@/components/ToolPage';
import { FileOutput } from 'lucide-react';
import { PDFDocument } from 'pdf-lib';
import { useState } from 'react';

export default function ExtractPdfPage() {
  const [pagesToExtract, setPagesToExtract] = useState('');

  const handleProcess = async (files: File[]): Promise<Blob | null> => {
    if (files.length === 0) {
      throw new Error('Please select a PDF file.');
    }
    
    if (!pagesToExtract || pagesToExtract.trim() === '') {
      throw new Error('Please enter page numbers to extract (e.g., 1, 3-5).');
    }

    try {
      const arrayBuffer = await files[0].arrayBuffer();
      const pdfDoc = await PDFDocument.load(arrayBuffer);
      const totalPages = pdfDoc.getPageCount();
      
      // Parse pages to extract
      const pages = new Set<number>();
      const parts = pagesToExtract.split(',');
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

      const newPdf = await PDFDocument.create();
      const indicesToKeep = Array.from(pages).sort((a, b) => a - b);
      
      const copiedPages = await newPdf.copyPages(pdfDoc, indicesToKeep);
      copiedPages.forEach(page => newPdf.addPage(page));
      
      const pdfBytes = await newPdf.save();
      return new Blob([new Uint8Array(pdfBytes) as any], { type: 'application/pdf' });
    } catch (error: any) {
      console.error('Error extracting pages:', error);
      throw new Error(error.message || 'Failed to extract pages. Please ensure it is a valid PDF file.');
    }
  };

  const seoContent = (
    <>
      <h2>Extract PDF Pages Online Free</h2>
      <p>
        Do you need to extract specific pages from a PDF document? Our <strong>Extract PDF Pages Online Free</strong> 
        tool allows you to quickly get a new document containing only the pages you want. Whether it&apos;s a 
        single page or a range of pages, extracting content has never been easier.
      </p>
      <h3>How to Extract Pages from PDF</h3>
      <p>
        Simply upload your PDF, enter the page numbers you want to keep (e.g., &quot;1, 3, 5-8&quot;), 
        and click the &quot;Extract Pages&quot; button. Our system will generate a new PDF document 
        containing only the pages you selected.
      </p>
    </>
  );

  return (
    <ToolPage
      title="Extract PDF Pages"
      description="Get a new document containing only the desired pages. Fast, secure, and 100% free."
      icon={FileOutput}
      actionText="Extract Pages"
      accept={{ 'application/pdf': ['.pdf'] }}
      multiple={false}
      onProcess={handleProcess}
      downloadFilename="extracted-document.pdf"
      seoContent={seoContent}
    >
      <div className="max-w-xs mx-auto text-left">
        <label className="block text-sm font-medium text-slate-700 mb-2">
          Pages to Extract:
        </label>
        <input 
          type="text" 
          value={pagesToExtract}
          onChange={(e) => setPagesToExtract(e.target.value)}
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
