"use client";
import React from 'react';
import { AlertTriangle, ShieldCheck } from 'lucide-react';

interface RedFlagAlertsProps {
    flags: string[];
}

export default function RedFlagAlerts({ flags }: RedFlagAlertsProps) {
    if (!flags) return null;
    
    return (
        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden min-h-[200px] flex flex-col">
            <div className="p-4 border-b border-slate-100 bg-rose-50/50 flex items-center gap-2">
                <AlertTriangle className="w-5 h-5 text-rose-500" />
                <h3 className="font-bold text-slate-800">Identified Red Flags</h3>
            </div>
            
            <div className="flex-1 p-6 overflow-y-auto custom-scrollbar bg-[#fafafa]">
                {flags.length === 0 ? (
                    <div className="flex flex-col items-center justify-center h-full text-center text-slate-400 gap-3">
                        <ShieldCheck className="w-10 h-10 opacity-20" />
                        <p className="text-sm">No major red flags detected, or awaiting analysis.</p>
                    </div>
                ) : (
                    <ul className="space-y-4">
                        {flags.map((flag, i) => (
                            <li key={i} className="flex gap-3 items-start bg-rose-50 p-4 rounded-xl border border-rose-100">
                                <div className="w-6 h-6 rounded-full bg-rose-100 flex items-center justify-center shrink-0 mt-0.5">
                                    <span className="text-rose-600 font-bold text-xs">{i + 1}</span>
                                </div>
                                <p className="text-rose-800 text-sm font-medium leading-relaxed">{flag}</p>
                            </li>
                        ))}
                    </ul>
                )}
            </div>
        </div>
    );
}
