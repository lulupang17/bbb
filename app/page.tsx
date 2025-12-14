// app/page.tsx
'use client';

import { useState, useEffect } from 'react';

type Stop = { id: string; name: string };
type Bus = { route: string; arrivalTime: string; stopName?: string };

const STOPS: Stop[] = [
  { id: '998', name: '수완에너지' },
  { id: '3808', name: '수완현진에버빌1차 수완우미린2차방면' },
  { id: '3809', name: '수완현진에버빌1차 수완모아엘가방면' },
  { id: '3946', name: '수완건강생활지원센터 수완지구방면' },
  { id: '3947', name: '수완건강생활지원센터 수완우미린2차방면' },
  { id: '3817', name: '성덕교' }, // 추가 정류장
];

export default function Home() {
  const [currentStop, setCurrentStop] = useState<Stop | null>(null);
  const [speechEnabled, setSpeechEnabled] = useState(false);

  return (
    <div
      style={{
        height: '100vh',
        margin: 0,
        backgroundColor: '#c4ff7c',
        color: '#234000',
        fontFamily: '"Malgun Gothic", system-ui, sans-serif',
      }}
    >
      {!currentStop ? (
        <HomeScreen
          speechEnabled={speechEnabled}
          onToggleSpeech={() => setSpeechEnabled((prev) => !prev)}
          onSelectStop={setCurrentStop}
        />
      ) : (
        <BusInfo
          stop={currentStop}
          speechEnabled={speechEnabled}
          onBackHome={() => setCurrentStop(null)}
        />
      )}
    </div>
  );
}

