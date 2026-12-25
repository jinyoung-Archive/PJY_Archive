// 박진영 아카이브 데이터 — 추천 영상
// index.html 이 <script src="data/recv.js"> 로 불러옵니다. 형식이 틀리면 이 섹션이 안 보이니 수정 후 꼭 검사하기.

// GOT7 자료는 원래 디스코그래피 GOT7 쪽에만 넣지만, 이 섹션의 "GOT7 콘텐츠" 탭은 사용자 요청으로 둔 예외 (2026.12.10)
// 팬계정: [유튜브 핸들, 채널 이름] — 카드·영상 목록·소개 문구 없이 채널 링크만 (사용자 요청 2026.12.20)
// GOT7 콘텐츠: [영상ID, 연도(유튜브 공개), 원제목, 메모, 출처] — 제목은 원문 그대로
// ★ 새 항목을 넣으면 EN_UI 의 "추천 영상" 묶음에도 영문을 같이 추가
const recv = {
  "GOT7 콘텐츠":[
    // [썸네일 영상ID, 연도, 제목, 메모, 출처, 버튼[[ID, 이름, "pl"(재생목록일 때 — 연속재생 팝업 + 재생목록 ↗ 글자 링크. ID 여러 개를 쉼표로 적으면 연속재생만, 넷째 칸에 재생목록 ID를 적으면 둘 다)]], 회차 목록[[영상ID, 이름, "out"(외부 재생이 막힌 영상 — 새 창 ↗)]]]
    ["p6b945Gm18c", "2022.05.23", "Come and get it, GOT7 (네이버 NOW)", "NANANA 완전체 컴백 라이브쇼 · 네이버 NOW 종료로 원본은 볼 수 없음", "네이버 NOW. 공식", [["p6b945Gm18c", "공식 하이라이트"], ["H3hou0wUNk0", "풀버전 1시간 57분 · 영어 자막 · 팬 업로드"]]],
    ["Aof2m8I3tYo", "2019", "GOT7의 레알타이 (XtvN)", "태국 여행 리얼리티 · 전 13회 · 태국어 자막", "True CJ Creations 공식", [["PLHBtqsLmd4WnGtQEMvNn3xA6h55bhr6NE", "", "pl"]],
      [["Aof2m8I3tYo", "EP.1"], ["amBUXMeHrUk", "EP.2"], ["jV853cYin9s", "EP.3"], ["be-eqCBpvh0", "EP.4"], ["n1xQsFOhDAk", "EP.5"], ["B5PcdPniPOc", "EP.6"], ["572PLlAdLMo", "EP.7"], ["lQjYJNTiXiA", "EP.8"], ["coTYxdRgYys", "EP.9"], ["qhiJWRoHN9A", "EP.10"], ["Qrbn1hU7n5E", "EP.11"], ["lE1z7Nljg9w", "EP.12"], ["sLSHc8qBL1A", "EP.13"]]],
    ["f50ZQWCPIUA", "2016", "GOT2DAY 첫 시즌 · 진영 출연편", "유튜브로 공개된 시즌 · Junior = 진영의 예전 활동명 · 2016년 가을 시즌부터는 V LIVE 탭", "GOT7 공식", [["f50ZQWCPIUA,5N9olzeSK5U,DfokmQHM3x0,cumDlyqt44w,JZBI0Hte9Zo,cIX0VcPvMmM", "", "pl"]],
      [["f50ZQWCPIUA", "#04 Junior + BamBam"], ["5N9olzeSK5U", "#07 Mark + Junior"], ["DfokmQHM3x0", "#11 Jackson + Junior"], ["cumDlyqt44w", "#14 Junior + Yugyeom"], ["JZBI0Hte9Zo", "#16 Junior + Youngjae"], ["cIX0VcPvMmM", "#21 JB + Junior"]]],
    ["_K1k5zksXAk", "2017 · 2025", "딩고뮤직 GOT7 편", "킬링보이스 · 라이브 · 인터뷰 · 댄스 8편", "딩고 뮤직 공식", [["_K1k5zksXAk,Kp7a6ULhO9M,ybvvQQf4k4c,QwqVmOyzdu0,z28aGhFRkHE,Z6lexD8jYEU,jIppyItRsZ4,4Mqg4pVdw6Q", "", "pl"]],
      [["_K1k5zksXAk", "2025 · 킬링보이스"], ["Kp7a6ULhO9M", "2020 · AURA 촬영현장 비하인드"], ["ybvvQQf4k4c", "2020 · AURA 블라인드 안무"], ["QwqVmOyzdu0", "2018 · Lullaby 잭팟라이브"], ["z28aGhFRkHE", "2018 · 100초 댄스"], ["Z6lexD8jYEU", "2017 · YOU ARE 밴라이브"], ["jIppyItRsZ4", "2017 · 채팅 인터뷰"], ["4Mqg4pVdw6Q", "2017 · Never Ever 쿠킹라이브"]]],
    ["tr1JfdQmErs", "2014 ~ 2025", "엠카운트다운 진영 직캠 모음", "M2 MPD직캠·입덕직캠 34편 · Mnet TV 1편 · 데뷔 초 Jr.(주니어) 표기 8편 포함", "M2 공식", [["PLXjCAYGCnkyo", "", "pl"]],
      [["tr1JfdQmErs", "PYTHON · 250123 · MPD직캠"], ["mEtVCIvOaD0", "PYTHON · 250123 · 입덕직캠"], ["w6TxjAB4eik", "NOT BY THE MOON · 200430 · MPD직캠"], ["2PttCA2iZM4", "NOT BY THE MOON · 200423 · 입덕직캠"], ["vCb7RcJyPgA", "NOT BY THE MOON · 200423 · MPD직캠"], ["f2zgPqPRdEw", "AURA · 200423 · MPD직캠"], ["4vxL2au0Z-0", "Thursday · 191107 · 입덕직캠"], ["y8d32X6w-Cs", "니가 부르는 나의 이름 · 191107 · 입덕직캠"], ["hEcNAAbX2OE", "Crash & Burn · 191107 · MPD직캠"], ["uf_qV74hyHo", "Thursday · 191107 · MPD직캠"], ["r4FMkREURqA", "니가 부르는 나의 이름 · 191107 · MPD직캠"], ["YXOMZ9KRgmA", "ECLIPSE · 190523 · 입덕직캠"], ["CdMWg2Nb9gc", "ECLIPSE · 190523 · MPD직캠"], ["iM4ifPdTfWg", "Lullaby · 180920 · MPD직캠"], ["npqKU_W62ak", "I Am Me · 컴백쇼 · 180917 · MPD직캠"], ["p_sA9oFFivs", "Lullaby · 컴백쇼 · 180917 · MPD직캠"], ["FY7-o7SExjo", "Look · 180322 · MPD직캠"], ["iOdmz832oS4", "Look · 180315 · MPD직캠"], ["mnOlhMy3cvo", "You Are · 171019 · MPD직캠"], ["AjK8QqqD5v4", "내일, 오늘 · JJ Project · 170810 · MPD직캠"], ["LzU1MVih7mo", "내일, 오늘 · JJ Project · 170803 · MPD직캠"], ["9mBqhS63BNs", "Never Ever · 170323 · MPD직캠"], ["w8cRHxNHPZ0", "Q · 170316 · MPD직캠"], ["7REjtjU0NB0", "Never Ever · 170316 · MPD직캠"], ["clPGmim4cps", "하드캐리 · 161027 · MPD직캠"], ["F_eB7pZSjwY", "하드캐리 · 160929 · MPD직캠"], ["bZ3XISKI-sY", "This Love · 160428 · MPD직캠"], ["YdLvvQH8XJg", "Fly · 160331 · MPD직캠"], ["-GyKc034kys", "Fly · 160324 · MPD직캠"], ["r7brM5I4mEE", "니가 하면 · 151008 · MPD직캠"], ["i1n12HDcw-g", "딱 좋아 · 150730 · MPD직캠"], ["FyRYk6Df6cw", "딱 좋아 · 150716 · 직캠중독"], ["gEItp2zI08g", "하지하지마 · 150423 · MPD직캠"], ["PcocZdji5_s", "하지하지마 · 141120 · MPD직캠"], ["HlA5ScCn_rI", "A · 140703 · MPD직캠"]]],
    ["Hc32dnLLV6A", "2020", "GOT7 진영 킬링파트 모아보기", "킬포장인 · Bounce부터 MBC 무대 속 진영 파트 모음 · 약 25분 · 아래는 MBC 직캠, JJ Project 무대, 라디오", "MBCkpop", [["tgKXrgTRpJw,WhQsRUBq-cE,BjGtKLockPQ,vBeD56OJVOE,WC8DBre-WmU,GUNFnZXvESI,f8Yed9VLiIg,9EWXBagOvaM,WJrkU2WvDd4,5zR1S_Tpe3A,FA3Y8HCki8c,sVJoevWwvXs,hQ9IxKRvJX0,SIRNJQ1ukKQ,2_XRFrKXTnc,P86Uqg3UwXM,EpYumXCSAtU,xgj185j4jiw,CKlNKByi1I8,46uaxF5lgSk,-cq4ZPeGS70,MaIpNKD_7n0,LP717jWvx5s,RpY7W-kD8Ts,MzpEw8sr68M,uTEEif9uRCY,h-zR8IsJ_c4,Ak4pGBFLhfw,W7w9-eKBynU,GLd5H-f8vjk,HHy01j73chk,aem9Xwg0qxs,YVKLygHt-LU", "", "pl"]],
      [["tgKXrgTRpJw", "PYTHON · 250125"], ["WhQsRUBq-cE", "LAST PIECE · 201205"], ["BjGtKLockPQ", "NOT BY THE MOON · 200502"], ["vBeD56OJVOE", "NOT BY THE MOON · 200425"], ["WC8DBre-WmU", "POISON · 200425"], ["GUNFnZXvESI", "안 보여 (Come On) · 191231 · 가요대제전"], ["f8Yed9VLiIg", "Thursday · 191123"], ["9EWXBagOvaM", "니가 부르는 나의 이름 · 191116"], ["WJrkU2WvDd4", "니가 부르는 나의 이름 · 191109"], ["5zR1S_Tpe3A", "ECLIPSE · 190601"], ["FA3Y8HCki8c", "MIRACLE · 181208"], ["sVJoevWwvXs", "Lullaby · 181006 · 4K"], ["hQ9IxKRvJX0", "Lullaby · 180929 · 4K"], ["SIRNJQ1ukKQ", "Lullaby · 180922 · 4K"], ["2_XRFrKXTnc", "Lullaby · 180922"], ["P86Uqg3UwXM", "Look · 180331"], ["EpYumXCSAtU", "Look · 180317"], ["xgj185j4jiw", "내일, 오늘 · 170812"], ["CKlNKByi1I8", "내일, 오늘 · 170805"], ["46uaxF5lgSk", "NEVER EVER · 170325"], ["-cq4ZPeGS70", "하드캐리 · 161015"], ["MaIpNKD_7n0", "내일, 오늘 · 170826 · JJ Project 무대"], ["LP717jWvx5s", "내일, 오늘 · 170812 · JJ Project 무대"], ["RpY7W-kD8Ts", "내일, 오늘 · 170805 · JJ Project 무대"], ["MzpEw8sr68M", "Bounce · 2012 · 교차편집"], ["uTEEif9uRCY", "Bounce · 120707 · JJ Project 무대"], ["h-zR8IsJ_c4", "Bounce · 120630 · JJ Project 무대"], ["Ak4pGBFLhfw", "Bounce · 120616 · JJ Project 무대"], ["W7w9-eKBynU", "Bounce · 120609 · JJ Project 무대"], ["GLd5H-f8vjk", "Bounce · 120526 · JJ Project 무대"], ["HHy01j73chk", "써니의 FM데이트 · 141114 · 라디오"], ["aem9Xwg0qxs", "신동의 심심타파 · 140705 · 라디오 · 영재와 함께"], ["YVKLygHt-LU", "윤하의 별이 빛나는 밤에 · 140205 · 라디오 · 내 여자라니까 한 소절"]]],
    ["F5zsdYPV3tk", "2012 ~ 2025", "인기가요 · 가요대전 진영 영상 모음", "SBS 직캠·페이스캠 · JJ Project 무대 · 인기가요 MC 스페셜 무대", "SBSKPOP 공식", [["F5zsdYPV3tk,jhZZURjxGSI,rlGABQVi_OA,kPljdrQQOXs,XvBG-qZNCB0,f3-gj6uzQmg,SybkL92_jIs,Xx6DYDffwDU,_otAZ68GdqU,L7elrqUWM4M,ZPy_a4Y5x5A,plnewvd1eXg,eKzZLLZGV5I,97rLt2U2SXY,g9jNqtuzoDE,16wiPmRVdbw,SPziskcKtDA,IViHIEO9zfA,eNkF-KU4SpI,WXcMaBOITfc,ch3Jxvdlwv0,wXXRKn5jpNo,KcVqhWzjHZw,9qo2WCFSHqk,fWYOOVJ52zg", "", "pl"]],
      [["F5zsdYPV3tk", "PYTHON · 250126 · 페이스캠"], ["jhZZURjxGSI", "PYTHON · 250126"], ["rlGABQVi_OA", "POISON + Breath · 201225 · 가요대전"], ["kPljdrQQOXs", "POISON + Breath · 201225 · 가요대전 · 페이스캠"], ["XvBG-qZNCB0", "딱 좋아 · 201225 · 가요대전"], ["f3-gj6uzQmg", "딱 좋아 · 201225 · 가요대전 · 페이스캠"], ["SybkL92_jIs", "LAST PIECE · 201206"], ["Xx6DYDffwDU", "LAST PIECE · 201206 · 페이스캠"], ["_otAZ68GdqU", "NOT BY THE MOON · 200503"], ["L7elrqUWM4M", "NOT BY THE MOON · 200426"], ["ZPy_a4Y5x5A", "NOT BY THE MOON · 200426 · 페이스캠"], ["plnewvd1eXg", "POISON · 200426 · 페이스캠"], ["eKzZLLZGV5I", "ECLIPSE · 191225 · 가요대전"], ["97rLt2U2SXY", "Thursday · 191124 · 페이스캠"], ["g9jNqtuzoDE", "니가 부르는 나의 이름 · 191117 · 페이스캠"], ["16wiPmRVdbw", "니가 부르는 나의 이름 · 191110"], ["SPziskcKtDA", "니가 부르는 나의 이름 · 191110 · 페이스캠"], ["IViHIEO9zfA", "Crash & Burn · 191110"], ["eNkF-KU4SpI", "ECLIPSE · 190602"], ["WXcMaBOITfc", "ECLIPSE · 190526"], ["ch3Jxvdlwv0", "ECLIPSE · 190526 · 페이스캠"], ["wXXRKn5jpNo", "내일, 오늘 · 171001 · JJ Project 무대"], ["KcVqhWzjHZw", "내일, 오늘 · 170827 · JJ Project 무대"], ["9qo2WCFSHqk", "내일, 오늘 · 170806 · JJ Project 무대"], ["-FxlBW9ODRw", "겨울아이 · 170219 · MC 스페셜 무대", "out"], ["fWYOOVJ52zg", "MC 스페셜 무대 · 170205 · 지수, 도영과 함께"], ["pXxw1IByfi0", "Bounce · 120701 · JJ Project 무대", "out"], ["H9Vf-Ym-9-M", "Bounce · 120624 · JJ Project 무대", "out"], ["FT7x6nAXGK8", "Bounce · 120617 · JJ Project 무대", "out"], ["hQ9ufHrRMDk", "Bounce · 120610 · JJ Project 무대", "out"], ["WrYg5hrQoIg", "Bounce · 120603 · JJ Project 무대", "out"], ["vnUHOyqOejI", "Bounce · 120527 · JJ Project 무대", "out"]]],
    ["VALRRvQ8gDc", "2014 ~ 2025", "뮤직뱅크 · 가요대축제 진영 영상 모음", "진영 무대모음 ZIP · 약 6분 · 아래는 KBS 직캠, JJ Project 무대, 가요대축제 MC", "KBS Kpop", [["rdt9UnsYQ98,4RCFrn3ryPI,38ZsL_rRX9U,blWPe_yF_AY,9Chcd0FVU1E,INfBdE1QOKg,d_-qSnfEajI,3HPE9gMgIG0,zSDPSf7IKZk,1qP6Qu_mqhw,KVizJPAZDfY,ykhdQS8rV7Y,wwAlXrOarvc,90CwRFS_DVM,5abe2zOJDSo,zU1jnKDxBWk,LP-haNi3IzU,TC7YrpC3IsI,b6mVKJJjN7E,OhqjLjDy4lI,aBcpvxNcvG0,ady0ZNsMXNs,FYwNee3fgvY,2bH7_dMuBWc", "", "pl"]],
      [["rdt9UnsYQ98", "진영 파트 모음.zip · 2014 ~ 2019 · KBS창원"], ["4RCFrn3ryPI", "생라이브 모음 · 쇼츠 · KBS창원"], ["38ZsL_rRX9U", "PYTHON · 250124"], ["blWPe_yF_AY", "PYTHON · 250124 · 얼빡직캠"], ["9Chcd0FVU1E", "OUT + LAST PIECE · 201218 · 가요대축제"], ["INfBdE1QOKg", "LAST PIECE · 201204"], ["d_-qSnfEajI", "Breath (넌 날 숨 쉬게 해) · 201204"], ["3HPE9gMgIG0", "NOT BY THE MOON · 200501"], ["zSDPSf7IKZk", "NOT BY THE MOON · 200424"], ["1qP6Qu_mqhw", "POISON · 200424"], ["KVizJPAZDfY", "하지하지마 + 니가 부르는 나의 이름 · 191227 · 가요대축제"], ["ykhdQS8rV7Y", "MC 오프닝 · 191227 · 가요대축제"], ["wwAlXrOarvc", "MC 무대 소개 · 191227 · 가요대축제"], ["90CwRFS_DVM", "유겸에게 “수고했어” · 191227 · 가요대축제"], ["5abe2zOJDSo", "엔딩 요정 · 191227 · 가요대축제"], ["zU1jnKDxBWk", "Thursday · 191122"], ["LP-haNi3IzU", "니가 부르는 나의 이름 · 191115"], ["TC7YrpC3IsI", "니가 부르는 나의 이름 · 191108"], ["b6mVKJJjN7E", "ECLIPSE · 190524"], ["OhqjLjDy4lI", "MIRACLE · 181207"], ["aBcpvxNcvG0", "Lullaby · 180928"], ["ady0ZNsMXNs", "Lullaby · 180921"], ["FYwNee3fgvY", "내일, 오늘 · 170825 · JJ Project 무대"], ["2bH7_dMuBWc", "내일, 오늘 · 170804 · JJ Project 무대"]]],
    ["FsfUDCK8TDQ", "2020.05.14", "GOT7 MONOGRAPH 〈DYE〉 EP.04", "앨범 모노그래프 · 3분 31초부터 영화 〈작은 아씨들〉 이야기", "GOT7 공식"],
    ["t2l33wwB7bU", "2020.05.01", "부장이 잠든 후에 · GOT7 편", "엄마가 잠든 후에 시리즈 · 치명적 벌칙쇼 · 영어 자막", "피키캐스트 공식"],
    ["kdXf-dH1LL4", "2018.12", "떰즈 · GOT7 편", "진영과 유겸이 함께한 크리스마스 콘셉트 웹 예능 · 6편", "떰즈 (현 트리플 뷰) 공식", [["VMe3D6Tsh7w,gV_DfqMdSD4,kdXf-dH1LL4,TpY8RKeC7cU,L5x-zJXJC-Q,YjQH5kU1MFg", "", "pl"]],
      [["VMe3D6Tsh7w", "떰즈 방문 예고 · 2018.12.04"], ["gV_DfqMdSD4", "떰즈우체국 (팬 편지 읽기) · 2018.12.07"], ["kdXf-dH1LL4", "캐치마인드 (그림 맞히기 게임) · 2018.12.10"], ["TpY8RKeC7cU", "달면 삼키고 쓰면 먹인다 (유겸의 홍어 먹방) · 2018.12.12"], ["L5x-zJXJC-Q", "동화댄스 (크리스마스 캐럴 메들리 막춤) · 2018.12.14"], ["YjQH5kU1MFg", "유행어 ‘옥께이~’ 모음 · 2018.12.19"]]],
    ["Te9UX27eapU", "2018.10.05", "엄마가 잠든 후에 · GOT7 편", "김밥 말다 폭주한 갓세븐 · 영어 자막", "피키캐스트 공식"],
    ["DrOZnm4mJpY", "2017.11.21", "아이돌리티 · GOT7의 TMI 연구소 Ep.2", "네 번째 연구 대상 진영 · 약 26분", "M2 공식"],
    ["RTwZnmUNnqo", "2016 · 2018 · 2019", "GOT7의 하드캐리 1·2·2.5", "M2 공식 클립 · 시즌2.5는 회차별 풀버전 · 아래는 풀버전과 진영 중심 클립", "M2 공식", [["PLQv1U2oSD8oCtuV6OOjNweDjUHwvxkdX0", "시즌1", "pl"], ["PLQv1U2oSD8oBAYXEjtn8xyd4GYfcCHOlQ", "시즌2", "pl"], ["PLQv1U2oSD8oCxlLuxZtDKt7w7BhNrLH8F", "시즌2.5", "pl"]],
      [["RTwZnmUNnqo", "S2.5 · Ep.1 풀버전"], ["ir8eUikVyXY", "S2.5 · Ep.2 풀버전"], ["Ka_M3uk3ehk", "S2.5 · Ep.3 풀버전"], ["IQgyUSsSnx4", "S2 · (미공개) 셜록지녕의 탐정일지"], ["InImSFML6Fw", "S1 · 마크&진영의 매니저없이 공항가기"], ["hLbQkAUZ8qI", "S1 · 진영이의 깜짝 카메라"], ["6cX4EG5haGQ", "S1 · JB&진영 미로탈출"], ["FWZlAGVx170", "S1 · 작전명 '진영일병을 구하라'"], ["Nfft8e1O8NA", "S1 · 진영투어 힐링 투명 카약"], ["2ZVhfJRN34M", "S1 · 월갓낚시꾼 진영의 낚시"], ["JbM1MU6n7ms", "S1 · 진영, 핸들과의 사투"], ["czuKqIJOzWA", "S1 · 진영의 면허시험"]]],
    ["RL_Dxu4Dli0", "2014 ~ 2017", "Real GOT7 (리얼 갓세븐) 1~4", "자체 리얼리티 · 시즌마다 10화, 모두 40화 · 한 화 10~26분", "JYP · GOT7 공식", [["RL_Dxu4Dli0,Wf8IsecoBew,GnCvMXR2V04,u__L_-wvCdg,n89-i7dqiZU,ZE6p2SPPAAc,8JCYvLxhkGk,rKyJIVg5gsw,7hrV2xhBV9A,lNj-WpAdjHg", "시즌1", "pl"], ["Gyfh4-ajZXA,VZQYWZPBE_0,l6fEE_K-IeA,-F_Bi2n21gI,4KQnLJpD1Ys,ECAGilFeayI,ZW2qxr-Mzjg,HG3KlN77xtY,348EnFoAYn8,o1XlE8l5JMg", "시즌2", "pl"], ["zQ7SwrwBmXI,GFtAj-MI0Tw,3pPDmI4xvgk,YK-au8EcOR0,fn_1w-0le6I,Ck9bMee_W0M,XBPzuAyKLTI,GhA-sLDC_hc,ah7EK897WPI,esBH8RZZGOQ", "시즌3", "pl"], ["UczR5AmgjkM,c_ixXk8K1JM,sX6_9XRcDTY,vBM2Z9n-WyE,-eizsukJL0I,qfzDuzT1Et0,a4DvYQujktE,sI656gIu4NA,q9y4mdw1T7U,XnC8IHt6Bn8", "시즌4", "pl"], ["PLOovTXi99Mbx6vAxFaT9BG3cK7ZkAxb1k", "전체", "pl"]]],
    ["_WAfXpCn4cU", "2016", "GOT7ing (갓세븐잉)", "화마다 주제가 다른 자체 예능 · 전 10화", "GOT7 공식", [["PLOovTXi99MbxZGQ2HX_fTDUboJCb0unHa", "", "pl"]],
      [["_WAfXpCn4cU", "EP.1 · 회식중"], ["RJ8441aqO30", "EP.2 · 연습중"], ["hJcutaTkvTE", "EP.3 · 노래중"], ["9bf2_v-t47g", "EP.4 · 휴가중-1"], ["9ls4eXftW90", "EP.5 · 휴가중-2"], ["KohnrYOPzlc", "EP.6 · 힐링중"], ["zAaHLiY__R4", "EP.7 · 볼링중"], ["-0zGn1ziYGs", "EP.8 · 몰카중"], ["XOpGoiFTq24", "EP.9 · 방콕중"], ["mfC6ERAoQB4", "EP.10 · 게임중"]]],
    ["GIHRvWHXqUU", "2018", "갓세븐의 워킹잇홀리데이 in 제주", "제주 푸드트럭 여행 예능 · EP.1·2·4 클립 모음", "MBC every1 공식", [["PLGvuch1E8yjgycSRPk-TgB18D_WY6Qtll", "", "pl"]]],
    ["psfyRDkKjHI", "2020", "GOT7 OFFLINE · 진영 편 모음", "진영의 개인 활동 비하인드 · 진영 편만 4편", "GOT7 공식", [["psfyRDkKjHI,d6sNcuo-h1U,zZMu_9OItEE,vKWJmRui1gg", "", "pl"]],
      [["psfyRDkKjHI", "#1 · W Korea 뷰티 필름 촬영"], ["d6sNcuo-h1U", "#10 · 화양연화 비하인드"], ["zZMu_9OItEE", "#17 · HEAR, HERE 비하인드"], ["vKWJmRui1gg", "#18 · 서울드라마어워즈 MC"]]],
    ["PAPeQuU76oI", "2017", "JJ Diary the Moments", "진영·JB의 JJ Project 활동 기록 · 전 28편", "GOT7 공식", [["PLOovTXi99Mbw4RHI1mN-NtY0H1Z0npqvI", "", "pl"]]],
    ["bel7qkPZLbE", "2012", "Real JJ", "JJ Project 〈Bounce〉 활동 비하인드 · EP.1~4", "GOT7 공식", [["bel7qkPZLbE,oPYMAowTXps,g_cuCjoCCYA,EPC_CX_q8OQ", "", "pl"]],
      [["bel7qkPZLbE", "EP.1 · 데뷔 무대"], ["oPYMAowTXps", "EP.2 · 팬 사인회"], ["g_cuCjoCCYA", "EP.3 · 백스테이지"], ["EPC_CX_q8OQ", "EP.4 · 화보 촬영장"]]],
    ["FCUWps3muP0", "2019 ~ 2020", "GOT7 TOURLOG", "월드투어 비하인드 · 전 25화", "GOT7 공식", [["FCUWps3muP0,a5VYkBke9GM,1CGgczBXQvs,hLvsltyB0xE,3V9-YUGoz4k,-ZBLpQsCW_0,iyiJ6QWpMck,Re3tUgxCCK4,x2EID5S5T0I,HvMpPitGbhU,dM0LjI7RKDI,D-ZEdTXSeow,n59INB00v4U,u6CrosxkArA,dgoBAHwNNW8,wC1sfG757Mc,RmshOekUxPM,9wUrCzpHH6k,8DG2cuwiH1I,BMqOYelZx3I,PtQ2nbGGoA4,Ii-eiJezHMo,fSgw0Toxvzw,gAyAIChWJvA,zO1mO3Ii674", "", "pl", "PLOovTXi99MbyT-XkP9Ga2OKSvvEUbg57K"]]]
  ],
  "V LIVE":[
    // vlivearchive.com 영상 번호 기준 · 출처: 노션 「🎬 진영 타채널 V LIVE 모음」(2026.12.17 조사) · 날짜는 실제 방송일(사이트 표기와 1~4일 다를 수 있음)
    // [vlivearchive 번호, 방송일, 분류, 원제목, 채널, 길이, 썸네일 주소(선택, 없으면 ""), 유튜브 ID(선택), "팬"(팬 업로드일 때) 또는 "편집본"(보관 사이트에 영상이 없어 썸네일이 유튜브 편집본을 여는 경우 · 길이도 편집본 길이), [[번호, "이름"]…](한 카드로 묶은 영상 버튼, 선택)] — 주소가 없으면 thumbs.vlivearchive.com/번호.jpg · 둘 다 안 열리면 images/vlive/번호.jpg · 그것도 없으면 빈 자리
    [228207, "2020.12.15", "매체·스페셜", "[Dispatch] \"Making Snowballs with GOT7\" ③ (JACKSON, JINYOUNG : GOT7)", "Dispatch", "12:35"],
    [219114, "2020.10.21", "V PICK!", "[GOT7] Jinyoung & Yugyeom's American gestures", "V PICK!", "3:19", "https://v-phinf.pstatic.net/20201021_105/160327622977919aNx_PNG/upload_E1848CE185A6E18486E185A9E186A8%2BE1848BE185A5E186B9.png"],
    [214800, "2020.09.24", "V PICK!", "[GOT7] HAPPY JINYOUNG DAY!", "V PICK!", "3:06"],
    [203341, "2020.07.17", "V PICK!", "[GOT7] JINYOUNG singing songs", "V PICK!", "4:05"],
    [186213, "2020.04.17", "배우·작품", "🌸Jinyoung's When My Love Blooms🌸 (진영이의 화양연화)", "Dispatch", "16:07"],
    [173403, "2020.02.01", "V PICK!", "[GOT7] MARK & JINYOUNG recommending dinner menu", "V PICK!", "2:25", "https://v-phinf.pstatic.net/20200201_195/158056770133322FgD_PNG/upload_2.png"],
    [152993, "2019.10.04", "배우·작품", "[Full][Actor&Chatter][JINYOUNG] (배우What수다 부산국제영화제 특집)", "V MOVIE", "70:54", "", "uD0c2WHqCpg", "팬",
      [[153431, "하이라이트 1. 진영이 아야 했오용~ · 1:15"], [153432, "하이라이트 2. 심멎 하게 만드는 노래 요정 · 4:26"]]],
    [149273, "2019.09.11", "V PICK!", "[GOT7] Hey Guys! 여기 내 미래보다 뚜렷한 녕긔탱긔 이목구비가 (Jinyoung talking about his exhibition)", "V PICK!", "1:43", "https://v-phinf.pstatic.net/20190911_13/15681395362409oMPM_PNG/upload_190919_GOT7.png"],
    [148889, "2019.09.09", "GOT2DAY", "[GOT2DAY 2019] 21. JB & Jinyoung", "GOT7", "10:05", "", "Zjaw_-O2kCc"],
    [147015, "2019.08.29", "GOT2DAY", "[GOT2DAY 2019] 18. Jinyoung & Youngjae", "GOT7", "9:16", "images/vlive/147015.jpg", "TfwwZzFhEbk"],
    [144257, "2019.08.12", "GOT2DAY", "[GOT2DAY 2019] 13. Jackson & Jinyoung", "GOT7", "10:58", "images/vlive/144257.jpg", "rWJx6X6LFmQ"],
    [143809, "2019.08.08", "배우·작품", "[Park Jinyoung (GOT7)] The Bangkok Fan Meeting! Into the Waves of Being Cool and Moved", "JYP ACTORS", "4:17", "https://v-phinf.pstatic.net/20190808_294/1565257628698MGuvH_PNG/upload_EBB095ECA784EC9881_ED8CACEBAFB8ED8C85%2BEBB88CEC9DB.png"],
    [142612, "2019.08.01", "GOT2DAY", "[GOT2DAY 2019] 10. Mark & Jinyoung", "GOT7", "9:56", "images/vlive/142612.jpg", "pVJbkGJ3ftM"],
    [142083, "2019.07.29", "V PICK!", "[GOT7] 뽐디 녕디의 라디오 아파트 거기 남는 방 있나요 (JB & JINYOUNG reading fans' stories)", "V PICK!", "4:59", "https://v-phinf.pstatic.net/20190729_96/1564382649933MWpf2_PNG/upload_E1848CE185A6E18486E185A9E186A8%2BE1848BE185A5E186B9.png"],
    [141176, "2019.07.28", "눕방·라이브", "[Full] RADIO APART X JIN YOUNG, JB (RADIO APART X 진영, JB)", "V COOKIE", "83:12"],
    [139805, "2019.07.15", "GOT2DAY", "[GOT2DAY 2019] 05. Jinyoung & Yugyeom", "GOT7", "10:47", "images/vlive/139805.jpg", "8fNTil2pM7k"],
    [138130, "2019.07.04", "GOT2DAY", "[GOT2DAY 2019] 02. Jinyoung & BamBam", "GOT7", "10:58", "images/vlive/138130.jpg", "DGKVGBvD20I"],
    [121800, "2019.04.04", "배우·작품", "[박진영(GOT7)] 멋짐 폭발 <사이코메트리 그녀석> 액션 신 촬영 비하인드!", "JYP ACTORS", "2:12", "https://v-phinf.pstatic.net/20190404_197/1554355834056EICsP_JPEG/upload_EBB095ECA784EC988128GOT729_EBB88CEC9DB4EC95B1.JPG"],
    [120405, "2019.03.26", "매체·스페셜", "[ⓓxV] \"진영이가 봄이다\" (JIN YOUNG : GOT7)", "Dispatch", "2:35"],
    [116384, "2019.03.05", "매체·스페셜", "\"빠질 수 밖에\" (진영 : GOT7)", "Dispatch", "1:51", "https://v-phinf.pstatic.net/20190305_144/15517672441843Nrhe_PNG/upload_0305%2BECA784EC9881%2BEC8DB8EB84AC.png"],
    [92320, "2018.10.04", "V PICK!", "[GOT7] 완챤킹진영에 빠져 정작 내 조국의 박지녕에겐 무지하지 않았나 (Jinyoung's alone V in the car)", "V PICK!", "1:35", "https://v-phinf.pstatic.net/20181004_40/1538644524857btGkQ_PNG/upload_181004_GOT7.png"],
    [90364, "2018.09.23", "V PICK!", "[GOT7] 해피 녕탄절 녕긔탱긔 생일 축하해 (Happy Jinyoung Day+1)", "V PICK!", "2:08", "https://v-phinf.pstatic.net/20180923_39/1537711367272c9Lkg_PNG/upload_E18492E185AEE1848BE185B5E186BC.png"],
    [90131, "2018.09.21", "매체·스페셜", "[ⓓxV] 'Lullaby' MV JINYOUNG ver. (진영 : GOT7)", "Dispatch", "0:37", "https://v-phinf.pstatic.net/20180921_71/1537527513726yxSwU_PNG/upload_E1848CE185B5E186ABE1848BE185A7E186BCE1848AE185A5.png", "", "",
      [[90265, "\"비주얼 파라다이스\" (유겸, 잭슨, 영재, 진영) · 2018.09.22 · 0:30"]]],
    [88139, "2018.09.09", "배우·작품", "안녕하세요 X 갓세븐 진영 & JB 녹화장 라이브 / Hello counselor X GOT7 Behind the scenes", "KBS예능", "3:59", "", "wUvIGeM-ISE", "편집본"],
    [84036, "2018.08.09", "V PICK!", "[GOT7] 지녕이 내겐 이너피스고 강같은 평화입니다 (Jinyoung's V in the car)", "V PICK!", "1:33", "https://v-phinf.pstatic.net/20180809_233/1533810806335jd1JX_PNG/upload_180809_GOT7.png"],
    [81879, "2018.07.26", "V PICK!", "[GOT7] 녕더킹이 얼굴로 전세계 화합을 이루었다는 소식 (Jinyoung, you're the king)", "V PICK!", "1:55", "https://v-phinf.pstatic.net/20180726_205/1532585839311Pty0t_PNG/upload_Untitled-1.png"],
    [70939, "2018.05.13", "V PICK!", "[GOT7] 왕개박개 뽀에버!! (JINYOUNG & JACKSON's V at dawn)", "V PICK!", "2:55", "https://v-phinf.pstatic.net/20180513_117/1526222125227PWxBm_PNG/upload_180513_GOT7.00_02_17_21505.Still001.png"],
    [55565, "2018.01.16", "V PICK!", "[GOT7] 녕디퉤디의 가쩨븐 4번째 생일 챙기기 (Jinyoung & Youngjae celebrating GOT7's 4th anniversary)", "V PICK!", "3:47"],
    [51475, "2017.12.08", "V PICK!", "[GOT7] 빠질수없는 N행시와 녕긔탱긔의 징글벨 (GOT7's acrostic poem and JINYOUNG's aegyo)", "V PICK!", "4:03"],
    [47492, "2017.11.09", "V PICK!", "[GOT7] 마지막 뽐녕데이를 보며 갓흐흑 (JB & Jinyoung's GOT2DAY)", "V PICK!", "3:22", "https://v-phinf.pstatic.net/20171109_288/1510222761190TFO6q_PNG/upload_%BB%CB%B3%E7.png"],
    [47365, "2017.11.08", "GOT2DAY", "[GOT2DAY 2017 Live] 21 JB 진영", "GOT7", "10:06"],
    [45862, "2017.10.27", "GOT2DAY", "[GOT2DAY 2017 Live] 17 마크 진영", "GOT7", "11:03"],
    [45835, "2017.10.27", "V PICK!", "[GOT7] 녕긔탱긔와 겸친자의 벤노래방 (JINYOUNG & YUGYEOM singing in the van)", "V PICK!", "4:09"],
    [45724, "2017.10.26", "GOT2DAY", "[GOT2DAY 2017 Live] 16 진영 유겸 -2", "GOT7", "16:27"],
    [45723, "2017.10.26", "GOT2DAY", "[GOT2DAY 2017 Live] 16 진영 유겸 -1", "GOT7", "0:56"],
    [45480, "2017.10.25", "GOT2DAY", "[GOT2DAY 2017 Live] 14 진영 영재", "GOT7", "11:03"],
    [44926, "2017.10.19", "GOT2DAY", "[GOT2DAY 2017 Live] 09 진영 뱀뱀 🍑🐍", "GOT7", "7:25", "", "", "",
      [[45049, "V PICK! 편집본 · 옷을 입은 (진영) · 2017.10.20 · 3:02"]]],
    [44298, "2017.10.13", "GOT2DAY", "[GOT2DAY 2017 Live] 03 잭슨 진영", "GOT7", "22:42"],
    [42596, "2017.09.22", "V PICK!", "[GOT7] 센스 대단한 녕긔탱긔 생일 축하해 (PrinceJinyoungDay)", "V PICK!", "4:04"],
    [40087, "2017.08.28", "V PICK!", "[GOT7] 공허함을 지날 땐 뽐녕나잇 불어와 (JJ project's good night V live)", "V PICK!", "4:05"],
    [38927, "2017.08.16", "눕방·라이브", "JJ PROJECT - 내일, 오늘 by 오르골라이브", "V COOKIE", "4:20"],
    [38921, "2017.08.16", "눕방·라이브", "JJ PROJECT - On & On by 오르골라이브", "V COOKIE", "3:42"],
    [38912, "2017.08.16", "눕방·라이브", "JJ PROJECT(JB) - Fade Away by 오르골라이브", "V COOKIE", "2:55"],
    [38910, "2017.08.16", "눕방·라이브", "JJ PROJECT(진영) - 그날 by 오르골라이브", "V COOKIE", "4:08"],
    [38909, "2017.08.16", "눕방·라이브", "JJ PROJECT - Don't Wanna Know by 오르골라이브", "V COOKIE", "4:01"],
    [38390, "2017.08.16", "눕방·라이브", "[Full] JJ PROJECT X Orgel Live - JJ PROJECT의 오르골라이브", "V COOKIE", "53:03"],
    [38294, "2017.08.09", "V PICK!", "[GOT7] 바쁜 하루 중에도 녕나잇 끝없이 돌려봐 (Sweet Jinyoung saying good night)", "V PICK!", "2:18"],
    [37958, "2017.08.06", "V PICK!", "[GOT7] 내일도 오늘도 활력소 뽐녕나잇 (JB changing filters with JinYoung)", "V PICK!", "2:18"],
    [37844, "2017.08.04", "V PICK!", "[1년 전 오늘의 GOT7&DAY6] 투닥투닥 녕필의 현실친구적 모먼트 (JinYoung & Wonpil a year ago)", "V PICK!", "3:51"],
    [30232, "2017.05.15", "V PICK!", "[GOT7] 완챤 중에 완챤은 찌녕의 Paradise (Jinyoung & BamBam's Q&A time)", "V PICK!", "4:00"],
    [23836, "2017.02.26", "V PICK!", "[GOT7] 다시보는 녕긔의 염소님과의 에피소드와 이행시 (Jinyoung talking about the movie)", "V PICK!", "1:42"],
    [23753, "2017.02.24", "V PICK!", "[GOT7] 다시보는 박배우 데이 (Jinyoung's Day Highlight)", "V PICK!", "2:28"],
    [22360, "2017.02.06", "V PICK!", "[GOT7] 찜질방 브이앱 완챤행표 미리 끊으세요 (GOT7 talking about jjimjilbang live)", "V PICK!", "2:50"],
    [16630, "2016.11.07", "GOT2DAY", "[GOT2DAY 2016] 21. JB & 진영", "GOT7", "9:36", "", "B3mlcX7KulE"],
    [16516, "2016.11.04", "V PICK!", "[GOT7] 지녕이+침대+목소리=행복 (Sweet Voice JinYoung)", "V PICK!", "3:36"],
    [16211, "2016.11.03", "눕방·라이브", "[FULL] GOT7 Jin-Young's LieV - GOT7 진영의 눕방 라이브!", "V COOKIE", "53:07", "https://v-phinf.pstatic.net/20161103_48/1478182128263fQD9U_JPEG/upload_%C4%B8%C3%B3.JPG", "cKlLCpv_lzU", "팬"],
    [16168, "2016.10.30", "GOT2DAY", "[GOT2DAY 2016] 17. 잭슨 & 진영", "GOT7", "10:00", "", "C3csVyXmeC0"],
    [15777, "2016.10.22", "GOT2DAY", "[GOT2DAY 2016] 13. 진영 & 영재", "GOT7", "9:52", "", "GfAEInM5FmA"],
    [15314, "2016.10.14", "GOT2DAY", "[GOT2DAY 2016] 09. 진영 & 유겸", "GOT7", "9:46", "", "CbpyEcvUEqo"],
    [14862, "2016.10.06", "GOT2DAY", "[GOT2DAY 2016] 05. 마크 & 진영", "GOT7", "9:20", "", "g1a2NWd27zo"],
    [14785, "2016.10.04", "V PICK!", "[GOT7] 책읽어주는남자 진영이 (JinYoung reading books)", "V PICK!", "3:07"],
    [14683, "2016.10.02", "GOT2DAY", "[GOT2DAY 2016] 03. 진영 & 뱀뱀", "GOT7", "9:22", "", "sIsDnQq8FD8"]
  ],
  "추천 팬계정":[
    // 채널 개설일 순서 (새 채널도 개설일에 맞춰 넣기)
    ["takeabowjinyoung", "TAKEABOW Jinyoung"],   // 2014. 3. 23
    ["bestintheworld922", "BEST IN THE WORLD"],   // 2015. 5. 12
    ["spinoff0922", "spin off"],   // 2016. 4. 12
    ["진영웹진", "진영웹진"],   // 2016. 7. 5
    ["to_nyoung", "To_Nyoung"],   // 2018. 2. 4
    ["hellonyoungyo", "hello녕요"]   // 2020. 2. 10
  ]
};
