import React, { useState } from 'react';
import { BarChart, Bar, XAxis, ResponsiveContainer, AreaChart, Area, LineChart, Line } from 'recharts';
import { ChevronDown, User, ChevronUp } from 'lucide-react';
import {
  totalExpenses,
  expenseItems,
  expenseSummaryData,
  recentExpenses,
  recentExpensesChartData,
  globalInsights,
  scholarshipData,
  categories
} from '../data/mockData';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';

const Dashboard = () => {
  const [selectedCategory, setSelectedCategory] = useState('');
  const [expenseAmount, setExpenseAmount] = useState('');
  const [insightsExpanded, setInsightsExpanded] = useState(true);

  const handleAddExpense = () => {
    if (selectedCategory && expenseAmount) {
      console.log('Adding expense:', { category: selectedCategory, amount: expenseAmount });
      setSelectedCategory('');
      setExpenseAmount('');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#334B5D] to-[#2C4B5E] p-8">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center gap-3">
          <div className="text-[#4ADE80] text-2xl">
            <svg width="35" height="35" viewBox="0 0 60 60" fill="none">
              <path d="M20 15 L20 35 L25 35 L25 20 L30 15 Z" fill="#4ADE80"/>
              <path d="M30 20 L30 40 L35 40 L35 25 L40 20 Z" fill="#4ADE80" opacity="0.7"/>
            </svg>
          </div>
          <h1 className="text-white text-2xl font-bold tracking-wide">COLLEGE WALLET</h1>
        </div>
        <div className="w-12 h-12 bg-[#4A6B7C] rounded-full flex items-center justify-center cursor-pointer hover:bg-[#5A7B8C] transition-all">
          <User size={24} className="text-gray-300" />
        </div>
      </div>

      {/* Main Content */}
      <h2 className="text-white text-3xl font-bold mb-6">Dashboard</h2>

      {/* Top Grid */}
      <div className="grid grid-cols-12 gap-6 mb-6">
        {/* Total Expenses */}
        <div className="col-span-3 bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all">
          <h3 className="text-gray-700 text-lg font-semibold mb-2">Total Expenses</h3>
          <p className="text-4xl font-bold text-gray-900">₹{totalExpenses}</p>
        </div>

        {/* Add Expense Form */}
        <div className="col-span-3 bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all">
          <h3 className="text-gray-900 text-lg font-semibold mb-4">Add Expense</h3>
          <Select value={selectedCategory} onValueChange={setSelectedCategory}>
            <SelectTrigger className="w-full">
              <SelectValue placeholder="Category" />
            </SelectTrigger>
            <SelectContent>
              {categories.map((cat) => (
                <SelectItem key={cat} value={cat}>
                  {cat}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Expense List */}
        <div className="col-span-3 bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all">
          <h3 className="text-gray-900 text-lg font-semibold mb-4">Add Expense</h3>
          <div className="space-y-3">
            {expenseItems.slice(0, 3).map((item) => (
              <div key={item.id} className="flex justify-between items-center">
                <span className="text-gray-700 text-sm">{item.category}</span>
                <span className={`font-semibold ${
                  item.type === 'income' ? 'text-[#4ADE80]' : 'text-gray-900'
                }`}>
                  ₹{item.amount}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* More Expenses */}
        <div className="col-span-3 bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all">
          <div className="space-y-4">
            {expenseItems.slice(3).map((item) => (
              <div key={item.id} className="flex justify-between items-center">
                <span className="text-gray-700 text-sm">{item.category}</span>
                <span className={`font-semibold ${
                  item.type === 'income' ? 'text-[#4ADE80]' : 'text-gray-900'
                }`}>
                  ₹{item.amount}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Middle Grid */}
      <div className="grid grid-cols-12 gap-6 mb-6">
        {/* Expense Summary Chart */}
        <div className="col-span-4 bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all">
          <h3 className="text-gray-900 text-lg font-semibold mb-4">Expense Summary</h3>
          <ResponsiveContainer width="100%" height={180}>
            <BarChart data={expenseSummaryData}>
              <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fill: '#6B7280', fontSize: 12 }} />
              <Bar dataKey="amount" fill="#3B82F6" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Category Add Form */}
        <div className="col-span-4 bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all">
          <h3 className="text-gray-900 text-lg font-semibold mb-4">Category</h3>
          <p className="text-gray-600 mb-4">Food</p>
          <input
            type="number"
            value={expenseAmount}
            onChange={(e) => setExpenseAmount(e.target.value)}
            placeholder="Enter amount"
            className="w-full px-4 py-2 border border-gray-300 rounded-lg mb-4 focus:outline-none focus:ring-2 focus:ring-[#4ADE80]"
          />
          <button
            onClick={handleAddExpense}
            className="w-full bg-[#4ADE80] hover:bg-[#3BCD70] text-white font-semibold py-3 rounded-xl transition-all shadow-md hover:shadow-lg"
          >
            Add
          </button>
        </div>

        {/* Recent Expenses */}
        <div className="col-span-4 bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all">
          <h3 className="text-gray-900 text-lg font-semibold mb-4">Recent Expenses</h3>
          <div className="space-y-3 mb-4">
            {recentExpenses.map((expense) => (
              <div key={expense.id} className="flex justify-between items-center">
                <span className="text-gray-700">{expense.name}</span>
                <span className="font-semibold text-gray-900">₹{expense.amount}</span>
              </div>
            ))}
          </div>
          <ResponsiveContainer width="100%" height={100}>
            <AreaChart data={recentExpensesChartData}>
              <defs>
                <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#4ADE80" stopOpacity={0.8}/>
                  <stop offset="95%" stopColor="#4ADE80" stopOpacity={0.2}/>
                </linearGradient>
              </defs>
              <Area type="monotone" dataKey="value" stroke="#4ADE80" fillOpacity={1} fill="url(#colorValue)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Global Insights Section */}
      <div className="bg-[#1A1A1A] rounded-2xl p-6 shadow-2xl border-2 border-[#4ADE80]">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-white text-xl font-semibold">Global Insights</h3>
          <button
            onClick={() => setInsightsExpanded(!insightsExpanded)}
            className="text-[#4ADE80] hover:text-[#3BCD70] transition-all"
          >
            {insightsExpanded ? <ChevronUp size={24} /> : <ChevronDown size={24} />}
          </button>
        </div>

        {insightsExpanded && (
          <div className="grid grid-cols-2 gap-8">
            {/* Left: Circular Progress */}
            <div className="bg-[#252525] rounded-xl p-8">
              <div className="flex items-center justify-between mb-4">
                <span className="text-gray-400 text-sm">Tuition</span>
                <span className="text-[#4ADE80] font-bold">{globalInsights.tuition}%</span>
              </div>
              <div className="flex items-center justify-center gap-8">
                {/* Side circles */}
                <div className="relative w-24 h-24">
                  <svg className="transform -rotate-90" width="96" height="96">
                    <circle cx="48" cy="48" r="40" stroke="#333" strokeWidth="8" fill="none" />
                    <circle
                      cx="48"
                      cy="48"
                      r="40"
                      stroke="#3B82F6"
                      strokeWidth="8"
                      fill="none"
                      strokeDasharray={`${2 * Math.PI * 40}`}
                      strokeDashoffset={`${2 * Math.PI * 40 * (1 - globalInsights.other1 / 100)}`}
                    />
                  </svg>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-white font-bold">{globalInsights.other1}%</span>
                  </div>
                </div>

                {/* Center circle */}
                <div className="relative w-36 h-36">
                  <svg className="transform -rotate-90" width="144" height="144">
                    <circle cx="72" cy="72" r="60" stroke="#333" strokeWidth="12" fill="none" />
                    <circle
                      cx="72"
                      cy="72"
                      r="60"
                      stroke="#4ADE80"
                      strokeWidth="12"
                      fill="none"
                      strokeDasharray={`${2 * Math.PI * 60}`}
                      strokeDashoffset={`${2 * Math.PI * 60 * (1 - globalInsights.main / 100)}`}
                    />
                  </svg>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-white text-2xl font-bold">₹{globalInsights.main}%</span>
                  </div>
                </div>

                {/* Side circles */}
                <div className="relative w-24 h-24">
                  <svg className="transform -rotate-90" width="96" height="96">
                    <circle cx="48" cy="48" r="40" stroke="#333" strokeWidth="8" fill="none" />
                    <circle
                      cx="48"
                      cy="48"
                      r="40"
                      stroke="#3B82F6"
                      strokeWidth="8"
                      fill="none"
                      strokeDasharray={`${2 * Math.PI * 40}`}
                      strokeDashoffset={`${2 * Math.PI * 40 * (1 - globalInsights.other2 / 100)}`}
                    />
                  </svg>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-white font-bold">{globalInsights.other2}%</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Right: Scholarship Chart */}
            <div className="bg-[#0D2818] rounded-xl p-6">
              <h4 className="text-white text-lg font-semibold mb-2">Scholarship Opportunities</h4>
              <div className="flex items-center justify-between mb-4">
                <span className="text-gray-400 text-sm">Market</span>
                <span className="text-[#4ADE80] font-bold">+4.59%</span>
              </div>
              <ResponsiveContainer width="100%" height={200}>
                <LineChart data={scholarshipData}>
                  <XAxis dataKey="x" hide />
                  <Line
                    type="monotone"
                    dataKey="value"
                    stroke="#4ADE80"
                    strokeWidth={3}
                    dot={false}
                  />
                </LineChart>
              </ResponsiveContainer>
              <div className="text-center mt-2">
                <span className="text-[#4ADE80] text-xs">■ Market Trends</span>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
