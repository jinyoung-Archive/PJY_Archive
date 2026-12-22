// 박진영 아카이브 데이터 — 프로필 사진
// index.html 이 <script src="data/profile.js"> 로 불러옵니다. 형식이 틀리면 이 섹션이 안 보이니 수정 후 꼭 검사하기.

// 날짜는 프사를 바꾼 날만 "2026. 10. 17 ~" 형식으로 적기 (중간에 못 찾은 프사가 있을 수 있어 끝나는 날은 안 적음)
// [계정, 날짜, 사진, 설명(화면에 안 보임), 기록 링크(화면에 안 보임), 사진 위치(선택), 날짜 아래 메모(선택 · 버블은 이름과 상태 메시지)]
const pfps = [
  ["버블","2026. 10. 17 ~","images/pf/bubble-20261017.jpg","연습실 바닥에 누운 사진 · ‘체력 바닥녕’",[["팬 기록","https://x.com/everlovejy/status/2111404231202669045"],["더쿠 기록","https://theqoo.net/jinyoung/4378545014"]],"","박지녕<br>“녕순이들 miss you”"],
  ["버블","2026. 10. 3 ~","images/pf/bubble-20261003.jpg","흑백 사진 · ‘본방사수’ 메시지와 함께, 1년여 만에 변경",[["원본 캡처",TW("HTtdFUQW0AA3xy0")],["팬 기록","https://x.com/everlovejy/status/2106379601094070626"],["더쿠 기록","https://theqoo.net/jinyoung/4364320426"]],"","박지녕<br>“녕순이들 miss you”"],
  ["버블","2025. 5. 21 ~","images/pf/bubble-20250521.jpg","초록 줄무늬 셔츠 · 쪼그려 앉은 사진",[["원본 캡처",TW("Grb_lLyXgAAIl0I")],["팬 기록","https://x.com/everlovejy/status/1925006909288964192"]],"","박지녕<br>“녕순이들 miss you”"],
  ["버블","2024. 11. 20 ~","images/pf/bubble-20241120.jpg","후드를 눌러쓴 셀카",[["팬 기록","https://x.com/everlovejy/status/1859125016182362600"]],"","박지녕<br>“녕순이들 안녕”"],
  ["버블","2024. 11. 16 ~","images/pf/bubble-20241116.jpg","비니를 쓴 얼굴 클로즈업",[["팬 기록","https://x.com/Peachedits922/status/1857777719653838979"],["프로필 화면","https://x.com/wavesofjayb/status/1857777862851571719"]],"","박지녕<br>“녕순이들 안녕”"],
  ["버블","2022. 9. 28 ~","images/pf/bubble-20220928.jpg","초록 체크 셔츠 · 팬 요청으로 이름 ‘녕긔’와 함께 변경",[["원본 캡처",TW("FdvpXwbaAAARq1W")],["팬 기록","https://x.com/hi_Nyoung/status/1575109093555310593"],["사진 기록","https://x.com/JinyoungBRR/status/1575105808857063424"]],"","녕긔"],
  ["버블","2022. 9. 15 ~","images/pf/bubble-20220915.jpg","오픈 당시 · 베이지 니트",[["원본 캡처",TW("FdtGyeqaMAI6i_Q")],["팬 기록","https://x.com/hi_Nyoung/status/1575109093555310593"],["버블 오픈 보도자료","https://www.dear-u.co/bbs/board.php?bo_table=pr&wr_id=34"]],"","PARK JIN YOUNG<br>“박진영입니다:)”"],
  ["인스타그램","2026. 3. 10 ~","#e1723a","주황색 단색",[["화면 기록","https://x.com/peachpage_net/status/2034947469390618726"]]],
  ["인스타그램","2025. 12. 8 ~","images/pf/insta-20251208.jpg","아가일 카디건 · 유튜브 채널 첫 프사와 같은 사진",[["팬 기록","https://x.com/JustForJinyoung/status/1997894633804923124"]]],
  ["인스타그램","2025. 7. 1 ~","images/pf/insta-20250701.jpg","짙은 셔츠 · 나무 창틀 배경 (2025.6.21 #하이파이브 게시물 2번째 사진)",[["원본 게시물","https://www.instagram.com/p/DLKCEbZTKuE/"],["팬 재업로드","https://x.com/JINYOUNGTH_94/status/1936399329327243355"],["프사 확인","https://x.com/everlovejy/status/1940001462240584043"]]],
  ["인스타그램","2025. 1. 20 ~","images/pf/insta-20250120.jpg","노을 진 산 풍경",[["타래 기록","https://x.com/peachpage_net/status/1881170430314349054"],["팬 기록","https://x.com/everlovejy/status/1881178382521819280"]]],
  ["인스타그램","2024. 11. 6 ~","images/pf/insta-20241106.jpg","빨간 모자 · 손으로 얼굴 가린 사진",[["타래 기록","https://x.com/peachpage_net/status/1854139555940860037"]]],
  ["인스타그램","2022. 11. 28 ~","images/pf/insta-20221128.jpg","무지개 줄무늬 니트",[["더쿠 기록","https://theqoo.net/jinyoung/2650838216"],["타래 기록","https://x.com/peachpage_net/status/1596896449727692801"]]],
  ["인스타그램","2022. 7. 16 ~","images/pf/insta-20220716.jpg","호숫가 흰 셔츠",[["팬 기록","https://x.com/timeto_pjy/status/1548176235473223687"]]],
  ["인스타그램","2022. 5. 18 ~","images/pf/insta-20220518.jpg","GOT7 데님",[["팬 기록","https://x.com/timeto_pjy/status/1526592710731214848"]]],
  ["인스타그램","2021. 3. 30 ~","images/pf/insta-20210330.jpg","흑백 터틀넥",[["팬 기록","https://x.com/JustForJinyoung/status/1376836278155534340"],["타래 기록","https://x.com/peachpage_net/status/1376833717964996610"]]],
  ["인스타그램","2020. 6. 8 ~","images/pf/insta-20200608.jpg","턱을 괸 화보 사진",[["타래 기록","https://x.com/peachpage_net/status/1269902164828106753"]]],
  ["인스타그램","2019. 8. 24 ~","images/pf/insta-20190824.jpg","흑백 옆얼굴 · 제주 포토북 〈Hey Guys〉 사진",[["팬 기록","https://x.com/JustForJinyoung/status/1165258294954528768"],["팬 기록 2","https://x.com/soulmate_J94/status/1165190226395815936"]]],
  ["인스타그램","2018. 11. 21 ~","images/pf/insta-20181121.jpg","회색 니트 · 첫 프사 · 아이디를 jinyoung_0922jy로 바꾸면서 설정",[["팬 기록","https://x.com/pabochuuu/status/1065251629195132928"]],"","아이디 변경<br>pepi_jy_ → jinyoung_0922jy"],
  ["X","2026. 3. 10 ~","images/pf/x-20260310.jpg","검정 단색 · 헤더는 주황",[["화면 기록","https://x.com/peachpage_net/status/2034947469390618726"]]],
  ["X","2025. 12. 8 ~","images/pf/x-20251208.jpg","〈Christmas Fever〉 자수 분홍 니트 · 헤더는 트리 장식 사진",[["팬 기록","https://x.com/JustForJinyoung/status/1997894665908215920"]]],
  ["X","2022. 5. 27 ~","images/pf/x-20220527.jpg","흑백 사진 · 새 계정 첫 프사 · 2024. 9 저장본까지 확인",[["원본 사진","https://web.archive.org/web/20240805085538im_/https://pbs.twimg.com/profile_images/1530141281589948416/pG1716Cz.jpg"],["인터넷 아카이브","https://web.archive.org/web/20221119013658/https://twitter.com/JINYOUNG"],["팬 기록","https://x.com/everlovejy/status/1530568443199733760"]]],
  ["유튜브","2026. 9. 13 ~","images/pf/youtube-20260913.jpg","파란 배경 · 검정 하이넥 · CODE# 콘서트 공지 사진 (BH 인스타 2026.9.13 공개)",[["원본 게시물","https://www.instagram.com/p/DdQIIzgPVSP/"]]],
  ["유튜브","2026. 5 ~","images/pf/youtube-202605.jpg","파란 커튼 · 검정 퍼 재킷 · 앨범 『Said & Done』 커버와 같은 사진",[["앨범 정보","https://www.melon.com/album/detail.htm?albumId=13388831"]]],
  ["유튜브","2025. 12. 2 ~","images/pf/youtube-20251202.jpg","아가일 카디건 · 채널 개설 당시",[["팬 기록","https://x.com/peachpage_net/status/1997693262493319193"]]]
];

// 계정 제목 옆에 보이는 개설일
// 인스타: 계정 정보에 2014년 3월 가입, 3월 2일 팬들이 처음 발견 (첫 아이디 pepi_jr → 2016. 9. 16 pepi_jy_ → 2018. 11. 21 jinyoung_0922jy)
// X: 지금 계정(@JINYOUNG)의 계정 번호로 확인한 생성일 (한국 시간). 예전 계정은 다루지 않음
const PFOPEN = {
  "인스타그램":"2014. 3. 2 무렵 개설",
  "X":"2022. 5. 25 개설",
  "유튜브":"2025. 12. 2 개설",
  "버블":"2022. 9. 15 개설"
};
