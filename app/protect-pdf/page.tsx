'use client';

import ToolPage from '@/components/ToolPage';
import { Lock } from 'lucide-react';
import { encryptPDF } from '@pdfsmaller/pdf-encrypt';
import { useState } from 'react';

export default function ProtectPdfPage() {
  const [password, setPassword] = useState('');

  const handleProcess = async (files: File[]): Promise<Blob | null> => {
    if (files.length === 0) {
      throw new Error('Please select a PDF file.');
    }
    
    if (!password || password.trim() === '') {
      throw new Error('Please enter a password to protect the PDF.');
    }

    try {
      const arrayBuffer = await files[0].arrayBuffer();
      const pdfBytes = new Uint8Array(arrayBuffer);
      
      // Use @pdfsmaller/pdf-encrypt to add password protection
      const encryptedBytes = await encryptPDF(pdfBytes, password);
      
      return new Blob([encryptedBytes as any], { type: 'application/pdf' });
    } catch (error) {
      console.error('Error protecting PDF:', error);
      throw new Error('Failed to protect PDF. Please make sure it is a valid PDF file.');
    }
  };

  const seoContent = (
    <>
      <h2>Protect PDF Online Free</h2>
      <p>
        Do you need to secure sensitive information in your PDF documents? Our 
        <strong>Protect PDF Online Free</strong> tool allows you to easily add a password 
        to your files, ensuring that only authorized individuals can view or edit them. 
        Whether you&apos;re sharing financial records, legal contracts, or personal documents, 
        encrypting your PDFs provides peace of mind.
      </p>
      <h3>Why Password Protect Your PDFs?</h3>
      <ul>
        <li><strong>Data Security:</strong> Prevent unauthorized access to confidential information.</li>
        <li><strong>Compliance:</strong> Meet industry regulations for data protection and privacy.</li>
        <li><strong>Control Sharing:</strong> Ensure that only intended recipients can open your documents.</li>
        <li><strong>100% Free & Secure:</strong> No registration required. Your files are automatically deleted after 1 hour to protect your privacy.</li>
      </ul>
      <h3>How to Add a Password to a PDF</h3>
      <p>
        To protect your PDF, simply drag and drop your file into the upload area above, 
        or click &quot;Choose File&quot; to select it from your computer or mobile device. Once uploaded, 
        enter your desired password in the provided field and click the &quot;Protect PDF&quot; button. 
        Our system will encrypt your document with strong security measures. Within seconds, 
        your password-protected PDF will be ready to download.
      </p>
      <p>
        Don&apos;t leave your sensitive data vulnerable. Use our free online PDF protector today 
        and keep your documents secure!
      </p>
    </>
  );

  return (
    <ToolPage
      title="Protect PDF"
      description="Encrypt your PDF with a password to keep sensitive data confidential."
      icon={Lock}
      actionText="Protect PDF"
      accept={{ 'application/pdf': ['.pdf'] }}
      multiple={false}
      onProcess={handleProcess}
      downloadFilename="protected-document.pdf"
      seoContent={seoContent}
    >
      <div className="max-w-xs mx-auto text-left">
        <label className="block text-sm font-medium text-slate-700 mb-2">
          Set PDF Password:
        </label>
        <input 
          type="password" 
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Enter password..."
          className="w-full px-4 py-3 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 shadow-sm"
        />
        <p className="text-xs text-slate-500 mt-2">
          Required before clicking &quot;Protect PDF&quot;
        </p>
      </div>
    </ToolPage>
  );
}
