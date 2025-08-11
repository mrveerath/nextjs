'use client';

import { useState } from 'react';
import AdminSidebar from "@/app/Component/Admin/Sidebar/AdminSidebar";
import Navbar from "@/app/Component/Navbar/Navbar";
import { FaChartLine, FaShoppingCart, FaUsers, FaStar, FaEye } from 'react-icons/fa';
import { Bar } from 'react-chartjs-2';
import { Pie } from 'react-chartjs-2';
import { Chart as ChartJS, BarElement, CategoryScale, LinearScale, Tooltip, Legend, ArcElement } from 'chart.js';

// Register Chart.js components
ChartJS.register(BarElement, CategoryScale, LinearScale, Tooltip, Legend, ArcElement);

export default function DashboardPage(): React.ReactElement {
  // Filter state for bar graph
  const [timeFilter, setTimeFilter] = useState<'daily' | 'weekly' | 'monthly' | 'annually'>('weekly');
  const [showBarType, setShowBarType] = useState<
    'Total Sales' | 'Total Revenue' | 'Total Orders' | 'Total Users' | 'Total Reviews' | 'Total Visits'
  >('Total Revenue');

  // Sample data for different metrics
  const getBarData = () => {
    const baseData = {
      daily: { labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'] },
      weekly: { labels: ['Week 1', 'Week 2', 'Week 3', 'Week 4'] },
      monthly: { labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'] },
      annually: { labels: ['2021', '2022', '2023', '2024'] },
    };

    const dataMap = {
      'Total Sales': {
        daily: [1200, 1500, 1300, 1700, 2000, 1800, 1600],
        weekly: [5000, 6200, 5800, 7000],
        monthly: [20000, 22000, 25000, 23000, 28000, 30000],
        annually: [250000, 280000, 320000, 350000],
      },
      'Total Revenue': {
        daily: [1500, 1800, 1600, 2000, 2200, 1900, 1700],
        weekly: [6000, 7500, 6800, 8200],
        monthly: [25000, 28000, 30000, 27000, 32000, 35000],
        annually: [300000, 330000, 360000, 400000],
      },
      'Total Orders': {
        daily: [50, 60, 55, 70, 80, 75, 65],
        weekly: [200, 250, 230, 280],
        monthly: [800, 900, 850, 950, 1000, 1100],
        annually: [9500, 9800, 10200, 10500],
      },
      'Total Users': {
        daily: [100, 120, 110, 130, 150, 140, 125],
        weekly: [400, 480, 450, 500],
        monthly: [1500, 1600, 1700, 1650, 1800, 1900],
        annually: [5000, 5678, 6200, 6500],
      },
      'Total Reviews': {
        daily: [10, 15, 12, 18, 20, 17, 14],
        weekly: [50, 60, 55, 65],
        monthly: [200, 220, 210, 230, 250, 260],
        annually: [800, 892, 950, 1000],
      },
      'Total Visits': {
        daily: [500, 600, 550, 700, 800, 750, 650],
        weekly: [2000, 2500, 2300, 2800],
        monthly: [10000, 11000, 12000, 11500, 13000, 14000],
        annually: [40000, 45231, 48000, 50000],
      },
    };

    return {
      labels: baseData[timeFilter].labels,
      datasets: [
        {
          label: showBarType,
          data: dataMap[showBarType][timeFilter],
          backgroundColor: 'rgba(236, 72, 153, 0.8)',
          borderColor: 'rgba(236, 72, 153, 1)',
          borderWidth: 1,
        },
      ],
    };
  };

  // Bar chart options
  const barChartOptions = {
    responsive: true,
    plugins: {
      title: {
        display: true,
        text: showBarType,
        color: '#fff',
        font: { size: 16 },
      },
      legend: {
        position: 'top' as const,
        labels: { color: '#fff', font: { size: 14 } },
      },
      tooltip: {
        callbacks: {
          label: (context: any) => {
            const value = context.parsed.y;
            return `${context.dataset.label}: ${showBarType.includes('Revenue') ? '$' : ''}${value}${showBarType === 'Total Visits' ? ' visits' : ''}`;
          },
        },
      },
    },
    scales: {
      y: {
        beginAtZero: true,
        ticks: {
          color: '#fff',
          callback: (value: any) => `${showBarType.includes('Revenue') ? '$' : ''}${value}`,
        },
        grid: { color: 'rgba(255, 255, 255, 0.1)' },
      },
      x: {
        ticks: { color: '#fff' },
        grid: { display: false },
      },
    },
  };

  // Pie chart category sales data
  const categorySalesData = {
    labels: ['Electronics', 'Clothing', 'Books'],
    datasets: [
      {
        data: [3500, 2500, 1500],
        backgroundColor: ['rgba(236, 72, 153, 0.8)', 'rgba(156, 163, 175, 0.8)', 'rgba(34, 197, 94, 0.8)'],
        borderColor: ['rgba(236, 72, 153, 1)', 'rgba(156, 163, 175, 1)', 'rgba(34, 197, 94, 1)'],
        borderWidth: 1,
      },
    ],
  };

  // Pie chart options
  const pieChartOptions = {
    responsive: true,
    plugins: {
      legend: {
        position: 'bottom' as const,
        labels: { color: '#fff', font: { size: 14 } },
      },
      tooltip: {
        callbacks: {
          label: (context: any) => {
            const label = context.label || '';
            const value = context.parsed || 0;
            const total = context.dataset.data.reduce((a: number, b: number) => a + b, 0);
            const percentage = ((value / total) * 100).toFixed(1);
            return `${label}: $${value} (${percentage}%)`;
          },
        },
      },
    },
  };

  return (
    <main className="flex min-h-screen bg-slate-50 dark:bg-zinc-900">
      <span className="sticky top-0 h-screen">
        <AdminSidebar />
      </span>

      <div className="flex-1">
        <Navbar />

        <div className="p-6 max-w-7xl mx-auto">
          {/* Dashboard Header */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-800 dark:text-white mb-2">
              Dashboard
            </h1>
            <p className="text-gray-600 dark:text-gray-300">
              Overview of your store performance
            </p>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 mb-8">
            {[
              { title: "Total Revenue", value: "$24,567", icon: <FaChartLine />, change: "+12.5%" },
              { title: "Total Orders", value: "1,234", icon: <FaShoppingCart />, change: "+8.2%" },
              { title: "Total Users", value: "5,678", icon: <FaUsers />, change: "+15.3%" },
              { title: "Total Reviews", value: "892", icon: <FaStar />, change: "+5.7%" },
              { title: "Total Visits", value: "45,231", icon: <FaEye />, change: "+22.1%" },
            ].map((stat, index) => (
              <div
                key={index}
                onClick={() => setShowBarType(stat.title as any)}
                className={`bg-white dark:bg-zinc-800 rounded-xl shadow-lg p-6 hover:shadow-xl transition-all duration-300 border-l-4 cursor-pointer
                  ${showBarType === stat.title ? 'border-pink-600 bg-pink-50 dark:bg-zinc-700' : 'border-pink-600'}`}
              >
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-gray-600 dark:text-gray-300 text-sm font-medium">
                      {stat.title}
                    </p>
                    <h3 className="text-2xl font-bold text-gray-800 dark:text-white mt-1">
                      {stat.value}
                    </h3>
                  </div>
                  <div className="text-pink-600 text-2xl">{stat.icon}</div>
                </div>
                <p className="text-green-500 text-sm mt-2">
                  {stat.change} <span className="text-gray-400">from last month</span>
                </p>
              </div>
            ))}
          </div>

          {/* Sales Bar Chart Section */}
          <div className="bg-white dark:bg-zinc-800 rounded-xl shadow-lg p-6 mb-8">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-semibold text-gray-800 dark:text-white">
                Overview
              </h2>
              <select
                value={timeFilter}
                onChange={(e) => setTimeFilter(e.target.value as 'daily' | 'weekly' | 'monthly' | 'annually')}
                className="bg-gray-100 dark:bg-zinc-700 text-gray-800 dark:text-white rounded-md px-3 py-1 focus:outline-none focus:ring-2 focus:ring-pink-600"
              >
                <option value="daily">Daily</option>
                <option value="weekly">Weekly</option>
                <option value="monthly">Monthly</option>
                <option value="annually">Annually</option>
              </select>
            </div>
            <div className="relative h-80">
              <Bar data={getBarData()} options={barChartOptions} />
            </div>
          </div>

          {/* Recent Activity Section */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
            {/* Recent Orders */}
            <div className="bg-white dark:bg-zinc-800 rounded-xl shadow-lg p-6">
              <h2 className="text-xl font-semibold text-gray-800 dark:text-white mb-4">
                Recent Orders
              </h2>
              <div className="space-y-4">
                {[1, 2, 3].map((item) => (
                  <div key={item} className="flex items-center justify-between border-b border-gray-100 dark:border-zinc-700 pb-3">
                    <div>
                      <p className="font-medium text-gray-800 dark:text-white">
                        Order #{1000 + item}
                      </p>
                      <p className="text-sm text-gray-600 dark:text-gray-300">
                        $ {(Math.random() * 1000).toFixed(2)}
                      </p>
                    </div>
                    <span className="text-sm text-pink-600 font-medium">
                      Pending
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Recent Users */}
            <div className="bg-white dark:bg-zinc-800 rounded-xl shadow-lg p-6">
              <h2 className="text-xl font-semibold text-gray-800 dark:text-white mb-4">
                Recent Users
              </h2>
              <div className="space-y-4">
                {[1, 2, 3].map((item) => (
                  <div key={item} className="flex items-center justify-between border-b border-gray-100 dark:border-zinc-700 pb-3">
                    <div className="flex items-center">
                      <div className="w-10 h-10 bg-pink-600 rounded-full mr-3"></div>
                      <p className="font-medium text-gray-800 dark:text-white">
                        User {item}
                      </p>
                    </div>
                    <span className="text-sm text-gray-600 dark:text-gray-300">
                      Joined today
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Top Performers Section */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Top Selling Products */}
            <div className="bg-white dark:bg-zinc-800 rounded-xl shadow-lg p-6">
              <h2 className="text-xl font-semibold text-gray-800 dark:text-white mb-4">
                Top Selling Products
              </h2>
              <div className="space-y-4">
                {[1, 2, 3].map((item) => (
                  <div key={item} className="flex items-center justify-between">
                    <div>
                      <p className="font-medium text-gray-800 dark:text-white">
                        Product {item}
                      </p>
                      <p className="text-sm text-gray-600 dark:text-gray-300">
                        {Math.floor(Math.random() * 100)} units
                      </p>
                    </div>
                    <div className="w-20 h-2 bg-gray-200 rounded-full">
                      <div
                        className="h-full bg-pink-600 rounded-full"
                        style={{ width: `${Math.random() * 100}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Top Selling Categories with Pie Chart */}
            <div className="bg-white dark:bg-zinc-800 rounded-xl shadow-lg p-6">
              <h2 className="text-xl font-semibold text-gray-800 dark:text-white mb-4">
                Top Selling Categories
              </h2>
              <div className="relative h-64">
                <Pie data={categorySalesData} options={pieChartOptions} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}