export type Question = {
  id: string
  text: string
  type: 's' | 'm'
  opts: string[]
}

export const QUESTIONS: Question[] = [
  { id:'q1', text:'일주일에 책을 몇 권 읽나요?', type:'s',
    opts:['거의 읽지 않아요','1권','2~3권','4~5권','6권 이상'] },
  { id:'q2', text:'하루에 독서하는 시간은 얼마나 되나요?', type:'s',
    opts:['10분 미만','10~30분','30분~1시간','1시간 이상'] },
  { id:'q3', text:'주로 어떤 종류의 책을 좋아하나요? (여러 개 선택 가능)', type:'m',
    opts:['만화·그림책','동화·소설','과학·지식책','역사·인물책','스포츠·취미책','기타'] },
  { id:'q4', text:'책은 주로 어디서 구하나요?', type:'s',
    opts:['학교 도서관','공공 도서관','집에 있는 책','서점에서 구매','전자책·인터넷'] },
  { id:'q5', text:'책을 읽는 가장 큰 이유는?', type:'s',
    opts:['재미있어서','지식을 얻으려고','선생님·부모님이 시켜서','특별한 이유 없이','잘 읽지 않아서'] },
  { id:'q6', text:'책 읽기를 방해하는 것은?', type:'s',
    opts:['스마트폰·유튜브','게임','학원·숙제가 많아서','재미있는 책을 못 찾아서','별로 방해 없어요'] },
  { id:'q7', text:'가장 최근에 읽은 책의 종류는?', type:'s',
    opts:['동화·소설','만화책','과학·지식책','역사·위인전','기억이 안 나요'] },
  { id:'q8', text:'부모님이 독서를 권장하나요?', type:'s',
    opts:['매우 적극적으로','가끔 권장해요','별로 권장 안 해요','잘 모르겠어요'] },
  { id:'q9', text:'학교 도서관 이용 빈도는?', type:'s',
    opts:['거의 매일','일주일에 1~2번','한 달에 1~2번','거의 이용 안 해요'] },
  { id:'q10', text:'책 읽기가 즐겁다고 생각하나요?', type:'s',
    opts:['매우 즐겁다','조금 즐겁다','보통이다','별로 즐겁지 않다','전혀 즐겁지 않다'] },
]

export const BOOKS_VALUE: Record<string, number> = {
  '거의 읽지 않아요': 0, '1권': 1, '2~3권': 2.5, '4~5권': 4.5, '6권 이상': 6
}

export function calcStats(data: any[]) {
  if (!data.length) return null
  const n = data.length
  const avgB = data.reduce((s, r) => s + (BOOKS_VALUE[r.q1] || 0), 0) / n
  const enjoyPct = Math.round(
    data.filter(r => ['매우 즐겁다','조금 즐겁다'].includes(r.q10)).length / n * 100
  )
  return { n, avgB: avgB.toFixed(1), enjoyPct }
}

export function getCounts(data: any[], qid: string, opts: string[]) {
  const c: Record<string, number> = {}
  opts.forEach(o => c[o] = 0)
  data.forEach(r => {
    const v = r[qid]
    if (Array.isArray(v)) v.forEach((x: string) => { if (c[x] !== undefined) c[x]++ })
    else if (v && c[v] !== undefined) c[v]++
  })
  return c
}

export function pct(v: number, n: number) {
  return n ? Math.round(v / n * 100) : 0
}
