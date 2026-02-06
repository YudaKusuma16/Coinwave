import React from 'react';
import { AreaChart, Area, ResponsiveContainer, YAxis } from 'recharts';

export const PriceChart = ({ data, isPositive }) => {
    // Format data for Recharts (array of objects)
    const chartData = data?.map((price, index) => ({ index, price })) || [];

    const color = isPositive ? '#4ade80' : '#f87171'; // green-400 : red-400

    return (
        <div className="w-full h-full opacity-80 hover:opacity-100 transition-opacity duration-300">
            <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={chartData}>
                    <defs>
                        <linearGradient id="colorPrice" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor={color} stopOpacity={0.3} />
                            <stop offset="95%" stopColor={color} stopOpacity={0} />
                        </linearGradient>
                    </defs>
                    {/* Hide YAxis but keep domain dynamic to fit the sparkline */}
                    <YAxis hide domain={['dataMin', 'dataMax']} />
                    <Area
                        type="monotone"
                        dataKey="price"
                        stroke={color}
                        strokeWidth={2}
                        fillOpacity={1}
                        fill="url(#colorPrice)"
                    />
                </AreaChart>
            </ResponsiveContainer>
        </div>
    );
};
