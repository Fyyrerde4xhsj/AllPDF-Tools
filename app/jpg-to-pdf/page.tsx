'use client';

import ToolPage from '@/components/ToolPage';
import { FileImage } from 'lucide-react';
import { PDFDocument } from 'pdf-lib';

export default function JpgToPdfPage() {
  const handleProcess = async (files: File[]): Promise<Blob | null> => {
    if (files.length === 0) {
      throw new Error('Please select at least one JPG image.');
    }

    try {
      const pdfDoc = await PDFDocument.create();

      for (const file of files) {
        const arrayBuffer = await file.arrayBuffer();
        
        let image;
        if (file.type === 'image/jpeg' || file.type === 'image/jpg') {
          image = await pdfDoc.embedJpg(arrayBuffer);
        } else if (file.type === 'image/png') {
          image = await pdfDoc.embedPng(arrayBuffer);
        } else {
          throw new Error(`Unsupported image type: ${file.type}`);
        }

        const page = pdfDoc.addPage([image.width, image.height]);
        page.drawImage(image, {
          x: 0,
          y: 0,
          width: image.width,
          height: image.height,
        });
      }

      const pdfBytes = await pdfDoc.save();
      return new Blob([new Uint8Array(pdfBytes) as any], { type: 'application/pdf' });
    } catch (error) {
      console.error('Error converting JPG to PDF:', error);
      throw new Error('Failed to convert images to PDF. Please ensure they are valid JPG/PNG files.');
    }
  };

  const seoContent = (
    <>
      <h2>Convert JPG to PDF Online Free</h2>
      <p>
        Do you need to convert your image files into a single, easy-to-share document? Our 
        <strong>JPG to PDF Online Free</strong> converter is the perfect tool for combining 
        multiple photos, scanned documents, or graphics into a professional PDF file. 
        Whether you&apos;re compiling a portfolio, organizing receipts, or creating a presentation, 
        converting images to PDF ensures they look exactly as intended on any device.
      </p>
      <h3>Why Convert Images to PDF?</h3>
      <ul>
        <li><strong>Universal Compatibility:</strong> PDFs can be viewed on any device, operating system, or browser without losing formatting.</li>
        <li><strong>Combine Multiple Images:</strong> Instead of sending 10 separate JPGs, merge them all into one convenient PDF file.</li>
        <li><strong>Preserve Quality:</strong> Our converter ensures your images retain their original quality and resolution.</li>
        <li><strong>100% Free & Secure:</strong> No registration required. Your files are automatically deleted after 1 hour to protect your privacy.</li>
      </ul>
      <h3>How to Convert JPG to PDF</h3>
      <p>
        To convert your images, simply drag and drop your JPG or PNG files into the upload area above, 
        or click &quot;Choose Files&quot; to select them from your computer or mobile device. You can upload 
        multiple images at once. Once uploaded, click the &quot;Convert to PDF&quot; button. Our system will 
        process your images and compile them into a single PDF document. Within seconds, your new 
        PDF will be ready for download.
      </p>
      <p>
        Stop struggling with scattered image files. Use our free online JPG to PDF converter today 
        and streamline your document management!
      </p>
    </>
  );

  return (
    <ToolPage
      title="JPG to PDF"
      description="Convert JPG images to PDF in seconds. Easily adjust orientation and margins."
      icon={FileImage}
      actionText="Convert to PDF"
      accept={{ 'image/jpeg': ['.jpg', '.jpeg'], 'image/png': ['.png'] }}
      multiple={true}
      onProcess={handleProcess}
      downloadFilename="converted-images.pdf"
      seoContent={seoContent}
    />
  );
}
