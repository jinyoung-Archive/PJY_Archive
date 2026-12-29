// 박진영 아카이브 데이터 — 공연
// index.html 이 <script src="data/concerts.js"> 로 불러옵니다. 형식이 틀리면 이 섹션이 안 보이니 수정 후 꼭 검사하기.

// [연도 표시, 구분, 공연명, 메모, [[날짜 YYYY.MM.DD(~DD), 도시, 공연장], ...], [[영상ID, 버튼 이름], ...], [[BH 링크 이름, 주소], ...](선택)]
// ★ 새 도시·공연장·공연 구분은 맨 아래 '영문 모드'의 EN_UI 에도 함께 넣기
// 공연: 탭 이름 → [연도, 종류, 제목, 설명, [[날짜, 도시, 장소], ...], 영상[[id, 이름]] 또는 연속재생[[재생목록ID, 이름, "pl", 썸네일 영상ID]], 링크[[이름, 주소]]] (연속재생 밑에는 "재생목록 ↗" 링크가 자동으로 붙음)
// GOT7 탭은 나무위키 ‘GOT7/공연’ 문서(2026-11-09 수정판) 기준 · 영상은 나중에 추가
const concerts = {
  "박진영 SOLO":[
  ["2026 – 2027","콘서트","PARK JINYOUNG 1ST CONCERT TOUR [CODE#]","첫 단독 콘서트 투어 · 7개 도시",
    [["2026.11.07~08","서울","장충체육관"],["2026.11.15","오사카","Zepp Osaka Bayside"],["2026.12.05","마닐라","FYM Hall, EVM Convention Center"],["2026.12.20","도쿄","Zepp DiverCity"],["2026.12.26","타이베이","TICC"],["2027.01.09~10","방콕","IMPACT Arena"],["2027.01.23","마카오","Broadway Theatre, Broadway Macau"]],
    [["eFb2yII2Ofg","VCR 촬영 비하인드"],["mFHeXIbxhIM","서울 공연 비하인드 · 원필(DAY6)"],["xyBJ3pcZyck","서울 공연 비하인드"],["6NFxz6a6I9A","포스터 촬영 비하인드"]],
    [["BH · VCR 촬영 현장","https://www.instagram.com/p/DfetSD6uhfx/"],["BH · VCR BHIND SHOOT","https://www.instagram.com/p/DgHsNcrjyDz/"],["BH 블로그 · VCR BHIND SHOOT","https://blog.naver.com/bhent/224490050602"],["BH · 장충체육관 비하인드","https://www.instagram.com/p/DgPTzFkBWVg/"],["BH · 포스터 촬영 현장","https://www.instagram.com/p/DgR4fsQh6aU/"],["SPUR 인터뷰 · 도쿄","https://www.instagram.com/reel/DhXuxKEypRc/"]]],
  ["2023","팬콘서트","2023 PARK JINYOUNG FANCONCERT [RENDEZVOUS]","데뷔 10주년 팬콘서트 · 5개 도시",
    [["2023.01.28~29","서울","블루스퀘어 마스터카드홀"],["2023.02.10","도쿄","Tachikawa Stage Garden (2회)"],["2023.02.18~19","방콕","Union Hall 2, Union Mall"],["2023.02.26","마닐라","New Frontier Theater"],["2023.02.28","타이베이","Zepp New Taipei (2회)"]],
    [["QJfMWHDIAFg","서울 비하인드 · BH"],["UvLj76-9jgE","방콕 비하인드 · BH"],["AF21s8Hyx0Q","마닐라 · 타이베이 비하인드 · BH"]]],
  ["2020","온라인 팬미팅","〈Hear, Here〉 온라인 팬미팅","포토북 〈Hear, Here〉 발매 기념",
    [["2020.07.19","온라인","티켓링크 인터넷 스트리밍 생중계 · 오후 3시"]],
    [["PLB3zELA2-qH3i2qTgm4BR78twMxA5NfKx","연속재생 · 팬 업로드","pl","iYXBVG_O3Pg"],["vQIgEFAzOtM","팬미팅 비하인드 · 박경림 TV"]]],
  ["2019","팬미팅","〈사이코메트리 그녀석〉 드라마 팬미팅","첫 단독 팬미팅",
    [["2019.07.21","방콕","Union Hall 2, Union Mall"]],
    [["6wqx4CP06T8","방콕 현장 · 영어 자막 · 팬 업로드"]],
    [["방콕 팬미팅 · V LIVE","https://vlivearchive.com/video/143809"]]]
  ],
  "GOT7":[
    ["2025","콘서트","GOT7 〈NESTFEST〉","서울 · 방콕",[["2025.01.31~02.02","서울","올림픽공원 SK올림픽핸드볼경기장 · 1.31 추가 오픈 · 2.1~2 온라인 동시"],["2025.05.02~03","방콕","라차망칼라 국립 경기장"]],
      [["o9oTZDdUDlc","서울 리캡"],["alov54-wTBg","서울 비하인드 필름"],["IZgXv8OB6mE","VCR 촬영 비하인드"],["zhQg7m-O5Xs","방콕 하이라이트"],["A27-iX6kk4s","방콕 리캡"],["M8WFPOXE9rs","방콕 비하인드 1"],["r3Glsb_zH2M","방콕 비하인드 2"]]],
    ["2022","팬미팅","GOT7 〈HOMECOMING with I GOT 7〉","국내 팬미팅 · 온라인 동시",[["2022.05.21~22","서울","올림픽공원 SK올림픽핸드볼경기장 · 5.22 온라인 동시"]],
      [["3Iqacp1LzIc","공연 VCR"],["FiYGd9bl1aI","공연 연습 비하인드"],["OqShyfS5ceQ","공연 비하인드 1"],["-VHiDfJ4epE","공연 비하인드 2"],["FIdjGSx0Dqk","공연 비하인드 3"]]],
    ["2020","팬미팅","GOT7 〈우리가 사랑했던 그 겨울〉","국내 팬미팅 · 코로나19로 연기 후 온라인",[["2020.03.14","서울","고려대학교 화정체육관 · 코로나19로 연기"],["2020.12.22","온라인","GOT7 V LIVE"]],
      [["iUELZWw7Wpo","Playground"],["q-OGvVdtxIA","RUN AWAY"],["otJMlSJ10wU","Breath (넌 날 숨 쉬게 해)"],["BaxvVKEVhPA","1+1"],["BnIX0YbcTQk","고백송"]]],
    ["2019 – 2020","월드투어","GOT7 〈KEEP SPINNING〉","월드투어 · 2020년 일정 일부 코로나19로 연기 · 취소",[["2019.06.15~16","서울","올림픽체조경기장"],["2019.06.27","뉴어크","Prudential Center"],["2019.06.30","토론토","Scotiabank Arena"],["2019.07.03","댈러스","American Airlines Center"],["2019.07.06","로스앤젤레스","The Forum"],["2019.07.10","오클랜드","Oracle Arena"],["2019.07.13","멕시코시티","Palacio de los Deportes"],["2019.07.16","산티아고","Movistar Arena"],["2019.08.22","시드니","Qudos Bank Arena"],["2019.08.25","멜버른","Rod Laver Arena"],["2019.08.31~09.01","홍콩","AsiaWorld-Expo Arena · 현지 시위로 연기"],["2019.10.08","암스테르담","Ziggo Dome"],["2019.10.11","런던","Wembley Arena"],["2019.10.13","베를린","Mercedes-Benz Arena"],["2019.10.16","마드리드","WiZink Center"],["2019.10.19","파리","AccorHotels Arena"],["2019.10.26","마닐라","Mall of Asia Arena"],["2020.02.15~16","방콕","라차망칼라 국립 경기장 · 코로나19로 연기"],["2020.02.22","싱가포르","Singapore Indoor Stadium · 코로나19로 연기"],["2020.02.29","마카오","Cotai Arena · 코로나19로 연기"],["2020.03.07","쿠알라룸푸르","Axiata Arena Bukit Jalil · 코로나19로 취소"],["2020.03.28","타이베이","NTSU Arena · 코로나19로 연기"],["2020.05.09~10","방콕","라차망칼라 국립 경기장 · 코로나19로 연기"]],
      [["OfFDE1B97Tk","뉴욕 공연 필름"],["FCUWps3muP0,a5VYkBke9GM,1CGgczBXQvs,hLvsltyB0xE,3V9-YUGoz4k,-ZBLpQsCW_0,iyiJ6QWpMck,Re3tUgxCCK4,x2EID5S5T0I,HvMpPitGbhU,dM0LjI7RKDI,D-ZEdTXSeow,n59INB00v4U,u6CrosxkArA,dgoBAHwNNW8,wC1sfG757Mc,RmshOekUxPM,9wUrCzpHH6k,8DG2cuwiH1I,BMqOYelZx3I,PtQ2nbGGoA4,Ii-eiJezHMo,fSgw0Toxvzw,gAyAIChWJvA,zO1mO3Ii674","투어로그 EP.01~25 연속재생","ids"]]],
    ["2019","팬 페스트","GOT7 2019 FAN FEST 〈SEVEN SECRETS〉","태국 공연",[["2019.09.05~08","방콕","Union Hall 2, Union Mall · 6~8일 하루 2회"]],
      [["wivMS28eP_U,vkGGe56hKsg,XsTmj0ERV4g,YKHF4HRD2Sw,xouG3KKAHVo,drs89EOuLWw,AbxZOPEJgaw,UdVGmRbZ-M0","비하인드 EP.01~08 연속재생","ids"]]],
    ["2019","일본 투어","GOT7 Japan Tour 2019 〈Our Loop〉","일본 공연",[["2019.07.30~31","치바","마쿠하리 멧세 이벤트 홀"],["2019.08.03~04","고베","고베 월드 기념 홀"],["2019.08.06","나고야","나고야 국제회의장 센추리 홀"],["2019.08.17~18","후쿠오카","후쿠오카 선 팰리스 호텔 & 홀"]]],
    ["2019","팬미팅","GOT7 〈축구왕을 꿈꾸며 날아라 갓세븐〉","국내 팬미팅",[["2019.01.05~06","서울","잠실실내체육관"]]],
    ["2018 – 2019","일본 공연","GOT7 ARENA SPECIAL 2018-2019 〈Road 2 u〉","일본 공연",[["2018.12.18~19","도쿄","일본 무도관"],["2019.02.02~03","고베","고베 월드 기념 홀"]]],
    ["2018","태국 공연","GOT7 NESTIVAL 2018 〈WINTER TALE〉","태국 공연",[["2018.12.21~23","방콕","Bitec Bangna Hall 98-99"]]],
    ["2018","월드투어","GOT7 〈EYES ON YOU〉","월드투어",[["2018.05.04~06","서울","잠실실내체육관"],["2018.05.11~13","방콕","IMPACT Arena"],["2018.06.02","마카오","동아시안게임 돔 아레나"],["2018.06.06","모스크바","Adrenaline Stadium"],["2018.06.08","베를린","Velodrom"],["2018.06.10","파리","Zénith Paris"],["2018.06.16","타이베이","New Taipei City Exhibition Hall"],["2018.06.30","자카르타","Indonesia Convention Exhibition"],["2018.07.03","토론토","Air Canada Centre"],["2018.07.06","로스앤젤레스","The Forum"],["2018.07.08","휴스턴","NRG Arena"],["2018.07.11","뉴욕","Barclays Center"],["2018.07.13","멕시코시티","Palacio de los Deportes"],["2018.07.15","부에노스아이레스","DirecTV Arena"],["2018.07.17","산티아고","Movistar Arena"],["2018.08.04","싱가포르","Zepp@BIGBOX"],["2018.08.24","홍콩","AsiaWorld-Expo Arena"]],
      [["g16aX28uTcU,2SDU8VnuAUo,wWKdXsGrMDw,fzx8AV3mkI0,-9dw7WAWw8s,o2qyVI9aJ0g,Yd6YVZSOaiM","투어그래프 EP.01~07 연속재생","ids"],["O1aRf8doe6k","미국 공연 메이킹"],["1NwnZ6eJEtg","에필로그 필름"],["19wsVyZ9OSQ","서울 3일차 녹화 (1시간) · 팬 업로드"],["BMspBAm80Iw","베를린 전체 녹화 · 팬 업로드"],["2mXavea7QaI","파리 전체 녹화 · 팬 업로드"],["b39oCQ6AzWY","뉴욕 전체 녹화 · 팬 업로드"]]],
    ["2018","일본 투어","GOT7 Japan Fan Connecting Hall Tour 2018 〈THE New Era〉","일본 공연",[["2018.05.15","후쿠오카","후쿠오카 선 팰리스 호텔 & 홀"],["2018.05.17~18","오사카","오릭스 극장"],["2018.05.26","히로시마","히로시마 문화학원 HBG 홀"],["2018.05.28","나고야","나고야 국제회의장 센추리 홀"],["2018.06.18~20","도쿄","나카노 선플라자 홀"],["2018.06.23","센다이","센다이 선플라자 홀"]]],
    ["2018","팬미팅","GOT7 〈아가새 연구론〉","국내 팬미팅",[["2018.02.03~04","서울","경희대학교 평화의 전당"]]],
    ["2017","일본 투어","GOT7 Japan Tour 2017 〈TURN UP〉","일본 공연",[["2017.11.03","삿포로","Zepp Sapporo"],["2017.11.11~12","후쿠오카","후쿠오카 선 팰리스 호텔 & 홀"],["2017.11.16~18","도쿄","Zepp DiverCity Tokyo"],["2017.11.21~22","나고야","Zepp Nagoya"],["2017.11.24~26","오사카","Zepp Namba"],["2017.12.21~22","도쿄","일본 무도관"]]],
    ["2017","태국 공연","GOT7 TOUR 2017 〈NESTIVAL〉","태국 공연",[["2017.06.03","나콘랏차시마","The Mall Korat"],["2017.06.04","치앙마이","치앙마이 국제 전시 컨벤션 센터"],["2017.06.17~18","방콕","IMPACT Arena"],["2017.06.20","푸껫","사판 힌 스타디움"]]],
    ["2017","일본 공연","GOT7 ARENA SPECIAL 2017 〈MY SWAGGER〉","일본 공연",[["2017.06.24~25","도쿄","국립 요요기 경기장 제1체육관"]]],
    ["2017","일본 투어","GOT7 Japan Showcase Tour 2017 〈MEET ME〉","일본 공연",[["2017.05.05~06","오사카","Zepp Namba"],["2017.05.11~12","나고야","Zepp Nagoya"],["2017.05.13~14","도쿄","Zepp DiverCity Tokyo"],["2017.05.19","삿포로","Zepp Sapporo"],["2017.05.21","센다이","Team Smile Sendai PIT"],["2017.05.27","후쿠오카","후쿠오카 선 팰리스 호텔 & 홀"]]],
    ["2017","해외 팬미팅","GOT7 해외 팬미팅 2017","FLIGHT LOG : TURBULENCE 팬미팅 · 호주 · 홍콩 글로벌 팬미팅",[["2017.01.06","타이베이","Taipei International Convention Center"],["2017.01.15","마카오","Studio City Event Center"],["2017.01.21","마이애미","Fillmore Miami Beach"],["2017.01.22","워싱턴","Echostage"],["2017.01.25","시카고","Rosemont Theatre"],["2017.01.27","휴스턴","Revention Music Center"],["2017.01.29","로스앤젤레스","Pasadena Convention Center"],["2017.02.18","자카르타","The Kasablanka Hall"],["2017.04.20","시드니","Luna Park, Big Top"],["2017.04.21","브리즈번","Royal International Convention Centre"],["2017.04.23","멜버른","Melbourne Convention and Exhibition Centre"],["2017.04.24","퍼스","Riverside Theatre"],["2017.07.01","홍콩","AsiaWorld-Expo Arena"]]],
    ["2017","팬미팅","GOT7 〈달빛 아래 우리〉","국내 팬미팅",[["2017.02.05","서울","잠실실내체육관"]]],
    ["2016","해외 팬미팅","GOT7 해외 팬미팅 2016","캐나다 · 일본 〈Hey Yah〉 · FLIGHT LOG : TURBULENCE 팬미팅",[["2016.11.11","밴쿠버","Queen Elizabeth Theatre"],["2016.11.13","토론토","Massey Hall"],["2016.11.19","요코하마","Pacifico Yokohama"],["2016.11.27","오사카","Osaka International Convention Center"],["2016.12.04","쿠알라룸푸르","Mega Star Arena"],["2016.12.11","싱가포르","MegaBox Convention Centre"],["2016.12.21","세부","Pacific Grand Ballroom, Waterfront Hotel"],["2016.12.23","마닐라","KIA Theater, Araneta Center"]]],
    ["2016","합동 공연","JYP NATION 〈MIX & MATCH〉","JYP 소속 가수 합동 콘서트",[["2016.08.06~07","서울","잠실실내체육관"]]],
    ["2016","콘서트","GOT7 〈FLY〉","콘서트 투어",[["2016.04.29~30","서울","올림픽공원 SK올림픽핸드볼경기장"],["2016.05.08","상하이","상하이 실내 체육관"],["2016.05.14~15","오사카","오사카 국제 컨벤션 센터"],["2016.06.01~02","도쿄","NHK 홀"],["2016.06.11~12","방콕","IMPACT Arena"],["2016.06.18","광저우","광저우 체육관"],["2016.06.24","싱가포르","Suntec Singapore"],["2016.07.01","댈러스","Verizon Theatre"],["2016.07.03","시카고","Rosemont Theatre"],["2016.07.05~06","뉴욕","PlayStation Theater"],["2016.07.08","애틀랜타","Cobb Energy Performing Arts Centre"],["2016.07.10~11","로스앤젤레스","The Novo by Microsoft"],["2016.07.30","홍콩","AsiaWorld-Expo Arena"],["2016.08.20~21","서울","고려대학교 화정체육관"]],
      [["9YaE0jUzScM,uNgfhE8angk,dhuAS9h-kls,7uuKdrQnIkM,KOJpfgkTNNM,x7t21fybLHE,hGWeM1EK2TY,Yw9gsdYOY6M","투어 비하인드 8편 연속재생","ids"]]],
    ["2016","일본 투어","GOT7 Japan Tour 2016 〈モリ↑ガッテヨ〉","일본 공연",[["2016.01.21","삿포로","Zepp Sapporo"],["2016.01.28~30","오사카","Zepp Namba"],["2016.02.04~05","도쿄","Zepp DiverCity Tokyo"],["2016.02.10","후쿠오카","Zepp Fukuoka"],["2016.02.12~13","나고야","Zepp Nagoya"],["2016.02.27~28","치바","마쿠하리 멧세 이벤트 홀"]]],
    ["2016","팬미팅","GOT7 〈AMAZING GOT7 WORLD〉","국내 팬미팅",[["2016.01.16","서울","올림픽공원 SK올림픽핸드볼경기장"]]],
    ["2015","해외 팬미팅","GOT7 해외 팬미팅 2015","태국 · 말레이시아 · 싱가포르 · 미국 · 일본 〈LOVE TRAIN〉 · 중국 · 필리핀 · 인도네시아",[["2015.03.14~15","방콕","Thunder Dome, Muang Thong Thani"],["2015.03.21","쿠알라룸푸르","Quill City Mall"],["2015.04.25","싱가포르","Kallang Theatre"],["2015.05.06","샌프란시스코","The Warfield"],["2015.05.08","시카고","Riviera Theatre"],["2015.05.10","댈러스","Verizon Theatre"],["2015.06.06~07","도쿄","Maihama Amphitheater"],["2015.06.10","오사카","오릭스 극장"],["2015.07.11","방콕","Royal Paragon Hall"],["2015.10.31","광저우","Sun Yat-sen Memorial Hall"],["2015.11.14","마닐라","Smart Araneta Coliseum"],["2015.11.28","자카르타","The Kasablanka Main Hall"],["2015.12.06","싱가포르","SCAPE Orchard"],["2015.12.12","상하이","Marina Bay Sands Convention Centre Hall E"]]],
    ["2015","팬미팅","GOT7 〈365+〉","국내 팬미팅",[["2015.01.17","서울","올림픽공원 올림픽홀"]]],
    ["2014","일본 투어","GOT7 Japan Tour 2014 〈AROUND THE WORLD〉","일본 공연",[["2014.10.07~08","오사카","Zepp Namba"],["2014.10.09","후쿠오카","Zepp Fukuoka"],["2014.10.14~15","도쿄","Zepp DiverCity Tokyo"],["2014.10.21~22","나고야","Zepp Nagoya"],["2014.11.05~06","치바","마쿠하리 멧세 이벤트 홀"]]],
    ["2014","합동 공연","JYP NATION 〈ONE MIC〉","JYP 소속 가수 합동 콘서트",[["2014.08.09~10","서울","잠실실내체육관"]]]
  ],
  "게스트":[
    ["2026","게스트","최유리 콘서트 2026 〈머무름〉 ENCORE","앵콜 콘서트 2일차 게스트 · 생각을 멈추다 보면 · 외사랑",[["2026.12.13","서울","앵콜 콘서트 2일차"]],[["Ins4TkjnjHo","생각을 멈추다 보면 · 최유리 공식"],["9oAcTfB8pZQ","외사랑 · 최유리 공식"],["twbT5vQbuKU","게스트 비하인드 · BH"],["8fSbR93vcVs","진영 토크 · 팬 촬영"]]]
  ]
};

