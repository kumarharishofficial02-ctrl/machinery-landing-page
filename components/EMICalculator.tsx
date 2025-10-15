
import React, { useState, useMemo } from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';

interface EMICalculatorProps {
    onCTAClick: () => void;
}

const EMICalculator: React.FC<EMICalculatorProps> = ({ onCTAClick }) => {
  const [amount, setAmount] = useState(2500000);
  const [rate, setRate] = useState(9.5);
  const [tenure, setTenure] = useState(5);

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
    }).format(value);
  };

  const { emi, totalPayable, totalInterest } = useMemo(() => {
    const principal = amount;
    const monthlyRate = rate / 12 / 100;
    const months = tenure * 12;

    if (principal > 0 && monthlyRate > 0 && months > 0) {
      const emiValue =
        (principal * monthlyRate * Math.pow(1 + monthlyRate, months)) /
        (Math.pow(1 + monthlyRate, months) - 1);
      const totalPayableValue = emiValue * months;
      const totalInterestValue = totalPayableValue - principal;
      return {
        emi: emiValue,
        totalPayable: totalPayableValue,
        totalInterest: totalInterestValue,
      };
    }
    return { emi: 0, totalPayable: 0, totalInterest: 0 };
  }, [amount, rate, tenure]);

  const pieData = [
    { name: 'Principal Amount', value: amount },
    { name: 'Total Interest', value: totalInterest },
  ];
  const COLORS = ['#5C0A0A', '#D4AF37'];

  return (
    <section id="emi-calculator" className="py-16 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2 className="text-center font-serif text-3xl font-bold text-brand-text">
          EMI Calculator
        </h2>
        <div className="mt-12 grid grid-cols-1 gap-12 md:grid-cols-2">
          <div className="space-y-8">
            <div>
              <label htmlFor="amount" className="flex justify-between font-semibold">
                <span>Loan Amount</span>
                <span className="text-brand-maroon">{formatCurrency(amount)}</span>
              </label>
              <input id="amount" type="range" min="100000" max="10000000" step="100000" value={amount} onChange={(e) => setAmount(Number(e.target.value))} className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-brand-maroon" />
            </div>
            <div>
              <label htmlFor="rate" className="flex justify-between font-semibold">
                <span>Interest Rate (p.a.)</span>
                <span className="text-brand-maroon">{rate.toFixed(2)}%</span>
              </label>
              <input id="rate" type="range" min="8" max="20" step="0.25" value={rate} onChange={(e) => setRate(Number(e.target.value))} className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-brand-maroon" />
            </div>
            <div>
              <label htmlFor="tenure" className="flex justify-between font-semibold">
                <span>Loan Tenure (Years)</span>
                <span className="text-brand-maroon">{tenure} Years</span>
              </label>
              <input id="tenure" type="range" min="1" max="7" step="1" value={tenure} onChange={(e) => setTenure(Number(e.target.value))} className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-brand-maroon" />
            </div>
          </div>
          <div className="flex flex-col items-center justify-center rounded-lg bg-brand-cream p-8">
            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={pieData} cx="50%" cy="50%" labelLine={false} outerRadius={80} fill="#8884d8" dataKey="value">
                    {pieData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip formatter={(value: number) => formatCurrency(value)} />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="mt-4 w-full text-center">
                <p className="text-lg">Monthly EMI</p>
                <p className="text-3xl font-bold text-brand-maroon">{formatCurrency(emi)}</p>
                <div className="mt-4 flex justify-around text-sm">
                    <div>
                        <p className="text-gray-600">Total Interest</p>
                        <p className="font-semibold">{formatCurrency(totalInterest)}</p>
                    </div>
                    <div>
                        <p className="text-gray-600">Total Payable</p>
                        <p className="font-semibold">{formatCurrency(totalPayable)}</p>
                    </div>
                </div>
            </div>
          </div>
        </div>
        <div className="mt-12 text-center">
            <button 
                onClick={onCTAClick}
                className="rounded-md bg-brand-gold px-10 py-3 text-lg font-semibold text-brand-maroon-deep shadow-lg transition-transform duration-300 hover:scale-105 hover:bg-yellow-400">
                Apply with These Terms
            </button>
        </div>
      </div>
    </section>
  );
};

export default EMICalculator;
