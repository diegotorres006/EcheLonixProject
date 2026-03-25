"use client";
import React from "react";

interface AuthCardProps {
  children: React.ReactNode;
  title: string;
  subtitle?: string;
  error?: string;
}

export default function AuthCard({ children, title, subtitle, error }: AuthCardProps) {
  return (
    <div className="w-full">
      <div className="mb-8">
        <h2 className="text-3xl font-black text-white tracking-tighter uppercase mb-2">{title}</h2>
        {subtitle && <p className="text-slate-400 font-medium text-sm">{subtitle}</p>}
      </div>
      
      {error && (
        <div className="mb-6 p-4 bg-rose-500/10 border border-rose-500/20 rounded-xl">
          <p className="text-rose-400 text-xs font-bold text-center">{error}</p>
        </div>
      )}

      {children}
    </div>
  );
}