"use client";
/// <reference types="google.maps" />

import { useEffect, useRef } from "react";

interface GoogleMapProps {
  center?: { lat: number; lng: number };
  zoom?: number;
  className?: string;
  onLocationChange?: (location: { lat: number; lng: number }) => void;
  route?: { lat: number; lng: number }[];
  isRunning?: boolean;
}

export default function GoogleMap({
  center = { lat: 37.5665, lng: 126.978 }, // 서울 기본 위치
  zoom = 15,
  className = "w-full h-64",
  onLocationChange,
  route = [],
  isRunning = false,
}: GoogleMapProps) {
  const mapRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<google.maps.Map | null>(null);
  const markerRef = useRef<google.maps.Marker | null>(null);
  const polylineRef = useRef<google.maps.Polyline | null>(null);

  useEffect(() => {
    if (!mapRef.current) return;

    // Google Maps API 로드 확인
    if (typeof window !== "undefined" && window.google && window.google.maps) {
      initializeMap();
    } else {
      // Google Maps API 스크립트 로드
      const script = document.createElement("script");
      script.src = `https://maps.googleapis.com/maps/api/js?key=${process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY}&libraries=places`;
      script.async = true;
      script.defer = true;
      script.onload = initializeMap;
      document.head.appendChild(script);
    }

    function initializeMap() {
      if (!mapRef.current) return;

      // 지도 초기화
      mapInstanceRef.current = new google.maps.Map(mapRef.current, {
        center,
        zoom,
        mapTypeId: google.maps.MapTypeId.ROADMAP,
        styles: [
          { elementType: "geometry", stylers: [{ color: "#242f3e" }] },
          {
            elementType: "labels.text.stroke",
            stylers: [{ color: "#242f3e" }],
          },
          { elementType: "labels.text.fill", stylers: [{ color: "#746855" }] },
          {
            featureType: "administrative.locality",
            elementType: "labels.text.fill",
            stylers: [{ color: "#d59563" }],
          },
          {
            featureType: "poi",
            elementType: "labels.text.fill",
            stylers: [{ color: "#d59563" }],
          },
          {
            featureType: "poi.park",
            elementType: "geometry",
            stylers: [{ color: "#263c3f" }],
          },
          {
            featureType: "poi.park",
            elementType: "labels.text.fill",
            stylers: [{ color: "#6b9a76" }],
          },
          {
            featureType: "road",
            elementType: "geometry",
            stylers: [{ color: "#38414e" }],
          },
          {
            featureType: "road",
            elementType: "geometry.stroke",
            stylers: [{ color: "#212a37" }],
          },
          {
            featureType: "road",
            elementType: "labels.text.fill",
            stylers: [{ color: "#9ca5b3" }],
          },
          {
            featureType: "road.highway",
            elementType: "geometry",
            stylers: [{ color: "#746855" }],
          },
          {
            featureType: "road.highway",
            elementType: "geometry.stroke",
            stylers: [{ color: "#1f2835" }],
          },
          {
            featureType: "road.highway",
            elementType: "labels.text.fill",
            stylers: [{ color: "#f3d19c" }],
          },
          {
            featureType: "transit",
            elementType: "geometry",
            stylers: [{ color: "#2f3948" }],
          },
          {
            featureType: "transit.station",
            elementType: "labels.text.fill",
            stylers: [{ color: "#d59563" }],
          },
          {
            featureType: "water",
            elementType: "geometry",
            stylers: [{ color: "#17263c" }],
          },
          {
            featureType: "water",
            elementType: "labels.text.fill",
            stylers: [{ color: "#515c6d" }],
          },
          {
            featureType: "water",
            elementType: "labels.text.stroke",
            stylers: [{ color: "#17263c" }],
          },
        ],
        disableDefaultUI: true,
        zoomControl: false,
        mapTypeControl: false,
        scaleControl: false,
        streetViewControl: false,
        rotateControl: false,
        fullscreenControl: false,
      });

      // 마커 생성 (러닝 중이 아닐 때만 표시)
      if (!isRunning) {
        markerRef.current = new google.maps.Marker({
          position: center,
          map: mapInstanceRef.current,
          draggable: true,
          title: "러닝 시작점",
          icon: {
            path: google.maps.SymbolPath.CIRCLE,
            scale: 12,
            fillColor: "#ffffff",
            fillOpacity: 1,
            strokeColor: "#000000",
            strokeWeight: 3,
          },
        });
      }

      // 마커 드래그 이벤트 (러닝 중이 아닐 때만)
      if (markerRef.current) {
        markerRef.current.addListener("dragend", () => {
          if (markerRef.current && onLocationChange) {
            const position = markerRef.current.getPosition();
            if (position) {
              onLocationChange({
                lat: position.lat(),
                lng: position.lng(),
              });
            }
          }
        });
      }

      // 지도 클릭 이벤트 (러닝 중이 아닐 때만)
      if (!isRunning) {
        mapInstanceRef.current.addListener(
          "click",
          (event: google.maps.MapMouseEvent) => {
            if (event.latLng && markerRef.current) {
              const position = event.latLng;
              markerRef.current.setPosition(position);

              if (onLocationChange) {
                onLocationChange({
                  lat: position.lat(),
                  lng: position.lng(),
                });
              }
            }
          }
        );
      }
    }

    return () => {
      // 정리
      if (markerRef.current) {
        markerRef.current.setMap(null);
      }
      if (polylineRef.current) {
        polylineRef.current.setMap(null);
      }
    };
  }, [center, zoom, onLocationChange, isRunning]);

  // 경로 업데이트
  useEffect(() => {
    if (!mapInstanceRef.current || route.length < 2) return;

    // 기존 경로 제거
    if (polylineRef.current) {
      polylineRef.current.setMap(null);
    }

    // 새 경로 생성
    polylineRef.current = new google.maps.Polyline({
      path: route,
      geodesic: true,
      strokeColor: "#00ff00",
      strokeOpacity: 1.0,
      strokeWeight: 4,
      map: mapInstanceRef.current,
    });
  }, [route]);

  // 러닝 중일 때 현재 위치로 지도 중심 이동
  useEffect(() => {
    if (isRunning && mapInstanceRef.current && center) {
      mapInstanceRef.current.panTo(center);
    }
  }, [center, isRunning]);

  return (
    <div className={className}>
      <div ref={mapRef} className="w-full h-full rounded-lg" />
    </div>
  );
}
