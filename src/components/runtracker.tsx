"use client";

import { useState, useEffect, useRef } from "react";
import GoogleMap from "./googlemap"; // 지도 컴포넌트 활성화

interface RunData {
  id: string;
  startTime: Date;
  endTime?: Date;
  distance: number;
  duration: number;
  pace: number;
  route: { lat: number; lng: number }[];
  isRunning: boolean;
}

// 추가: WakeLockSentinel 인터페이스 정의
interface WakeLockSentinel {
  release: () => Promise<void>;
  addEventListener?: (event: string, listener: () => void) => void;
}

export default function RunTracker() {
  const [isRunning, setIsRunning] = useState(false);
  const [runData, setRunData] = useState<RunData | null>(null);
  const [currentLocation, setCurrentLocation] = useState<{
    lat: number;
    lng: number;
  } | null>(null);
  const [watchId, setWatchId] = useState<number | null>(null);
  const [elapsedTime, setElapsedTime] = useState(0);
  const [distance, setDistance] = useState(0);
  const [pace, setPace] = useState(0);
  const [route, setRoute] = useState<{ lat: number; lng: number }[]>([]);
  const [wakeLockSupported, setWakeLockSupported] = useState(false);
  const wakeLockRef = useRef<WakeLockSentinel | null>(null);

  const intervalRef = useRef<NodeJS.Timeout | null>(null);
  const routeRef = useRef<{ lat: number; lng: number }[]>([]);

  // 추가: 일시정지 상태 변수
  const [isPaused, setIsPaused] = useState(false); // 추가: 일시정지/재개 상태 변수
  const isPausedRef = useRef(isPaused);
  useEffect(() => {
    isPausedRef.current = isPaused;
  }, [isPaused]);

  // 현재 위치 가져오기
  const getCurrentLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setCurrentLocation({
            lat: position.coords.latitude,
            lng: position.coords.longitude,
          });
        },
        (error) => {
          console.error("위치 정보를 가져올 수 없습니다:", error);
          alert(
            "위치 정보에 접근할 수 없습니다. 브라우저 설정을 확인해주세요."
          );
        }
      );
    } else {
      alert("이 브라우저는 위치 정보를 지원하지 않습니다.");
    }
  };

  // 런 시작
  const startRun = () => {
    if (!currentLocation) {
      alert("위치 정보를 먼저 가져와주세요.");
      return;
    }

    setIsRunning(true);
    setElapsedTime(0);
    setDistance(0);
    setPace(0);
    routeRef.current = [currentLocation];
    setRoute([currentLocation]);

    const newRunData: RunData = {
      id: Date.now().toString(),
      startTime: new Date(),
      distance: 0,
      duration: 0,
      pace: 0,
      route: [currentLocation],
      isRunning: true,
    };

    setRunData(newRunData);

    // Wake Lock 요청 (화면 꺼짐 방지)
    requestWakeLock();

    // GPS 추적 시작
    const watchId = navigator.geolocation.watchPosition(
      (position) => {
        const newLocation = {
          lat: position.coords.latitude,
          lng: position.coords.longitude,
        };

        setCurrentLocation(newLocation);
        // 수정: 일시정지 상태 체크시 isPaused 대신 isPausedRef.current를 사용
        if (!isPausedRef.current) {
          routeRef.current.push(newLocation);
          setRoute([...routeRef.current]);

          // 거리 계산 (간단한 계산)
          if (routeRef.current.length > 1) {
            const lastLocation = routeRef.current[routeRef.current.length - 2];
            const distanceIncrement = calculateDistance(
              lastLocation,
              newLocation
            );
            // 임계값: 15 미터 초과일 때만 거리 증가 (0.015km 이상)
            if (distanceIncrement > 15) {
              setDistance((prev) => prev + distanceIncrement);
            }
          }
        }
      },
      (error) => {
        console.error("위치 추적 오류:", error);
      },
      {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 0,
      }
    );

    setWatchId(watchId);

    // 타이머 시작
    intervalRef.current = setInterval(() => {
      setElapsedTime((prev) => {
        const newTime = prev + 1;
        const newPace =
          newTime > 0 && distance > 0 ? newTime / 60 / (distance / 1000) : 0;
        setPace(newPace);
        return newTime;
      });
    }, 1000);
  };

  // 런 중지
  const stopRun = () => {
    setIsRunning(false);

    // Wake Lock 해제
    releaseWakeLock();

    if (watchId !== null) {
      navigator.geolocation.clearWatch(watchId);
      setWatchId(null);
    }

    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }

    if (runData) {
      const finalRunData: RunData = {
        ...runData,
        endTime: new Date(),
        duration: elapsedTime,
        distance: distance,
        pace: pace,
        route: routeRef.current,
        isRunning: false,
      };

      setRoute(routeRef.current);

      setRunData(finalRunData);
      // 여기서 서버에 데이터 저장
      console.log("런 데이터 저장:", finalRunData);
    }
  };

  // 일시정지/재개 토글 함수
  const togglePause = () => {
    if (!isPaused) {
      // 일시정지: 타이머 중지
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
      setIsPaused(true);
    } else {
      // 재개: 타이머 재시작
      setIsPaused(false);
      intervalRef.current = setInterval(() => {
        setElapsedTime((prev) => {
          const newTime = prev + 1;
          const newPace =
            newTime > 0 && distance > 0 ? newTime / 60 / (distance / 1000) : 0;
          setPace(newPace);
          return newTime;
        });
      }, 1000);
    }
  };

  // Wake Lock 처리
  const requestWakeLock = async () => {
    try {
      const wakeLockApi = (
        navigator as {
          wakeLock?: { request: (type: "screen") => Promise<WakeLockSentinel> };
        }
      ).wakeLock;
      if (wakeLockApi && wakeLockApi.request) {
        setWakeLockSupported(true);
        wakeLockRef.current = await wakeLockApi.request("screen");

        wakeLockRef.current?.addEventListener?.("release", () => {
          // Wake Lock 해제됨
        });
        document.addEventListener("visibilitychange", handleVisibilityChange);
      }
    } catch {
      console.warn("Wake Lock 요청 실패");
    }
  };

  const handleVisibilityChange = async () => {
    try {
      if (
        document.visibilityState === "visible" &&
        wakeLockRef.current == null
      ) {
        await requestWakeLock();
      }
    } catch {
      // 무시
    }
  };

  const releaseWakeLock = () => {
    try {
      if (wakeLockRef.current) {
        wakeLockRef.current.release?.();
        wakeLockRef.current = null;
      }
      document.removeEventListener("visibilitychange", handleVisibilityChange);
    } catch {
      // 무시
    }
  };

  // 두 지점 간 거리 계산 (Haversine formula)
  const calculateDistance = (
    point1: { lat: number; lng: number },
    point2: { lat: number; lng: number }
  ) => {
    const R = 6371000; // 지구 반지름 (미터)
    const dLat = ((point2.lat - point1.lat) * Math.PI) / 180;
    const dLng = ((point2.lng - point1.lng) * Math.PI) / 180;
    const a =
      Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos((point1.lat * Math.PI) / 180) *
        Math.cos((point2.lat * Math.PI) / 180) *
        Math.sin(dLng / 2) *
        Math.sin(dLng / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return R * c; // 미터 단위
  };

  // 시간 포맷팅
  const formatTime = (seconds: number) => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;

    if (hours > 0) {
      return `${hours}:${minutes.toString().padStart(2, "0")}:${secs
        .toString()
        .padStart(2, "0")}`;
    }
    return `${minutes}:${secs.toString().padStart(2, "0")}`;
  };

  // 페이스 포맷팅
  const formatPace = (pace: number) => {
    if (pace === 0) return "--:--";
    const minutes = Math.floor(pace);
    const seconds = Math.floor((pace - minutes) * 60);
    return `${minutes}:${seconds.toString().padStart(2, "0")}`;
  };

  useEffect(() => {
    getCurrentLocation();
  }, []);

  return (
    <div className="relative min-h-screen text-white">
      {/* 지도 배경 */}
      {isPaused ? (
        <div className="absolute inset-0 z-0">
          <GoogleMap
            center={currentLocation || { lat: 37.5665, lng: 126.978 }}
            zoom={20}
            className="w-full h-full filter brightness-50"
            onLocationChange={setCurrentLocation}
            route={route}
            isRunning={isRunning}
          />
        </div>
      ) : (
        <div className="absolute inset-0 z-0 bg-black"></div>
      )}

      {/* 상단 상태바 */}
      <div className="relative z-10 flex justify-between items-center p-6 pt-12">
        <div className="flex items-center space-x-3">
          <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse"></div>
          <span className="text-sm font-medium">GPS 연결됨</span>
        </div>
        <div className="text-right">
          <div className="text-sm text-gray-300">현재 시간</div>
          <div className="text-lg font-bold">
            {new Date().toLocaleTimeString("ko-KR", {
              hour: "2-digit",
              minute: "2-digit",
            })}
          </div>
        </div>
      </div>

      {/* 메인 러닝 인터페이스 */}
      <div className="relative z-10 flex flex-col items-center justify-center min-h-screen px-6 pb-32">
        {!isRunning ? (
          /* 시작 화면 */
          <div className="text-center">
            <div className="mb-8">
              <h1 className="text-4xl font-bold mb-2">러닝 시작</h1>
              <p className="text-gray-300 text-lg">준비되면 시작하세요</p>
            </div>

            {/* 시작 버튼 */}
            <button
              onClick={startRun}
              disabled={!currentLocation}
              className="w-26 h-26 bg-red-500 rounded-full flex items-center justify-center mx-auto mb-6
              text-white font-bold text-lg disabled:opacity-50 disabled:cursor-not-allowed
              hover:scale-105 transition-transform shadow-2xl"
            >
              시작
            </button>

            {/* 위치 새로고침 / 미니맵 버튼 */}
            <button
              onClick={getCurrentLocation}
              className="mt-6 text-gray-300 hover:text-white transition-colors text-sm"
            >
              📍 위치 새로고침
            </button>
          </div>
        ) : (
          /* 러닝 중 화면 */
          <div className="w-full max-w-md">
            {/* 메인 통계 */}
            <div className="text-center mb-12">
              <div className="text-6xl font-light mb-2">
                {formatTime(elapsedTime)}
              </div>
              <div className="text-gray-300 text-sm">시간</div>
            </div>

            {/* 거리와 페이스 */}
            <div className="grid grid-cols-2 gap-8 mb-12">
              <div className="text-center">
                <div className="text-4xl font-light mb-1">
                  {(distance / 1000).toFixed(2)}
                </div>
                <div className="text-gray-300 text-sm">km</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-light mb-1">
                  {formatPace(pace)}
                </div>
                <div className="text-gray-300 text-sm">페이스</div>
              </div>
            </div>

            {/* 중지 버튼 / 미니맵 */}
            {/* 수정: STOP 버튼을 PAUSE/RESUME과 STOP 두 버튼으로 변경 */}
            <div className="flex justify-center space-x-4">
              <button
                onClick={togglePause}
                className="w-20 h-20 bg-white rounded-full flex items-center justify-center text-black font-bold text-lg hover:bg-gray-300 transition-colors shadow-2xl"
              >
                {isPaused ? "RESUME" : "PAUSE"}
              </button>
              <button
                onClick={stopRun}
                className="w-20 h-20 bg-red-500 rounded-full flex items-center justify-center text-white font-bold text-lg hover:bg-red-600 transition-colors shadow-2xl"
              >
                STOP
              </button>
            </div>
            {wakeLockSupported && (
              <div className="mt-6 text-center text-[11px] text-gray-400">
                화면 꺼짐 방지 활성화
              </div>
            )}
          </div>
        )}
      </div>

      {/* 하단 네비게이션 (런 중일 때만) */}
      {isRunning && (
        <div className="absolute bottom-0 left-0 right-0 z-10 bg-black bg-opacity-80 backdrop-blur-sm">
          <div className="flex justify-around py-4">
            <button className="flex flex-col items-center space-y-1 text-gray-400">
              <span className="text-2xl">📊</span>
              <span className="text-xs">통계</span>
            </button>
            <button className="flex flex-col items-center space-y-1 text-gray-400">
              <span className="text-2xl">⭐</span>
              <span className="text-xs">현재 위치</span>
            </button>
            <button className="flex flex-col items-center space-y-1 text-gray-400">
              <span className="text-2xl">⚙️</span>
              <span className="text-xs">설정</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
