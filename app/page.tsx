import CryptoChart from "@/components/CryptoChart";
import HeroSection from "@/components/HeroSection";
import CryptoStats from "@/components/CryptoStats";
import { Github } from "lucide-react";

export default function Home() {
  return (
    <main className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors duration-300">
      <HeroSection />
      <CryptoStats />
      <div className="py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
              Advanced Trading Charts
            </h2>
            <p className="text-gray-600 dark:text-gray-400">
              Professional-grade charts powered by TradingView
            </p>
          </div>
          <CryptoChart />
        </div>
      </div>
      <footer className="bg-white dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700 py-8 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center text-gray-600 dark:text-gray-400">
            <p className="mb-2">
              © 2025 CryptoTrack. Real-time cryptocurrency data and analytics.
            </p>
            <p className="text-sm">
              Data provided by TradingView. Not financial advice.
            </p>
          </div>
            <div className="flex item-center justify-center mt-5"> <Github href="https://github.com/biswajit-sarkar-007" /> <a href="https://github.com/biswajit-sarkar-007/CryptoTrack">Source Code</a></div>
        </div>
         
         
         
      </footer>
    </main>
  );
}