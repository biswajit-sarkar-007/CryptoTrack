"use client";

import { useEffect, useState } from "react";

interface CryptoStat {
  id: string;
  name: string;
  symbol: string;
  price: number;
  change: number;
  volume: string;
}

const INITIAL_STATS: CryptoStat[] = [
  {
    id: "1",
    name: "Bitcoin",
    symbol: "BTC",
    price: 43250.32,
    change: 2.45,
    volume: "$28.5B",
  },
  {
    id: "2",
    name: "Ethereum",
    symbol: "ETH",
    price: 2280.15,
    change: -1.23,
    volume: "$15.2B",
  },
  {
    id: "3",
    name: "Solana",
    symbol: "SOL",
    price: 98.76,
    change: 5.67,
    volume: "$3.8B",
  },
  {
    id: "4",
    name: "Cardano",
    symbol: "ADA",
    price: 0.52,
    change: -0.89,
    volume: "$1.2B",
  },
];

export default function CryptoStats() {
  const [stats, setStats] = useState<CryptoStat[]>(INITIAL_STATS);

  useEffect(() => {
    const interval = setInterval(() => {
      setStats((prevStats) =>
        prevStats.map((stat) => ({
          ...stat,
          price: stat.price * (1 + (Math.random() - 0.5) * 0.002),
          change: stat.change + (Math.random() - 0.5) * 0.5,
        }))
      );
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="py-12 px-4 sm:px-6 lg:px-8 bg-gray-50 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white">
              Market Overview
            </h2>
            <p className="text-gray-600 dark:text-gray-400 mt-2">
              Live cryptocurrency prices and market data
            </p>
          </div>
          <div className="flex items-center gap-2 px-4 py-2 bg-green-100 dark:bg-green-900/30 rounded-full">
            <div className="w-2 h-2 bg-green-600 dark:bg-green-400 rounded-full animate-pulse" />
            <span className="text-sm font-medium text-green-600 dark:text-green-400">
              Live
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat) => (
            <div
              key={stat.id}
              className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 border border-gray-200 dark:border-gray-700"
            >
              <div className="mb-4">
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-1">
                  {stat.symbol}
                </h3>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  {stat.name}
                </p>
              </div>

              <div className="space-y-2">
                <div className="flex items-baseline gap-1">
                  <span className="text-lg text-gray-500 dark:text-gray-400">$</span>
                  <span className="text-3xl font-bold text-gray-900 dark:text-white">
                    {stat.price.toLocaleString("en-US", {
                      minimumFractionDigits: 2,
                      maximumFractionDigits: 2,
                    })}
                  </span>
                </div>

                <div className="flex items-center justify-between">
                  <div
                    className={`px-3 py-1 rounded-full text-sm font-semibold ${
                      stat.change >= 0
                        ? "bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400"
                        : "bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400"
                    }`}
                  >
                    {stat.change >= 0 ? "+" : ""}
                    {stat.change.toFixed(2)}%
                  </div>
                  <span className="text-sm text-gray-500 dark:text-gray-400">
                    Vol: {stat.volume}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
