-- =============================================
-- 독서 실태 조사 - Supabase SQL 설정
-- Supabase > SQL Editor 에 붙여넣고 실행하세요
-- =============================================

create table if not exists responses (
  id          bigserial primary key,
  class_num   smallint not null check (class_num between 1 and 9),
  q1          text,
  q2          text,
  q3          text[],   -- 다중선택 (배열)
  q4          text,
  q5          text,
  q6          text,
  q7          text,
  q8          text,
  q9          text,
  q10         text,
  created_at  timestamptz default now()
);

-- 누구나 INSERT 가능, SELECT 가능 (익명 설문)
alter table responses enable row level security;

create policy "anyone can insert"
  on responses for insert
  with check (true);

create policy "anyone can select"
  on responses for select
  using (true);

-- 학급별 집계 뷰 (선택사항 - 빠른 조회용)
create or replace view class_summary as
select
  class_num,
  count(*)::int as total,
  round(avg(case q1
    when '거의 읽지 않아요' then 0
    when '1권'             then 1
    when '2~3권'           then 2.5
    when '4~5권'           then 4.5
    when '6권 이상'        then 6
    else 0 end)::numeric, 1) as avg_books,
  round(count(*) filter (where q10 in ('매우 즐겁다','조금 즐겁다'))::numeric
        / nullif(count(*),0) * 100, 0)::int as enjoy_pct
from responses
group by class_num
order by class_num;
