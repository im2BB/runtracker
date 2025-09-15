import Image from "next/image";
import RunTracker from "@/components/runtracker";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      {/* Header */}
      <header className="bg-transparent shadow-none border-none absolute inset-x-0 top-0 z-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <h1 className="text-2xl font-bold text-gray-900">
                  🏃‍♂️ Running Tracker
                </h1>
              </div>
            </div>
            <nav className="hidden md:block">
              <div className="ml-10 flex items-baseline space-x-4">
                <a
                  href="/dashboard"
                  className="text-gray-900 hover:text-purple-600 px-3 py-2 rounded-md text-sm font-medium transition-colors"
                >
                  대시보드
                </a>
                <a
                  href="/runs"
                  className="text-gray-500 hover:text-purple-600 px-3 py-2 rounded-md text-sm font-medium transition-colors"
                >
                  기록
                </a>
                <a
                  href="/stats"
                  className="text-gray-500 hover:text-purple-600 px-3 py-2 rounded-md text-sm font-medium transition-colors"
                >
                  통계
                </a>
                <a
                  href="/goals"
                  className="text-gray-500 hover:text-purple-600 px-3 py-2 rounded-md text-sm font-medium transition-colors"
                >
                  목표
                </a>
                <a
                  href="/profile"
                  className="text-gray-500 hover:text-purple-600 px-3 py-2 rounded-md text-sm font-medium transition-colors"
                >
                  프로필
                </a>
              </div>
            </nav>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="p-0">
        {/* Run Tracker - Full Screen On Home */}
        <RunTracker />
      </main>

      {/* Footer hidden on home for full-screen background map */}
    </div>
  );
}
