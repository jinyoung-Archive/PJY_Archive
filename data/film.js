// 박진영 아카이브 데이터 — 필모그래피 · 드라마·영화·예능·OTT
// index.html 이 <script src="data/film.js"> 로 불러옵니다. 형식이 틀리면 이 섹션이 안 보이니 수정 후 꼭 검사하기.

// OTT 시청처 (2026.12 기준) — N 넷플릭스 · T 티빙 · W 웨이브 · A 왓챠 · D 디즈니+ · C 쿠팡플레이
const OTTN = {N:'넷플릭스',T:'티빙',W:'웨이브',A:'왓챠',D:'디즈니+',C:'쿠팡플레이'};

const OTTS = {"100일의 거짓말":"TN","샤이닝":"N","미지의 서울":"TN","마녀":"TNC","유미의 세포들 시즌2":"T","유미의 세포들":"T","악마판사":"TW","화양연화 - 삶이 꽃이 될 때":"T","사이코메트리 그녀석":"T","사랑하는 은동아":"TWA","하이파이브":"D","크리스마스 캐럴":"TNWA","야차":"N","눈발":"TWA","닭강정":"N","재벌집 막내아들":"TNWA","푸른 바다의 전설":"NA","날 녹여주오":"T","마술학교":"T","드림하이 2":"WA"};

