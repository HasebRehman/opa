'use client';

import React, { useState } from 'react';
import { Calendar as CalendarIcon, Check, ChevronDown, ChevronLeft, ChevronRight } from 'lucide-react';

const MONTH_NAMES = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December'
];

export const labelClass = 'block text-sm font-semibold text-charcoal mb-1.5';
export const fieldClass =
  'w-full min-h-[48px] bg-white text-charcoal text-base rounded-xl px-4 border border-gray-300 hover:border-charcoal focus:border-[#1c6b5e] focus:ring-2 focus:ring-mint/50 focus:outline-none transition-colors';
const popoverClass =
  'absolute top-full mt-2 bg-white rounded-2xl shadow-[0_20px_50px_-12px_rgba(11,26,40,0.45)] border border-gray-200 z-50';

export const formatDate = (dateStr: string) => dateStr.split('-').reverse().join('/');

interface SelectFieldProps<T extends string | number> {
  id: string;
  label: string;
  value: T;
  options: { value: T; label: string; sub?: string }[];
  open: boolean;
  onToggle: () => void;
  onSelect: (value: T) => void;
  popoverSide?: string;
  className?: string;
}

export function SelectField<T extends string | number>({
  id,
  label,
  value,
  options,
  open,
  onToggle,
  onSelect,
  popoverSide = 'left-0 w-full',
  className = '',
}: SelectFieldProps<T>) {
  const selected = options.find((o) => o.value === value);
  return (
    <div className={`relative min-w-0 ${className}`} data-field>
      <span id={`${id}-label`} className={labelClass}>
        {label}
      </span>
      <button
        type="button"
        id={id}
        aria-labelledby={`${id}-label ${id}`}
        aria-expanded={open}
        onClick={onToggle}
        className={`${fieldClass} flex items-center justify-between gap-2 text-left cursor-pointer`}
      >
        <span className="truncate">{selected?.label.replace(/ \(.*\)$/, '')}</span>
        <ChevronDown className={`w-4 h-4 shrink-0 transition-transform ${open ? 'rotate-180' : ''}`} />
      </button>
      {open && (
        <div className={`${popoverClass} ${popoverSide} p-1.5 max-h-64 overflow-y-auto`}>
          {options.map((option) => {
            const isSelected = option.value === value;
            return (
              <button
                key={option.value}
                type="button"
                aria-pressed={isSelected}
                onClick={() => onSelect(option.value)}
                className={`w-full min-h-[44px] px-3 py-2 rounded-xl text-left text-[15px] flex items-center justify-between gap-3 cursor-pointer transition-colors ${
                  isSelected ? 'bg-mint/25 font-semibold' : 'hover:bg-coral-light'
                }`}
              >
                <span>
                  {option.label}
                  {option.sub && <span className="block text-sm font-normal text-gray">{option.sub}</span>}
                </span>
                {isSelected && <Check className="w-4 h-4 shrink-0 text-[#1c6b5e]" />}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}

interface DateFieldProps {
  id: string;
  label: string;
  /** Dates are YYYY-MM-DD throughout. */
  value: string;
  today: string;
  open: boolean;
  onToggle: () => void;
  onSelect: (value: string) => void;
  popoverSide?: string;
  className?: string;
}

export function DateField({
  id,
  label,
  value,
  today,
  open,
  onToggle,
  onSelect,
  popoverSide = 'right-0',
  className = '',
}: DateFieldProps) {
  const [calYear, setCalYear] = useState(() => new Date().getFullYear());
  const [calMonth, setCalMonth] = useState(() => new Date().getMonth());

  const daysInMonth = new Date(calYear, calMonth + 1, 0).getDate();
  const firstDayIndex = new Date(calYear, calMonth, 1).getDay();
  const monthKey = `${calYear}-${String(calMonth + 1).padStart(2, '0')}`;

  const changeMonth = (delta: 1 | -1) => {
    const next = new Date(calYear, calMonth + delta, 1);
    setCalYear(next.getFullYear());
    setCalMonth(next.getMonth());
  };

  return (
    <div className={`relative min-w-0 ${className}`} data-field>
      <span id={`${id}-label`} className={labelClass}>
        {label}
      </span>
      <button
        type="button"
        id={id}
        aria-labelledby={`${id}-label ${id}`}
        aria-expanded={open}
        onClick={onToggle}
        className={`${fieldClass} flex items-center justify-between gap-2 cursor-pointer`}
      >
        {formatDate(value)}
        <CalendarIcon className="w-4 h-4 shrink-0" />
      </button>
      {open && (
        <div className={`${popoverClass} ${popoverSide} w-[19rem] max-w-[calc(100vw-2.5rem)] p-4`}>
          <div className="flex items-center justify-between mb-2">
            <button
              type="button"
              aria-label="Previous month"
              disabled={monthKey <= today.slice(0, 7)}
              onClick={() => changeMonth(-1)}
              className="w-10 h-10 rounded-full flex items-center justify-center hover:bg-coral-light disabled:opacity-25 disabled:pointer-events-none cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <span className="font-serif text-lg">
              {MONTH_NAMES[calMonth]} {calYear}
            </span>
            <button
              type="button"
              aria-label="Next month"
              onClick={() => changeMonth(1)}
              className="w-10 h-10 rounded-full flex items-center justify-center hover:bg-coral-light cursor-pointer"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
          <div className="grid grid-cols-7 text-center text-sm">
            {['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'].map((day) => (
              <span key={day} className="py-1 text-gray">
                {day}
              </span>
            ))}
            {[...Array(firstDayIndex)].map((_, i) => (
              <span key={`pad-${i}`} />
            ))}
            {[...Array(daysInMonth)].map((_, i) => {
              const dayStr = `${monthKey}-${String(i + 1).padStart(2, '0')}`;
              const isSelected = dayStr === value;
              return (
                <button
                  key={dayStr}
                  type="button"
                  disabled={dayStr < today}
                  aria-pressed={isSelected}
                  onClick={() => onSelect(dayStr)}
                  className={`h-9 w-9 mx-auto rounded-full cursor-pointer transition-colors disabled:opacity-30 disabled:pointer-events-none ${
                    isSelected
                      ? 'bg-charcoal text-white font-semibold'
                      : dayStr === today
                      ? 'ring-1 ring-inset ring-charcoal hover:bg-coral-light'
                      : 'hover:bg-coral-light'
                  }`}
                >
                  {i + 1}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
