export default function Runs() {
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
                  className="text-purple-600 px-3 py-2 rounded-md text-sm font-medium"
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
              </div>
            </nav>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Page Header */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-2">러닝 기록</h2>
            <p className="text-gray-600">모든 런 기록을 확인하고 관리하세요.</p>
          </div>
          <button className="bg-purple-600 hover:bg-purple-700 text-white font-semibold py-3 px-6 rounded-lg transition-colors shadow-lg">
            새 런 시작하기
          </button>
        </div>

        {/* Filter and Search */}
        <div className="bg-white rounded-xl shadow-md p-6 border border-gray-200 mb-8">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex-1">
              <input
                type="text"
                placeholder="런 기록 검색..."
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              />
            </div>
            <div className="flex gap-2">
              <select className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent">
                <option>전체 기간</option>
                <option>이번 주</option>
                <option>이번 달</option>
                <option>지난 3개월</option>
              </select>
              <select className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent">
                <option>최신순</option>
                <option>거리순</option>
                <option>시간순</option>
              </select>
            </div>
          </div>
        </div>

        {/* Stats Summary */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-xl shadow-md p-6 border border-gray-200">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                  <span className="text-2xl">📊</span>
                </div>
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-500">총 런 수</p>
                <p className="text-2xl font-bold text-gray-900">0회</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-md p-6 border border-gray-200">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center">
                  <span className="text-2xl">📏</span>
                </div>
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-500">총 거리</p>
                <p className="text-2xl font-bold text-gray-900">0 km</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-md p-6 border border-gray-200">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center">
                  <span className="text-2xl">⏱️</span>
                </div>
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-500">총 시간</p>
                <p className="text-2xl font-bold text-gray-900">0시간</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-md p-6 border border-gray-200">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center">
                  <span className="text-2xl">🏃‍♂️</span>
                </div>
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-500">평균 페이스</p>
                <p className="text-2xl font-bold text-gray-900">--:--</p>
              </div>
            </div>
          </div>
        </div>

        {/* Runs List */}
        <div className="bg-white rounded-xl shadow-md border border-gray-200">
          <div className="p-6 border-b border-gray-200">
            <h3 className="text-xl font-semibold text-gray-900">
              런 기록 목록
            </h3>
          </div>

          {/* Empty State */}
          <div className="p-12 text-center">
            <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <span className="text-4xl">🏃‍♂️</span>
            </div>
            <h4 className="text-xl font-semibold text-gray-900 mb-2">
              아직 런 기록이 없습니다
            </h4>
            <p className="text-gray-600 mb-6 max-w-md mx-auto">
              첫 번째 런을 시작해서 기록을 남겨보세요. 매번의 달리기가 소중한
              추억이 될 거예요.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-purple-600 hover:bg-purple-700 text-white font-medium py-3 px-8 rounded-lg transition-colors">
                첫 런 시작하기
              </button>
              <button className="bg-gray-100 hover:bg-gray-200 text-gray-700 font-medium py-3 px-8 rounded-lg transition-colors">
                가이드 보기
              </button>
            </div>
          </div>

          {/* Sample Run Card (Hidden when no runs) */}
          {/* 
          <div className="p-6 border-b border-gray-200 hover:bg-gray-50 transition-colors">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                  <span className="text-2xl">🏃‍♂️</span>
                </div>
                <div>
                  <h4 className="text-lg font-semibold text-gray-900">아침 런</h4>
                  <p className="text-sm text-gray-500">2024년 1월 15일 • 오전 7:30</p>
                </div>
              </div>
              <div className="flex items-center space-x-6">
                <div className="text-center">
                  <p className="text-2xl font-bold text-gray-900">5.2km</p>
                  <p className="text-sm text-gray-500">거리</p>
                </div>
                <div className="text-center">
                  <p className="text-2xl font-bold text-gray-900">28분</p>
                  <p className="text-sm text-gray-500">시간</p>
                </div>
                <div className="text-center">
                  <p className="text-2xl font-bold text-gray-900">5:23</p>
                  <p className="text-sm text-gray-500">페이스</p>
                </div>
                <button className="text-purple-600 hover:text-purple-700 font-medium">
                  상세보기 →
                </button>
              </div>
            </div>
          </div>
          */}
        </div>

        {/* Pagination */}
        <div className="mt-8 flex justify-center">
          <nav className="flex items-center space-x-2">
            <button
              className="px-3 py-2 text-sm font-medium text-gray-500 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
              disabled
            >
              이전
            </button>
            <button className="px-3 py-2 text-sm font-medium text-white bg-purple-600 border border-purple-600 rounded-lg">
              1
            </button>
            <button
              className="px-3 py-2 text-sm font-medium text-gray-500 bg-white border border-gray-300 rounded-lg hover:bg-gray-50"
              disabled
            >
              다음
            </button>
          </nav>
        </div>
      </main>
    </div>
  );
}