// ★ 작품을 추가하면 맨 아래 '영문 모드'의 EN_WORKS(작품명) · EN_NAMES(배역)에도 영문을 함께 넣기
// 광고 카드 사진은 images/ad/아이디.jpg에 저장해 둠 — 광고 영상이 내려가도 사진이 남도록. 새 광고를 넣으면 사진도 저장하고 여기에 아이디 추가 (사용자 요청 2026.12.21)
const ADTH = new Set(["5cd21Hk-EK8","Dguh0tjz9hF","zPsW4UHFp_M","d8Dq7tNTsTQ","uTY5tnLydKI","7drd9Ofl160","-et5T6tjdqA","pMjscNVj4p0","DK4NytpzxEa","StrZ-IZ4T04","KnKFPmSMcDg","OKymGACmuzU","4KRgB-hsFOc","B8DI9qeHLum","DJ-7zVNPCKe"]);
// 카드: [영상, 날짜 · 방송사, 제목, 메모, 채널, 버튼들(없으면 null · "pl" 은 재생목록 — [목록, 앞이름(공식·비하인드 등, 없으면 ""), "pl"] 로 적으면 연속재생 팝업 + 재생목록 ↗ 버튼 두 개가 나옴), 영상 목록(선택 · 회차가 많을 때 버튼 대신, 6편부터 접힘)]
const film = {
  "드라마":[
    ["-F-1sfw-bLM","2026.10.10 ~ 11.29 · tvN","100일의 거짓말","김태웅 / 사토 히데오 역 · 주연 · 최고 시청률 14.3%로 2026 tvN 드라마 1위 · 드라마 브랜드평판 11·12월 연속 1위","tvN DRAMA 공식 티저",[["PLJlQEnOGtej8","공식","pl"],["PLXHdLLLl2wM4","비하인드","pl"],["85b8Tz3v000","제작발표회 풀영상"],["PgsVO2F0kzY","미공개 메이킹 4탄"],["m97lMTkMElU","마지막 촬영 · BH"],["w94KfA_XDbo","통역관의 점심시간 · BH"],["8ZM2vC2Yc9M","포스터 촬영 · BH"],["https://blog.naver.com/bhent/224435592281","포스터 촬영 사진 · BH 블로그","url"],["https://tvn.cjenm.com/ko/100-Days-of-Deception-Gallery/guide-08/","서울역사박물관 오디오 도슨트 · 진영 목소리","url"]]],
    ["hsEf_vHPIJ8","2026.03.06 ~ 04.03 · JTBC","샤이닝","연태서 역 · 주연","JTBC Drama 메인 예고",[["PLay3nM-A3sMF8F1_vvl7CokYsKyyHgTYU","공식","pl"],["PLeGilV1_G_g4","비하인드","pl"],["3Kv4maI47G0","제작발표회 풀영상"],["nG8Nu5NRx2Y","마지막 촬영 · BH"],["Eg4z7J7oKVE","촬영 현장 · BH"],["BwSCieX6luE","목공 수업 브이로그 · BH"],["XpoZCKbFknw","포스터 촬영 · BH"],["https://blog.naver.com/bhent/224206970967","포스터 촬영 사진 · BH 블로그","url"]]],
    ["_c311FePG48","2025.05.24 ~ 06.29 · tvN","미지의 서울","이호수 역 · 주연","tvN DRAMA 공식 티저",[["PLdyB3s37qpTO_G3Uk-Zf48r8VhMaoLdgl","공식","pl"],["PLFSY_WKkeM5c","비하인드","pl"],["8rTDHGa6Cgk","제작발표회 풀영상"],["uYxrZYqVXVY","로얄리뷰 · 1-2화"],["pM67VZezkis","로얄리뷰 · 3-4화"],["5G6iYp4dVpk","보영 진영 11~마지막화 리액션 BH"],["h1BxUmx_r_8","마지막 촬영 · BH"],["OOPtxtWlUKM","포스터 촬영 · BH"]]],
    ["08uzX4uAXKE","2025.02.15 ~ 03.15 · 채널A","마녀","이동진 역 · 주연","채널A 공식 티저",[["PLl9GPcxBUXIm5MoHzb2Z77v1kbY8iRoyF","공식","pl"],["PLD65FNTjrof0","비하인드","pl"],["bQA2uJynaGQ","제작발표회 풀영상"],["EV6pjiuOth4","배우 인터뷰 · 채널A"],["_94ttcVRB28","마지막 촬영 · BH"],["NZL1vq2209Q","동진이 진영.ZIP · BH"]]],
    ["9gogP554W_4","2022.06.10 ~ 07.22 · tvN / TVING","유미의 세포들 시즌2","유바비 역","TVING 공식 클립",[["PLGmQK4hT0kObUFVtoYBzVPUiUIkXl7Yac","공식","pl"],["PLb5u3U1TBsMw","비하인드","pl"],["PhbbtijkOkg","제작발표회 풀영상"],["U39tLupKRsc","마지막 비하인드 · BH"],["zfgbeoKtxRY","고은로그와 녕탱이 셀카 · BH"],["fwa_T0u8wEc","촬영 현장 · BH"],["9eX6ZOvv5Kg","제작발표회 비하인드 · BH"],["LW8rVropgpY","포스터 촬영 · BH"],["https://blog.naver.com/bhent/223752402130","윰밥 사진 2 · BH 블로그","url"],["https://blog.naver.com/bhent/223752402088","윰밥 사진 1 · BH 블로그","url"],["https://blog.naver.com/bhent/223752402065","비하인드 사진 · BH 블로그","url"]]],
    ["G6xNkLVH7rI","2021.09.17 ~ 10.30 · tvN / TVING","유미의 세포들","유바비 역","TVING 공식 클립",[["PLGmQK4hT0kOYh5DiO3hlrEQRuPQZX3r03","공식","pl"],["PLUSkCSIXCvXc","비하인드","pl"],["y2KlGDuVkpA","제작발표회 풀영상"],["uXEC1lTNFDI","시즌1 막방 소감 · BH"],["https://blog.naver.com/bhent/223752401168","촬영 현장 사진 · BH 블로그","url"]]],
    ["Y4Q8RgMICfc","2021.07.03 ~ 08.22 · tvN","악마판사","김가온 / 강이삭 역 · 주연","tvN DRAMA 공식 클립",[["PLdyB3s37qpTOUJRehk6d7V8pnhqrxwcGQ","공식","pl"],["PLcsBCwZ2D8Nc","비하인드","pl"],["yak4B4DJieI","캐릭터 부자 녕긔 · BH"],["xVs2i-XLVAI","진영의 팬 자랑 · BH"],["VYYKdsBdkbc","제작발표회 비하인드 · BH"],["29g_SFYIGj0","포스터 촬영 · BH"],["https://blog.naver.com/bhent/223752400944","매니저가 찍은 사진 · BH 블로그","url"],["https://blog.naver.com/bhent/223752400744","김가온 사진 · BH 블로그","url"],["https://blog.naver.com/bhent/223752400551","비하인드 사진 · BH 블로그","url"]]],
    ["J-vpWQhlpb0","2020.04.25 ~ 06.14 · tvN","화양연화 - 삶이 꽃이 될 때","젊은 한재현 역 · 주연","tvN DRAMA 공식 클립",[["PLdyB3s37qpTMUMupXIOhj6GNbvNTMkp9j","공식","pl"],["PLeuzIsklvjTE","비하인드","pl"],["ArdLNY-fw9g","EP.3 만취 재현"],["Pym5HbYSwvg","EP.14 클립"],["01QuPHCSZ0g","제작발표회 풀영상"]]],
    ["kGE_1K10Mhk","2019.03.11 ~ 04.30 · tvN","사이코메트리 그녀석","이안 역 · 첫 주연","tvN DRAMA 공식 티저",[["PLdyB3s37qpTOflJ3GE-D3svqsI9NuFO_j","공식","pl"],["PLQgQBCQSBkSQ","비하인드","pl"],["bqyb5yrBuBs","제작발표회 풀영상"],["https://vlivearchive.com/video/121800","액션 신 비하인드 · V LIVE","url"],["https://vlivearchive.com/video/143809","방콕 팬미팅 · V LIVE","url"]]],
    ["_YL6DscWQcg","2015.05.29 ~ 07.18 · JTBC","사랑하는 은동아","17세 지은호(박현수) 역 · 주연 아역","JTBC Drama 공식 클립",[["PLE3NigFnPB-U","비하인드","pl"],["J_ksSO0wkHA","1회 · 오빠가 뿔났다"]]]
  ],
  "영화":[
    ["J2S2yDLfkr0","2025.05.30 개봉","하이파이브","영춘 역","디즈니+ 메인 예고편",[["PLNuPHThzVB1Y","","pl"],["oYCMSk3U6C4","리뷰 · 지무비"],["9uyE0SmTuDM","출연진 퀴즈 · 하이파이브 오락관"],["lcUkIcSRBIY","최다치-즈 EP.15 · 하이파이브 편"],["h_RlR37tfZI","제작보고회 풀영상"],["VmPFdaBNFaA","제작보고회 비하인드 (쇼츠) · BH"],["fWGgkxn1Cl8","무대인사 (쇼츠) · BH"]]],
    ["X7LuJCYew6k","2022.12.07 개봉","크리스마스 캐럴","주일우 / 주월우 역 · 1인 2역 주연","메인 예고편",[["PLVFOifx9cQjw","","pl"],["BB9RqlpLMCA","리뷰 · 출발! 비디오여행"],["hS84P4vVbTw","리뷰 · 출발! 비디오여행 (2026)"],["j0lDwaZMbE4","두시탈출 컬투쇼 · 보이는 라디오"],["9ppIHF8BQpU","트위터 블루룸 라이브 · 팬 업로드"],["kw5Oz-gVOqs","제작보고회 풀영상"],["PSeKhqg5QcE","언론시사회 기자간담회 풀영상"],["CTy_p59YY5s","마지막 촬영 · BH"],["1bNr_A50o2E","제작보고회 비하인드 · BH"],["KG6sdZnxC8U","백상 2관왕 비하인드 · BH"],["https://blog.naver.com/bhent/223752403170","백상예술대상 사진 · BH 블로그","url"],["https://www.youtube.com/watch?v=bbIz0xiBEh4","GV · 2022.12.02 · 팬 업로드","url"],["https://m.entertain.naver.com/home/article/445/0000499523","기사 · 2026.12.19","url"]]],
    ["b6RCtAC2ht4","2022.09.21 개봉","프린세스 아야","바리 왕자 역 · 목소리 출연","OST 뮤직비디오 · You Can Be Loved",[["PLEk1dZ1cak6c","","pl"],["7iBCzsuEVlc","메인 예고편"],["9MmCsSzBcQQ","스페셜 예고편"],["HPvRF1vGNRo","더빙 메이킹"],["MfwcBsCZyAU","폴꾸 (폴라로이드 꾸미기)"],["b1IN1GNTWc8","팬터뷰"],["6YAbBmUdWGU","최화정의 파워타임 · 보이는 라디오"],["9nEXGY2WYgU","박하선의 씨네타운 · 보이는 라디오"],["_W_PM-NoXws","트위터 블루룸 라이브 · 팬 업로드"],["4_ar8qTpdhQ","언론시사회 Q&A 풀영상"]]],
    ["igxszthKCv4","2022.04.08 · Netflix 공개","야차","정대 역","넷플릭스 공식 예고편",[["PLa3DV0H_Bsmo","","pl"],["XCuqw6x8HoM","박진영이 직접 리뷰 · N리뷰"],["pU54St1WNOI","배우 인터뷰 · 씨네21"],["e3ocPPWnfl4","해수 X 진영 · BH"],["https://blog.naver.com/bhent/223752401804","촬영 비하인드 사진 · BH 블로그","url"]]],
    ["AvKTaXCOa-8","2017.03.01 개봉","눈발","민식 역 · 주연","메인 예고편",[["PLJdAda9N4kQM","","pl"],["SY2iF4R322o","첫 촬영 소감"],["Gmxp6VwxsfA","언론시사회"],["jZO0YT_C1uc","리뷰 · 출발! 비디오여행"],["https://cine21.com/news/view/?mag_id=82993","촬영 현장 · 씨네21","url"],["https://cine21.com/news/view/?mag_id=82994","감독 인터뷰 · 씨네21","url"]]]
  ],
  "뮤직비디오":[
    ["r3MVdGLkJFw","2026.07.09 · 최유리","최유리 〈막사랑〉 MV","미니앨범 〈머무름, 둘〉 타이틀곡 · 출연","최유리 Choi Yu Ree 공식",[["UK6U_XmI43I","티저"]]],
    ["_cVD9jQZje8","2015.10.07 · 멜로디데이","멜로디데이 〈SPEED UP〉 MV","깜짝 출연","1theK (원더케이)"],
    ["QHOePrycK8g","2014.08.14 · 준호(2PM)","준호 〈FEEL〉 MV","한국어 버전 · JB와 함께 도입부에 깜짝 출연","JYP Entertainment"],
    ["_jx3qP9LiqI","2010.09.13 · 산이","산이 〈맛좋은 산〉 MV","JYP 연습생 시절 출연","San E 공식"]
  ],
  "방송 예능, MC":[
    ["fTevCna-pcs","2026.12.09 · tvN","유 퀴즈 온 더 블럭 372회","게스트 출연 · 군복무 레전드 무대 비하인드","유 퀴즈 온 더 튜브",[["PLSdF-XUQ8aZE","","pl"]],[["fTevCna-pcs","군복무 레전드 무대 비하인드 · 약 10분"],["5RTyNmoflnw","외사랑 · 라이브 풀버전"],["TnqdGjf6tnU","기억이란 사랑보다 · 라이브 풀버전"],["-_WKa8HWFXY","통역관 사투리 비화부터 〈외사랑〉 라이브까지 · 선공개"],["UHCqKas_SeQ","김유정과의 찰떡궁합 케미 · 약 18분 · 디글"],["XGPknfNeSu0","〈100일의 거짓말〉 현장에서 겸손해진 이유 · 디글 클래식"],["rlav-VRf7R8","퍼포먼스형 남자 박진영 · 약 18분 · tvN D ENT"],["FPMnEipw0Xk","김유정과의 촬영장 이야기 · 약 18분 · 디글"],["TJXiyptOZfs","지상군 페스티벌 비하인드 · 약 18분 · 디글"],["1sK-Ehspbhg","5천만 뷰 알고리즘을 휩쓴 박진영 · 예고"],["qIAtbCyMlYE","〈100일의 거짓말〉 비화부터 〈외사랑〉 라이브까지 · 예고"],["nldW557D3gE","하지하지마 · 예고"],["Q8OxA7tfehA","다 사연이 있었던 퍼포먼스 · 예고"],["5SyWeVnzxLw","물러설 수 없었던 ‘이 무대’ · 예고"],["yltCIzphBSE","기본기 마스터하고 꺼드럭 · 예고"],["xlU4J9Z7vhk","진영의 라이브 커밍쑨 · 예고"]]],
    ["jA2APksEpJ4","2026.10 ~ 12 · 재편집","여러 프로그램 모음","방송사 공식 채널이 옛 출연분을 새로 편집해 올린 영상 · 대표 영상은 진선규 X 진영 모음","JTBC Voyage",[["jA2APksEpJ4,Vz0IQ-yi65w,gBV5xJ01bb0,EQyUprrNt04,Udy8gx7o0FE,xESQlXX70r8,2rNXtFeIevY","","pl"],["xESQlXX70r8","김유정 X 박진영 예능 활약상 · JTBC","up","2026.10.12"],["Udy8gx7o0FE","TVPP 박진영 1시간 모음 · MBC","up","2026.11.12"],["EQyUprrNt04","히데오상 박진영 춤사위 · JTBC","up","2026.11.19"],["gBV5xJ01bb0","스타킹, 도전 1000곡, 인기가요 속 진영 · SBS","up","2026.11.20"],["Vz0IQ-yi65w","올라운더 박진영 무대 모음 · KBS","up","2026.11.21"],["2rNXtFeIevY","친한친구 방송반, 영재의 친한친구 속 진영 · MBC 라디오","up","2026.12.25"]]],
    ["D1Y-xmpuzHg","2026.10.30 · KBS2","더 시즌즈-성시경의 고막남친 S9 EP.29","라이브 & 토크 · 원필(DAY6)과 ‘열일곱’ 무대","KBS 한국방송",[["nBXiJOlbgHs","TALK & STAGE · KBS WORLD"],["RK_wYRy-5TI","서른 즈음에"],["Ul5T41qRvkA","영원히"],["sfSuhAduF8A","EVERLOVE (Band VER.) · KBS WORLD"],["RWH_gbXN3iw","열일곱 (with 원필)"],["3HbyM7axAdk","무대 모음 · KBS WORLD","up","2026.11.09"]]],
    ["fZqla7yiS08","2026.10.25 · tvN","식스센스: B사이드 6회","진선규와 함께 게스트 출연 · ‘100일의 거짓말’ 홍보","tvN D ENT",[["0guhjp6PHnM","갈대남 박진영의 추리"],["c2aDa_F-37g","박진영 말이 다 맞음"],["wVbDKiFgbSc","진선규 X 박진영 부자 케미"],["uMimZRKESgs","김태웅의 아이돌 자아"],["ADRgTTqk4LU","유재석도 몰라본 배우상"],["U43J0X60gSQ","진선규 X 진영 X 비비 동향 케미 · tvN STORY","up","2026.11.02"],["KUQWKb25khM","굳건한 아이돌 자아 · 디글 클래식","up","2026.11.08"]]],
    ["Mz47SMKJuk0","2026.10.03 · tvN","100일의 거짓말: 비밀문서","스페셜 예능 · MC 탁재훈 · 김종민 · 김유정 · 김현주 · 이무생 · 진선규와 함께","tvN DRAMA",[["o9jOy6xHdyo","1차 티저"]]],
    ["gu-DSwfXLpM","2026.03.08 · JTBC","냉장고를 부탁해 61회","안유진과 함께 게스트 출연","JTBC Entertainment",[["xWByP8wmoG4","박진영 냉장고 공개"],["atP8T3IF6dQ","김풍 흙당근 도넛"],["LCjq5O7z-uo","진해 섬 출신 사투리"],["jMlxBTu5RkE","‘샤이닝’ 팀 간식 사건"],["vnY5yZqpj20","박은영과 군대 음식 이야기","up","2026.10.22"]]],
    ["-xUH8aI_d2c","2025.06.19 · KBS","KBS 진영 한번에 모아보기","하이파이브 · 미지의 서울 · 옥문아 · 출발드림팀 등","KBS Entertain"],
    ["ud-v9kDzAfQ","2022.12.14 · KBS2","옥탑방의 문제아들 206회","김영민과 함께 게스트 출연","KBS Entertain",[["PBFE3sk05kQ","별명은 남자 수지?!"]]],
    ["OUMa2_i6vBM","2022.10.06 · 10.13 · 디스커버리 채널 코리아","잠적 박진영 편","어린 시절을 보낸 진해 우도와 부산으로 떠난 2박 3일 · 2부작","PJY archive",[["efTNvrOl_sA,PHrB7mTUGY0,vRw7Q3WCGVo,OUMa2_i6vBM,N-1KujKXoXA,FD0NkHQwcyw,Nk2Ut6SNxKw,4hXmbO9BBz4,2pfjNHv9uIc,TAMEiYsWhGY,bekLHcVGCOY,k2UkNGB1uGo,N7U82xX9etQ,VXFDZR8kF5g","","pl","PLUOC0QqYOgl4"] /* 네이버TV 버튼 보관 (2027.1.1 감춤) · 다시 쓰려면 이 설명과 주석 표시만 지우기 */ /* ,["https://tv.naver.com/v/29690945","1부 선공개 · 네이버TV","url"],["https://tv.naver.com/v/29870295","2부 선공개 · 네이버TV","url"] */],
      [["efTNvrOl_sA","1부 01 · 여전히 찬란한 추억 속으로"],["PHrB7mTUGY0","1부 02 · 모닥불처럼 따듯한 추억의 힘을 믿으며"],["vRw7Q3WCGVo","1부 03 · 박진영의 잔잔한 흥얼거림, 고요한 바다와 빗속으로의 잠적"],["OUMa2_i6vBM","1부 04 · 고마웠던 지나온 나날들, 그가 다시 받은 용기"],["N-1KujKXoXA","1부 05 · 출발점을 마주하기 위한 박진영의 잠적"],["FD0NkHQwcyw","1부 06 · 박진영을 맞이하는 바다, 해녀, 그리고 편안한 한 끼"],["Nk2Ut6SNxKw","2부 02 · 사진의 제목은 세시 삼십오 분, 보석 같은 바다에 남기는 박진영의 추억"],["4hXmbO9BBz4","2부 03 · 한옥에서 즐기는 추억의 약과와 직접 차린 감바스 요리"],["2pfjNHv9uIc","2부 04 · 혼자여도 좋은 밤, 박진영에게 좋은 잠을 선물해줄 오늘의 불멍"],["TAMEiYsWhGY","2부 05 · 따듯한 식사와 도라지 차, 오랜만에 누려보는 여유로운 아침"],["bekLHcVGCOY","2부 06 · 선명한 초록색의 울창한 숲, 그 넉넉한 품에 잠시 머무르는 박진영"],["k2UkNGB1uGo","2부 · 나답지 않은 소소한 일탈, 차 한잔으로 즐기는 여유"],["N7U82xX9etQ","2부 · 바람이 이는 대나무 숲에서 위로를 받는 진영"],["https://m.naver.com/shorts/?seedMediaId=C147DBFD29F4B36EE83E021DC9E8493B2099&serviceType=NTV&recType=CLIP_STDO&recId=PLAYLIST_NTV809351","비하인드 01 · 인터뷰 · 네이버"],["VXFDZR8kF5g","비하인드 02 · 귀엽고 멋있는 거 진영이 다 해! 잠적 현장 비하인드"]]],
    ["HeGxtgDFl8I","2022.06.18 · TVING","떴수다 4회","김고은과 함께","TVING"],
    ["it6PFlTKUZU","2021.05.21 · MBC","나 혼자 산다 397회","준호 편 출연","MBC 공식",[["gS8RSQOPHA4","준호에게 스윗한 잔소리"],["eD8d9JaZzaM","준호의 애착 동생 진영","up","2026.10.30"],["EUIkh4LZNn4","준호와 배우 토크","up","2026.11.07"],["VkOmToxJA_E","준호와의 케미 모음 · MBC WORLD","up","2026.11.09"]]],
    ["gvLQc-TkgWI","2020.12.05 · KBS2","퀴즈 위의 아이돌 20회","GOT7 게스트 출연 · 잭슨, 유겸, 뱀뱀과 함께 · 전체 영상 48분 (영어 자막)","KBS WORLD TV"],
    ["u2QGnZKlOB0","2020.12.03 · MBC every1","주간아.zip 진영 모음","주간아이돌 갓세븐 출연분 중 진영 장면 모음","ALL THE K-POP"],
    ["kxGNW9XLkxQ","2020.09.15 · 시상식","서울드라마어워즈 2020","김수로 · 박지민과 함께 MC","서울드라마어워즈 공식",[["Dt2DsQARBBg","자율주행 셔틀 타고 MC 등장"],["AO5AeQDxHg0","시상식 1부 전체 · 49분"],["qDUvmfYRo0U","총정리 · 6분"]]],
    ["ykhdQS8rV7Y","2019.12.27 · KBS2","2019 KBS 가요대축제","신동엽 · 아이린과 함께 MC · 대표 영상은 MC 오프닝","KBS WORLD TV",[["wwAlXrOarvc","MC 무대 소개"],["90CwRFS_DVM","유겸에게 “수고했어”"],["5abe2zOJDSo","엔딩 요정"],["https://www.youtube.com/watch?v=LLFN5AucaNw","엔딩 진영 직캠 · 팬 업로드","url"]]],
    ["KmIE9TaHyIw","2019.11.17 · 11.24 · SBS","런닝맨 477·478회","게스트 출연","런닝맨 - 스브스 공식 채널",[["nAkPso2t0l8","삼행시 & 신곡 댄스"],["6jMsLll_Huk","진영의 소녀시대 춤 (478회)"],["MfWo-9o950o","런닝맨 박진영 모음.zip","up","2026.10.10"],["n39HwYP_xlM","런닝맨 박진영 모음집","up","2026.11.21"]]],
    ["H4aedqOUGg4","2019.07.06 · 07.13 · tvN","놀라운 토요일 호구들의 감빵생활 17·18회","게스트 출연","tvN Joy",[["Wc_GPFB93DY","내 이름은 진영, 난 빅맥을 좋아하지 · 선공개"],["V7GZQsWyW-w","진영의 ‘피라미드’ 설명 · 디글"],["QVkDA73ev-s","버럭 도연에 겁먹은 진영 (18회)"],["yBrPlHEDdOI","허당 단짝 JB & 진영 (18회)"],["Pi1Cd4pa79I","한보름과 맞붙은 진영 · 디글","up","2026.10.24"],["G9KcapMLNLk","발끈한 도연에게 눌린 진영 · 디글","up","2026.11.06"],["82FmGTWO2xs","진영 모음 · 디글 클래식","up","2026.11.25"]]],
    ["IJeSi3seuvA","2019.06.05 · MBC","라디오스타","스페셜 MC","MBC 공식"],
    ["J69S3XyZBOA","2018.11.25 · 12.02 · MBC","복면가왕 179·180회","'할리우드 토끼' 출연","MBCentertainment",[["nnfvJIObpZ4","복면가왕 진영 모음.zip","up","2026.11.02"],["X7Zq44dLS3w","복면가왕 라이브 무대 모음.zip","up","2026.11.09"]]],
    ["-FrlTa2lsMA","2018.03.10 · JTBC","아는 형님 118회","GOT7 게스트 출연","JTBC Voyage",[["JGx2Jmr7ALo","김유정 X 박진영 모음 · 김유정 편 포함","up","2026.10.20"],["n68yUTstrVM","‘100일의 거짓말’ 배우 1시간 모아보기","up","2026.10.22"],["vqW0R3McFXU","GOT7 진영 X EXO 디오 모음 · EXO 편 포함","up","2026.11.10"]]],
    ["khUsz7tL4XE","2018.02.23 ~ 03.23 · MBC","발칙한 동거 빈방있음 30~33회","한혜연 · 피오와 동거 · 30회 Awkward first meeting","MBCentertainment",[["PLRnHaRAGQUoU","","pl"]],[["1b4F1IfnY8I","30회 · 슈스스 한혜연과 진영, 피오 자기들의 동거 조건 · 선공개"],["khUsz7tL4XE","30회 · Awkward first meeting"],["phBxMMULoAQ","30회 · Can not you sleep a lot?"],["2Mo7EzVvlM0","30회 · Let’s learn to skate together"],["zWLd-xEP7fk","30회 · I’ll show you my room"],["iyseq9V3Qnw","31회 · 이 구역의 춤 선생은 진영이야!! · 선공개"],["xNuc1JfQ9dw","31회 · Let’s play with my sister"],["geQLs_qSKBA","31회 · You are so handsome!"],["jpqXIO1PFbQ","31회 · Learn to dance to me!"],["ybC2rtcVmAw","31회 · Take a picture before you eat!"],["J4jBsl4XSOs","32회 · 혜연X피오X진영이 편집숍에 떴다 · 선공개"],["MYGU4C3B_ZE","32회 · You are so cute!"],["QfFiHkmcmqg","32회 · Can we go to the movies?"],["2B1nvemgoE4","33회 · 스케이트 타러 간 혜연X피오X진영 · 선공개"],["mI0z6L4_uno","33회 · I’ll prepare breakfast"],["jElASgM4u4U","33회 · You are good at cooking!"],["q5YJBAT-JtM","33회 · Why are you surprised me!"],["aMlVMUfL1Ek","박진영 모음.zip · 30~33회 · 약 70분 · 2026.12.04"]]],
    ["UAeCBXoVpLU","2017.11.04 · 11.18 · SBS","마스터키 4·6회","출연","SBS 옛날 예능 - 빽능"],
    ["uSat-lnXouc","2017.04.23 · MBC","섹션TV 연예통신 바디톡","단독 야외 인터뷰 · 대표 영상은 1편 자전거 인터뷰","MBCentertainment",[["CsNcCgv6u3E","2편 · 배드민턴 인터뷰"]]],
    ["dkP1O3HqVPc","2017.03.24 · 채널A","싱데렐라 19회","GOT7 게스트 출연 · 진영 개인기 (포지션 ‘I Love You’)","play 채널A"],
    ["fWYOOVJ52zg","2017.02.05 ~ 2018.02.04 · SBS","인기가요","고정 MC · 지수(BLACKPINK), 도영(NCT)과 함께 · 대표 영상은 첫 방송 MC 스페셜 무대","SBSKPOP 공식",[["https://www.youtube.com/watch?v=T3Xmx5kjpMo","새 MC 첫 만남 · 2017.02.03","url"],["https://www.youtube.com/watch?v=-FxlBW9ODRw","겨울아이 · 2017.02.19","url"]]],
    ["TY78zkTcztU","2015.03.19 ~ 2016.03.03 · Mnet","엠카운트다운","고정 MC · 뱀뱀(GOT7)과 함께 · 대표 영상은 새 MC 티저","Mnet K-POP 공식",[["NethsF23jWk","인턴 MC 오디션 · 2015.03.17"],["a9ACK4rIyrg","인턴 MC 각오 · 2015.03.30"],["g4FQTd8Dwck","리액션캠 2탄 · 2015.05.26"],["x7CRs9aKylU","백스테이지 애교 미션 · 2015.06.01"],["ULsl5q5f_mU","MC 4인방 라인업 소개 · 2015.10.21"],["F5FZmO9ydNc","주니어 & 뱀뱀 라인업 소개 · 2016.02.23"],["https://www.youtube.com/watch?v=WD28sphi5sA","2015.03.19 첫 방송 · 팬 업로드","url"],["https://www.youtube.com/watch?v=y2EvewRrUIg","2015.04.02 진행 · 팬 업로드","url"],["https://www.youtube.com/watch?v=FYZFzPwWJow","2016.03.03 마지막 방송 · 팬 업로드","url"]]]
  ],
  "유튜브":[
    ["mFHeXIbxhIM","2026.11.24 · 유튜브","데식이들 · 원필 x PARK JINYOUNG","[CODE#] IN SEOUL 콘서트 비하인드 · 원필(DAY6)","DAY6"],
    ["E1DcNpBpwyI","2026.11.13 · 유튜브","백은하의 주고받고","'100일의 거짓말' 편","백은하의 주고받고"],
    ["gLmawyHHwD4","2026.10.21 · tvN DRAMA","티벤터뷰 · 100일의 거짓말","김유정 · 김현주 · 이무생 · 진선규와 함께","tvN DRAMA"],
    ["m7bg-LGDBoE","2026.10.16 · 유튜브","홍보하러 온 건 맞는데 (홍.건.데)","김유정과 함께","Netflix Korea 넷플릭스 코리아"],
    ["2E56HOgn4A0","2026.06.02 · 유튜브","데식이들 · 원필 x 박진영","‘열일곱 (with 원필 (DAY6))’ 녹음 비하인드","DAY6"],
    ["0DaB2xalsVs","2026.05.29 · 유튜브","들어봐! 유리의 숲 2 EP.01","최유리와 함께 · 첫 회 게스트 · 라이브 2곡","들어봐! 유리의 숲",[["Z8BJr3MEqXQ","외사랑 (with 최유리)"],["to3sjq-CAvA","생각을 멈추다 보면 (with 최유리)"]]],
    ["k-Ks61sJKEg","2026.05.28 · 유튜브","뮤직레시피 · 진영 X 원필","원필(DAY6)과 함께 · JYP 연습생 썰 · 보컬 팁 · 라이브","1theK Live",[["vhIczTpSM9E","열일곱 선공개 라이브"]]],
    ["SXM8N6Y37uQ","2026.05.24 · 유튜브","빠더너스 · 취준생 브이로그","‘데이트 중에 불쑥 찾아온 존잘남’ 편","빠더너스 BDNS"],
    ["eNLf5h-6MZc","2026.05.13 · 유튜브","권또또 · 또 볼 수 있을까?","‘꿈속의 남자’ 재회 편","권또또 KWONTTOTTO"],
    ["OajRrR1olz4","2026.03.10 · 유튜브","살롱드립 EP.130","김민주와 함께","TEO 테오"],
    ["CFhzhbz1ZZQ","2026.02.28 · 유튜브","유연석의 주말연석극 영업 28일차","김민주와 함께","유연석의 '주말연석극'"],
    ["6fQIhKGcebo","2025.12.10 · 유튜브","땡스버디클럽 EP.1","지수 · 도영 · 태하 · 조나단과 함께","TEO 테오"],
    ["9k171iKyTpw","2025.07.11 · 유튜브","디바마을 퀸가비 EP.46","또또의 예지몽 실현 편","가비 걸 GABEE GIRL"],
    ["Q_P1VA8aef0","2025.05.30 · 유튜브","할명수 EP.238","박보영 · 류경수와 함께","할명수"],
    ["YYI-fGoCGfI","2025.05.29 · 유튜브","정용화의 엘피룸 EP.08","이재인과 함께","정용화의 엘피룸 LP Room"],
    ["uYxrZYqVXVY","2025.05.26 · tvN DRAMA","로얄리뷰 · 미지의 서울","1-2화 편<br>박보영 · 류경수와 함께","tvN DRAMA",[["pM67VZezkis","3-4화 편 (2025.06.01)"]]],
    ["yXEahbDU4Tw","2025.05.23 · tvN DRAMA","티벤터뷰 · 미지의 서울","첫 방송 하루 전 · 박보영 · 류경수와 함께","tvN DRAMA"],
    ["zsWa_29bjpA","2025.03.18 · 유튜브","대박쇼 S3 EP26","노정의와 함께 · ‘마녀’ 홍보","DIVE Studios"],
    ["ENd-eMZUP3w","2025.02.20 · 유튜브","유인라디오 · 만날사람인나 EP.8","노정의와 함께 · ‘마녀’ 편","유인라디오"],
    ["!L9N4zQ0zDNM","2025.02.12 · 유튜브","나래식 EP.21","노정의와 함께 · 마녀 뒤풀이","나래식"],
    ["mzLqulK64tg","2021.07.13 · tvN DRAMA","티벤터뷰 · 악마판사","지성 · 김민정 · 박규영과 함께","tvN DRAMA"],
    ["aRVY5JvehLw","2020.04.03 · tvN DRAMA","티벤터뷰 · 화양연화","전소니와 함께","tvN DRAMA",[["f5kZRAezuis","2편 · 극강의 티키타카"]]],
    ["qZ0Bi28GIfM","2019.10.04 · V LIVE","배우What수다 · 부산국제영화제 특집","진영 단독 · 전체 영상 1시간 11분","PJY archive",[["https://vlivearchive.com/video/152993","V LIVE 보관 영상","url"]]],
    ["_7f5GWd8S-o","2018.03.24 · 유튜브","딩고 · 행복한 사진관","진영 단독 · 팬들의 고민 상담","딩고 스튜디오"],
    ["FRyCqqOv6Zw","2017.10.23 · 유튜브","딩고 · 꽃인턴","잭슨과 함께 · ‘사랑둥이 vs 잘생쁨’ · 쿠키 영상","딩고 스튜디오"],
    ["s24Qeea8FbE","2017.08.11 · 유튜브","딩고 팝핀 · 꽃인턴의 럭키박스","진영의 여행템","딩고 팝핀"],
    ["-eBrwXiTCa0","2017.04.11 · 유튜브","MOMO X · 존잘러","‘첫사랑 조작남’ 진영 편","MOMO X"]
  ],
  "라디오":[
    // 작품 홍보나 혼자 나온 라디오만 · GOT7, JJ Project 가수 활동 라디오는 추천 영상 "라디오"(data/recv.js)
    ["YFFEUFLoZ1U","2025.06.03 · MBC FM4U","정오의 희망곡 김신영입니다","‘하이파이브’ 이재인 · 안재홍 · 라미란 · 김희원과 함께 · 보이는 라디오 FULL","Mhz 므흐즈: MBC RADIO"],
    ["j0lDwaZMbE4","2022.12.05 · SBS 파워FM","두시탈출 컬투쇼","‘크리스마스 캐럴’ 허동원 · 김동휘와 함께 · 보이는 라디오 FULL","SBS Radio 에라오"],
    ["9nEXGY2WYgU","2022.09.16 · SBS 파워FM","박하선의 씨네타운","‘프린세스 아야’ 백아연과 함께 · 보이는 라디오 FULL","SBS Radio 에라오"],
    ["6YAbBmUdWGU","2022.09.05 · SBS 파워FM","최화정의 파워타임","‘프린세스 아야’ 백아연과 함께 · 보이는 라디오 FULL","SBS Radio 에라오"],
    ["GyagHpumm8o","2022.06.03 · SBS 파워FM","최화정의 파워타임","‘유미의 세포들 2’ 김고은과 함께 · 보이는 라디오 FULL","SBS Radio 에라오"],
    ["gxZXnkPf6hg","2022.04.07 · MBC FM4U","GOT7 영재의 친한친구","보이는 라디오 FULL","Mhz 므흐즈: MBC RADIO",[["_kOVVrl0pMc","OFF AIR · 레전드 텐션"],["wEtyNNvt9-0","토크 하이라이트","up","2026.10.13"]]],
    ["b2mQCo6a9J8","2022.03.31 · SBS 파워FM","김영철의 파워FM","‘야차’ 박해수와 함께 · 보이는 라디오 FULL","SBS Radio 에라오"]
  ],
  "오디오북":[
    ["QL8qIadJkqQ","2019.01.31 · V LIVE+","피노키오","카를로 콜로디 · 낭독","팬 업로드",[["PLVMnRyAVXv10NBJzqEz6KhJ03vwRo3sdt","","pl","link"]],[["QFT7nXT-QM0","소개","out"],["QL8qIadJkqQ","낭독","out"],["TvZchUENmgI","비하인드","out"],["BckdCLoP3PM","NG 모음","out"]]],
    ["pRmN-KyMwBk","2018.09 ~ 2019.04 · 유튜브","책 읽어주는 남자","npio 낭독 시리즈 · 7편 · 대표 영상은 〈나의 라임 오렌지 나무〉","npio",[["pRmN-KyMwBk,vVfMOKpui6E,PHDKrqMrxXE,ylyZ9tI0H9w,0Pk19bJX8rQ,9VHvImxqwLo,9yBWf7WAov0","","pl"]],[["pRmN-KyMwBk","나의 라임 오렌지 나무"],["vVfMOKpui6E","하쿠와 치히로"],["PHDKrqMrxXE","스물아홉 생일, 1년 후 죽기로 결심했다"],["ylyZ9tI0H9w","혼자 있는 시간의 힘"],["0Pk19bJX8rQ","인간실격"],["9VHvImxqwLo","온"],["9yBWf7WAov0","불로의 인형 · 구독자 3만 기념"]]],
    ["R2Gy_SmI3_U","2018.08.28 · V LIVE+","진영이 읽어주는 어린왕자","앙투안 드 생텍쥐페리 · 소개 · 낭독 9편","팬 업로드",[["PLVMnRyAVXv10RTyOEPd_rfyCwovKFb0TM","","pl","link"],["https://vlivearchive.com/video/87192","오디오북 창작자 인터뷰 · V LIVE","url"]],[["R2Gy_SmI3_U","소개","out"],["B8Wa8ASiswg","낭독 1장","out"],["2SpKKEztkyI","낭독 5장","out"],["BG7IrWPV0FU","낭독 7장","out"],["QQ1kP26QUIs","낭독 10장","out"],["ULrEQHnEn54","낭독 14장","out"],["OqMcz-ow1Cs","낭독 17장","out"],["WscMujs0Mvg","낭독 21장","out"],["-ofCvJpqVuI","낭독 24장","out"],["6k5xaEo1pVQ","낭독 27장","out"],["kmAfRNpoGEY","녹음 비하인드","out"]]]
  ],
  "광고 · 홍보":[
    // 공식 영상이나 인스타그램이 아직 없는 광고는 "web:사진이름|기사 주소" (사진이 없으면 사진이름을 비움) · 아우디는 공식 영상이 올라오면 바꾸기
    ["web:|https://www.fnnews.com/news/202612100852590044","2026.12","아우디 코리아","브랜드 홍보대사","홍보대사 발탁 기사 · 파이낸셜뉴스"],
    ["5cd21Hk-EK8","2026.12","매일두유 고단백","매일 쌓는 단백의 내공 · 광고 영상 FULL (12.31)","매일유업 공식",[["DhmK4NeCTHv","광고 영상 FULL (12.31)","ig"],["4L52gglChZA","광고 영상 15초 (12.31)"],["DhrQP14D9QL","촬영 비하인드 · BH (2027.01.02)","ig"],["https://blog.naver.com/bhent/224536419183","촬영 비하인드 · BH 블로그","url"],["mAZokIqrw8Q","포토 메이킹 필름 (12.21)"],["DhNSIxsCaDZ","포토 메이킹 필름 (12.21)","ig"],["4bn_R2c_AVw","“우리, 매일 볼까?” (12.09)"],["Dguh0tjz9hF","“우리, 매일 볼까?” (12.09)","ig"],["DgY5-9-mhfh","모델 공개 (11.30)","ig"],["DgWgf8Ai8Ek","GUESS WHO? 실루엣 (11.29)","ig"],["https://www.mt.co.kr/living/2026/12/01/2026120109293399302","모델 발탁 기사","url"]]],
    ["web:lindberg-202611|https://www.cosmopolitan.co.kr/article/1912571","2026.11","린드버그 LINDBERG","코스모폴리탄 11월호 커버 협업 화보","COSMOPOLITAN",[["https://www.cosmopolitan.co.kr/article/1911501","커버 기사 · COSMOPOLITAN","url"],["Dep7EnMv-oV","무빙 커버 (10.19)","ig"],["De8X8QElNgU","촬영 비하인드 (10.26)","ig"]]],
    ["zPsW4UHFp_M","2026.07","디오프러스 DEOPROCE","브랜드 영상 Full ver.","DEOPROCE 공식",[["DhkUUW7Nlxp","연말 인사 영상 (12.30)","ig"],["Dg9xksfBOB_","핑크 홀리데이 크리스마스 화보 (12.15)","ig"],["DbGFILJvmxG","진영 인사 영상 (07.22)","ig"],["Da2EJowvgvg","서울 옥외광고 (07.16)","ig"],["DaW2VlXv5Ui","브랜드 영상 (07.04)","ig"],["DaNCtB7PzqE","모델 공개 (06.30)","ig"],["DZfDtBQvreY","GUESS WHO? 티저 (06.12)","ig"],["https://blog.naver.com/bhent/224339240816","촬영 비하인드 · BH 블로그","url"]]],
    ["d8Dq7tNTsTQ","2026.06","네이버페이 Npay 마카오 편","진영이 알려주는 마카오 즐기는 방법 · WALK, EAT, TAP (쇼츠)","네이버페이 Npay 공식",[["eYseT5gKX1M","여행코스 대공개"],["DZ9MKOGC7nW","여행코스 대공개 (06.24)","ig"],["-IS2VthmVPs","애프터눈 티 · QR 결제"],["DZ6ZoqLCVJt","애프터눈 티 · QR 결제 (06.23)","ig"],["DZwb8SKvuXl","화보 촬영 비하인드 · BH (06.19)","ig"]]],
    ["uTY5tnLydKI","2026.04","템퍼 TEMPUR","TEMPUR X 진영 · 빛과 그림자가 뒤섞인 도시의 밤, 진정한 휴식","템퍼 공식",[["DXeF_JSkchx","광고 영상 (04.23)","ig"],["DXeFYChFLBu","화보 (04.23)","ig"],["DXgjWFUFOpw","화보 (04.24)","ig"],["DXeFXzDT62E","화보 비하인드 · BH (04.23)","ig"],["https://www.vogue.co.kr/2026/04/21/slow-burn-midnight/","화보 기사 · VOGUE","url"],["https://blog.naver.com/bhent/224270794015","VOGUE X TEMPUR 비하인드 · BH 블로그","url"]]],
    ["7drd9Ofl160","2025.10","덴티스테 미니무비 'Happy New Breath'","주연","덴티스테코리아 공식",[["PLWJwon-3xdKO1CAaIKKQ4jzGrZUIur1k4","","pl"],["DP0Ied9Ekrl","미니무비 1부 (10.15)","ig"],["DP0GZKAkhuk","미니무비 2부 (10.15)","ig"],["DP0GkVjEll3","미니무비 3부 (10.15)","ig"],["DWf6ysvlr0U","티저"],["DPu8mYhkjYJ","티저 (10.13)","ig"],["DPnPLMmErTt","모델 공개 (10.10)","ig"],["7y7jDDV0GqE","촬영 비하인드 · BH"],["DP55DTTj4DA","촬영 비하인드 영상 · BH (10.17)","ig"],["DQWNtvrj5wJ","촬영 비하인드 사진 · BH (10.28)","ig"],["https://blog.naver.com/bhent/224055508816","촬영 비하인드 · BH 블로그","url"],["DRCHcHvEpJp","밋앤그릿 현장 스케치 1 (11.14)","ig"],["DRCHs86Eop6","밋앤그릿 현장 스케치 2 (11.14)","ig"],["DW0x6GITFaf","진영 모닝콜 (2026.04.07)","ig"],["https://www.youtube.com/watch?v=M-f3NxgAfSc","밋앤그릿 · 2025.10.31 · 팬 업로드","url"]]],
    ["ig:DJ-7zVNPCKe","2025.05","몰튼 브라운","W KOREA 뷰티 디지털 커버","W KOREA 공식",[["DJ_F__LvxRl","화보 (05.23)","ig"],["https://www.wkorea.com/2025/05/23/%eb%b0%b0%ec%9a%b0-%eb%b0%95%ec%a7%84%ec%98%81%ea%b3%bc-%eb%aa%b0%ed%8a%bc-%eb%b8%8c%eb%9d%bc%ec%9a%b4%ec%9d%98-%ec%96%b4%eb%8a%90-%ec%97%ac%eb%a6%84%eb%82%a0/","화보 기사 · W KOREA","url"],["DKMQ5V_vzT9","화보 영상 (05.28)","ig"],["Ldn5pVbbepM","화보 촬영 인터뷰 (05.29)"],["w59GTJACqjs","화보 비하인드 · BH"],["DK52XPXPZ5f","화보 비하인드 · BH","ig"]]],
    ["OKymGACmuzU","2022.10","나르시소 로드리게즈","진영이 추천하는 향수 · 하퍼스 바자 제작비 지원 영상","Harper's BAZAAR Korea 공식",[["CjHWNDxj9HN","화보 (09.30)","ig"],["CjXAYY7umBS","화보 영상 (10.06)","ig"]]],
    ["web:mediheal-202210|https://www.marieclairekorea.com/beauty/2022/09/mediheal_jinyoung/","2022.10","메디힐","마리끌레르 10월호 뷰티 화보","마리끌레르"],
    ["4KRgB-hsFOc","2022","클레이시티 KlayCity","REBUILD THE WORLD · 박해수, 전종서와 함께 · 대표 영상은 EP.3","원더랩 (광고 대행사)",[["qJIlYOBe6XA","EP.1 Return to Earth"],["gqb4IIpBRNs","EP.2 Land of Opportunity"]]],
    ["-et5T6tjdqA","2021.09","컨셉코리아 뉴욕 2022 S/S · 노앙(NOHANT) 패션 필름","연출 구교환 × 이옥섭 [2x9HD] · 백성철과 함께","[2x9HD] 구교환 × 이옥섭",[["kVE4bx6ECX8","3개 브랜드 통합본 · KOCCA"],["l1GjxSSyVSk","티저"]]],
    ["pMjscNVj4p0","2021.09","MMCA 현대차 시리즈 2021 · 「미지에서 온 소식: 자유의 마을」","문경원 & 전준호 2채널 영상 작품 screen B 주연 · 박정민과 함께 · 국립현대미술관 서울 전시 (2021.09.03~2022.02.20)","팬 업로드",[["Ss1aqrT3pbo","전시 홍보영상 · MMCA"],["34362raOhSI","아카이브 필름 · MMCA (2022.02.11)"]]],
    ["ig:B8DI9qeHLum","2020.02","톰 포드 뷰티","향수 〈로즈 프릭〉 뷰티 필름","W KOREA 공식",[["B8EPoV6BSes","진영","ig"],["https://www.wkorea.com/2020/02/26/%EC%A7%84%EC%98%81%EC%9D%98-pink-fatal/","촬영 현장 · W KOREA (02.26)","url"],["B_B-y98HL4w","뷰티 필름 · VOGUE (04.16)","ig"],["CHyw0wVDovd","센슈얼 홀리데이 · ELLE (11.20)","ig"],["CISZnL1DL_C","센슈얼 홀리데이 · ELLE (12.02)","ig"]]],
    ["StrZ-IZ4T04","2019.01","알리타: 배틀 엔젤","영화 소개 내레이션 · 진영이 들려주는 알리타 이야기","20th Century Studios Korea 공식"],
    ["KnKFPmSMcDg","2015.06","SK텔레콤 〈이상하자〉","메이킹 필름 · ‘갓세븐’ 주니어의 이런 느낌 처음이야","SK telecom 공식",[["p03vCt71Gtw","제15화 본편 (06.17)"],["Zx0TRL9XBD4","배우 인터뷰 · 주니어 편"]]]
  ],
  // 브랜드 행사: 브랜드 팝업·스토어 오픈·셀럽 초청 행사 영상 (인스타·BH 비하인드·언론 영상) — 형식은 위 카드와 같음
  "브랜드 행사":[
    ["CHIfYj8KuV0", "2026.11.20", "티파니앤코 홀리데이 카페 오픈", "포토월 · 롯데백화점 에비뉴엘 월드타워점", "티브이데일리"],
    ["cp-US5FsVqE", "2026.02.26", "에스티 로더 더블웨어 런칭 포토콜", "신세계백화점 강남점", "티브이데일리", [["TSoiysU9W74", "디스패치"], ["NKbWlWbyx4M", "풀영상 · 생생스타"], ["_B76BhS4eMc", "글로벌 전체 영상 · 티브이데일리"], ["DVTh1FyAbRH", "진영", "ig"], ["DVam-Cmk_Fp", "에스티 로더 코리아", "ig"]]],
    ["lN4-dczHRvU", "2025.12.04", "브루넬로 쿠치넬리 다큐 영화 월드 프리미어", "이탈리아 로마 · 치네치타 스튜디오", "로마 비하인드 브이로그 · BH", [["DR2gfRxE5Om", "마리끌레르", "ig"], ["DR3vZlhEb8Z", "엘르", "ig"], ["DR_yIYEANeu", "아레나", "ig"], ["DR_5MB-D4DY", "에스콰이어", "ig"], ["DR_hL0CgRlI", "진영", "ig"], ["Nz7WeIuQYc0", "로마 출국 · 더팩트"], ["https://www.vogue.co.kr/?p=729316", "기사 · 보그", "url"], ["https://www.gqkorea.co.kr/?p=353016", "기사 · GQ", "url"]]],
    ["56Ckgg56XB0", "2025.10.23", "브루넬로 쿠치넬리 서울 플래그십 스토어 오픈 포토콜", "서울 장충동", "MTN STAR", [["xbrX4nmcVno", "디스패치"], ["yP926n-yJ6Y", "현장 인터뷰 · 얼루어"]]],
    ["qkW8NUkl1b8", "2025.06.17", "브루넬로 쿠치넬리 2026 봄·여름 남성 컬렉션 디너", "이탈리아 피렌체 · 빌라 바르디니", "피렌체 화보 출장 브이로그 · BH", [["DLBpLt2vtRw", "GQ 홍콩 인터뷰", "ig"], ["DLA0vW9gFJm", "엘르맨 홍콩", "ig"], ["DLA2D9bTn5E", "태틀러 홍콩", "ig"], ["DLB1qVtoke5", "데일리패션뉴스 1", "ig"], ["DLBz-UkItLo", "데일리패션뉴스 2", "ig"], ["DLCxbr4SwhW", "GQ 코리아", "ig"], ["DLCedgSzFA3", "진영", "ig"], ["uZWwdRD4Jvc", "피렌체 출국 · RNX tv"], ["https://www.xportsnews.com/article/2016635", "행사 기사 · 엑스포츠뉴스", "url"]]],
    ["ig:DK4NytpzxEa", "2025.06.13", "키스 서울(Kith Seoul) 오픈 1주년 파티", "2025.06.13~14 · 서울", "진영", [["DK4NkMIzaYU", "진영 2", "ig"], ["DK1dRGtuaFQ", "하입비스트 코리아 릴스", "ig"], ["DK1eXoYJP5h", "에이치위크 매거진 릴스", "ig"], ["DK1bPt9JrTA", "핀페이지 릴스", "ig"], ["DK6IXeiTiKm", "엠엠엠 매거진 릴스", "ig"]]],
    ["klANkYTtECQ", "2023.04.13", "조니워커 블루 노마드 시티 서울 에디션 팝업스토어 포토콜", "롯데월드몰", "뉴스인스타", [["1rXTNZmvB1M", "톱스타뉴스 TOP영상"], ["Cq9l-j_Ar3-", "Y매거진", "ig"], ["CrAdOznp5pf", "코스모폴리탄 코리아", "ig"], ["CrAdRLtuR06", "하퍼스 바자 코리아", "ig"], ["CrCnESkpdWi", "아이즈매거진 릴스", "ig"]]],
    ["vaWibrBMiFQ", "2022.10.28", "제17회 W 코리아 유방암 인식 향상 캠페인 Love Your W", "자선 행사 레드카펫 포토월", "뉴스엔 TV", [["fX8aAfP5qDY", "W 코리아 공식 비하인드"]]]
  ]
};

