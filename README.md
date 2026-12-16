# Orla 캘린더 To-Do

계절 따라 바뀌는 캐릭터가 함께하는 **모바일 캘린더 To-Do**입니다.
HTML 파일 하나로 되어 있고 외부 라이브러리가 없습니다. 더블클릭하면 바로 실행됩니다.

<p align="center">
  <img src="screenshots/month.png" width="24%" alt="Month 화면">
  <img src="screenshots/day.png" width="24%" alt="Day 화면">
  <img src="screenshots/spring.png" width="24%" alt="봄 벚꽃 화면">
  <img src="screenshots/summer.png" width="24%" alt="여름 해변 화면">
</p>
<p align="center"><sub>Month · Day · 봄(벚꽃) · 여름(해변)</sub></p>

---

## 화면

| Month | Day |
|:---:|:---:|
| <img src="screenshots/month.png" width="300"> | <img src="screenshots/day.png" width="300"> |
| 달력과 선택한 날짜의 할 일 목록 | 시간표. 겹치는 일정은 옆으로 나란히, 완료한 일정은 초록색 |

- iPhone 16 크기(393×852pt) 폰 목업으로 보입니다. 창이 작으면 자동으로 줄어듭니다.
- **캘린더 점**: 🟢 그날 할 일 전부 완료 · 🔴 지난 날인데 미완료 · ⚪ 오늘이나 앞으로 할 일
- **DONE 버튼**: 선택한 날짜의 할 일을 한 번에 완료합니다.
- 상태 바 시계는 실제 시각을 보여 줍니다. Day 화면의 빨간 현재 시각 선도 함께 움직입니다.

## 계절

보고 있는 달에 따라 상단 장면, 배경색, 캐릭터 소품이 바뀝니다.

<p align="center"><img src="screenshots/seasons.png" width="100%" alt="봄 여름 가을 겨울"></p>

| 봄 (3–5월) | 여름 (6–8월) | 가을 (9–11월) | 겨울 (12–2월) |
|:---:|:---:|:---:|:---:|
| 벚꽃 가지, 꽃잎 흩날림, 머리에 꽃 | 해변, 파도, 파라솔, 야자수, 선글라스 | 단풍잎이 떨어지고, 머리에 나뭇잎 | 눈이 내리고, 털모자와 목도리 |

## 캐릭터

상단의 동그란 캐릭터는 할 일 상황에 따라 모습이 바뀝니다. 누르면 점프합니다.

| 열심히 | 쉬기 |
|:---:|:---:|
| <img src="screenshots/mascot_busy.png" width="380"> | <img src="screenshots/mascot_rest.png" width="380"> |
| 남은 할 일이 **4개 이상**이면 찌푸린 눈썹, 땀방울, 빠른 걸음 | 그날 할 일을 **다 끝내면** 눈 감고 "z z" 띄우며 느릿느릿 |

**한 달 할 일이 30개 이상**이면 흰 카드 테두리를 따라 한 바퀴씩 돕니다.

<p align="center"><img src="screenshots/mascot_lap.png" width="100%" alt="카드 테두리를 도는 캐릭터"></p>

## 효과

| 체크 폭죽 | 100% 불타는 게이지 |
|:---:|:---:|
| <img src="screenshots/confetti.png" width="380"> | <img src="screenshots/gauge_fire.png" width="380"> |
| 체크하면 ●★♥■✦ 조각이 톡 터짐 (DONE은 더 크게) | 다 끝내면 진행률 바가 활활 타오름 |

휴대폰이나 PC에서 '움직임 줄이기'를 켜 두면 애니메이션이 멈추거나 나오지 않습니다.

## 채팅으로 할 일 관리

하단 입력창에 말하듯 적으면 됩니다. 결과는 칩으로 4초 동안 보이고, 칩을 누르면 그 날짜로 이동합니다.

| 하고 싶은 것 | 예시 |
|---|---|
| 추가 | `내일 3시 치과`, `금요일 2~5시 워크숍`, `다음 주 월요일 오전 10시 반 회의` |
| 완료 | `치과 완료`, `오늘 다 했어` |
| 완료 취소 | `치과 완료 취소`, `다시 열어` |
| 삭제 | `워크숍 취소`, `회의 지워` |
| 조회 | `오늘 할 일 보여줘`, `내일 뭐 있어?` |

- 날짜 표현: 오늘·내일·모레·글피, `금요일`, `다음 주 금요일`, `3월 5일`, `25일`
- 시간 표현: `오후 3시`, `3시 반`, `2~5시`, `10시부터 11시 반까지`. 오전/오후 없이 1~7시라고 하면 오후로 봅니다.
- 시간을 말하지 않으면 08:00부터 1시간 단위로 비어 있는 시간에 넣습니다.
- claude.ai 아티팩트에서 열면 Claude가 직접 처리합니다. 그 밖의 환경에서는 위 규칙대로 동작합니다.

## 실행

```bash
# 그냥 열기
start orla_calendar.html          # Windows (macOS는 open)

# Day 화면으로 바로 시작
orla_calendar.html#day
```

데이터는 브라우저 `localStorage`의 `orla_tasks` 키에 저장됩니다. 그래서 다른 브라우저나 다른 기기와는 공유되지 않습니다.

## 테스트

```bash
node tests/local_chat.test.js
```

채팅 파서(추가, 완료, 완료 취소, 삭제, 조회, 요일)를 테스트합니다.

## 구조

```
orla_calendar.html      HTML(뼈대) + CSS(디자인) + JS(동작)이 모두 들어 있는 파일
tests/                  채팅 파서 테스트
screenshots/            README용 화면
CLAUDE.md               개발 메모
```
