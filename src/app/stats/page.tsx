export default function Stats() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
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
                  className="text-gray-500 hover:text-purple-600 px-3 py-2 rounded-md text-sm font-medium transition-colors"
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
                  className="text-purple-600 px-3 py-2 rounded-md text-sm font-medium"
                >
                  통계
                </a>
                <a
                  href="/goals"
                  className="text-gray-500 hover:text-purple-600 px-3 py-2 rounded-md text-sm font-medium transition-colors"
                >
                  목표
                </a>
              </div>
            </nav>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Page Header */}
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-2">
            통계 및 분석
          </h2>
          <p className="text-gray-600">
            러닝 데이터를 분석하고 성장을 확인하세요.
          </p>
        </div>

        {/* Time Period Selector */}
        <div className="bg-white rounded-xl shadow-md p-6 border border-gray-200 mb-8">
          <div className="flex flex-wrap gap-2">
            <button className="px-4 py-2 text-sm font-medium text-white bg-purple-600 rounded-lg">
              이번 주
            </button>
            <button className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors">
              이번 달
            </button>
            <button className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors">
              지난 3개월
            </button>
            <button className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors">
              지난 6개월
            </button>
            <button className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors">
              올해
            </button>
          </div>
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-xl shadow-md p-6 border border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-500">총 런 수</p>
                <p className="text-3xl font-bold text-gray-900">0</p>
                <p className="text-sm text-gray-500">이번 주: 0회</p>
              </div>
              <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                <span className="text-2xl">🏃‍♂️</span>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-md p-6 border border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-500">총 거리</p>
                <p className="text-3xl font-bold text-gray-900">0 km</p>
                <p className="text-sm text-gray-500">이번 주: 0 km</p>
              </div>
              <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center">
                <span className="text-2xl">📏</span>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-md p-6 border border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-500">총 시간</p>
                <p className="text-3xl font-bold text-gray-900">0시간</p>
                <p className="text-sm text-gray-500">이번 주: 0시간</p>
              </div>
              <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center">
                <span className="text-2xl">⏱️</span>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-md p-6 border border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-500">평균 페이스</p>
                <p className="text-3xl font-bold text-gray-900">--:--</p>
                <p className="text-sm text-gray-500">이번 주: --:--</p>
              </div>
              <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center">
                <span className="text-2xl">⚡</span>
              </div>
            </div>
          </div>
        </div>

        {/* Charts Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          {/* Distance Chart */}
          <div className="bg-white rounded-xl shadow-md p-6 border border-gray-200">
            <h3 className="text-xl font-semibold text-gray-900 mb-4">
              주간 거리 추이
            </h3>
            <div className="h-64 flex items-center justify-center">
              <div className="text-center">
                <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-3xl">📊</span>
                </div>
                <p className="text-gray-600">데이터가 충분하지 않습니다</p>
                <p className="text-sm text-gray-500">
                  더 많은 런을 완주하면 차트를 확인할 수 있습니다
                </p>
              </div>
            </div>
          </div>

          {/* Pace Chart */}
          <div className="bg-white rounded-xl shadow-md p-6 border border-gray-200">
            <h3 className="text-xl font-semibold text-gray-900 mb-4">
              페이스 개선 추이
            </h3>
            <div className="h-64 flex items-center justify-center">
              <div className="text-center">
                <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-3xl">📈</span>
                </div>
                <p className="text-gray-600">데이터가 충분하지 않습니다</p>
                <p className="text-sm text-gray-500">
                  더 많은 런을 완주하면 차트를 확인할 수 있습니다
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Detailed Statistics */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Personal Records */}
          <div className="bg-white rounded-xl shadow-md p-6 border border-gray-200">
            <h3 className="text-xl font-semibold text-gray-900 mb-4">
              개인 기록
            </h3>
            <div className="space-y-4">
              <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                <div>
                  <p className="font-medium text-gray-900">최장 거리</p>
                  <p className="text-sm text-gray-500">단일 런</p>
                </div>
                <p className="text-2xl font-bold text-gray-900">-- km</p>
              </div>
              <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                <div>
                  <p className="font-medium text-gray-900">최고 페이스</p>
                  <p className="text-sm text-gray-500">가장 빠른 페이스</p>
                </div>
                <p className="text-2xl font-bold text-gray-900">--:--</p>
              </div>
              <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                <div>
                  <p className="font-medium text-gray-900">최장 시간</p>
                  <p className="text-sm text-gray-500">단일 런</p>
                </div>
                <p className="text-2xl font-bold text-gray-900">--분</p>
              </div>
            </div>
          </div>

          {/* Weekly Breakdown */}
          <div className="bg-white rounded-xl shadow-md p-6 border border-gray-200">
            <h3 className="text-xl font-semibold text-gray-900 mb-4">
              주간 분석
            </h3>
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-gray-600">월요일</span>
                <div className="flex items-center space-x-2">
                  <div className="w-20 bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-gray-400 h-2 rounded-full"
                      style={{ width: "0%" }}
                    ></div>
                  </div>
                  <span className="text-sm text-gray-500">0km</span>
                </div>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-600">화요일</span>
                <div className="flex items-center space-x-2">
                  <div className="w-20 bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-gray-400 h-2 rounded-full"
                      style={{ width: "0%" }}
                    ></div>
                  </div>
                  <span className="text-sm text-gray-500">0km</span>
                </div>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-600">수요일</span>
                <div className="flex items-center space-x-2">
                  <div className="w-20 bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-gray-400 h-2 rounded-full"
                      style={{ width: "0%" }}
                    ></div>
                  </div>
                  <span className="text-sm text-gray-500">0km</span>
                </div>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-600">목요일</span>
                <div className="flex items-center space-x-2">
                  <div className="w-20 bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-gray-400 h-2 rounded-full"
                      style={{ width: "0%" }}
                    ></div>
                  </div>
                  <span className="text-sm text-gray-500">0km</span>
                </div>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-600">금요일</span>
                <div className="flex items-center space-x-2">
                  <div className="w-20 bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-gray-400 h-2 rounded-full"
                      style={{ width: "0%" }}
                    ></div>
                  </div>
                  <span className="text-sm text-gray-500">0km</span>
                </div>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-600">토요일</span>
                <div className="flex items-center space-x-2">
                  <div className="w-20 bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-gray-400 h-2 rounded-full"
                      style={{ width: "0%" }}
                    ></div>
                  </div>
                  <span className="text-sm text-gray-500">0km</span>
                </div>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-600">일요일</span>
                <div className="flex items-center space-x-2">
                  <div className="w-20 bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-gray-400 h-2 rounded-full"
                      style={{ width: "0%" }}
                    ></div>
                  </div>
                  <span className="text-sm text-gray-500">0km</span>
                </div>
              </div>
            </div>
          </div>

          {/* Achievements */}
          <div className="bg-white rounded-xl shadow-md p-6 border border-gray-200">
            <h3 className="text-xl font-semibold text-gray-900 mb-4">
              업적 현황
            </h3>
            <div className="space-y-3">
              <div className="flex items-center p-3 bg-gray-50 rounded-lg">
                <div className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center mr-3">
                  <span className="text-lg">🏃‍♂️</span>
                </div>
                <div className="flex-1">
                  <p className="font-medium text-gray-900">첫 런 완주</p>
                  <p className="text-sm text-gray-500">0/1 완료</p>
                </div>
                <div className="w-6 h-6 bg-gray-200 rounded-full"></div>
              </div>
              <div className="flex items-center p-3 bg-gray-50 rounded-lg">
                <div className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center mr-3">
                  <span className="text-lg">🎯</span>
                </div>
                <div className="flex-1">
                  <p className="font-medium text-gray-900">10km 달성</p>
                  <p className="text-sm text-gray-500">0/10km 완료</p>
                </div>
                <div className="w-6 h-6 bg-gray-200 rounded-full"></div>
              </div>
              <div className="flex items-center p-3 bg-gray-50 rounded-lg">
                <div className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center mr-3">
                  <span className="text-lg">🔥</span>
                </div>
                <div className="flex-1">
                  <p className="font-medium text-gray-900">연속 7일 런</p>
                  <p className="text-sm text-gray-500">0/7일 완료</p>
                </div>
                <div className="w-6 h-6 bg-gray-200 rounded-full"></div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