const etc = {
  // 드라마는 썸네일 목록: [방영일(특별출연은 출연한 날), 제목, 역할, 사진(유튜브 영상 id 또는 주소, 없으면 제목이 들어간 빈자리), 사진 가로 위치, 버튼들]
  "드라마":[
    ["2028","해시의 신루","이휘겸 (주연 · tvN 판타지 로맨스 사극 · 2028년 상반기 방영 목표)","","",`${EL('https://www.wikitree.co.kr/articles/1183745','첫 사극 주연 기사')}`],
    ["2024.03.15 공개","닭강정","유태영 (특별출연)","XuHEvgEYvDA","100%",`${EV('XuHEvgEYvDA','닭강정','비하인드 스틸')}${IG('C4ffSJCrjTI','스틸컷 · 박진영')}`],
    ["2022.11.18 출연","재벌집 막내아들","신경민 (특별출연)","_wNR_btSkcE","15%",`${EV('_wNR_btSkcE','재벌집 막내아들','1회 클립')}${EV('ae8FuIzChHs','재벌집 막내아들','송중기X박진영 케미 모음')}${EV('XRvHqkdeLoY','재벌집 막내아들','튀르키예 페이스캠 · BH')}${IG('ClIMNtsjE1z','튀르키예 페이스캠 · BH')}`],
    ["2019.11.10 출연","날 녹여주오","장우신 (특별출연)","vaCXBUwn07Y","88%",`${EV('vaCXBUwn07Y','날 녹여주오','EP.14 클립')}${IG('B4r7NsdFIDu','특별출연 사진 · JYP')}`],
    ["2017.09.11 ~ 09.29","마술학교","이나라 (JTBC 웹드라마 · 주연)","MU1Gg4c1uko","75%",`${EV('MU1Gg4c1uko','마술학교','메이킹 · JTBC')}${EV('6TKyw6Gj6x0','마술학교','키스신 클립')}${IG('BZaTDwcDrYT','나라 스틸컷 · JYP')}${IG('BY--CrXD_4W','스틸컷 · JYP')}${IG('BYpN8_ujpKl','첫 스틸컷 · JYP')}`],
    ["2016.11.16 ~ 2017.01.25","푸른 바다의 전설","아역 허준재 / 김담령","DEXoK22olv8","70%",`${EV('DEXoK22olv8','푸른 바다의 전설','EP.3 김담령 · 팬 업로드')}${EV('Q81eSnp2y_w','푸른 바다의 전설','출연 장면 · 팬 업로드')}`],
    ["2015.01.27 ~ 03.05","드림나이트","주니어 (본인 역 · 웹드라마)","AON0lLOQsmY","85%",`${EV('AON0lLOQsmY','드림나이트','출연 장면 모음 · 팬 업로드')}`],
    ["2013.04.03 ~ 06.06","남자가 사랑할 때","똘이","UwR-mXD_06Q","20%",`${EV('UwR-mXD_06Q','남자가 사랑할 때','메이킹')}`],
    ["2012.01.30 ~ 03.20","드림하이 2","정의봉 (데뷔작)","xonUt0oTbos","42%",`${EV('xonUt0oTbos','드림하이 2','클립 · 웨이브')}${EV('cQCIbDx5Iyg','드림하이 2','B급 인생 · OST 뮤직비디오')}`]
  ],
  "방송 예능, MC":["2023 <span>건군 75주년·한미동맹 70주년 기념음악회</span> MC (09.22)",`2017 <span>너의 목소리가 보여 4</span> 4회 선공개 · 립싱크 (03.23) ${EV('uuBOhinEEQQ','너의 목소리가 보여 4','4회 선공개 · Mnet TV')}`]
};