// 공연 진영 직캠 (팬 업로드, 솔로 공연 포함) — 공연명(위 목록의 셋째 칸과 글자까지 같게): [[영상ID, "날짜 도시 · 곡명"], ...] 날짜순
// 카드에는 접는 '팬캠 영상목록'(누르면 유튜브 새 창)으로만 나옴 (직캠 연속재생은 2026.12.29 사용자 요청으로 없앰) · 날짜가 없는 영상은 업로드 시기로 확인해 연.월까지만 적음
const gotCams = {
  "PARK JINYOUNG 1ST CONCERT TOUR [CODE#]":[
    ["DegE0RLuqfs", "2026.11.07 서울 · 나는 괜찮을까요"],
    ["f38ORKZBOYc", "2026.11.07 서울 · 달이 될게"],
    ["QROE9M40zZo", "2026.11.07 서울 · 생각을 멈추다 보면"],
    ["l6Ty1NACLbM", "2026.11.08 서울 · 외사랑 (사운드체크)"],
    ["bn9nAn0GjgQ", "2026.11.08 서울 · 니가 부르는 나의 이름"],
    ["tjTIdrHHTKs", "2026.11.08 서울 · 하지하지마"],
    ["bBwNtUKrrgc", "2026.11.08 서울 · EVERLOVE"]
  ],
  "2023 PARK JINYOUNG FANCONCERT [RENDEZVOUS]":[
    ["WHA-js6yFZw", "2023.01.28 서울 · Cotton Candy"],
    ["XkV6qEFRegI", "2023.01.28 서울 · 너를 만남이란 기적"],
    ["pN1wWoMrLN8", "2023.01.29 서울 · DIVE"],
    ["tky4Q9lFOOI", "2023.01.29 서울 · 잘 자"],
    ["FSoCF0k9y_0", "2023.02.10 도쿄 · Cotton Candy"],
    ["kocnElOiAh0", "2023.02.10 도쿄 · DIVE (Japanese ver.)"]
  ],
  "GOT7 〈NESTFEST〉":[
    ["0KyAt0cUw3c", "2025.01.31 서울 · Lullaby"],
    ["2aY7GwMh5ms", "2025.01.31 서울 · 하지하지마"],
    ["gyFo8KozzLQ", "2025.01.31 서울 · 니가 하면"],
    ["KPJtGJihQ78", "2025.01.31 서울 · her"],
    ["AAVZMuXrj8k", "2025.02.01 서울 · 니가 하면"],
    ["w0GFp0KK_cg", "2025.02.01 서울 · 하지하지마"],
    ["t2wWcYqORw0", "2025.02.01 서울 · Lullaby"],
    ["0gEz97CFYgY", "2025.02.01 서울 · PYTHON"],
    ["wAcgTxKl51U", "2025.02.01 서울 · her"],
    ["w7BXO--oqdE", "2025.02.01 서울 · Breath"],
    ["xY_oIGLQ2PQ", "2025.02.01 서울 · 편지"],
    ["7HfArxPvRjY", "2025.02.01 서울 · 하드캐리"],
    ["YVXvg4Y3XV0", "2025.02.01 서울 · A + 딱 좋아"],
    ["TspAVHrQ7UI", "2025.02.02 서울 · 하지하지마"],
    ["Khtdf8kXSUE", "2025.02.02 서울 · 편지"],
    ["K9Fhawlfme8", "2025.02.02 서울 · Thursday"],
    ["v5AfHVyBo4Q", "2025.05.02 방콕 · DIVE"],
    ["zy6iRpfj7aU", "2025.05.02 방콕 · 딱 좋아"],
    ["KHYENkpbKSk", "2025.05.02 방콕 · 내일, 오늘"],
    ["VI0i8COtlXc", "2025.05.02 방콕 · Fly"],
    ["LpphVaY9qBs", "2025.05.02 방콕 · Teenager"],
    ["zzStzQMDx1A", "2025.05.03 방콕 · BOUNCE"],
    ["uHkAZtXP0DE", "2025.05.03 방콕 · DIVE"]
  ],
  "GOT7 〈HOMECOMING with I GOT 7〉":[
    ["NJWCc_Jg2o0", "2022.05.21 서울 · 딱 좋아"],
    ["hXWwhmmTl-s", "2022.05.21 서울 · Playground"],
    ["GEU67gnhJgA", "2022.05.21 서울 · 첫날 소감"],
    ["n-aML4iFY0s", "2022.05.22 서울 · A"],
    ["zt4ycuZuOZk", "2022.05.22 서울 · AURA"],
    ["go0TWmnEfdE", "2022.05.22 서울 · OUT"],
    ["FMabptgNlkQ", "2022.05.22 서울 · Don't Leave Me Alone"]
  ],
  "GOT7 〈KEEP SPINNING〉":[
    ["IenCz85FBX8", "2019.06.16 서울 · PAGE"],
    ["hityLnFJn-w", "2019.06.16 서울 · 하지하지마 (Remix)"],
    ["7ApKCwSf3Os", "2019.06.16 서울 · Teenager (Remix)"],
    ["yT1FBUWYTDI", "2019.06.16 서울 · 솔로 & 유닛"],
    ["GUJgpuowlfg", "2019.06.16 서울 · 솔로 & 유닛 무대"],
    ["bttDx8f4Fh8", "2019.06.30 토론토 · PAGE"],
    ["5xC3mf-2Qpk", "2019.06.30 토론토 · 딱 좋아"],
    ["LO3e-X5tQto", "2019.06.30 토론토 · 안 보여"],
    ["uLhhz5rUK2c", "2019.07.03 댈러스 · 하드캐리"],
    ["bvBm_IdeB-c", "2019.07.03 댈러스 · Look"],
    ["K7eL0kORWwY", "2019.07.03 댈러스 · Lullaby"],
    ["hLuHEm4LSMo", "2019.07.03 댈러스 · PAGE"],
    ["MGk3tMGJtRE", "2019.07.10 오클랜드 · Lullaby"],
    ["uJyZ9nuPvfA", "2019.08.22 시드니 · PAGE"],
    ["9kamIMXNKbc", "2019.08.22 시드니 · 지켜줄게"],
    ["11cSwguTg38", "2019.08.25 멜버른 · Paradise"],
    ["OJlzTyZL6Mg", "2019.08.25 멜버른 · 안 보여"],
    ["ZeY1ZdZN5xs", "2019.08.25 멜버른 · PAGE"],
    ["n_U9up8TSMw", "2019.10 베를린 · PAGE"],
    ["bXSSVDCyXOk", "2019.10.16 마드리드 · I Am Me"]
  ],
  "GOT7 2019 FAN FEST 〈SEVEN SECRETS〉":[
    ["YGrCrs1w6I4", "2019.09.07 방콕 · PAGE"],
    ["TPPUb9VV4Do", "2019.09.07 방콕 · ECLIPSE"],
    ["iENxEYQXRrs", "2019.09.07 방콕 · Paradise"]
  ],
  "GOT7 Japan Tour 2019 〈Our Loop〉":[
    ["wLc1jZTnd9c", "2019.08.04 고베 · ANGEL"],
    ["nO7uBag7gYk", "2019.08.04 고베 · LOVE LOOP (Remix)"],
    ["eLFHnn1BmK4", "2019.08.06 나고야 · I WON'T LET YOU GO"],
    ["hKMEyvoCG-w", "2019.08.06 나고야 · Lion Boy"],
    ["Z7WXx97Rd2k", "2019.08.06 나고야 · Shining on You"],
    ["e0aoaTuK7_M", "2019.08.18 후쿠오카 · Summer Vibes"],
    ["3m5KGwyYPyY", "2019.08.18 후쿠오카 · Lion Boy"],
    ["OJ2HDdJrjEs", "2019.08.18 후쿠오카 · THE New Era"],
    ["MUXkSGKVVtw", "2019.08.18 후쿠오카 · I WON'T LET YOU GO"],
    ["DMUG0HBM900", "2019.08.18 후쿠오카 · LOVE LOOP"],
    ["Ue97HUujDeQ", "2019.08.18 후쿠오카 · Sing for U"]
  ],
  "GOT7 〈축구왕을 꿈꾸며 날아라 갓세븐〉":[
    ["1mClabbcpdk", "2019.01.05 서울 · 우리집 (2PM)"],
    ["zhUc8CEppH0", "2019.01.05 서울 · 랜덤 댄스"],
    ["OQwKZUP3cMs", "2019.01.05 서울 · I Am Me"],
    ["MF15oURTqhY", "2019.01.05 서울 · 우리집 (4K)"],
    ["OKKyScwzXT0", "2019.01.05 서울 · I Am Me"],
    ["Ua9DZIu6XrE", "2019.01.06 서울 · 우리집 (2PM)"]
  ],
  "GOT7 ARENA SPECIAL 2018-2019 〈Road 2 u〉":[
    ["aygJsjd1eKk", "2018.12 도쿄 · 25"],
    ["3VyVuOZUTA4", "2018.12.18 도쿄 · THE New Era"],
    ["XJ0gcXLT4qw", "2018.12.18 도쿄 · I WON'T LET YOU GO"],
    ["iFlxV5kaW1c", "2018.12.19 도쿄 · 25"],
    ["Npmt7thfMpM", "2019.02.03 고베 · THE New Era"],
    ["2NVqDWbxyxE", "2019.02.03 고베 · Paradise"],
    ["vM8IlpRCEPo", "2019.02.03 고베 · 25"]
  ],
  "GOT7 NESTIVAL 2018 〈WINTER TALE〉":[
    ["JvD1TMM0UGs", "2018.12.21 방콕 · 고마워"],
    ["eEk4H9c_zEw", "2018.12.23 방콕 · 토크"]
  ],
  "GOT7 〈EYES ON YOU〉":[
    ["DUDISpV14ok", "2018.05 서울 · Teenager"],
    ["mQDlLr5rNUU", "2018.05 서울 · Beggin' on My Knees"],
    ["9Wk9RlcuY5M", "2018.05 서울 · Never Ever"],
    ["EiaRUkmTXcw", "2018.05 서울 · Girls Girls Girls (Remix)"],
    ["5f0fBv4jo9c", "2018.05 서울 · 고마워"],
    ["1S4EtcSYfZI", "2018.05 서울 · King"],
    ["CEO-dPdqH64", "2018.05 서울 · Firework"],
    ["4nvluEOXp4Y", "2018.05.04 서울 · 고마워"],
    ["mgF-8zMzDrQ", "2018.05.04 서울 · King"],
    ["ViKRmRO97w0", "2018.05.04 서울 · 우리"],
    ["drFeHbekyz0", "2018.05.05 서울 · King"],
    ["9nHJsAQBdfI", "2018.05.06 서울 · Beggin' on My Knees"],
    ["mf4oJ38lpwo", "2018.05.06 서울 · Look"],
    ["dYSgskDAN6c", "2018.05.06 서울 · Face"],
    ["LEK6xkO-fB0", "2018.05.06 서울 · Prove It"],
    ["8TzMNJFolSw", "2018.06.16 타이베이 · Firework"],
    ["iYKPKtvPEAg", "2018.07.06 로스앤젤레스 · 마무리 인사"]
  ],
  "GOT7 Japan Fan Connecting Hall Tour 2018 〈THE New Era〉":[
    ["PFKmRrl7IPA", "2018.05 오사카 · TWO (유닛)"],
    ["l5MayhnQaiM", "2018.05.28 나고야 · THE New Era"],
    ["XiNq_PJUaps", "2018.05.28 나고야 · TURN UP"],
    ["l4ETrRApfFk", "2018.05.28 나고야 · 댄스"],
    ["lsIbCi-T5X0", "2018.05.28 나고야 · TWO 댄스"]
  ],
  "GOT7 〈아가새 연구론〉":[
    ["0eKWqhIiJtI", "2018.02.03 서울 · 얼굴로 말해요"],
    ["p_vskfj2cBo", "2018.02.04 서울 · 랜덤 플레이 댄스"],
    ["bVR_WzoyUfM", "2018.02.04 서울 · Remember You"],
    ["EdYRKFQf68U", "2018.02.04 서울 · 랜덤 댄스"],
    ["uN5knuJpvPU", "2018.02.04 서울 · 1:31AM"]
  ],
  "GOT7 Japan Tour 2017 〈TURN UP〉":[
    ["S25jCOcV5tY", "2017.11.12 후쿠오카 · 게임 타임"]
  ],
  "GOT7 TOUR 2017 〈NESTIVAL〉":[
    ["42ocIarsUiE", "2017.06.18 방콕 · 토크 (진영 & 마크)"]
  ],
  "GOT7 해외 팬미팅 2017":[
    ["8f5qLWUDO8A", "2017.04.20 시드니 · OUT"]
  ],
  "GOT7 〈달빛 아래 우리〉":[
    ["skAY35-NXFY", "2017.02.05 서울 · 소감"],
    ["YSenzZfbbg4", "2017.02.05 서울 · Skyway"]
  ],
  "GOT7 해외 팬미팅 2016":[
    ["duuXGGJQbgQ", "2016.12.21 세부 · BOOM X 3"],
    ["N9TfVNzFiEw", "2016.12.23 마닐라 · No Jam"]
  ],
  "JYP NATION 〈MIX & MATCH〉":[
    ["kucMOFcqq6U", "2016.08.07 서울 · 그녀는 예뻤다"],
    ["MmczBuoRMys", "2016.08.07 서울 · 미친거 아니야? (2PM)"]
  ],
  "GOT7 〈FLY〉":[
    ["CKcq2HXuCKg", "2016.04 서울 · REWIND"],
    ["KcM4dOyXpZ4", "2016.05.14 오사카 · 이.별."],
    ["wg3ggjZ9AjM", "2016.06.18 광저우 · Me Gustas Tu (여자친구)"],
    ["K5lnarTxe5s", "2016.06.18 광저우 · Back To Me"],
    ["K6ThURwr8bw", "2016.06.18 광저우 · HOME RUN"],
    ["fncRxPrM-Qk", "2016.07.03 시카고 · Higher (마크 & 진영)"]
  ],
  "GOT7 Japan Tour 2016 〈モリ↑ガッテヨ〉":[
    ["fyWItPjf5Kc", "2016.02.28 치바 · 따라와"]
  ],
  "GOT7 해외 팬미팅 2015":[
    ["-WHda1KRV2w", "2015.03 방콕 · 너란 걸"],
    ["3LA7zVEExQQ", "2015.03.21 쿠알라룸푸르 · BOUNCE"],
    ["7cN7fgkFHic", "2015.06.07 도쿄 · LOVE TRAIN"],
    ["ls7vI4TM0nw", "2015.06.10 오사카 · O.M.G"]
  ]
};
