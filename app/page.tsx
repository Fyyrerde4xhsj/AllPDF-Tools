'use client';

import Link from 'next/link';
import { motion } from 'motion/react';
import { 
  Combine, RotateCw, Trash2, LayoutGrid, 
  Minimize2, Image as ImageIcon, FileOutput, Wrench,
  FileImage, FileType2, FileSpreadsheet, FileText,
  Lock, Unlock, Archive
} from 'lucide-react';

const tools = [
  {
    category: 'Merge & Edit',
    items: [
      { title: 'Merge PDF', desc: 'Combine multiple PDFs into one unified document.', icon: Combine, href: '/merge-pdf-online', color: 'bg-blue-100 text-blue-600' },
      { title: 'Rotate PDF', desc: 'Rotate your PDFs the way you need them.', icon: RotateCw, href: '/rotate-pdf', color: 'bg-indigo-100 text-indigo-600' },
      { title: 'Remove Pages', desc: 'Remove pages from a PDF document.', icon: Trash2, href: '/remove-pages', color: 'bg-red-100 text-red-600' },
      { title: 'Organize PDF', desc: 'Sort, add and delete PDF pages.', icon: LayoutGrid, href: '/organize-pdf', color: 'bg-orange-100 text-orange-600' },
    ]
  },
  {
    category: 'Optimize & Extract',
    items: [
      { title: 'Compress PDF', desc: 'Reduce file size while optimizing for maximal PDF quality.', icon: Minimize2, href: '/compress-pdf-online-free', color: 'bg-green-100 text-green-600' },
      { title: 'Grayscale PDF', desc: 'Convert PDF text and images to grayscale.', icon: ImageIcon, href: '/grayscale-pdf', color: 'bg-slate-200 text-slate-600' },
      { title: 'Extract PDF Pages', desc: 'Get a new document containing only the desired pages.', icon: FileOutput, href: '/extract-pdf', color: 'bg-teal-100 text-teal-600' },
      { title: 'Repair PDF', desc: 'Repair a damaged PDF and recover data from corrupt PDF.', icon: Wrench, href: '/repair-pdf', color: 'bg-amber-100 text-amber-600' },
    ]
  },
  {
    category: 'Convert to PDF',
    items: [
      { title: 'JPG to PDF', desc: 'Convert JPG images to PDF in seconds.', icon: FileImage, href: '/jpg-to-pdf', color: 'bg-yellow-100 text-yellow-600' },
      { title: 'PNG to PDF', desc: 'Convert PNG images to PDF in seconds.', icon: FileImage, href: '/png-to-pdf', color: 'bg-yellow-100 text-yellow-600' },
      { title: 'Word to PDF', desc: 'Make DOC and DOCX files easy to read by converting them to PDF.', icon: FileType2, href: '/word-to-pdf', color: 'bg-blue-100 text-blue-600' },
      { title: 'PowerPoint to PDF', desc: 'Make PPT and PPTX slideshows easy to view by converting them to PDF.', icon: FileType2, href: '/powerpoint-to-pdf', color: 'bg-orange-100 text-orange-600' },
      { title: 'Excel to PDF', desc: 'Convert EXCEL spreadsheets to PDF.', icon: FileSpreadsheet, href: '/excel-to-pdf', color: 'bg-emerald-100 text-emerald-600' },
      { title: 'TXT to PDF', desc: 'Convert TXT documents to PDF.', icon: FileText, href: '/txt-to-pdf', color: 'bg-slate-100 text-slate-600' },
    ]
  },
  {
    category: 'Convert from PDF',
    items: [
      { title: 'PDF to JPG', desc: 'Extract all images contained in a PDF or convert each page to a JPG.', icon: FileImage, href: '/pdf-to-jpg', color: 'bg-yellow-100 text-yellow-600' },
      { title: 'PDF to Word', desc: 'Convert your PDF to WORD documents with incredible accuracy.', icon: FileType2, href: '/pdf-to-word', color: 'bg-blue-100 text-blue-600' },
      { title: 'PDF to PowerPoint', desc: 'Convert your PDFs to POWERPOINT.', icon: FileType2, href: '/pdf-to-powerpoint', color: 'bg-orange-100 text-orange-600' },
      { title: 'PDF to ZIP', desc: 'Convert PDF to a ZIP file.', icon: Archive, href: '/pdf-to-zip', color: 'bg-purple-100 text-purple-600' },
    ]
  },
  {
    category: 'PDF Security',
    items: [
      { title: 'Protect PDF', desc: 'Encrypt your PDF with a password to keep sensitive data confidential.', icon: Lock, href: '/protect-pdf', color: 'bg-rose-100 text-rose-600' },
      { title: 'Unlock PDF', desc: 'Remove PDF password security, giving you the freedom to use your PDFs as you want.', icon: Unlock, href: '/unlock-pdf', color: 'bg-emerald-100 text-emerald-600' },
    ]
  }
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.05
    }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 }
};

export default function Home() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center max-w-3xl mx-auto mb-16"
      >
        <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6 tracking-tight">
          Every tool you need to work with PDFs in one place
        </h1>
        <p className="text-lg text-slate-600">
          All are 100% FREE and easy to use! Merge, split, compress, convert, rotate, unlock and watermark PDFs with just a few clicks.
        </p>
      </motion.div>

      <div className="space-y-16">
        {tools.map((section, idx) => (
          <div key={idx}>
            <h2 className="text-2xl font-bold text-slate-800 mb-6 flex items-center">
              {section.category}
            </h2>
            <motion.div 
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-50px" }}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
            >
              {section.items.map((tool, toolIdx) => {
                const Icon = tool.icon;
                return (
                  <motion.div key={toolIdx} variants={itemVariants}>
                    <Link 
                      href={tool.href}
                      className="group bg-white rounded-xl p-6 shadow-sm border border-slate-200 hover:shadow-lg hover:border-purple-400 transition-all duration-300 flex flex-col h-full hover:-translate-y-1"
                    >
                      <div className={`w-12 h-12 rounded-lg ${tool.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                        <Icon className="w-6 h-6" />
                      </div>
                      <h3 className="text-lg font-semibold text-slate-900 mb-2 group-hover:text-purple-700 transition-colors">
                        {tool.title}
                      </h3>
                      <p className="text-sm text-slate-500 flex-grow">
                        {tool.desc}
                      </p>
                    </Link>
                  </motion.div>
                );
              })}
            </motion.div>
            
            {/* Ad between sections */}
            {idx % 2 === 0 && idx !== tools.length - 1 && (
              <div className="mt-12 mb-4 w-full max-w-4xl mx-auto h-24 ad-placeholder rounded-md">
                In-Feed Ad Banner (728x90)
              </div>
            )}
          </div>
        ))}
      </div>

      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        className="mt-24 bg-purple-50 rounded-2xl p-8 md:p-12 text-center border border-purple-100"
      >
        <h2 className="text-3xl font-bold text-slate-900 mb-4">Why choose AllPDF Tools?</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
          {[
            { icon: Lock, title: 'Secure Processing', desc: 'All files are processed securely and deleted automatically after 1 hour.' },
            { icon: Minimize2, title: 'Fast & Easy', desc: 'No installation or registration needed. Just drag, drop, and download.' },
            { icon: LayoutGrid, title: 'All-in-One', desc: 'Every tool you could possibly need to manage your PDF documents.' }
          ].map((feature, fIdx) => (
            <div key={fIdx}>
              <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mx-auto mb-4 shadow-sm text-purple-600">
                <feature.icon className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
              <p className="text-slate-600">{feature.desc}</p>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
