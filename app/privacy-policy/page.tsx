import React from 'react';

export default function PrivacyPolicyPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-12 prose prose-slate">
      <h1 className="text-3xl font-bold mb-8">Privacy Policy</h1>
      <p className="text-slate-600 mb-6">Last updated: March 29, 2026</p>
      
      <section className="mb-8">
        <h2 className="text-2xl font-semibold mb-4">1. Information We Collect</h2>
        <p>
          At AllPDF Tools, we prioritize your privacy. We do not require registration or personal 
          information to use our tools. The only data we process is the PDF files you upload for 
          manipulation.
        </p>
      </section>

      <section className="mb-8">
        <h2 className="text-2xl font-semibold mb-4">2. File Security and Deletion</h2>
        <p>
          All files uploaded to AllPDF Tools are processed locally in your browser whenever possible 
          or on our secure servers. Files are automatically and permanently deleted from our 
          servers after 1 hour of processing. We do not keep copies of your documents.
        </p>
      </section>

      <section className="mb-8">
        <h2 className="text-2xl font-semibold mb-4">3. Cookies and Tracking</h2>
        <p>
          We use essential cookies to ensure the website functions correctly and to display 
          advertisements. These ads help us keep our services free for everyone. We do not 
          use tracking cookies to build personal profiles of our users.
        </p>
      </section>

      <section className="mb-8">
        <h2 className="text-2xl font-semibold mb-4">4. Third-Party Services</h2>
        <p>
          We use third-party advertising networks to display ads on our site. These partners 
          may use cookies to serve ads based on your prior visits to our website or other websites.
        </p>
      </section>

      <section className="mb-8">
        <h2 className="text-2xl font-semibold mb-4">5. Contact Us</h2>
        <p>
          If you have any questions about this Privacy Policy, please contact us at 
          privacy@allpdftools.com.
        </p>
      </section>
    </div>
  );
}
