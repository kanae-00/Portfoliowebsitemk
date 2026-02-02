import React from 'react';
import { X } from 'lucide-react';

interface FilterChipProps {
  label: string;
  isSelected: boolean;
  onClick: () => void;
}

export function FilterChip({ label, isSelected, onClick }: FilterChipProps) {
  if (isSelected) {
    return (
      <button
        onClick={onClick}
        className="inline-flex items-center gap-1.5 px-[13px] py-[7px] text-sm font-medium rounded-[6px] bg-[var(--primary-400)] text-[var(--mono-white)] border border-[var(--primary-600)] hover:bg-[var(--primary-500)] transition-colors"
      >
        <span className="font-['Inter:Medium','Noto_Sans_JP:Medium',sans-serif] text-[14px] leading-[20px] tracking-[-0.1504px]">{label}</span>
        <X className="w-3.5 h-3.5" />
      </button>
    );
  }

  return (
    <button
      onClick={onClick}
      className="inline-flex items-center px-[13px] py-[7px] text-sm font-medium rounded-[6px] bg-white text-[#4b6333] border border-[#bec6b9] hover:border-[var(--primary-400)] hover:bg-[var(--primary-50)] transition-colors"
    >
      <span className="font-['Inter:Medium','Noto_Sans_JP:Medium',sans-serif] text-[14px] leading-[20px] tracking-[-0.1504px]">{label}</span>
    </button>
  );
}