// ===== 홈 화면 =====
function HomeScreen({
  speechEnabled,
  onToggleSpeech,
  onSelectStop,
}: {
  speechEnabled: boolean;
  onToggleSpeech: () => void;
  onSelectStop: (s: Stop) => void;
}) {
  return (
    <div
      style={{
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      {/* 상단 헤더 */}
      <div
        style={{
          padding: '20px 40px',
          backgroundColor: '#a9ff54',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          boxShadow: '0 4px 0 rgba(0,0,0,0.12)',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
          <img
            src="/frog.png"
            alt="개구리"
            style={{ width: 72, height: 72, objectFit: 'contain' }}
          />
          <div>
            <div style={{ fontSize: 22, fontWeight: 700 }}>수완고등학교 주변 버스 안내</div>
            <div style={{ fontSize: 38, fontWeight: 900 }}>개굴개굴 버스 도착정보</div>
            <div style={{ fontSize: 18, marginTop: 4 }}>
              수완고등학교 인근 5개 정류장의 실시간 도착 정보를 제공합니다.
            </div>
          </div>
        </div>
        <div />
      </div>

      {/* 메인 영역 */}
      <div
        style={{
          flex: 1,
          display: 'grid',
          gridTemplateColumns: '1.05fr 1.6fr',
          padding: '24px 40px 16px',
          gap: 24,
        }}
      >
        {/* 왼쪽 안내 + 지도 패널 */}
        <div
          style={{
            backgroundColor: '#f6ffe6',
            borderRadius: 20,
            boxShadow: '0 6px 0 rgba(0,0,0,0.12)',
            padding: 20,
            display: 'flex',
            flexDirection: 'column',
            gap: 16,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
            <img
              src="/frog.png"
              alt="개구리"
              style={{ width: 96, height: 96, objectFit: 'contain' }}
            />
            <div>
              <div style={{ fontSize: 22, fontWeight: 800 }}>이용 안내</div>
              <div style={{ fontSize: 16, lineHeight: 1.5 }}>
                오른쪽 정류장 버튼을 선택하면 해당 정류장의 버스 도착정보가 표시됩니다.
              </div>
            </div>
          </div>

          <div
            style={{
              fontSize: 16,
              lineHeight: 1.5,
            }}
          >
            • 전자칠판 화면을 터치하여 정류장을 선택합니다.
            <br />
            • 아래 지도에서 각 정류장의 위치를 확인할 수 있습니다.
            <br />
            • 음성 안내를 켜면 도착 예정 버스를 음성으로 함께 안내합니다.
          </div>

          {/* 정류장 위치 지도 이미지 */}
          <div
            style={{
              marginTop: 4,
              borderRadius: 16,
              overflow: 'hidden',
              boxShadow: '0 4px 0 rgba(0,0,0,0.12)',
            }}
          >
            <img
              src="/stop-map.png" // public/stop-map.png
              alt="수완고 주변 버스 정류장 위치 안내"
              style={{
                width: '100%',
                height: 'auto',
                display: 'block',
              }}
            />
          </div>
        </div>

        {/* 오른쪽 정류장 카드 */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: 16,
          }}
        >
          {STOPS.map((stop, index) => (
            <button
              key={stop.id}
              onClick={() => onSelectStop(stop)}
              style={{
                backgroundColor: '#ffffff',
                borderRadius: 20,
                padding: 16,
                border: 'none',
                textAlign: 'left',
                cursor: 'pointer',
                boxShadow: '0 5px 0 rgba(0,0,0,0.15)',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                minHeight: 110,
              }}
            >
              <div style={{ fontSize: 16, fontWeight: 700, color: '#3b5b1f', marginBottom: 4 }}>
                정류장 {index + 1}
              </div>
              <div style={{ fontSize: 20, fontWeight: 900 }}>{stop.name}</div>
              <div
                style={{
                  marginTop: 8,
                  fontSize: 13,
                  color: '#666',
                }}
              >
                터치하여 버스 도착정보 보기
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* 하단: 음성 안내 토글 */}
      <div
        style={{
          padding: '10px 40px',
          backgroundColor: '#8ee63b',
          fontSize: 17,
          fontWeight: 600,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          boxShadow: '0 -4px 0 rgba(0,0,0,0.1)',
        }}
      >
        <span>정류장 버튼을 선택하여 버스 도착정보를 확인할 수 있습니다.</span>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <span>음성 안내</span>
          <button
            onClick={onToggleSpeech}
            style={{
              padding: '8px 18px',
              borderRadius: 999,
              border: 'none',
              cursor: 'pointer',
              fontSize: 16,
              fontWeight: 700,
              backgroundColor: speechEnabled ? '#ffdd57' : '#e0e0e0',
              color: '#234000',
              boxShadow: '0 3px 0 rgba(0,0,0,0.2)',
            }}
          >
            {speechEnabled ? 'ON' : 'OFF'}
          </button>
        </div>
      </div>
    </div>
  );
}

// ===== 버스 정보 화면 =====
function BusInfo({
  stop,
  speechEnabled,
  onBackHome,
}: {
  stop: Stop;
  speechEnabled: boolean;
  onBackHome: () => void;
}) {
  const [buses, setBuses] = useState<Bus[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // 20초마다 자동 갱신
  useEffect(() => {
    let cancelled = false;

    const fetchBusInfo = async () => {
      setLoading(true);
      setError(null);
      try {
        const res = await fetch(`/api/bus/${stop.id}`);
        if (!res.ok) throw new Error(`API 오류: ${res.status} ${res.statusText}`);
        const data = await res.json();
        if (!cancelled) {
          if (Array.isArray(data)) {
            setBuses(data);
          } else {
            throw new Error('데이터 형식이 올바르지 않습니다.');
          }
        }
      } catch {
        if (!cancelled) setError('API 호출 실패');
      } finally {
        if (!cancelled) setLoading(false);
      }
    };

    fetchBusInfo();
    const intervalId = setInterval(fetchBusInfo, 20000);

    return () => {
      cancelled = true;
      clearInterval(intervalId);
    };
  }, [stop]);

  const displayName = (route: string) => {
    const idx = route.indexOf('(');
    if (idx === -1) return route.trim();
    return route.slice(0, idx).trim();
  };

  const speakableStopName = (name: string) => {
    return name
      .replace(/1차/g, '일차')
      .replace(/2차/g, '이차')
      .replace(/3차/g, '삼차')
      .replace(/4차/g, '사차')
      .replace(/5차/g, '오차');
  };

  const soonArrivals = buses.filter((b) => Number(b.arrivalTime) <= 5);

  const speakStopAndTimes = () => {
    if (!speechEnabled || typeof window === 'undefined') return;
    const synth = window.speechSynthesis;
    if (!synth) return;

    synth.cancel();

    const stopText = speakableStopName(stop.name);

    if (buses.length === 0) {
      const utter = new SpeechSynthesisUtterance(
        `${stopText} 정류장, 도착 예정 버스가 없습니다.`
      );
      utter.lang = 'ko-KR';
      utter.rate = 1.6;
      synth.speak(utter);
      return;
    }

    const parts = buses.map((b) => {
      const min = Number(b.arrivalTime);
      if (isNaN(min)) return '곧 도착하는 버스가 있습니다.';
      return `${displayName(b.route)} 버스, ${min}분 남았습니다.`;
    });

    const text = `${stopText} 정류장입니다. ` + parts.join(' ');
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = 'ko-KR';
    utter.rate = 1.6;
    synth.speak(utter);
  };

  useEffect(() => {
    if (!speechEnabled) return;
    if (loading) return;
    if (error) return;
    speakStopAndTimes();
  }, [buses, speechEnabled, loading, error]);

  return (
    <div
      style={{
        display: 'flex',
        height: '100%',
        color: 'white',
        fontFamily: '"Malgun Gothic", system-ui, sans-serif',
        backgroundColor: 'black',
      }}
    >
      {/* 왼쪽 초록 배너 */}
      <div
        style={{
          width: '280px',
          backgroundColor: '#31521f',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          padding: '16px',
          boxSizing: 'border-box',
        }}
      >
        <h2
          style={{
            fontSize: 24,
            margin: 0,
            color: 'white',
            fontWeight: 'bold',
          }}
        >
          개굴개굴
        </h2>
        <h2
          style={{
            fontSize: 24,
            margin: 0,
            marginBottom: 10,
            color: 'white',
            fontWeight: 'bold',
          }}
        >
          버스도착정보
        </h2>
        <img
          src="/frog.png"
          alt="개구리"
          style={{
            width: '180px',
            height: '180px',
            objectFit: 'contain',
          }}
        />
      </div>

      {/* 오른쪽 메인 */}
      <div
        style={{
          flex: 1,
          padding: '32px 48px',
          boxSizing: 'border-box',
          display: 'flex',
          flexDirection: 'column',
        }}
      >
        <h1
          style={{
            fontSize: 40,
            margin: 0,
            marginBottom: 40,
            textAlign: 'center',
            letterSpacing: '0.1em',
          }}
        >
          {stop.name}
        </h1>

        <div style={{ flex: 1 }}>
          {loading && <p style={{ fontSize: 24 }}>불러오는 중...</p>}
          {error && <p style={{ fontSize: 24, color: 'red' }}>{error}</p>}
          {!loading && !error && buses.length === 0 && (
            <p style={{ fontSize: 24 }}>도착 예정 버스가 없습니다.</p>
          )}

          {!loading && !error && buses.length > 0 && (
            <div>
              {buses.map((bus, index) => (
                <div
                  key={index}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    marginBottom: 12,
                    fontSize: 40,
                  }}
                >
                  <span
                    style={{
                      width: '220px',
                      color: '#ffbf00',
                    }}
                  >
                    {displayName(bus.route)}
                  </span>
                  <span
                    style={{
                      width: '200px',
                      textAlign: 'center',
                      color: '#00c26a',
                    }}
                  >
                    {bus.arrivalTime}분
                  </span>
                  <span
                    style={{
                      flex: 1,
                      color: '#ffbf00',
                    }}
                  >
                    {bus.stopName ?? ''}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* 곧 도착 */}
        <div style={{ marginTop: 24, marginBottom: 16 }}>
          <span
            style={{
              fontSize: 40,
              color: 'red',
            }}
          >
            곧 도착:
          </span>
          <span
            style={{
              fontSize: 40,
              color: 'red',
              marginLeft: 8,
            }}
          >
            {soonArrivals.length > 0
              ? soonArrivals.map((b) => displayName(b.route)).join(', ')
              : ''}
          </span>
        </div>

        {/* 오른쪽 하단 뒤로가기 버튼 */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'flex-end',
            marginTop: 'auto',
          }}
        >
          <button
            onClick={onBackHome}
            style={{
              padding: '10px 18px',
              fontSize: 18,
              borderRadius: 999,
              border: 'none',
              cursor: 'pointer',
              backgroundColor: '#ffdd57',
              color: '#234000',
              fontWeight: 700,
              boxShadow: '0 4px 0 rgba(0,0,0,0.25)',
            }}
          >
            홈 화면으로 돌아가기
          </button>
        </div>
      </div>
    </div>
  );
}
