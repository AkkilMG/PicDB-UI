"use client";

import { useEffect, useState } from "react";
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from "recharts";
import { useLibrary } from "@/contexts/library-context";

const COLORS = ["#3F6B43", "#7DAE78", "#D6E88A", "#E7B75A", "#A8C3A0", "#5F7D5C"];

export default function Statistics({ text }: { text: any }) {
  const { images } = useLibrary();
  const [data, setData] = useState<{ type: string; size: number }[]>([]);
  const [totalSize, setTotalSize] = useState(0);

  useEffect(() => {
    const typeSizeMap: { [key: string]: number } = {};
    images.forEach((file) => {
      const ext = file.type.split("/").pop() || "unknown";
      if (!typeSizeMap[ext]) typeSizeMap[ext] = 0;
      typeSizeMap[ext] += file.size;
    });
    const result = Object.entries(typeSizeMap).map(([type, size]) => ({ type, size }));
    const total = result.reduce((sum, item) => sum + item.size, 0);
    setData(result);
    setTotalSize(total);
  }, [images]);

  const formatFileSize = (size: number) => {
    if (size >= 1073741824) return `${(size / 1073741824).toFixed(2)} GB`;
    if (size >= 1048576) return `${(size / 1048576).toFixed(2)} MB`;
    if (size >= 1024) return `${(size / 1024).toFixed(2)} KB`;
    return `${size} bytes`;
  };

  const costFileSize = (size: number) => Number((size / 1073741824) * 0.6).toFixed(4);

  const chartData = data.map((item) => ({
    name: item.type.toUpperCase(),
    value: +((item.size / totalSize) * 100).toFixed(2),
  }));

  return (
    <aside className="hidden w-80 shrink-0 space-y-4 xl:block">
      <div className="app-card p-5">
        <div className="flex items-start justify-between">
          <div>
            <p className="app-label">Storage mix</p>
            <h2 className="mt-1 text-base font-semibold text-ink">{text.statistics.title}</h2>
          </div>
          <span className="app-badge-accent">Live</span>
        </div>

        <div className="mt-2" id="image-storage-chart">
          <ResponsiveContainer width="100%" height={240}>
            <PieChart>
              <Pie
                data={chartData}
                cx="50%"
                cy="50%"
                innerRadius={62}
                outerRadius={92}
                paddingAngle={3}
                dataKey="value"
                stroke="none"
              >
                {chartData.map((_, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip
                formatter={(value: number) => `${value}%`}
                contentStyle={{
                  borderRadius: 12,
                  border: "1px solid #E3E8DE",
                  fontSize: 12,
                  color: "#1E241F",
                }}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>

        <div className="mt-3 flex flex-wrap gap-1.5">
          {chartData.map((item, index) => (
            <span key={item.name} className="app-badge">
              <span
                className="h-2 w-2 rounded-full"
                style={{ backgroundColor: COLORS[index % COLORS.length] }}
              />
              {item.name}
            </span>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div className="app-card p-4">
          <p className="text-[11px] font-medium text-mutedInk">{text.statistics.used}</p>
          <p className="mt-1 text-lg font-bold text-ink">{formatFileSize(totalSize)}</p>
        </div>
        <div className="app-card p-4">
          <p className="text-[11px] font-medium text-mutedInk">{text.statistics.saved}</p>
          <p className="mt-1 text-lg font-bold text-ink">${costFileSize(totalSize)}</p>
        </div>
      </div>
    </aside>
  );
}
