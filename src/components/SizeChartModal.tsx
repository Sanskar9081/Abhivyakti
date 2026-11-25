'use client';

import React, { useState } from 'react';
import { useShop } from '@/context/ShopContext';
import { SIZE_CHART } from '@/data/mockData';
import { X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export const SizeChartModal: React.FC = () => {
  const { isSizeChartOpen, closeSizeChart } = useShop();
  const [unit, setUnit] = useState<'inches' | 'cm'>('inches');

  if (!isSizeChartOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={closeSizeChart}
          className="fixed inset-0 bg-black/50"
        />

        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.98 }}
          className="relative w-full max-w-xl bg-white border border-neutral-300 rounded-none shadow-none p-6 sm:p-8 z-10"
        >
          <div className="flex items-center justify-between pb-3 border-b border-neutral-200">
            <div>
              <span className="text-[10px] uppercase tracking-[0.2em] text-neutral-400 block mb-1">
                ABHIVYAKTI INDIA • JAIPUR
              </span>
              <h3 className="font-serif text-xl uppercase tracking-wider text-[#1A1A1A]">
                Size & Measurement Guide
              </h3>
            </div>
            <button
              onClick={closeSizeChart}
              className="p-1 text-neutral-500 hover:text-black"
              aria-label="Close"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="flex items-center justify-between my-4">
            <span className="text-xs text-neutral-500">
              *Garment measurements laid flat.
            </span>
            <div className="flex items-center border border-neutral-300">
              <button
                onClick={() => setUnit('inches')}
                className={`px-3 py-1 text-xs uppercase font-medium ${
                  unit === 'inches' ? 'bg-[#1A1A1A] text-white' : 'text-neutral-600'
                }`}
              >
                Inches
              </button>
              <button
                onClick={() => setUnit('cm')}
                className={`px-3 py-1 text-xs uppercase font-medium ${
                  unit === 'cm' ? 'bg-[#1A1A1A] text-white' : 'text-neutral-600'
                }`}
              >
                CM
              </button>
            </div>
          </div>

          <div className="overflow-x-auto border border-neutral-200">
            <table className="w-full text-xs text-left">
              <thead className="bg-[#F9F7F4] text-neutral-800 uppercase font-semibold border-b border-neutral-200">
                <tr>
                  <th className="p-2.5">Size</th>
                  <th className="p-2.5">Bust</th>
                  <th className="p-2.5">Waist</th>
                  <th className="p-2.5">Hip</th>
                  <th className="p-2.5">Length</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-100 font-sans">
                {SIZE_CHART.map((row) => (
                  <tr key={row.size} className="hover:bg-neutral-50">
                    <td className="p-2.5 font-semibold text-[#1A1A1A]">{row.size}</td>
                    <td className="p-2.5">
                      {unit === 'inches' ? `${row.bustIn}"` : `${Math.round(row.bustIn * 2.54)} cm`}
                    </td>
                    <td className="p-2.5">
                      {unit === 'inches' ? `${row.waistIn}"` : `${Math.round(row.waistIn * 2.54)} cm`}
                    </td>
                    <td className="p-2.5">
                      {unit === 'inches' ? `${row.hipIn}"` : `${Math.round(row.hipIn * 2.54)} cm`}
                    </td>
                    <td className="p-2.5">
                      {unit === 'inches' ? `${row.lengthIn}"` : `${Math.round(row.lengthIn * 2.54)} cm`}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <p className="text-[11px] text-neutral-500 mt-4 leading-relaxed font-light">
            All our pure cotton, Liva rayon and Chanderi garments are pre-shrunk and tailored with 1.5-inch internal margins for easy alteration.
          </p>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
