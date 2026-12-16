// 로컬 채팅 파서(localChat) 테스트: node tests/local_chat.test.js
// orla_calendar.html의 <script>를 가짜 DOM에서 실행한 뒤 명령을 차례로 넣어 결과를 확인한다.
const fs = require("fs"), path = require("path"), vm = require("vm");
const html = fs.readFileSync(path.join(__dirname, "..", "orla_calendar.html"), "utf8");
const code = html.match(/<script>([\s\S]*?)<\/script>/)[1];

const fake = () => new Proxy(function () {}, {
  get: (t, p) => p === Symbol.toPrimitive ? () => "" : p === "dataset" ? (t[p] ||= {}) : p === "style" ? (t[p] ||= fake()) : p in t ? t[p] : fake(),
  set: (t, p, v) => ((t[p] = v), true),
  apply: () => fake(),
});
const store = {};
const ctx = {
  document: { getElementById: () => fake(), createElement: () => fake(), querySelector: () => fake() },
  localStorage: { getItem: k => store[k] ?? null, setItem: (k, v) => (store[k] = v) },
  location: { hash: "" }, innerHeight: 900, innerWidth: 1280,
  addEventListener() {}, requestAnimationFrame() {}, setTimeout() {}, clearTimeout() {},
  console, Date, Math, JSON, Object, String, Number, RegExp, Array,
};
ctx.window = ctx;
vm.createContext(ctx);
vm.runInContext(code + "\n;this.__t={localChat,tasks:()=>tasks,key,today:()=>today,acts:()=>acts,setActs:v=>acts=v,reset:()=>{for(const k in tasks)delete tasks[k]}};", ctx);
const T = ctx.__t;

const k = n => { const d = T.today(); return T.key(new Date(d.getFullYear(), d.getMonth(), d.getDate() + n)); };
let fail = 0;
function run(text) { T.setActs([]); const out = T.localChat(text); return { out, acts: T.acts().map(a => `${a.kind}:${a.date}:${a.title}`) }; }
function check(name, cond, info) { if (!cond) fail++; console.log((cond ? "ok  " : "FAIL") + "  " + name + (cond ? "" : "  → " + JSON.stringify(info))); }

T.reset();
let r;
r = run("내일 3시 치과 추가해줘");      check("추가: 내일 3시 치과", r.acts[0] === `add:${k(1)}:15:00 치과`, r);
r = run("내일 2~5시 워크숍");          check("추가: 범위 2~5시", r.acts[0] === `add:${k(1)}:14:00-17:00 워크숍`, r);
r = run("오늘 장보기");                check("추가: 시간 없음 → 08:00", r.acts[0] === `add:${k(0)}:08:00 장보기`, r);
r = run("오늘 오전 10시 반 회의");     check("추가: 오전 10시 반", r.acts[0] === `add:${k(0)}:10:30 회의`, r);
r = run("치과 완료");                  check("완료: 날짜 없이 가까운 날에서 찾기", r.acts[0] === `done:${k(1)}:15:00 치과`, r);
r = run("치과 완료 취소");             check("완료 취소", r.acts[0] === `undone:${k(1)}:15:00 치과`, r);
r = run("오늘 10시 반 회의 다 했어");   check("완료: 시간으로 찾기", r.acts[0] === `done:${k(0)}:10:30 회의`, r);
r = run("오늘 할 일 보여줘");           check("조회", /장보기/.test(r.out) && /✓ 10:30 회의/.test(r.out), r);
r = run("내일 뭐 있어?");               check("조회: 물음표", /치과/.test(r.out) && /워크숍/.test(r.out), r);
r = run("워크숍 취소");                check("삭제: 취소", r.acts[0] === `del:${k(1)}:14:00-17:00 워크숍`, r);
r = run("요가 삭제");                  check("없는 할 일", r.acts.length === 0 && /찾지 못했어요/.test(r.out), r);
r = run("오늘 다 완료");               check("완료: 오늘 전부", r.acts.length === 2 && r.acts.every(a => a.startsWith("done:")), r);
r = run("완료");                       check("대상 없음 안내", r.acts.length === 0 && /어떤 할 일/.test(r.out), r);

// 요일
const dow = T.today().getDay();
const fri = (5 - dow + 7) % 7, nextFri = 5 - dow + 7;
r = run("금요일 운동");                 check("추가: 금요일 = 다가오는 금요일", r.acts[0]?.split(":")[1] === k(fri), r);
r = run("다음 주 금요일 발표");          check("추가: 다음 주 금요일", r.acts[0]?.split(":")[1] === k(nextFri), r);

console.log(fail ? `\n${fail}개 실패` : "\n모두 통과");
process.exit(fail ? 1 : 0);
