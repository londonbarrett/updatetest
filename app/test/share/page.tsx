"use client"

/**
 * Test page for social media sharing functionality
 * Used for development and testing of the share results feature
 * @see /docs/VERCEL_SETUP.md for usage instructions
 */

import { TradingMetrics } from "@types"
import ShareResults from "@common/components/results/share-results"
import Link from "next/link"
import { useState } from "react"

// Mock data for testing
const mockMetrics: TradingMetrics = {
  totalScore: 9492.75,
  totalTrades: 4,
  winRate: 1.0, // 100%
  averageScore: 2373.19,
  riskRewardRatio: 2.16,
  maxDrawdown: 0,
  profitFactor: 999.99,
  sharpeRatio: 0.65,
  bestTrade: 8683.11,
  worstTrade: 165.12,
  consecutiveWins: 4,
  consecutiveLosses: 0,
  averageTimePerTrade: 13,
  totalTime: 52, // seconds
  expectancy: 2373.19,
  kellyCriterion: 1.0,
  calmarRatio: 0.0,
}

export default function TestSharePage() {
  const [showShare, setShowShare] = useState(false)

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 p-8">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-white mb-2">
            Test Share Results v1
          </h1>
          <p className="text-slate-400">
            Test page for social media sharing functionality
          </p>
        </div>

        {/* Mock Results Card */}
        <div className="bg-slate-800 rounded-xl p-6 mb-8">
          <h2 className="text-2xl font-bold text-white mb-4">
            Stocks Targets Futures With Long Title
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="bg-slate-700 rounded-lg p-4">
              <p className="text-slate-400 text-sm mb-1">Score</p>
              <p className="text-white text-2xl font-bold">$9,492.75</p>
            </div>
            <div className="bg-slate-700 rounded-lg p-4">
              <p className="text-slate-400 text-sm mb-1">Win Rate</p>
              <p className="text-white text-2xl font-bold">100.0%</p>
            </div>
            <div className="bg-slate-700 rounded-lg p-4">
              <p className="text-slate-400 text-sm mb-1">Trades</p>
              <p className="text-white text-2xl font-bold">4</p>
            </div>
            <div className="bg-slate-700 rounded-lg p-4">
              <p className="text-slate-400 text-sm mb-1">Time</p>
              <p className="text-white text-2xl font-bold">0:52</p>
            </div>
          </div>
        </div>

        {/* Test Button */}
        <div className="flex gap-4">
          <button
            onClick={() => setShowShare(true)}
            className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-semibold transition-colors"
          >
            Test Share Functionality
          </button>
          <Link
            href="/"
            className="px-6 py-3 bg-slate-700 hover:bg-slate-600 text-white rounded-lg font-semibold transition-colors text-center"
          >
            Back Home
          </Link>
        </div>

        {/* Instructions */}
        <div className="mt-8 bg-blue-900/20 border border-blue-500/30 rounded-lg p-6">
          <h3 className="text-xl font-bold text-blue-400 mb-3">
            How to Test
          </h3>
          <ol className="space-y-2 text-slate-300">
            <li>1. Click "Test Share Functionality" button above</li>
            <li>2. In the modal that opens:</li>
            <li className="ml-4">
              • Click "Download Image" to test image generation
            </li>
            <li className="ml-4">
              • Click Twitter/Facebook/LinkedIn to test social sharing
            </li>
            <li className="ml-4">
              • Check browser console for detailed logs
            </li>
            <li>3. Note: CDN upload will fail locally (expected)</li>
            <li>
              4. Sharing will fallback to Web Share API or URL sharing
            </li>
          </ol>
        </div>
      </div>

      {/* Share Modal */}
      {showShare && (
        <ShareResults
          metrics={mockMetrics}
          gameTitle="Stocks Targets Futures With Long Title"
          difficulty="EASY"
          performanceGrade="B"
          gameId="3d8dc318-cbef-421d-af97-2b00111fa7c5"
          onClose={() => setShowShare(false)}
        />
      )}
    </div>
  )
}
