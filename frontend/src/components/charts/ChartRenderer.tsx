import React from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
} from 'recharts';
import type { WidgetType, WidgetConfig } from '../../types';

interface ChartProps {
  type: WidgetType;
  config: WidgetConfig;
  data: any[];
}

export const ChartRenderer: React.FC<ChartProps> = ({ type, config, data }) => {
  const { xKey, yKeys, colors = ['#4f46e5', '#10b981', '#f59e0b', '#ef4444'] } = config;

  // Process data for charts (Aggregation)
  const processedData = React.useMemo(() => {
    if (!data || data.length === 0) return [];

    const aggregation: Record<string, any> = {};

    data.forEach((item) => {
      const xValue = String(item[xKey] || 'Other');
      if (!aggregation[xValue]) {
        aggregation[xValue] = { [xKey]: xValue };
        yKeys.forEach((yKey) => {
          aggregation[xValue][yKey] = 0;
        });
      }

      yKeys.forEach((yKey) => {
        const val = item[yKey];
        // If the value is numerical, add it. If not, treat this as a "count" request.
        if (typeof val === 'number') {
          aggregation[xValue][yKey] += val;
        } else if (val !== undefined && val !== null && !isNaN(Number(val)) && typeof val !== 'boolean') {
          aggregation[xValue][yKey] += Number(val);
        } else {
          // If value is missing or non-numerical, increment by 1 (Count mode)
          aggregation[xValue][yKey] += 1;
        }
      });
    });

    return Object.values(aggregation);
  }, [data, xKey, yKeys]);

  const renderChart = () => {
    const chartData = processedData;
    switch (type) {
      case 'bar':
        return (
          <BarChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e5e7eb" opacity={0.5} />
            <XAxis 
              dataKey={xKey} 
              axisLine={false} 
              tickLine={false} 
              tick={{ fill: '#94a3b8', fontSize: 10 }} 
              interval={0}
              angle={-20}
              textAnchor="end"
              height={60}
            />
            <YAxis axisLine={false} tickLine={false} tick={{ fill: '#94a3b8', fontSize: 10 }} />
            <Tooltip
              cursor={{ fill: 'rgba(0,0,0,0.05)' }}
              contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)', backgroundColor: 'rgba(255,255,255,0.95)' }}
            />
            <Legend verticalAlign="top" align="right" iconType="circle" wrapperStyle={{ paddingBottom: '20px', fontSize: '10px', fontWeight: 'bold', textTransform: 'uppercase' }} />
            {yKeys.map((key, index) => (
              <Bar key={key} dataKey={key} fill={colors[index % colors.length]} radius={[4, 4, 0, 0]} barSize={40} />
            ))}
          </BarChart>
        );

      case 'line':
        return (
          <LineChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e5e7eb" opacity={0.5} />
            <XAxis 
              dataKey={xKey} 
              axisLine={false} 
              tickLine={false} 
              tick={{ fill: '#94a3b8', fontSize: 10 }}
              interval={0}
              angle={-20}
              textAnchor="end"
              height={60}
            />
            <YAxis axisLine={false} tickLine={false} tick={{ fill: '#94a3b8', fontSize: 10 }} />
            <Tooltip
              contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)', backgroundColor: 'rgba(255,255,255,0.95)' }}
            />
            <Legend verticalAlign="top" align="right" iconType="circle" wrapperStyle={{ paddingBottom: '20px', fontSize: '10px', fontWeight: 'bold', textTransform: 'uppercase' }} />
            {yKeys.map((key, index) => (
              <Line
                key={key}
                type="monotone"
                dataKey={key}
                stroke={colors[index % colors.length]}
                strokeWidth={3}
                dot={{ r: 4, strokeWidth: 2, fill: '#fff' }}
                activeDot={{ r: 6, strokeWidth: 0 }}
              />
            ))}
          </LineChart>
        );

      case 'pie':
        const pieData = chartData.map((item) => ({
          name: item[xKey],
          value: item[yKeys[0]],
        }));
        return (
          <PieChart>
            <Pie
              data={pieData}
              cx="50%"
              cy="50%"
              innerRadius={60}
              outerRadius={80}
              paddingAngle={8}
              dataKey="value"
            >
              {pieData.map((_entry, index) => (
                <Cell key={`cell-${index}`} fill={colors[index % colors.length]} stroke="none" />
              ))}
            </Pie>
            <Tooltip
              contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)', backgroundColor: 'rgba(255,255,255,0.95)' }}
            />
            <Legend verticalAlign="bottom" align="center" iconType="circle" wrapperStyle={{ fontSize: '10px', fontWeight: 'bold' }} />
          </PieChart>
        );

      case 'stat':
        const total = chartData.reduce((acc, item) => acc + (Number(item[yKeys[0]]) || 0), 0);
        return (
          <div className="flex flex-col items-center justify-center h-full">
            <span className="text-5xl font-black text-slate-900 dark:text-white tabular-nums tracking-tight">
              {total.toLocaleString()}
            </span>
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-2 bg-slate-100 dark:bg-slate-800 px-2 py-1 rounded-md">
              Total {yKeys[0]}
            </span>
          </div>
        );

      default:
        return <div className="flex items-center justify-center h-full text-slate-400">Unsupported chart type</div>;
    }
  };

  return (
    <div className="w-full h-full min-h-[200px]">
      <ResponsiveContainer width="100%" height="100%">
        {renderChart()}
      </ResponsiveContainer>
    </div>
  );
};
