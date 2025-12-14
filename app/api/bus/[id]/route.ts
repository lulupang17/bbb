// app/api/bus/[id]/route.ts
import { NextRequest, NextResponse } from 'next/server';
import { parseStringPromise } from 'xml2js';

const SERVICE_KEY = process.env.GWANGJU_BUS_API_KEY;

export async function GET(
  req: NextRequest,
  ctx: { params: Promise<{ id: string }> }
) {
  const { id } = await ctx.params; // 정류장 ID
  const busstopId = id;

  console.log('요청 받은 정류장 ID:', busstopId);

  if (!SERVICE_KEY) {
    return NextResponse.json(
      { error: '서비스 키가 설정되지 않았습니다.' },
      { status: 500 }
    );
  }

  const url =
    `http://api.gwangju.go.kr/xml/arriveInfo` +
    `?serviceKey=${encodeURIComponent(SERVICE_KEY)}` +
    `&BUSSTOP_ID=${encodeURIComponent(busstopId)}`;

  try {
    const res = await fetch(url);
    const xml = await res.text();
    console.log('raw xml:', xml);

    const json = await parseStringPromise(xml);
    console.log('xml parsed:', JSON.stringify(json, null, 2));

    // ns2:ARRIVE_INFO -> ARRIVE_LIST[0] -> ARRIVE[]
    const root = (json as any)['ns2:ARRIVE_INFO'] ?? {};
    const arriveList = root.ARRIVE_LIST?.[0]?.ARRIVE ?? [];

    const buses = (arriveList as any[]).map((item) => ({
      // 노선 이름
      route: String(item.LINE_NAME?.[0] ?? ''),
      // 남은 시간(분)
      arrivalTime: String(item.REMAIN_MIN?.[0] ?? ''),
      // 정류장 이름 (원하면 화면에 표시)
      stopName: String(item.BUSSTOP_NAME?.[0] ?? ''),
    }));

    return NextResponse.json(buses);
  } catch (e) {
    console.error(e);
    return NextResponse.json(
      { error: 'API 호출 중 에러' },
      { status: 500 }
    );
  }
}
