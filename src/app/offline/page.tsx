export default function Offline() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="bg-white border border-gray-200 rounded-xl p-8 shadow-sm text-center">
        <div className="text-5xl mb-4">📴</div>
        <h1 className="text-2xl font-bold mb-2 text-gray-900">
          오프라인 상태입니다
        </h1>
        <p className="text-gray-600">
          인터넷 연결을 확인한 후 다시 시도해주세요.
        </p>
      </div>
    </div>
  );
}
