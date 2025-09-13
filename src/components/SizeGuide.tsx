import React, { useState } from "react";

export default function SizeGuide({ onClose }: { onClose: () => void }) {
  const [unit, setUnit] = useState<"in" | "cm">("in");

  const sizes = [
    { size: "S", bust: 34, waist: 28, hip: 36, length: 44 },
    { size: "M", bust: 36, waist: 30, hip: 38, length: 45 },
    { size: "L", bust: 38, waist: 32, hip: 40, length: 45 },
    { size: "XL", bust: 40, waist: 34, hip: 42, length: 46 },
  ];

  const convert = (value: number) =>
    unit === "cm" ? Math.round(value * 2.54) : value;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50">
      <div className="bg-white text-black rounded-xl shadow-lg w-[90%] max-w-lg p-6">
        {/* Header */}
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-bold text-[#A83C56]">Size Guide</h2>
          <button
            onClick={onClose}
            className="text-black hover:text-[#A83C56] font-bold"
          >
            ✕
          </button>
        </div>

        {/* Unit toggle */}
        <div className="mb-4">
          <label className="mr-2 font-medium text-black">Units:</label>
          <button
            onClick={() => setUnit("in")}
            className={`px-3 py-1 rounded-l ${
              unit === "in"
                ? "bg-[#A83C56] text-white"
                : "bg-gray-200 text-black"
            }`}
          >
            Inches
          </button>
          <button
            onClick={() => setUnit("cm")}
            className={`px-3 py-1 rounded-r ${
              unit === "cm"
                ? "bg-[#A83C56] text-white"
                : "bg-gray-200 text-black"
            }`}
          >
            CM
          </button>
        </div>

        {/* Table */}
        <table className="w-full border-collapse border border-gray-300 text-sm text-black">
          <thead>
            <tr className="bg-[#A83C56] text-white">
              <th className="border p-2">Size</th>
              <th className="border p-2">Bust ({unit})</th>
              <th className="border p-2">Waist ({unit})</th>
              <th className="border p-2">Hip ({unit})</th>
              <th className="border p-2">Length ({unit})</th>
            </tr>
          </thead>
          <tbody>
            {sizes.map((row) => (
              <tr key={row.size}>
                <td className="border p-2 font-medium">{row.size}</td>
                <td className="border p-2">{convert(row.bust)}</td>
                <td className="border p-2">{convert(row.waist)}</td>
                <td className="border p-2">{convert(row.hip)}</td>
                <td className="border p-2">{convert(row.length)}</td>
              </tr>
            ))}
          </tbody>
        </table>

        {/* Note */}
        <p className="mt-3 text-xs text-black">
          *If you are between sizes, we recommend choosing the larger size for
          comfort.
        </p>

        {/* Close button */}
        <div className="mt-4 text-right">
          <button
            onClick={onClose}
            className="bg-[#A83C56] hover:bg-red-800 text-white px-4 py-2 rounded-lg"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
