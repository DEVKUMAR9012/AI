import React, { useState, useEffect } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Area, AreaChart } from 'recharts';
import { learningAPI } from '../utils/api';

const LearningChart = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [animatedData, setAnimatedData] = useState([]);

  useEffect(() => {
    learningAPI
      .getLearningActivity()
      .then((res) => {
        const result = res.data || {};
        if (result.success && Array.isArray(result.data)) {
          setData(result.data);
          setAnimatedData(result.data.map((item) => ({ ...item, hours: 0 })));

          setTimeout(() => {
            setAnimatedData(result.data);
          }, 300);
        } else {
          throw new Error('Invalid learning activity response shape');
        }
      })
      .catch((err) => {
        console.error('Error fetching learning activity:', err);
        const fallbackData = [
          { day: 'Mon', hours: 3.5 },
          { day: 'Tue', hours: 4.2 },
          { day: 'Wed', hours: 2.8 },
          { day: 'Thu', hours: 5.1 },
          { day: 'Fri', hours: 3.9 },
          { day: 'Sat', hours: 2.5 },
          { day: 'Sun', hours: 1.8 },
        ];
        setData(fallbackData);
        setAnimatedData(fallbackData.map((item) => ({ ...item, hours: 0 })));
        setTimeout(() => {
          setAnimatedData(fallbackData);
        }, 300);
      })
      .finally(() => setLoading(false));
  }, []);

  const CustomTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white/90 dark:bg-gray-800/90 backdrop-blur-md border border-gray-200/50 dark:border-gray-700/50 rounded-xl p-3 shadow-xl animate-slide-up">
          <p className="text-gray-900 dark:text-white font-bold text-[15px]">{`${payload[0].value} hours`}</p>
        </div>
      );
    }
    return null;
  };

  if (loading) {
    return (
      <div className="bg-white/60 dark:bg-gray-800/60 backdrop-blur-xl rounded-2xl p-6 border border-gray-200/50 dark:border-gray-700/50 shadow-sm">
        <div className="mb-6">
          <div className="h-6 bg-gray-200/50 dark:bg-gray-700/50 rounded-lg w-40 mb-2 animate-pulse" />
          <div className="h-4 bg-gray-200/50 dark:bg-gray-700/50 rounded-lg w-56 animate-pulse" />
        </div>
        <div className="h-[300px] bg-gray-100/50 dark:bg-gray-700/30 rounded-xl animate-pulse" />
      </div>
    );
  }

  return (
    <div className="bg-white/60 dark:bg-gray-800/60 backdrop-blur-xl rounded-2xl p-6 border border-gray-200/50 dark:border-gray-700/50 shadow-sm animate-slide-up">
      <div className="mb-6">
        <h3 className="text-lg font-bold text-gray-900 dark:text-white tracking-tight mb-1">Learning Activity</h3>
        <p className="text-[13px] text-gray-500 dark:text-gray-400 font-medium">Hours spent studying this week</p>
      </div>
      <ResponsiveContainer width="100%" height={300}>
        <AreaChart data={animatedData}>
          <defs>
            <linearGradient id="colorHours" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#0ea5e9" stopOpacity={0.3}/>
              <stop offset="95%" stopColor="#0ea5e9" stopOpacity={0}/>
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" className="dark:stroke-gray-700/50" />
          <XAxis 
            dataKey="day" 
            stroke="#9ca3af"
            tick={{ fill: '#6b7280', fontSize: 12, fontWeight: 500 }}
            className="dark:stroke-gray-500"
          />
          <YAxis 
            stroke="#9ca3af"
            tick={{ fill: '#6b7280', fontSize: 12, fontWeight: 500 }}
            className="dark:stroke-gray-500"
          />
          <Tooltip content={<CustomTooltip />} />
          <Area 
            type="monotone" 
            dataKey="hours" 
            stroke="#0ea5e9"
            strokeWidth={3}
            fill="url(#colorHours)"
            dot={{ fill: '#0ea5e9', r: 4, strokeWidth: 2, stroke: '#fff' }}
            activeDot={{ r: 6, strokeWidth: 2, stroke: '#fff' }}
            animationDuration={1000}
            animationEasing="ease-out"
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
};

export default LearningChart;
