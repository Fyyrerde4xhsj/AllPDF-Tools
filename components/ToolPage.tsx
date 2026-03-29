'use client';

import { useState, useCallback } from 'react';
import { useDropzone } from 'react-dropzone';
import { UploadCloud, File, CheckCircle2, Download, Loader2, AlertCircle, Share2 } from 'lucide-react';
import Link from 'next/link';

interface ToolPageProps {
  title: string;
  description: string;
  icon: React.ElementType;
  actionText: string;
  accept?: Record<string, string[]>;
  multiple?: boolean;
  onProcess: (files: File[]) => Promise<Blob | null>;
  downloadFilename: string;
  seoContent: React.ReactNode;
  children?: React.ReactNode;
}

export default function ToolPage({
  title,
  description,
  icon: Icon,
  actionText,
  accept,
  multiple = false,
  onProcess,
  downloadFilename,
  seoContent,
  children,
}: ToolPageProps) {
  const [files, setFiles] = useState<File[]>([]);
  const [isProcessing, setIsProcessing] = useState(false);
  const [isDone, setIsDone] = useState(false);
  const [downloadUrl, setDownloadUrl] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const onDrop = useCallback((acceptedFiles: File[]) => {
    setFiles(acceptedFiles);
    setIsDone(false);
    setDownloadUrl(null);
    setError(null);
  }, []);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept,
    multiple,
  });

  const handleProcess = async () => {
    if (files.length === 0) return;
    
    setIsProcessing(true);
    setError(null);
    
    try {
      // Simulate ad delay (3-5 seconds)
      const delay = Math.floor(Math.random() * 2000) + 3000;
      
      // Process the file
      const resultBlob = await onProcess(files);
      
      // Wait for the remaining delay time if processing was faster
      await new Promise(resolve => setTimeout(resolve, delay));
      
      if (resultBlob) {
        const url = URL.createObjectURL(resultBlob);
        setDownloadUrl(url);
        setIsDone(true);
      } else {
        throw new Error('Processing failed');
      }
    } catch (err) {
      console.error(err);
      setError('An error occurred during processing. Please try again.');
    } finally {
      setIsProcessing(false);
    }
  };

  const shareUrl = typeof window !== 'undefined' ? window.location.href : '';

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center mb-10">
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-purple-100 text-purple-700 mb-6 shadow-sm">
          <Icon className="w-8 h-8" />
        </div>
        <h1 className="text-4xl font-bold text-slate-900 mb-4 tracking-tight">{title}</h1>
        <p className="text-lg text-slate-600 max-w-2xl mx-auto">{description}</p>
      </div>

      {/* Ad inside tool page */}
      <div className="w-full h-24 ad-placeholder rounded-md mb-8">
        Tool Page Top Ad (728x90)
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden mb-12">
        {!isProcessing && !isDone && (
          <div className="p-8 md:p-12">
            <div 
              {...getRootProps()} 
              className={`border-2 border-dashed rounded-xl p-12 text-center cursor-pointer transition-colors duration-200 ${
                isDragActive ? 'border-purple-500 bg-purple-50' : 'border-slate-300 hover:border-purple-400 hover:bg-slate-50'
              }`}
            >
              <input {...getInputProps()} />
              <UploadCloud className="w-16 h-16 text-purple-500 mx-auto mb-6" />
              <p className="text-xl font-semibold text-slate-700 mb-2">
                {isDragActive ? 'Drop files here' : 'Drag & drop files here'}
              </p>
              <p className="text-sm text-slate-500 mb-6">
                or click to browse from your device
              </p>
              <button className="bg-purple-600 hover:bg-purple-700 text-white font-medium py-3 px-8 rounded-lg shadow-sm transition-colors">
                Choose File{multiple ? 's' : ''}
              </button>
            </div>

            {files.length > 0 && (
              <div className="mt-8">
                <h3 className="text-sm font-medium text-slate-700 mb-3">Selected File{files.length > 1 ? 's' : ''}:</h3>
                <ul className="space-y-2 mb-6">
                  {files.map((file, idx) => (
                    <li key={idx} className="flex items-center p-3 bg-slate-50 rounded-lg border border-slate-100">
                      <File className="w-5 h-5 text-purple-500 mr-3" />
                      <span className="text-sm text-slate-700 truncate flex-grow">{file.name}</span>
                      <span className="text-xs text-slate-500 ml-4">{(file.size / 1024 / 1024).toFixed(2)} MB</span>
                    </li>
                  ))}
                </ul>
                
                {children && (
                  <div className="mb-6">
                    {children}
                  </div>
                )}

                <div className="text-center">
                  <button 
                    onClick={handleProcess}
                    className="bg-slate-900 hover:bg-slate-800 text-white font-bold py-4 px-12 rounded-xl shadow-md transition-all transform hover:scale-105"
                  >
                    {actionText}
                  </button>
                </div>
              </div>
            )}
            
            {error && (
              <div className="mt-6 p-4 bg-red-50 border border-red-200 rounded-lg flex items-start text-red-700">
                <AlertCircle className="w-5 h-5 mr-3 flex-shrink-0 mt-0.5" />
                <p className="text-sm">{error}</p>
              </div>
            )}
          </div>
        )}

        {isProcessing && (
          <div className="p-16 text-center">
            <Loader2 className="w-16 h-16 text-purple-600 animate-spin mx-auto mb-6" />
            <h3 className="text-2xl font-bold text-slate-800 mb-2">Processing...</h3>
            <p className="text-slate-500">Please wait while we process your file{files.length > 1 ? 's' : ''}.</p>
            
            {/* Ad during processing */}
            <div className="mt-12 w-full max-w-md mx-auto h-60 ad-placeholder rounded-md">
              Processing Ad (300x250)
            </div>
          </div>
        )}

        {isDone && downloadUrl && (
          <div className="p-12 text-center">
            <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle2 className="w-10 h-10 text-green-600" />
            </div>
            <h3 className="text-3xl font-bold text-slate-800 mb-4">Task Completed!</h3>
            <p className="text-slate-600 mb-8">Your file is ready to download.</p>
            
            {/* Ad before download button */}
            <div className="w-full max-w-2xl mx-auto h-24 ad-placeholder rounded-md mb-8">
              Pre-Download Ad (728x90)
            </div>

            <a 
              href={downloadUrl} 
              download={downloadFilename}
              className="inline-flex items-center justify-center bg-purple-600 hover:bg-purple-700 text-white font-bold py-4 px-10 rounded-xl shadow-lg transition-all transform hover:scale-105 text-lg"
            >
              <Download className="w-6 h-6 mr-3" />
              Download File
            </a>
            
            <div className="mt-8 flex flex-col items-center justify-center space-y-4">
              <button 
                onClick={() => {
                  setFiles([]);
                  setIsDone(false);
                  setDownloadUrl(null);
                }}
                className="text-purple-600 hover:text-purple-800 font-medium underline"
              >
                Process another file
              </button>
              
              <div className="flex items-center space-x-4 pt-4 border-t border-slate-100 w-full max-w-xs justify-center">
                <span className="text-sm text-slate-500 flex items-center"><Share2 className="w-4 h-4 mr-2" /> Share:</span>
                <a 
                  href={`https://wa.me/?text=Check out this free tool: ${title} - ${shareUrl}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-8 h-8 bg-green-500 text-white rounded-full flex items-center justify-center hover:bg-green-600 transition-colors"
                  title="Share on WhatsApp"
                >
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/></svg>
                </a>
                <a 
                  href={`https://t.me/share/url?url=${shareUrl}&text=Check out this free tool: ${title}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-8 h-8 bg-blue-500 text-white rounded-full flex items-center justify-center hover:bg-blue-600 transition-colors"
                  title="Share on Telegram"
                >
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"/></svg>
                </a>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Steps Section */}
      <div className="mb-16">
        <h2 className="text-2xl font-bold text-slate-900 mb-8 text-center">How to use this tool</h2>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {[
            { step: 1, title: 'Upload', desc: 'Drag & drop or select your file' },
            { step: 2, title: 'Select', desc: 'Choose your preferred options' },
            { step: 3, title: 'Process', desc: 'Click the action button to start' },
            { step: 4, title: 'Download', desc: 'Get your processed file instantly' },
          ].map((s) => (
            <div key={s.step} className="bg-slate-50 rounded-xl p-6 border border-slate-100 text-center relative">
              <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 w-8 h-8 bg-purple-600 text-white rounded-full flex items-center justify-center font-bold shadow-sm">
                {s.step}
              </div>
              <h3 className="text-lg font-semibold text-slate-800 mt-4 mb-2">{s.title}</h3>
              <p className="text-sm text-slate-500">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* SEO Content */}
      <div className="prose prose-slate max-w-none bg-white p-8 rounded-2xl shadow-sm border border-slate-200">
        {seoContent}
      </div>
    </div>
  );
}
