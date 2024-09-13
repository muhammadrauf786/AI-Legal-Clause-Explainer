"use client";
import React from 'react';
import { Scale } from 'lucide-react';

interface LegaleseInputProps {
    value: string;
    onChange: (val: string) => void;
}

export default function LegaleseInput({ value, onChange }: LegaleseInputProps) {
    return (
        <div className="flex flex-col h-full bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
            <div className="p-4 border-b border-slate-100 bg-slate-50 flex items-center gap-2">
                <Scale className="w-5 h-5 text-indigo-500" />
                <h3 className="font-bold text-slate-800">Original Legalese</h3>
            </div>
            
            <textarea
                value={value}
                onChange={e => onChange(e.target.value)}
                placeholder="Paste your dense contract clause here... (e.g. 'During the term of this Agreement and for a period of twenty-four (24) months thereafter, Employee shall not...')"
                className="flex-1 w-full p-6 resize-none focus:outline-none text-slate-600 font-serif leading-relaxed custom-scrollbar"
                spellCheck={false}
            />
        </div>
    );
}
