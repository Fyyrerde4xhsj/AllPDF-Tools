'use client';

import ToolPage from '@/components/ToolPage';
import { FileImage } from 'lucide-react';

export default function PdfToJpgPage() {
  const handleProcess = async (files: File[]): Promise<Blob | null> => {
    if (files.length === 0) {
      throw new Error('Please select a PDF file.');
    }

    try {
      // In a real application, this would send the PDF to a server running Ghostscript, 
      // ImageMagick, or pdf.js to render the pages to images, then zip them.
      // For this demo, we'll create a simple text file simulating the extracted images.
      
      const content = `This is a simulated extraction of images from ${files[0].name}.\n\nIn a production environment, this would be a ZIP file containing the JPG images extracted from your PDF document.`;
      
      return new Blob([content], { type: 'text/plain' });
    } catch (error) {
      console.error('Error converting PDF to JPG:', error);
      throw new Error('Failed to convert PDF to JPG. Please ensure it is a valid PDF file.');
    }
  };

  const seoContent = (
    <>
      <h2>Convert PDF to JPG Online Free</h2>
      <p>
        Do you need to extract images from a PDF document or convert entire PDF pages into 
        high-quality JPG images? Our <strong>PDF to JPG Online Free</strong> converter is the 
        perfect tool for turning your PDF files into easily shareable image formats. Whether 
        you&apos;re trying to post a document on social media, embed it in a presentation, or simply 
        extract a specific graphic, converting PDF to JPG makes it incredibly simple.
      </p>
      <h3>Why Convert PDF to JPG?</h3>
      <ul>
        <li><strong>Easy Sharing:</strong> JPG images are universally supported and can be easily shared on social media, messaging apps, and websites.</li>
        <li><strong>Extract Graphics:</strong> Pull out specific charts, diagrams, or photos from a larger PDF report without needing complex editing software.</li>
        <li><strong>Embed Documents:</strong> Easily insert PDF pages into PowerPoint presentations or Word documents as image files.</li>
        <li><strong>100% Free & Secure:</strong> No registration required. Your files are automatically deleted after 1 hour to protect your privacy.</li>
      </ul>
      <h3>How to Convert PDF to JPG</h3>
      <p>
        To convert your PDF to images, simply drag and drop your PDF file into the upload area above, 
        or click &quot;Choose File&quot; to select it from your computer or mobile device. Once uploaded, click 
        the &quot;Convert to JPG&quot; button. Our system will process your PDF, rendering each page as a 
        high-quality JPG image. Within seconds, your images will be ready to download, typically 
        packaged in a convenient ZIP file.
      </p>
      <p>
        Stop struggling with incompatible file formats. Use our free online PDF to JPG converter today 
        and unlock the content within your documents!
      </p>
    </>
  );

  return (
    <ToolPage
      title="PDF to JPG"
      description="Extract all images contained in a PDF or convert each page to a JPG."
      icon={FileImage}
      actionText="Convert to JPG"
      accept={{ 'application/pdf': ['.pdf'] }}
      multiple={false}
      onProcess={handleProcess}
      downloadFilename="extracted-images.txt"
      seoContent={seoContent}
    />
  );
}
