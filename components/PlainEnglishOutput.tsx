"use client";
import React from 'react';
import { BookOpen } from 'lucide-react';

interface PlainEnglishOutputProps {
    text: string | null;
}

export default function PlainEnglishOutput({ text }: PlainEnglishOutputProps) {
    return (
        <div className="flex flex-col flex-1 min-h-[200px] bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
            <div className="p-4 border-b border-slate-100 bg-emerald-50/50 flex items-center gap-2">
                <BookOpen className="w-5 h-5 text-emerald-500" />
                <h3 className="font-bold text-slate-800">Plain English Translation</h3>
            </div>
            
            <div className="flex-1 p-6 overflow-y-auto custom-scrollbar bg-[#fafafa]">
                {text ? (
                    <p className="text-slate-700 text-lg leading-relaxed">{text}</p>
                ) : (
                    <p className="text-slate-400 italic flex items-center justify-center h-full">Translation will appear here.</p>
                )}
            </div>
        </div>
    );
}
