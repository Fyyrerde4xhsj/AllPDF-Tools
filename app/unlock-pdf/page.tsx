'use client';

import React, { useState, useRef } from 'react';
import { motion } from 'motion/react';
import { Upload, File as FileIcon, Unlock, Lock, AlertCircle, Download, Key, X } from 'lucide-react';
import { PDFDocument } from 'pdf-lib';
import { decryptPDF, isEncrypted } from '@pdfsmaller/pdf-decrypt';

export default function UnlockPdfPage() {
  const [file, setFile] = useState<File | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [needsPassword, setNeedsPassword] = useState(false);
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [unlockedPdfBytes, setUnlockedPdfBytes] = useState<Uint8Array | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const droppedFile = e.dataTransfer.files[0];
    if (droppedFile && droppedFile.type === 'application/pdf') {
      processFile(droppedFile);
    } else {
      setError('Please upload a valid PDF file.');
    }
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (selectedFile) {
      processFile(selectedFile);
    }
  };

  const processFile = async (selectedFile: File) => {
    setFile(selectedFile);
    setError(null);
    setUnlockedPdfBytes(null);
    setNeedsPassword(false);
    setPassword('');
    
    try {
      setIsProcessing(true);
      const arrayBuffer = await selectedFile.arrayBuffer();
      const pdfBytes = new Uint8Array(arrayBuffer);
      
      const encryptionInfo = await isEncrypted(pdfBytes);
      
      if (encryptionInfo.encrypted) {
        setNeedsPassword(true);
        setIsProcessing(false);
      } else {
        // Not encrypted, just load and save to ensure it's a valid PDF
        const pdfDoc = await PDFDocument.load(pdfBytes);
        const unlockedBytes = await pdfDoc.save();
        setUnlockedPdfBytes(unlockedBytes);
        setIsProcessing(false);
      }
    } catch (err: any) {
      setIsProcessing(false);
      setError(err.message || 'Failed to process the PDF file.');
    }
  };

  const handleUnlockWithPassword = async () => {
    if (!file || !password) return;
    
    try {
      setIsProcessing(true);
      setError(null);
      const arrayBuffer = await file.arrayBuffer();
      const pdfBytes = new Uint8Array(arrayBuffer);
      
      // Decrypt the PDF using the provided password
      const decryptedBytes = await decryptPDF(pdfBytes, password);
      
      // Verify it's valid by loading it with pdf-lib
      const pdfDoc = await PDFDocument.load(decryptedBytes);
      const unlockedBytes = await pdfDoc.save();
      
      setUnlockedPdfBytes(unlockedBytes);
      setNeedsPassword(false);
      setIsProcessing(false);
    } catch (err: any) {
      setIsProcessing(false);
      const errMsg = err.message?.toLowerCase() || '';
      if (errMsg.includes('password') || errMsg.includes('decrypt') || errMsg.includes('invalid')) {
        setError('Incorrect password. Please try again.');
      } else {
        setError(err.message || 'Failed to unlock the PDF file.');
      }
    }
  };

  const downloadUnlockedPdf = () => {
    if (!unlockedPdfBytes || !file) return;
    
    const blob = new Blob([unlockedPdfBytes as any], { type: 'application/pdf' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `unlocked_${file.name}`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const reset = () => {
    setFile(null);
    setUnlockedPdfBytes(null);
    setNeedsPassword(false);
    setPassword('');
    setError(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <div className="text-center mb-12">
        <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-sm">
          <Unlock className="w-8 h-8" />
        </div>
        <h1 className="text-4xl font-bold text-slate-900 mb-4">Unlock PDF</h1>
        <p className="text-lg text-slate-600 max-w-2xl mx-auto">
          Remove PDF password security, giving you the freedom to use your PDFs as you want.
        </p>
      </div>

      {!file && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className={`border-3 border-dashed rounded-3xl p-12 text-center transition-all duration-200 ${
            isDragging 
              ? 'border-emerald-500 bg-emerald-50' 
              : 'border-slate-300 bg-white hover:border-emerald-400 hover:bg-slate-50'
          }`}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
        >
          <input
            type="file"
            ref={fileInputRef}
            onChange={handleFileSelect}
            accept=".pdf,application/pdf"
            className="hidden"
          />
          <div className="w-20 h-20 bg-emerald-50 text-emerald-500 rounded-full flex items-center justify-center mx-auto mb-6">
            <Upload className="w-10 h-10" />
          </div>
          <h3 className="text-2xl font-semibold text-slate-800 mb-2">
            Select PDF file
          </h3>
          <p className="text-slate-500 mb-8">
            or drop PDF here
          </p>
          <button
            onClick={() => fileInputRef.current?.click()}
            className="bg-emerald-600 hover:bg-emerald-700 text-white font-semibold py-4 px-8 rounded-xl transition-colors shadow-sm hover:shadow-md"
          >
            Select PDF File
          </button>
        </motion.div>
      )}

      {file && !unlockedPdfBytes && (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-white rounded-2xl shadow-sm border border-slate-200 p-8 text-center"
        >
          <div className="flex items-center justify-center mb-6">
            <div className="w-16 h-16 bg-slate-100 text-slate-600 rounded-xl flex items-center justify-center relative">
              <FileIcon className="w-8 h-8" />
              <button 
                onClick={reset}
                className="absolute -top-2 -right-2 w-6 h-6 bg-slate-500 text-white rounded-full flex items-center justify-center hover:bg-slate-700 transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>
          <h3 className="text-xl font-semibold text-slate-800 mb-2 truncate max-w-md mx-auto">
            {file.name}
          </h3>
          <p className="text-slate-500 mb-8">
            {(file.size / 1024 / 1024).toFixed(2)} MB
          </p>

          {error && (
            <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-xl text-red-600 flex items-center justify-center gap-2 max-w-md mx-auto">
              <AlertCircle className="w-5 h-5 flex-shrink-0" />
              <p className="text-sm">{error}</p>
            </div>
          )}

          {needsPassword ? (
            <div className="max-w-md mx-auto">
              <div className="mb-6 p-4 bg-amber-50 border border-amber-200 rounded-xl text-amber-800 flex items-start gap-3 text-left">
                <Lock className="w-5 h-5 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="font-medium mb-1">This file is password protected</p>
                  <p className="text-sm opacity-90">Please enter the password to unlock it.</p>
                </div>
              </div>
              
              <div className="flex gap-2 mb-4">
                <div className="relative flex-grow">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Key className="h-5 w-5 text-slate-400" />
                  </div>
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && handleUnlockWithPassword()}
                    placeholder="Enter PDF password"
                    className="block w-full pl-10 pr-3 py-3 border border-slate-300 rounded-xl focus:ring-emerald-500 focus:border-emerald-500"
                  />
                </div>
                <button
                  onClick={handleUnlockWithPassword}
                  disabled={isProcessing || !password}
                  className="bg-emerald-600 hover:bg-emerald-700 disabled:bg-emerald-300 text-white font-semibold py-3 px-6 rounded-xl transition-colors flex items-center gap-2"
                >
                  {isProcessing ? 'Unlocking...' : 'Unlock'}
                </button>
              </div>
            </div>
          ) : (
            <div className="flex justify-center">
              {isProcessing && (
                <div className="flex items-center gap-3 text-emerald-600 font-medium">
                  <div className="w-5 h-5 border-2 border-emerald-600 border-t-transparent rounded-full animate-spin"></div>
                  Processing...
                </div>
              )}
            </div>
          )}
        </motion.div>
      )}

      {unlockedPdfBytes && (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-white rounded-2xl shadow-sm border border-emerald-200 p-12 text-center"
        >
          <div className="w-20 h-20 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-6">
            <Unlock className="w-10 h-10" />
          </div>
          <h2 className="text-3xl font-bold text-slate-800 mb-4">
            PDF Unlocked Successfully!
          </h2>
          <p className="text-slate-600 mb-8 max-w-md mx-auto">
            Your PDF has been unlocked. You can now download the unprotected file.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              onClick={downloadUnlockedPdf}
              className="bg-emerald-600 hover:bg-emerald-700 text-white font-semibold py-4 px-8 rounded-xl transition-colors shadow-sm hover:shadow-md flex items-center gap-2 w-full sm:w-auto justify-center"
            >
              <Download className="w-5 h-5" />
              Download Unlocked PDF
            </button>
            <button
              onClick={reset}
              className="bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold py-4 px-8 rounded-xl transition-colors w-full sm:w-auto justify-center"
            >
              Unlock Another
            </button>
          </div>
        </motion.div>
      )}

      <div className="mt-20 prose prose-slate max-w-none">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          <div>
            <h2 className="text-2xl font-bold text-slate-900 mb-6">How to Unlock PDF Online</h2>
            <ol className="space-y-4 text-slate-600">
              <li>
                <span className="font-bold text-emerald-600 mr-2">1.</span>
                Select the password-protected PDF file you want to unlock.
              </li>
              <li>
                <span className="font-bold text-emerald-600 mr-2">2.</span>
                Upload it to our secure Unlock PDF tool.
              </li>
              <li>
                <span className="font-bold text-emerald-600 mr-2">3.</span>
                If the file is encrypted, enter the correct password when prompted.
              </li>
              <li>
                <span className="font-bold text-emerald-600 mr-2">4.</span>
                Click &quot;Unlock&quot; to remove the security restrictions.
              </li>
              <li>
                <span className="font-bold text-emerald-600 mr-2">5.</span>
                Download your unlocked PDF file instantly.
              </li>
            </ol>
          </div>
          <div>
            <h2 className="text-2xl font-bold text-slate-900 mb-6">Features of our PDF Unlocker</h2>
            <ul className="space-y-4 text-slate-600">
              <li className="flex items-start gap-3">
                <div className="w-6 h-6 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                  <Unlock className="w-3.5 h-3.5" />
                </div>
                <span><strong>Instant Decryption:</strong> Remove passwords from your PDFs in seconds.</span>
              </li>
              <li className="flex items-start gap-3">
                <div className="w-6 h-6 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                  <Lock className="w-3.5 h-3.5" />
                </div>
                <span><strong>Secure Processing:</strong> Your files are processed entirely in your browser or deleted immediately after.</span>
              </li>
              <li className="flex items-start gap-3">
                <div className="w-6 h-6 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                  <AlertCircle className="w-3.5 h-3.5" />
                </div>
                <span><strong>No Installation:</strong> Works directly in your web browser on any device.</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
