export default function Goals() {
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
                  className="text-gray-500 hover:text-purple-600 px-3 py-2 rounded-md text-sm font-medium transition-colors"
                >
                  통계
                </a>
                <a
                  href="/goals"
                  className="text-purple-600 px-3 py-2 rounded-md text-sm font-medium"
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
            <h2 className="text-3xl font-bold text-gray-900 mb-2">목표 설정</h2>
            <p className="text-gray-600">
              달성 가능한 목표를 설정하고 동기부여를 받으세요.
            </p>
          </div>
          <button className="bg-purple-600 hover:bg-purple-700 text-white font-semibold py-3 px-6 rounded-lg transition-colors shadow-lg">
            새 목표 추가
          </button>
        </div>

        {/* Current Goals */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          {/* Weekly Goals */}
          <div className="bg-white rounded-xl shadow-md p-6 border border-gray-200">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-semibold text-gray-900">주간 목표</h3>
              <span className="text-sm text-gray-500">이번 주</span>
            </div>

            <div className="space-y-6">
              {/* Distance Goal */}
              <div>
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm font-medium text-gray-700">
                    거리 목표
                  </span>
                  <span className="text-sm text-gray-500">0 / 20 km</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-3 mb-2">
                  <div
                    className="bg-purple-600 h-3 rounded-full"
                    style={{ width: "0%" }}
                  ></div>
                </div>
                <div className="flex justify-between text-xs text-gray-500">
                  <span>0% 완료</span>
                  <span>20km 목표</span>
                </div>
              </div>

              {/* Run Count Goal */}
              <div>
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm font-medium text-gray-700">
                    런 횟수 목표
                  </span>
                  <span className="text-sm text-gray-500">0 / 5회</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-3 mb-2">
                  <div
                    className="bg-gray-400 h-3 rounded-full"
                    style={{ width: "0%" }}
                  ></div>
                </div>
                <div className="flex justify-between text-xs text-gray-500">
                  <span>0% 완료</span>
                  <span>5회 목표</span>
                </div>
              </div>

              {/* Time Goal */}
              <div>
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm font-medium text-gray-700">
                    시간 목표
                  </span>
                  <span className="text-sm text-gray-500">0 / 150분</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-3 mb-2">
                  <div
                    className="bg-gray-400 h-3 rounded-full"
                    style={{ width: "0%" }}
                  ></div>
                </div>
                <div className="flex justify-between text-xs text-gray-500">
                  <span>0% 완료</span>
                  <span>150분 목표</span>
                </div>
              </div>
            </div>

            <button className="w-full mt-6 bg-gray-100 hover:bg-gray-200 text-gray-700 font-medium py-2 px-4 rounded-lg transition-colors">
              목표 수정하기
            </button>
          </div>

          {/* Monthly Goals */}
          <div className="bg-white rounded-xl shadow-md p-6 border border-gray-200">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-semibold text-gray-900">월간 목표</h3>
              <span className="text-sm text-gray-500">이번 달</span>
            </div>

            <div className="space-y-6">
              {/* Distance Goal */}
              <div>
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm font-medium text-gray-700">
                    거리 목표
                  </span>
                  <span className="text-sm text-gray-500">0 / 80 km</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-3 mb-2">
                  <div
                    className="bg-purple-600 h-3 rounded-full"
                    style={{ width: "0%" }}
                  ></div>
                </div>
                <div className="flex justify-between text-xs text-gray-500">
                  <span>0% 완료</span>
                  <span>80km 목표</span>
                </div>
              </div>

              {/* Run Count Goal */}
              <div>
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm font-medium text-gray-700">
                    런 횟수 목표
                  </span>
                  <span className="text-sm text-gray-500">0 / 20회</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-3 mb-2">
                  <div
                    className="bg-gray-400 h-3 rounded-full"
                    style={{ width: "0%" }}
                  ></div>
                </div>
                <div className="flex justify-between text-xs text-gray-500">
                  <span>0% 완료</span>
                  <span>20회 목표</span>
                </div>
              </div>

              {/* Pace Goal */}
              <div>
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm font-medium text-gray-700">
                    평균 페이스 목표
                  </span>
                  <span className="text-sm text-gray-500">--:-- / 5:30</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-3 mb-2">
                  <div
                    className="bg-gray-400 h-3 rounded-full"
                    style={{ width: "0%" }}
                  ></div>
                </div>
                <div className="flex justify-between text-xs text-gray-500">
                  <span>현재: --:--</span>
                  <span>목표: 5:30</span>
                </div>
              </div>
            </div>

            <button className="w-full mt-6 bg-gray-100 hover:bg-gray-200 text-gray-700 font-medium py-2 px-4 rounded-lg transition-colors">
              목표 수정하기
            </button>
          </div>
        </div>

        {/* Goal Templates */}
        <div className="bg-white rounded-xl shadow-md p-6 border border-gray-200 mb-8">
          <h3 className="text-xl font-semibold text-gray-900 mb-6">
            목표 템플릿
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="border border-gray-200 rounded-lg p-4 hover:border-purple-300 hover:shadow-md transition-all cursor-pointer">
              <div className="flex items-center mb-3">
                <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center mr-3">
                  <span className="text-xl">🏃‍♂️</span>
                </div>
                <h4 className="font-semibold text-gray-900">초보자</h4>
              </div>
              <p className="text-sm text-gray-600 mb-3">주 3회, 5km씩 달리기</p>
              <div className="text-xs text-gray-500 space-y-1">
                <p>• 주간 거리: 15km</p>
                <p>• 주간 런: 3회</p>
                <p>• 주간 시간: 90분</p>
              </div>
              <button className="w-full mt-3 bg-purple-600 hover:bg-purple-700 text-white text-sm font-medium py-2 px-4 rounded-lg transition-colors">
                적용하기
              </button>
            </div>

            <div className="border border-gray-200 rounded-lg p-4 hover:border-purple-300 hover:shadow-md transition-all cursor-pointer">
              <div className="flex items-center mb-3">
                <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center mr-3">
                  <span className="text-xl">🏃‍♀️</span>
                </div>
                <h4 className="font-semibold text-gray-900">중급자</h4>
              </div>
              <p className="text-sm text-gray-600 mb-3">주 4회, 8km씩 달리기</p>
              <div className="text-xs text-gray-500 space-y-1">
                <p>• 주간 거리: 32km</p>
                <p>• 주간 런: 4회</p>
                <p>• 주간 시간: 160분</p>
              </div>
              <button className="w-full mt-3 bg-gray-100 hover:bg-gray-200 text-gray-700 text-sm font-medium py-2 px-4 rounded-lg transition-colors">
                적용하기
              </button>
            </div>

            <div className="border border-gray-200 rounded-lg p-4 hover:border-purple-300 hover:shadow-md transition-all cursor-pointer">
              <div className="flex items-center mb-3">
                <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center mr-3">
                  <span className="text-xl">🏆</span>
                </div>
                <h4 className="font-semibold text-gray-900">고급자</h4>
              </div>
              <p className="text-sm text-gray-600 mb-3">
                주 5회, 12km씩 달리기
              </p>
              <div className="text-xs text-gray-500 space-y-1">
                <p>• 주간 거리: 60km</p>
                <p>• 주간 런: 5회</p>
                <p>• 주간 시간: 300분</p>
              </div>
              <button className="w-full mt-3 bg-gray-100 hover:bg-gray-200 text-gray-700 text-sm font-medium py-2 px-4 rounded-lg transition-colors">
                적용하기
              </button>
            </div>
          </div>
        </div>

        {/* Achievements */}
        <div className="bg-white rounded-xl shadow-md p-6 border border-gray-200">
          <h3 className="text-xl font-semibold text-gray-900 mb-6">
            달성한 목표
          </h3>
          <div className="text-center py-12">
            <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-3xl">🎯</span>
            </div>
            <h4 className="text-lg font-semibold text-gray-900 mb-2">
              아직 달성한 목표가 없습니다
            </h4>
            <p className="text-gray-600 mb-4">
              첫 번째 목표를 설정하고 달성해보세요!
            </p>
            <button className="bg-purple-600 hover:bg-purple-700 text-white font-medium py-2 px-6 rounded-lg transition-colors">
              목표 설정하기
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}
