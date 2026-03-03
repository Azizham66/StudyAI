"use client";

import { useState } from "react";

export default function NoteCard({ title, content }: { title: string; content: string }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <div 
        onClick={() => setIsOpen(true)}
        className="bg-white rounded-2xl shadow-sm border border-zinc-200 p-8 hover:shadow-md hover:border-blue-300 transition-[shadow,border-color] duration-200 cursor-pointer h-full group will-change-transform"
      >
        <div className="flex items-center mb-6">
          <div className="w-10 h-10 rounded-xl bg-purple-50 flex items-center justify-center mr-4 group-hover:bg-purple-100 transition-colors duration-200">
            <svg className="w-5 h-5 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
          </div>
          <h3 className="text-xl font-bold text-zinc-900 leading-tight group-hover:text-blue-600 transition-colors duration-200">{title}</h3>
        </div>
        <div className="prose prose-zinc max-w-none">
          <p className="text-zinc-600 leading-relaxed text-lg line-clamp-3">{content}</p>
        </div>
        <div className="mt-6 flex items-center text-sm font-semibold text-blue-600 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
          Read full note
          <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
          </svg>
        </div>
      </div>

      {/* Notebook Modal */}
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-zinc-900/60 animate-in fade-in duration-150">
          <div 
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-2xl bg-[#fffdf0] rounded-lg shadow-2xl overflow-hidden animate-in zoom-in-95 duration-150 flex will-change-transform"
            style={{ 
              boxShadow: "0 20px 50px rgba(0,0,0,0.3)",
              minHeight: "500px"
            }}
          >
            {/* Spiral Binding Aesthetic */}
            <div className="w-12 bg-zinc-200 border-r border-zinc-300 flex flex-col justify-around py-4 items-center flex-shrink-0">
              {[...Array(12)].map((_, i) => (
                <div key={i} className="w-6 h-3 bg-zinc-400 rounded-full shadow-inner"></div>
              ))}
            </div>

            <div className="flex-1 p-8 sm:p-12 relative overflow-y-auto max-h-[85vh]">
              {/* Margin Line */}
              <div className="absolute left-8 top-0 bottom-0 w-[2px] bg-red-200"></div>

              {/* Close Button */}
              <button 
                onClick={() => setIsOpen(false)}
                className="absolute top-6 right-6 p-2 rounded-full hover:bg-black/5 text-zinc-400 hover:text-zinc-600 transition-colors z-10"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>

              <div className="pl-10">
                <h2 className="text-3xl font-bold text-zinc-900 mb-8 border-b-2 border-zinc-200 pb-2 font-serif uppercase tracking-tight">
                  {title}
                </h2>
                
                {/* Lined Paper Content - Fixed alignment */}
                <div 
                  className="text-xl text-zinc-800 leading-[2.5rem] font-medium"
                  style={{
                    backgroundImage: "linear-gradient(#e1e1e1 1px, transparent 1px)",
                    backgroundSize: "100% 2.5rem",
                    backgroundPosition: "0 2.3rem",
                    backgroundRepeat: "repeat-y"
                  }}
                >
                  <p className="whitespace-pre-wrap py-0">{content}</p>
                </div>
              </div>
            </div>
          </div>
          
          {/* Overlay Click to Close */}
          <div className="absolute inset-0 -z-10" onClick={() => setIsOpen(false)}></div>
        </div>
      )}
    </>
  );
}
