export default function Profile() {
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
                  className="text-gray-500 hover:text-purple-600 px-3 py-2 rounded-md text-sm font-medium transition-colors"
                >
                  목표
                </a>
                <a
                  href="/profile"
                  className="text-purple-600 px-3 py-2 rounded-md text-sm font-medium"
                >
                  프로필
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
          <h2 className="text-3xl font-bold text-gray-900 mb-2">프로필</h2>
          <p className="text-gray-600">개인 정보와 설정을 관리하세요.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Profile Info */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-xl shadow-md p-6 border border-gray-200">
              <div className="text-center">
                <div className="w-24 h-24 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-4xl">👤</span>
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  사용자
                </h3>
                <p className="text-gray-600 mb-4">runner@example.com</p>
                <button className="bg-purple-600 hover:bg-purple-700 text-white font-medium py-2 px-4 rounded-lg transition-colors">
                  프로필 수정
                </button>
              </div>
            </div>

            {/* Quick Stats */}
            <div className="bg-white rounded-xl shadow-md p-6 border border-gray-200 mt-6">
              <h4 className="text-lg font-semibold text-gray-900 mb-4">
                요약 통계
              </h4>
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">가입일</span>
                  <span className="font-medium text-gray-900">
                    2024년 1월 1일
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">총 런 수</span>
                  <span className="font-medium text-gray-900">0회</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">총 거리</span>
                  <span className="font-medium text-gray-900">0 km</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">총 시간</span>
                  <span className="font-medium text-gray-900">0시간</span>
                </div>
              </div>
            </div>
          </div>

          {/* Settings */}
          <div className="lg:col-span-2 space-y-8">
            {/* Personal Information */}
            <div className="bg-white rounded-xl shadow-md p-6 border border-gray-200">
              <h3 className="text-xl font-semibold text-gray-900 mb-6">
                개인 정보
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    이름
                  </label>
                  <input
                    type="text"
                    defaultValue="사용자"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    이메일
                  </label>
                  <input
                    type="email"
                    defaultValue="runner@example.com"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    나이
                  </label>
                  <input
                    type="number"
                    placeholder="나이를 입력하세요"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    성별
                  </label>
                  <select className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent">
                    <option>선택하세요</option>
                    <option>남성</option>
                    <option>여성</option>
                    <option>기타</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    키 (cm)
                  </label>
                  <input
                    type="number"
                    placeholder="키를 입력하세요"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    몸무게 (kg)
                  </label>
                  <input
                    type="number"
                    placeholder="몸무게를 입력하세요"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  />
                </div>
              </div>
              <button className="mt-6 bg-purple-600 hover:bg-purple-700 text-white font-medium py-2 px-6 rounded-lg transition-colors">
                정보 저장
              </button>
            </div>

            {/* Running Preferences */}
            <div className="bg-white rounded-xl shadow-md p-6 border border-gray-200">
              <h3 className="text-xl font-semibold text-gray-900 mb-6">
                러닝 설정
              </h3>
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    기본 거리 단위
                  </label>
                  <div className="flex space-x-4">
                    <label className="flex items-center">
                      <input
                        type="radio"
                        name="unit"
                        value="km"
                        defaultChecked
                        className="mr-2"
                      />
                      <span className="text-sm text-gray-700">
                        킬로미터 (km)
                      </span>
                    </label>
                    <label className="flex items-center">
                      <input
                        type="radio"
                        name="unit"
                        value="miles"
                        className="mr-2"
                      />
                      <span className="text-sm text-gray-700">
                        마일 (miles)
                      </span>
                    </label>
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    기본 페이스 단위
                  </label>
                  <div className="flex space-x-4">
                    <label className="flex items-center">
                      <input
                        type="radio"
                        name="pace"
                        value="min/km"
                        defaultChecked
                        className="mr-2"
                      />
                      <span className="text-sm text-gray-700">분/km</span>
                    </label>
                    <label className="flex items-center">
                      <input
                        type="radio"
                        name="pace"
                        value="min/mile"
                        className="mr-2"
                      />
                      <span className="text-sm text-gray-700">분/mile</span>
                    </label>
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    목표 주간 런 횟수
                  </label>
                  <select className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent">
                    <option>3회</option>
                    <option>4회</option>
                    <option>5회</option>
                    <option>6회</option>
                    <option>7회</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    알림 설정
                  </label>
                  <div className="space-y-2">
                    <label className="flex items-center">
                      <input type="checkbox" defaultChecked className="mr-2" />
                      <span className="text-sm text-gray-700">
                        목표 달성 알림
                      </span>
                    </label>
                    <label className="flex items-center">
                      <input type="checkbox" defaultChecked className="mr-2" />
                      <span className="text-sm text-gray-700">
                        주간 리포트 알림
                      </span>
                    </label>
                    <label className="flex items-center">
                      <input type="checkbox" className="mr-2" />
                      <span className="text-sm text-gray-700">
                        일일 런 알림
                      </span>
                    </label>
                  </div>
                </div>
              </div>
              <button className="mt-6 bg-purple-600 hover:bg-purple-700 text-white font-medium py-2 px-6 rounded-lg transition-colors">
                설정 저장
              </button>
            </div>

            {/* Account Settings */}
            <div className="bg-white rounded-xl shadow-md p-6 border border-gray-200">
              <h3 className="text-xl font-semibold text-gray-900 mb-6">
                계정 설정
              </h3>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    현재 비밀번호
                  </label>
                  <input
                    type="password"
                    placeholder="현재 비밀번호를 입력하세요"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    새 비밀번호
                  </label>
                  <input
                    type="password"
                    placeholder="새 비밀번호를 입력하세요"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    비밀번호 확인
                  </label>
                  <input
                    type="password"
                    placeholder="새 비밀번호를 다시 입력하세요"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  />
                </div>
              </div>
              <button className="mt-6 bg-gray-100 hover:bg-gray-200 text-gray-700 font-medium py-2 px-6 rounded-lg transition-colors">
                비밀번호 변경
              </button>
            </div>

            {/* Danger Zone */}
            <div className="bg-white rounded-xl shadow-md p-6 border border-red-200">
              <h3 className="text-xl font-semibold text-red-600 mb-4">
                위험 구역
              </h3>
              <div className="space-y-4">
                <div>
                  <h4 className="font-medium text-gray-900 mb-2">계정 삭제</h4>
                  <p className="text-sm text-gray-600 mb-4">
                    계정을 삭제하면 모든 데이터가 영구적으로 삭제됩니다. 이
                    작업은 되돌릴 수 없습니다.
                  </p>
                  <button className="bg-red-600 hover:bg-red-700 text-white font-medium py-2 px-4 rounded-lg transition-colors">
                    계정 삭제
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
