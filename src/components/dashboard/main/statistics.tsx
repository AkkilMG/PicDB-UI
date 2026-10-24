"use client";

import { useEffect, useState } from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from 'recharts';
import { useLibrary } from '@/contexts/library-context';

const COLORS = ["#1C64F2", "#16BDCA", "#FDBA8C", "#E74694", "#A78BFA", "#FACC15"];

export default function Statistics({text}: {text: any}) {

  const { images } = useLibrary();
  const [data, setData] = useState<{ type: string; size: number }[]>([]);
  const [totalSize, setTotalSize] = useState(0);

  useEffect(() => {
    const typeSizeMap: { [key: string]: number } = {};
    images.forEach((file) => {
      const ext = file.type.split('/').pop() || 'unknown';
      if (!typeSizeMap[ext]) typeSizeMap[ext] = 0;
      typeSizeMap[ext] += file.size;
    });
    const result = Object.entries(typeSizeMap).map(([type, size]) => ({ type, size }));
    const total = result.reduce((sum, item) => sum + item.size, 0);
    setData(result);
    setTotalSize(total);
  }, [images]);

  const formatFileSize = (size: number) => {
    if (size >= 1073741824) {
        return ((size / 1073741824).toFixed(2) + ' GB');
    } else if (size >= 1048576) {
        return ((size / 1048576).toFixed(2) + ' MB');
    } else if (size >= 1024) {
        return ((size / 1024).toFixed(2) + ' KB');
    } else {
        return (size + ' bytes');
    }
  };
  
  const costFileSize = (size: any) => {
    return Number((size / 1073741824)* 0.6).toFixed(4);
  };

  const chartData = data.map((item) => ({
    name: `${item.type.toUpperCase()} (${formatFileSize(item.size)})`,
    value: +((item.size / totalSize) * 100).toFixed(2),
  }));

  return (
    <>
    { data.length > 0 && (<aside className="hidden statistics xl:block w-80 p-6 m-4 shadow-lg " style={{boxShadow: "-4px 0 6px -1px rgba(0, 0, 0, 0.1)"}}>
      <h2 className="text-lg font-medium text-gray-800 mb-4">{text.statistics.title}</h2>

      {/* Chart */}
      <div className="w-full rounded-lg shadow-sm -mt-6">
        <div className="py-6" id="image-storage-chart">
          <ResponsiveContainer width="100%" height={320}>
            <PieChart>
              <Pie
                data={chartData}
                cx="50%"
                cy="50%"
                innerRadius={80}
                outerRadius={120}
                paddingAngle={2}
                dataKey="value"
                label={({ name, value }) => `${value}%`}
              >
                {chartData.map((_, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip formatter={(value: number) => `${value}%`} />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Storage info */}
      <div className="flex justify-between items-center">
      <div>
        <p className="text-sm text-gray-600">{text.statistics.used}</p>
        <p className="font-medium text-gray-800">{formatFileSize(totalSize)}</p>
      </div>
      <div>
        <p className="text-sm text-gray-600">{text.statistics.saved}</p>
        <p className="font-medium text-gray-800">{costFileSize(totalSize)}$</p>
      </div>
      </div>
    </aside>)}
    </>
  );
}
