import React, { useState } from 'react';
import { TrendingUp, Target, Zap, ShieldCheck } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';

const chartData = [
  { year: 'Year 1', baseline: 50000, moderate: 55000, accelerator: 65000 },
  { year: 'Year 2', baseline: 52000, moderate: 65000, accelerator: 90000 },
  { year: 'Year 3', baseline: 54000, moderate: 78000, accelerator: 130000 },
  { year: 'Year 4', baseline: 56000, moderate: 92000, accelerator: 180000 },
  { year: 'Year 5', baseline: 58000, moderate: 110000, accelerator: 250000 },
];

const formatCurrency = (value: number) => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(value);
};

export default function EarningAbility() {
  const benefits = [
    {
      icon: <Target className="w-6 h-6 text-brandBlue" />,
      title: "High-Income Skill Identification",
      description: "Pinpoint exactly which modern skills the market values most right now, and stop wasting time on low-leverage tasks."
    },
    {
      icon: <Zap className="w-6 h-6 text-brandBlue" />,
      title: "The Rapid-Learning Protocol",
      description: "A structured method to unlearn outdated 'phone/fax' habits and absorb internet-accelerated technologies in half the time."
    },
    {
      icon: <TrendingUp className="w-6 h-6 text-brandBlue" />,
      title: "Value-Driven Output",
      description: "Shift your focus from 'hours worked' to 'value delivered,' instantly raising your earning ceiling."
    },
    {
      icon: <ShieldCheck className="w-6 h-6 text-brandBlue" />,
      title: "The Top 20% Transition Plan",
      description: "A step-by-step roadmap to permanently exit the bottom 80% by systematically increasing your daily earning ability."
    }
  ];

  return (
    <section className="py-20 bg-white px-4 sm:px-6">
      <div className="max-w-6xl mx-auto flex flex-col lg:flex-row items-center gap-12">
        {/* Left side: Copy */}
        <div className="lg:w-1/2">
          <span className="inline-block py-1 px-3 mb-4 text-xs font-semibold tracking-wider text-brandBlue uppercase bg-brandBlue/10 rounded-full">
            Your Most Valuable Asset
          </span>
          <h2 className="text-4xl md:text-5xl font-extrabold text-slate-900 mb-6 tracking-tight text-balance">
            Maximize Your <span className="text-brandBlue">Earning Ability</span>
          </h2>
          <p className="text-lg text-slate-600 mb-8 leading-relaxed">
            Your earning ability is the engine of your financial life. The $7 Digital Blueprint doesn't just motivate you—it provides the exact, structured methods to shatter your earning ceiling and compound your value in the marketplace.
          </p>
          <div className="space-y-6">
            {benefits.map((benefit, index) => (
              <div key={index} className="flex items-start gap-4">
                <div className="flex-shrink-0 w-12 h-12 bg-brandBlue/5 rounded-full flex items-center justify-center border border-brandBlue/10">
                  {benefit.icon}
                </div>
                <div>
                  <h4 className="text-xl font-bold text-slate-900 mb-1">{benefit.title}</h4>
                  <p className="text-slate-600 leading-relaxed">{benefit.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
        
        {/* Right side: Visual/Graphic */}
        <div className="lg:w-1/2 w-full">
          <div className="relative rounded-2xl bg-slate-50 border border-slate-200 p-6 sm:p-8 shadow-xl overflow-hidden">
            <div className="absolute top-0 right-0 -mt-4 -mr-4 w-32 h-32 bg-brandGreen/10 rounded-full blur-2xl"></div>
            <div className="absolute bottom-0 left-0 -mb-4 -ml-4 w-32 h-32 bg-brandBlue/10 rounded-full blur-2xl"></div>
            
            <div className="relative z-10">
              <h3 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-6 text-center">Earning Potential Trajectory</h3>
              
              {/* Interactive Chart */}
              <div className="h-80 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart
                    data={chartData}
                    margin={{ top: 10, right: 10, left: 0, bottom: 0 }}
                  >
                    <defs>
                      <linearGradient id="colorAccelerator" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#4285F4" stopOpacity={0.8}/>
                        <stop offset="95%" stopColor="#4285F4" stopOpacity={0}/>
                      </linearGradient>
                      <linearGradient id="colorModerate" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#34A853" stopOpacity={0.5}/>
                        <stop offset="95%" stopColor="#34A853" stopOpacity={0}/>
                      </linearGradient>
                      <linearGradient id="colorBaseline" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#94a3b8" stopOpacity={0.3}/>
                        <stop offset="95%" stopColor="#94a3b8" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                    <XAxis 
                      dataKey="year" 
                      axisLine={false} 
                      tickLine={false} 
                      tick={{ fill: '#64748b', fontSize: 12, fontWeight: 600 }} 
                      dy={10}
                    />
                    <YAxis 
                      tickFormatter={(value) => `$${value / 1000}k`} 
                      axisLine={false} 
                      tickLine={false} 
                      tick={{ fill: '#64748b', fontSize: 12, fontWeight: 600 }}
                      dx={-10}
                    />
                    <Tooltip 
                      formatter={(value: number) => [formatCurrency(value), '']}
                      contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)' }}
                      labelStyle={{ fontWeight: 'bold', color: '#0f172a', marginBottom: '4px' }}
                    />
                    <Legend 
                      verticalAlign="top" 
                      height={36} 
                      iconType="circle"
                      formatter={(value) => {
                        const labels: Record<string, string> = {
                          baseline: 'Baseline (Low Skill)',
                          moderate: 'Moderate Effort',
                          accelerator: 'The Accelerator (High Skill)'
                        };
                        return <span className="text-xs font-bold text-slate-600">{labels[value] || value}</span>;
                      }}
                    />
                    <Area 
                      type="monotone" 
                      dataKey="baseline" 
                      name="baseline"
                      stroke="#94a3b8" 
                      strokeWidth={2}
                      fillOpacity={1} 
                      fill="url(#colorBaseline)" 
                    />
                    <Area 
                      type="monotone" 
                      dataKey="moderate" 
                      name="moderate"
                      stroke="#34A853" 
                      strokeWidth={2}
                      fillOpacity={1} 
                      fill="url(#colorModerate)" 
                    />
                    <Area 
                      type="monotone" 
                      dataKey="accelerator" 
                      name="accelerator"
                      stroke="#4285F4" 
                      strokeWidth={3}
                      fillOpacity={1} 
                      fill="url(#colorAccelerator)" 
                      activeDot={{ r: 6, strokeWidth: 0, fill: '#4285F4' }}
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
