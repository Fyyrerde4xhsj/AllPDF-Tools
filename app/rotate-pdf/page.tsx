'use client';

import React, { useState } from 'react';
import ToolPage from '@/components/ToolPage';
import { RotateCw } from 'lucide-react';
import { PDFDocument, degrees } from 'pdf-lib';

export default function RotatePdfPage() {
  const [rotationAngle, setRotationAngle] = useState(90);

  const handleProcess = async (files: File[]): Promise<Blob | null> => {
    if (files.length === 0) {
      throw new Error('Please select a PDF file.');
    }

    try {
      const arrayBuffer = await files[0].arrayBuffer();
      const pdf = await PDFDocument.load(arrayBuffer);
      
      const pages = pdf.getPages();
      pages.forEach(page => {
        // Rotate each page by the selected angle
        const currentRotation = page.getRotation().angle;
        page.setRotation(degrees(currentRotation + rotationAngle));
      });
      
      const pdfBytes = await pdf.save();
      return new Blob([new Uint8Array(pdfBytes) as any], { type: 'application/pdf' });
    } catch (error) {
      console.error('Error rotating PDF:', error);
      throw new Error('Failed to rotate PDF. Please make sure it is a valid PDF file.');
    }
  };

  const seoContent = (
    <>
      <h2>Rotate PDF Online Free</h2>
      <p>
        Are your PDF pages upside down or sideways? Our <strong>Rotate PDF Online Free</strong> 
        tool allows you to quickly and easily fix the orientation of your documents. Whether 
        you scanned a document incorrectly or received a file that&apos;s hard to read, rotating 
        your PDFs ensures they are presented perfectly.
      </p>
      <h3>Why Rotate Your PDFs?</h3>
      <ul>
        <li><strong>Improve Readability:</strong> Fix scanned documents that are upside down or sideways.</li>
        <li><strong>Professional Presentation:</strong> Ensure all pages in a report or portfolio are oriented correctly.</li>
        <li><strong>Easy to Use:</strong> Rotate all pages with a single click.</li>
        <li><strong>100% Free & Secure:</strong> No registration required. Your files are automatically deleted after 1 hour to protect your privacy.</li>
      </ul>
      <h3>How to Rotate a PDF</h3>
      <p>
        To rotate your PDF, simply drag and drop your file into the upload area above, 
        or click &quot;Choose File&quot; to select it from your computer or mobile device. Once uploaded, 
        select the rotation angle (90°, 180°, or 270°) and click the &quot;Rotate PDF&quot; button. 
        Our system will process your document, rotating all pages by the selected angle. 
        Within seconds, your corrected PDF will be ready to download.
      </p>
      <p>
        Stop straining your neck to read sideways documents. Use our free online PDF rotator today 
        and fix your files instantly!
      </p>
    </>
  );

  return (
    <ToolPage
      title="Rotate PDF"
      description="Rotate your PDFs the way you need them. Fast, secure, and 100% free."
      icon={RotateCw}
      actionText={`Rotate PDF (${rotationAngle}°)`}
      accept={{ 'application/pdf': ['.pdf'] }}
      multiple={false}
      onProcess={handleProcess}
      downloadFilename="rotated-document.pdf"
      seoContent={seoContent}
    >
      <div className="max-w-xs mx-auto text-left">
        <label className="block text-sm font-medium text-slate-700 mb-2">
          Rotation Angle:
        </label>
        <div className="grid grid-cols-3 gap-2">
          {[90, 180, 270].map((angle) => (
            <button
              key={angle}
              onClick={() => setRotationAngle(angle)}
              className={`py-2 px-4 rounded-lg border font-medium transition-all ${
                rotationAngle === angle
                  ? 'bg-purple-600 text-white border-purple-600 shadow-sm'
                  : 'bg-white text-slate-600 border-slate-200 hover:border-purple-400'
              }`}
            >
              {angle}°
            </button>
          ))}
        </div>
      </div>
    </ToolPage>
  );
}
