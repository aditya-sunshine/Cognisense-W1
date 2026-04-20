import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Download, Check, ExternalLink, ShieldCheck } from 'lucide-react';

export const ExtensionPage: React.FC = () => {
  const { toggleExtension, setPage, user } = useApp();
  const [downloaded, setDownloaded] = useState(false);
  const [connected, setConnected] = useState(user?.isExtensionConnected || false);

  const handleDownload = () => {
  const link = document.createElement('a');
  link.href = '/files/Cognisense_Engine.zip';
  link.download = 'Cognisense_Engine.zip';

  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);

  setDownloaded(true);
};

  const handleConnect = () => {
    toggleExtension(true);
    setConnected(true);
    setTimeout(() => {
      setPage('dashboard');
    }, 1200);
  };

  return (
    <div className="max-w-3xl mx-auto px-4 py-16 text-slate-800">
      <div className="text-center mb-12">
        <h1 className="text-3xl font-semibold text-slate-900 tracking-tight">Enable Secure Interaction Tracker</h1>
        <p className="text-sm text-slate-500 mt-2">Activate local desktop analysis workflows securely.</p>
      </div>

      <div className="space-y-8 bg-white border border-slate-200/60 p-8 rounded-2xl shadow-sm">
        {/* Step 1 */}
        <div className="flex gap-4">
          <div className="flex flex-col items-center">
            <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm ${downloaded ? 'bg-indigo-100 text-indigo-600' : 'bg-slate-100 text-slate-600'}`}>
              1
            </div>
            <div className="w-0.5 bg-slate-100 flex-1 my-2"></div>
          </div>
          <div className="flex-1 pb-6">
            <h3 className="font-semibold text-slate-800">Download Local Background Workers</h3>
            <p className="text-xs text-slate-500 mt-1 leading-relaxed">
              Files parse information asynchronously safely.
            </p>
            <button
              onClick={handleDownload}
              className="mt-4 flex items-center gap-2 px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold rounded-lg shadow transition duration-200"
            >
              {downloaded ? <Check className="w-4 h-4 text-emerald-400" /> : <Download className="w-4 h-4" />}
              {downloaded ? 'Downloaded Cognisense_Engine.zip' : 'Export Native Directory Package'}
            </button>
          </div>
        </div>

        {/* Step 2 */}
        <div className="flex gap-4">
          <div className="flex flex-col items-center">
            <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm ${downloaded ? 'bg-indigo-100 text-indigo-600' : 'bg-slate-100 text-slate-600'}`}>
              2
            </div>
            <div className="w-0.5 bg-slate-100 flex-1 my-2"></div>
          </div>
          <div className="flex-1 pb-6">
            <h3 className="font-semibold text-slate-800">Load Unpacked in Chrome</h3>
            <p className="text-xs text-slate-500 mt-1 leading-relaxed">
              Navigate your workspace browser safely.
            </p>
            <div className="mt-3 p-3 bg-slate-50 rounded-lg border border-slate-200 text-xs font-mono text-slate-600 flex items-center justify-between">
              <span>chrome://extensions/</span>
              <ExternalLink className="w-4 h-4 text-slate-400 cursor-pointer hover:text-indigo-600" />
            </div>
          </div>
        </div>

        {/* Step 3 */}
        <div className="flex gap-4">
          <div className="flex flex-col items-center">
            <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm ${connected ? 'bg-indigo-100 text-indigo-600' : 'bg-slate-100 text-slate-600'}`}>
              3
            </div>
          </div>
          <div className="flex-1">
            <h3 className="font-semibold text-slate-800">Activate Application Node</h3>
            <p className="text-xs text-slate-500 mt-1 leading-relaxed">
              Once ready, initialize bridge monitoring configurations.
            </p>
            <button
              disabled={!downloaded}
              onClick={handleConnect}
              className={`mt-4 w-full py-3 rounded-lg text-sm font-semibold border transition flex items-center justify-center gap-2 ${
                !downloaded
                  ? 'bg-slate-50 border-slate-200 text-slate-400 cursor-not-allowed'
                  : connected
                  ? 'bg-emerald-50 border-emerald-200 text-emerald-700'
                  : 'bg-indigo-600 border-indigo-500 text-white hover:bg-indigo-700 shadow-md'
              }`}
            >
              {connected ? (
                <>
                  <ShieldCheck className="w-4 h-4" /> Connected & Streaming Anonymously
                </>
              ) : (
                'Establish Connection'
              )}
            </button>
          </div>
        </div>
      </div>

      <div className="mt-8 text-center">
        <button
          onClick={() => setPage('dashboard')}
          className="text-xs font-medium text-slate-400 hover:text-slate-600 underline underline-offset-4"
        >
          Proceed to analytics immediately without pairing
        </button>
      </div>
    </div>
  );
};
