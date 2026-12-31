// 박진영 아카이브 데이터 — 음악 · 앨범과 라이브 영상
// index.html 이 <script src="data/music.js"> 로 불러옵니다. 형식이 틀리면 이 섹션이 안 보이니 수정 후 꼭 검사하기.

const albums = [
  {t:"Said & Done", sp:"1TnfxlOrAmE8d2ThZxYNnm", am:"6766741783", type:"2nd Mini Album", d:"2026.05.13", mel:13388831, art:"https://cdnimg.melon.co.kr/cm2/album/images/133/88/831/13388831_20260512184549_500.jpg", title:["EVERLOVE"],
   tr:["And Now","EVERLOVE","열일곱 (with 원필 (DAY6))","Different Tracks","나는 괜찮을까요","외사랑 (feat. 최유리)"],
   v:[["rIiGnn_8A4k","EVERLOVE MV"],["IEUqBYNe7Tk","PERFORMANCE"],["paUnBcbgGcA","PET CAM"],["JXxZrDlHDcc","나는 괜찮을까요 SPECIAL CLIP"]], pl:["PLHEJ3or568DCI2i9hjhj5rC20MN2fakdp","Said&Done 재생목록"]},
  {t:"Christmas Fever", sp:"5J2XvmVymUphtXV8lJwhcs", am:"1858172060", type:"Digital Single", d:"2025.12.10", mel:12429443, art:"https://cdnimg.melon.co.kr/cm2/album/images/124/29/443/12429443_20251209164438_500.jpg", title:["Christmas Fever"],
   tr:["Christmas Fever"], v:[["z6mRky6QTCQ","SONG CLIP"]]},
  {t:"Chapter 0: WITH", sp:"30vQSjAJPOlFj0otYyvYki", am:"1664995963", type:"1st Mini Album", d:"2023.01.18", mel:11151380, art:"https://cdnimg.melon.co.kr/cm2/album/images/111/51/380/11151380_20230117172811_500.jpg", title:["Cotton Candy","편지"],
   tr:["Animal","Cotton Candy","너를 만남이란 기적","잘 자","편지"], v:[["vyLbnr3Ssjc","Cotton Candy MV"],["I4EC1mekSr4","PERFORMANCE"],["N47XOdXFjks","편지 MV"]]},
  {t:"DIVE", sp:"4uyM4cCQB9dS18W7YQ1MaH", am:"1578477148", type:"Digital Single (자작곡)", d:"2021.07.29", mel:10665086, art:"https://cdnimg.melon.co.kr/cm2/album/images/106/65/086/10665086_20210729133906_500.jpg", title:["DIVE"],
   tr:["DIVE"], v:[["2WLtAOR5vlE","SPECIAL CLIP"],["NTCfR_pzawg","OFFICIAL AUDIO"]], extra:[["DIVE -Japanese ver.- (2021.09.29)",MEL(10733307)]]},
  {t:"My Youth", sp:"76grHTOkwQm6biHpsUfYas", am:"1698316662", type:"GOT7 'Present : YOU' 수록 솔로곡", d:"2018.09.17", mel:10202720, art:"https://cdnimg.melon.co.kr/cm/album/images/102/02/720/10202720_500.jpg", title:["My Youth"],
   tr:["My Youth"], v:[["T2M6gcFh6Vs","My Youth MV · JYP"],["4-blAZ6y-dA","OFFICIAL AUDIO"]]},
  {t:"그날 (The Day)", sp:"1hS9sefIUJOnfG6qH7HXJ7", am:"1697823278", type:"JJ Project 'Verse 2' 수록 솔로곡", d:"2017.07.31", mel:10083805, art:"https://cdnimg.melon.co.kr/cm/album/images/100/83/805/10083805_500.jpg", title:["그날"],
   tr:["그날"], v:[["Cs18QgTZlUU","OFFICIAL AUDIO"]]}
];

// [구분, 발매일(현지), 음반, 종류, 타이틀곡, 앨범아트, 링크(m:멜론ID 또는 주소), 유튜브 뮤직 재생목록ID?, 애플뮤직 주소?]

const galbums = [
  ["GOT7 한국", "2025.01.20", "WINTER HEPTAGON", "미니 앨범", "PYTHON", "https://cdnimg.melon.co.kr/cm2/album/images/116/95/430/11695430_20250120091211_500.jpg", "m:11695430", "OLAK5uy_kP5IwnZiLzQWbFD9D92YNToWIMvNED9XI", "https://music.apple.com/kr/album/1791072309"],
  ["GOT7 한국", "2022.05.23", "GOT7", "미니 앨범", "NANANA", "https://cdnimg.melon.co.kr/cm2/album/images/109/64/498/10964498_20220523143453_500.jpg", "m:10964498", "OLAK5uy_lkg6jqCC3bCPZDAovLeNSUr3Vmp9FKtik", "https://music.apple.com/kr/album/1624841912"],
  ["GOT7 한국", "2021.02.20", "Encore", "디지털 싱글", "앙코르 (Encore)", "https://cdnimg.melon.co.kr/cm2/album/images/105/67/640/10567640_20210219164305_500.jpg", "m:10567640", "OLAK5uy_m-F3jxHGmCEXdpRgW78Q18bIF9ovlwRQI", "https://music.apple.com/kr/album/1553899867"],
  ["GOT7 한국", "2020.11.30", "Breath of Love : Last Piece", "정규 4집", "Breath (넌 날 숨 쉬게 해), LAST PIECE", "https://cdnimg.melon.co.kr/cm2/album/images/105/22/330/10522330_20201130164052_500.jpg", "m:10522330", "OLAK5uy_k7h1N9Di6ZbpTP0QJUCfCPEhw1NtSFQzY", "https://music.apple.com/kr/album/1540950424"],
  ["GOT7 한국", "2020.04.20", "DYE", "미니 11집", "NOT BY THE MOON", "https://cdnimg.melon.co.kr/cm2/album/images/104/19/865/10419865_20200420144945_500.jpg", "m:10419865", "OLAK5uy_nFMzpe04Gc0lR5tewig2lFCiIPSCHjK6Y", "https://music.apple.com/kr/album/1508826068"],
  ["GOT7 한국", "2019.11.04", "Call My Name", "미니 10집", "니가 부르는 나의 이름", "https://cdnimg.melon.co.kr/cm2/album/images/103/47/238/10347238_500.jpg", "m:10347238", "OLAK5uy_nOp9-BkVCEpevQ2-f8TqFMqAqpnIMhIAE", "https://music.apple.com/kr/album/1485865658"],
  ["GOT7 한국", "2019.05.20", "SPINNING TOP : BETWEEN SECURITY & INSECURITY", "미니 9집", "ECLIPSE", "https://cdnimg.melon.co.kr/cm/album/images/102/87/713/10287713_500.jpg", "m:10287713", "OLAK5uy_mF-QueHw0b3SDskTTeqpEMfveLR8TAM10", "https://music.apple.com/kr/album/1463863187"],
  ["GOT7 한국", "2018.12.03", "'Present : YOU' &ME Edition", "정규 3집 리패키지", "Miracle", "https://cdnimg.melon.co.kr/cm/album/images/102/28/521/10228521_500.jpg", "m:10228521", "OLAK5uy_m_D_IDgJbaRSnyHn_eFgonghLHewc9DJM", "https://music.apple.com/kr/album/1445358580"],
  ["GOT7 한국", "2018.09.17", "Present : YOU", "정규 3집", "Lullaby", "https://cdnimg.melon.co.kr/cm/album/images/102/02/720/10202720_500.jpg", "m:10202720", "OLAK5uy_myfQSsoZzpH_jGWOPBa1OKaHVRCyX1qgE", "https://music.apple.com/kr/album/1436467374"],
  ["GOT7 한국", "2018.03.12", "Eyes On You", "미니 8집", "Look", "https://cdnimg.melon.co.kr/cm/album/images/101/43/538/10143538_500.jpg", "m:10143538", "OLAK5uy_lG6O-mP4uFiFg_8Pr48pbudXqG_IMnQE0", "https://music.apple.com/kr/album/1358097851"],
  ["GOT7 한국", "2017.10.10", "7 for 7", "미니 7집", "You Are", "https://cdnimg.melon.co.kr/cm/album/images/101/00/724/10100724_500.jpg", "m:10100724", "OLAK5uy_m9du5GQy_NjS2Sgi5_1Y4DhSVtl6ieKCk", "https://music.apple.com/kr/album/1294538683"],
  ["GOT7 한국", "2017.03.13", "FLIGHT LOG : ARRIVAL", "미니 6집", "Never Ever", "https://cdnimg.melon.co.kr/cm/album/images/100/45/314/10045314_500.jpg", "m:10045314", "OLAK5uy_nLP5WLoNjSDn_WX4qdfKwFgO45idatUCg", "https://music.apple.com/kr/album/1214758960"],
  ["GOT7 한국", "2016.09.27", "FLIGHT LOG : TURBULENCE", "정규 2집", "하드캐리", "https://cdnimg.melon.co.kr/cm/album/images/100/01/210/10001210_500.jpg", "m:10001210", "OLAK5uy_miCnhaGe-xIKEwuspyrvWsu_MeZDOFP6c", "https://music.apple.com/kr/album/1159240554"],
  ["GOT7 한국", "2016.04.12", "HOME RUN", "디지털 싱글", "HOME RUN", "https://cdnimg.melon.co.kr/cm/album/images/026/79/016/2679016_500.jpg", "m:2679016", "OLAK5uy_kMrEqj4nSQAycfcLGUP58WPLaN6Z-UE6Y", "https://music.apple.com/kr/album/1102632137"],
  ["GOT7 한국", "2016.03.21", "FLIGHT LOG : DEPARTURE", "미니 5집", "Fly", "https://cdnimg.melon.co.kr/cm/album/images/026/74/222/2674222_500.jpg", "m:2674222", "OLAK5uy_kQthM4BYGpaNycx9dJHztM-ZZGopMG9Rg", "https://music.apple.com/kr/album/1095139269"],
  ["GOT7 한국", "2015.11.23", "MAD Winter Edition", "미니 4집 리패키지", "고백송", "https://cdnimg.melon.co.kr/cm/album/images/026/52/165/2652165_500.jpg", "m:2652165", "OLAK5uy_kbwiWZ2oSz-2aO-NFU1XAy0y_URpJcKeM", "https://music.apple.com/kr/album/1061499829"],
  ["GOT7 한국", "2015.09.29", "MAD", "미니 4집", "니가 하면", "https://cdnimg.melon.co.kr/cm/album/images/026/42/372/2642372_500.jpg", "m:2642372", "OLAK5uy_ltaMw8Z-8e30VjLKJhBQ11ZCbLrVpwuc0", "https://music.apple.com/kr/album/1044537487"],
  ["GOT7 한국", "2015.07.13", "Just right", "미니 3집", "딱 좋아 (Just right)", "https://cdnimg.melon.co.kr/cm/album/images/023/28/888/2328888_500.jpg", "m:2328888", "OLAK5uy_kkiTOIzrNBf_G5Csr8fkeLtCxccfmZUuA", "https://music.apple.com/kr/album/1018652076"],
  ["GOT7 한국", "2014.11.18", "Identify", "정규 1집", "하지하지마", "https://cdnimg.melon.co.kr/cm/album/images/022/90/454/2290454_500.jpg", "m:2290454", "OLAK5uy_m8B-NQfuYQQWQ0_T6bVfX945wQaU_B7G0", "https://music.apple.com/kr/album/942517529"],
  ["GOT7 한국", "2014.06.23", "GOT♡", "미니 2집", "A", "https://cdnimg.melon.co.kr/cm/album/images/022/62/060/2262060_500.jpg", "m:2262060", "OLAK5uy_klCQBSR5MNkekVbbD0FgwVMAUj8i8E-WM", "https://music.apple.com/kr/album/892276874"],
  ["GOT7 한국", "2014.01.20", "Got it?", "미니 1집", "Girls Girls Girls", "https://cdnimg.melon.co.kr/cm/album/images/022/26/527/2226527_500.jpg", "m:2226527", "OLAK5uy_nQqZ7zcxIHidYZRzZXo0xBd6o3kwYZ9Lw", "https://music.apple.com/kr/album/802694655"],
  ["GOT7 일본", "2019.12.18", "LOVE LOOP 〜Sing for U Special Edition〜", "미니 4집 스페셜 에디션", "Sing for U", "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/f1/b4/f9/f1b4f9e8-11ca-a064-1130-976a00df6e72/jacket_EJXX00064B00Z_550.jpg/200x200bb.jpg", "https://music.apple.com/jp/album/1536185223"],
  ["GOT7 일본", "2019.07.31", "LOVE LOOP", "미니 4집", "LOVE LOOP", "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/c8/87/2d/c8872d40-daac-1dc2-289e-c164f1d3887c/jacket_EJXX00055B00Z_550.jpg/200x200bb.jpg", "https://music.apple.com/jp/album/1538126804"],
  ["GOT7 일본", "2019.01.30", "I WON'T LET YOU GO", "미니 3집", "I WON'T LET YOU GO", "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/11/d2/01/11d20125-dae7-3dd3-3da3-dee67f80d41f/jacket_EJXX00045B00Z_550.jpg/200x200bb.jpg", "https://music.apple.com/jp/album/1538126428"],
  ["GOT7 일본", "2018.06.20", "THE New Era", "싱글 5th", "THE New Era", "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/d1/e5/e1/d1e5e1ec-ec01-bbf8-8751-122b6aa98e1b/jacket_EJXX00030B00Z_550.jpg/200x200bb.jpg", "https://music.apple.com/jp/album/1538126279"],
  ["GOT7 일본", "2017.11.15", "TURN UP", "미니 2집", "TURN UP", "https://is1-ssl.mzstatic.com/image/thumb/Music114/v4/21/17/b2/2117b27f-1b7d-fc64-77aa-7bbb864cd350/jacket_EJXX00020B00Z_550.jpg/200x200bb.jpg", "https://music.apple.com/jp/album/1536182640"],
  ["GOT7 일본", "2017.05.24", "MY SWAGGER", "싱글 4th", "MY SWAGGER", "https://is1-ssl.mzstatic.com/image/thumb/Music114/v4/6b/ba/1a/6bba1aaf-9fb6-45b4-3791-448dacf7c0d5/jacket_ESCL04874B00Z_550.jpg/200x200bb.jpg", "https://music.apple.com/jp/album/1538132415"],
  ["GOT7 일본", "2016.11.16", "Hey Yah", "미니 1집", "Hey Yah", "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/4b/10/bd/4b10bd9c-ad42-5076-b276-e5d883e72c1d/jacket_ESCL04778B00Z_550.jpg/200x200bb.jpg", "https://music.apple.com/jp/album/1536274574"],
  ["GOT7 일본", "2016.02.03", "モリ↑ガッテヨ (Moriagatteyo)", "정규 1집", "Yo モリアガッテ Yo", "https://cdnimg.melon.co.kr/cm/album/images/027/02/226/2702226_500.jpg", "m:2702226", "", "https://music.apple.com/jp/album/1538901509"],
  ["GOT7 일본", "2015.09.23", "LAUGH LAUGH LAUGH", "싱글 3rd", "LAUGH LAUGH LAUGH", "https://cdnimg.melon.co.kr/cm/album/images/026/62/456/2662456_500.jpg", "m:2662456", "", "https://music.apple.com/jp/album/1536272904"],
  ["GOT7 일본", "2015.06.10", "LOVE TRAIN", "싱글 2nd", "LOVE TRAIN", "https://cdnimg.melon.co.kr/cm/album/images/026/61/969/2661969_500.jpg", "m:2661969", "", "https://music.apple.com/jp/album/1536272523"],
  ["GOT7 일본", "2014.10.22", "AROUND THE WORLD", "싱글 1st (일본 데뷔)", "AROUND THE WORLD", "https://cdnimg.melon.co.kr/cm/album/images/023/00/899/2300899_500.jpg", "m:2300899", "", "https://music.apple.com/jp/album/1536271947"],
  ["JJ Project", "2017.07.31", "Verse 2", "미니 앨범", "내일, 오늘", "https://cdnimg.melon.co.kr/cm/album/images/100/83/805/10083805_500.jpg", "m:10083805", "OLAK5uy_l4irP5qH7MNner4ZNfe_bfwf2a_--g3ik", "https://music.apple.com/kr/album/1280903184"],
  ["JJ Project", "2012.07.18", "MBC뮤직 'MM Choice' Part.2", "디지털 싱글", "나나나", "https://cdnimg.melon.co.kr/cm/album/images/021/37/618/2137618_500.jpg", "m:2137618"],
  ["JJ Project", "2012.05.20", "Bounce", "싱글", "Bounce", "https://cdnimg.melon.co.kr/cm/album/images/021/24/582/2124582_500.jpg", "m:2124582", "OLAK5uy_nPthAxNVKRW_YSd5-OkM6LSUNe06QJGJA", "https://music.apple.com/kr/album/837072525"]
];

// GOT7 일본 음반 공식 뮤직비디오 (GOT7 Japan Official) — 발매일: [영상ID, 팝업에 보일 이름] · 음반 줄에 유튜브 아이콘으로 나옴
// 2016.02.03 モリ↑ガッテヨ는 공식 영상이 없어 비움 (2026.12.30)
const gmv = {
  "2019.12.18":["WZ7eorpk9Sw","Sing for U Memorial ver. MV"],
  "2019.07.31":["e9HhcwKH2L0","LOVE LOOP MV"],
  "2019.01.30":["WcDz0Z-bN8M","I WON'T LET YOU GO MV"],
  "2018.06.20":["c4oSQ_RfniY","THE New Era MV"],
  "2017.11.15":["lAl84FNXxs0","TURN UP MV"],
  "2017.05.24":["ADUNlpdQUc0","MY SWAGGER MV"],
  "2016.11.16":["TILcG-D0KgI","Hey Yah MV"],
  "2015.09.23":["QnttrgiMYHg","LAUGH LAUGH LAUGH MV (Short Ver.)"],
  "2015.06.10":["RF8xDuagWbY","LOVE TRAIN MV (Short Ver.)"],
  "2014.10.22":["qJK-SR7JGc4","AROUND THE WORLD MV"]
};

// 작사 · 작곡 참여곡의 공식 유튜브 영상 {곡명: 영상 ID} — 솔로곡은 위쪽 플레이리스트에서 자동으로 연결 · 공식 영상이 없는 곡은 아이콘 없음
const crv = {
  "her":"GQUVZ6ndo7c",
  "우리가 할 수 있는 말은. (Yours Truly,)":"CzT0MueF27I",
  "Don't Care About Me":"EyckZ6i5KKc",
  "앙코르 (Encore)":"tAe0yUEzAaI",
  "WAVE":"60GIm_0NvBw",
  "LOVE YOU BETTER":"jectDf2wrEo",
  "RUN AWAY":"W7x6tkay2OA",
  "끝 (The End)":"HwX2HySvv6Y",
  "Higher":"BJ-bQ5fI0ag",
  "King":"-LVkxR_pp1s",
  "I Am Me":"EV3IOH6Xr_w",
  "고마워 (Thank You)":"30hPWz7wK9c",
  "Firework":"qsSPTaev6PE",
  "Coming Home":"ucfBW2sRwgE",
  "내일, 오늘 (Tomorrow, Today)":"of0ZWoUkHHg",
  "On&On":"ypZlV9Ee14E",
  "Don't Wanna Know":"JK61_zM_utw",
  "Paradise":"5KTZN4v7Yfc",
  "Mayday":"XDb6w3jBayM",
  "못하겠어 (Can't)":"uFj-VYBiTP4",
  "이.별 (To Star)":"4ct_NaWyM8U"
};

// 진영 작사 · 작곡 참여곡 — 한국음악저작권협회(KOMCA) 등록 36곡과 대조함 (2026.12.22) · 새 곡이 나오면 맨 위에 추가
// [구분, 발매일, 곡명, 음반, 메모, 작사(쉼표로 구분), 작곡(쉼표로 구분)] — 진영은 "진영", 작사가 GOT7 단체 이름이면 "GOT7"
const credits = [
  ["박진영 솔로", "2026.05.13", "EVERLOVE", "Said & Done", "타이틀곡", "이형석,진영,박다혜,David Amber,Edwin Honoret,Grant \"YOG$\" Yarber,Grant Sayler", "David Amber,Edwin Honoret,Grant \"YOG$\" Yarber,Grant Sayler"],
  ["박진영 솔로", "2026.05.13", "열일곱 (with 원필 (DAY6))", "Said & Done", "", "진영,원필", "Chaz Jackson,Romello Rozier,AJ Melvin,Kosmic"],
  ["박진영 솔로", "2025.12.10", "Christmas Fever", "Christmas Fever", "타이틀곡", "이형석,진영,박다혜,Chaz Jackson,AJ Melvin,Joey Esperance", "Chaz Jackson,AJ Melvin,Joey Esperance,Kosmic"],
  ["GOT7 한국", "2025.01.20", "her", "WINTER HEPTAGON", "", "진영", "진영,Distract,82oom,Noah"],
  ["GOT7 한국", "2025.01.20", "우리가 할 수 있는 말은. (Yours Truly,)", "WINTER HEPTAGON", "GOT7 공동 작사", "GOT7", "Def.,Wuk"],
  ["박진영 솔로", "2023.01.18", "Animal", "Chapter 0: WITH", "", "진영", "진영,Distract,Brian Cho"],
  ["박진영 솔로", "2023.01.18", "Cotton Candy", "Chapter 0: WITH", "타이틀곡", "진영", "진영,Distract,Ludwig Lindell"],
  ["박진영 솔로", "2023.01.18", "너를 만남이란 기적", "Chapter 0: WITH", "", "진영", "진영,Distract,Secret Weapon"],
  ["박진영 솔로", "2023.01.18", "잘 자", "Chapter 0: WITH", "", "진영", "진영,Distract,Ludwig Lindell"],
  ["박진영 솔로", "2023.01.18", "편지", "Chapter 0: WITH", "타이틀곡", "진영", "안영민"],
  ["GOT7 한국", "2022.05.23", "Don't Care About Me", "GOT7", "진영 & 유겸", "진영,유겸", "진영,유겸,Distract,Ludwig Lindell"],
  ["박진영 솔로", "2021.07.29", "DIVE", "DIVE", "타이틀곡", "진영", "진영,Distract,Ludwig Lindell"],
  ["GOT7 한국", "2021.02.20", "앙코르 (Encore)", "Encore", "보컬 디렉팅도 참여", "진영", "진영,Trippy"],
  ["GOT7 한국", "2020.11.30", "WAVE", "Breath of Love : Last Piece", "", "진영,Distract", "진영,Distract,Ludwig Lindell"],
  ["GOT7 한국", "2020.04.20", "LOVE YOU BETTER", "DYE", "", "진영,조미양,room 102", "Frederik Jyll,BLSSD"],
  ["GOT7 한국", "2019.11.04", "RUN AWAY", "Call My Name", "", "VENDORS,진영,류다솜", "Christian Fast,Henrik Nordenback,Jimmy Claeson"],
  ["GOT7 한국", "2019.05.20", "끝 (The End)", "SPINNING TOP : BETWEEN SECURITY & INSECURITY", "", "진영", "진영,Distract,Secret Weapon"],
  ["GOT7 일본", "2019.01.30", "ZERO", "I WON'T LET YOU GO", "", "진영,Co-sho", "진영,Secret Weapon,Distract"],
  ["GOT7 일본", "2019.01.30", "25", "I WON'T LET YOU GO", "진영 & 유겸 · 초회한정반 D", "Distract,진영,유겸,Co-sho", "Distract,유겸,진영,Secret Weapon"],
  ["GOT7 한국", "2018.12.03", "Higher", "'Present : YOU' &ME Edition", "마크 & 진영", "진영,마크", "진영,Distract,Secret Weapon"],
  ["GOT7 한국", "2018.12.03", "King", "'Present : YOU' &ME Edition", "진영 & 뱀뱀", "진영,뱀뱀", "진영,뱀뱀,FRANTS"],
  ["GOT7 한국", "2018.09.17", "My Youth", "Present : YOU", "진영 솔로곡", "진영,Distract", "진영,Distract,Tobias Karlsson,Sangmi Kim"],
  ["GOT7 한국", "2018.09.17", "I Am Me", "Present : YOU", "", "진영,Distract", "진영,Distract,Ludwig Lindell"],
  ["GOT7 일본", "2018.06.20", "2 (TWO)", "THE New Era", "마크 & 진영 & 유겸 · 초회한정반 C", "진영,마크,유겸,Distract,Samuelle Soung", "진영,마크,유겸,Distract,Secret Weapon"],
  ["GOT7 한국", "2018.03.12", "고마워 (Thank You)", "Eyes On You", "", "진영", "진영,Distract,Matthew Weedon,Charlie Tenku,Stephen Langstaff"],
  ["GOT7 한국", "2017.10.10", "Firework", "7 for 7", "", "진영,Distract", "진영,Distract,Secret Weapon"],
  ["JJ Project", "2017.07.31", "Coming Home", "Verse 2", "", "진영,Distract", "진영,Distract,Secret Weapon"],
  ["JJ Project", "2017.07.31", "내일, 오늘 (Tomorrow, Today)", "Verse 2", "타이틀곡", "J.Y. Park,진영,Defsoul", "이우민,Mayu Wakisaka"],
  ["JJ Project", "2017.07.31", "On&On", "Verse 2", "", "Defsoul,진영,mr.cho", "Defsoul,진영,mr.cho,청담동박건우"],
  ["JJ Project", "2017.07.31", "Don't Wanna Know", "Verse 2", "", "Defsoul,진영", "Devine Channel"],
  ["JJ Project", "2017.07.31", "그날 (The Day)", "Verse 2", "진영 솔로곡", "진영,적재,추대관", "적재,추대관"],
  ["GOT7 한국", "2017.03.13", "Paradise", "FLIGHT LOG : ARRIVAL", "진영 & 뱀뱀", "진영,뱀뱀,Distract", "진영,Secret Weapon,Distract"],
  ["GOT7 한국", "2016.09.27", "Mayday", "FLIGHT LOG : TURBULENCE", "", "진영", "진영,Distract,Secret Weapon"],
  ["GOT7 한국", "2016.03.21", "못하겠어 (Can't)", "FLIGHT LOG : DEPARTURE", "랩 메이킹도 참여", "진영,마크", "진영,Secret Weapon,Distract"],
  ["GOT7 한국", "2015.11.23", "이.별 (To Star)", "MAD Winter Edition", "", "진영", "Andreas Stone Johansson,Matt Wong,Steven Lee"],
  ["JJ Project", "2012.07.18", "나나나 (Ver. MM Choice)", "MBC뮤직 'MM Choice' Part.2", "랩 메이킹 참여", "JB,진영,San E", "김형석"]
];

// [영상ID, 연도, 제목, 설명, 출처, 버튼(선택), 접는 영상 목록(선택)] · 음방 직캠은 여섯째 칸이 접는 영상 목록
const lives = {
  "라이브":[
    ["9oAcTfB8pZQ","2026.12.13 · 서울","외사랑 (with 최유리)","최유리 콘서트 2026 〈머무름〉 ENCORE · 게스트","최유리 Choi Yu Ree"],
    ["5RTyNmoflnw","2026.12.09 · tvN","외사랑","유 퀴즈 온 더 블럭 372회 · 풀버전","유 퀴즈 온 더 튜브"],
    ["zKBIspPTF3E","2026.10.30 · KBS2","EVERLOVE (Band VER.)","더 시즌즈-성시경의 고막남친","KBS Kpop"],
    ["RWH_gbXN3iw","2026.10.30 · KBS2","열일곱 (with 원필)","더 시즌즈-성시경의 고막남친","KBS Kpop"],
    ["Z8BJr3MEqXQ","2026.05.28","외사랑 (with 최유리) 선공개","들어봐! 유리의 숲 2","들어봐! 유리의 숲"],
    ["vhIczTpSM9E","2026.05.26","열일곱 (with 원필) 선공개 라이브","뮤직레시피","1theK Live"],
    ["W-YbtyjWSmo","2026.05.15","Said & Done 컴백 라이브 스테이지","전체 영상 + 곡별 스테이지 캠 5","박진영 PJY",[["PLHEJ3or568DDXdfKfoC14pxHv5-l9tSi9","","pl"]],[["Ct7wzEMTfII","EVERLOVE"],["i4jpSYNNEAk","외사랑"],["FE_CnaZ_AxE","열일곱"],["zl0oOp606nk","나는 괜찮을까요"],["PGSYVw-lR3U","Different Tracks"]]],
    ["Zv7DIcQPJEI","2023.01.20","Cotton Candy & 편지 밴드 라이브","it's Live 10mins","it's Live"],
    ["2WLtAOR5vlE","2021.07.29","DIVE","스페셜 클립","1theK Originals",[["46eDb-MCeZ4","세로 라이브"]]]
  ],
  "커버":[
    ["Ins4TkjnjHo","2026.12.13 · 서울","생각을 멈추다 보면 (with 최유리)","원곡: 최유리 · 최유리 콘서트 2026 〈머무름〉 ENCORE · 게스트","최유리 Choi Yu Ree"],
    ["TnqdGjf6tnU","2026.12.09 · tvN","기억이란 사랑보다","원곡: 이문세 · 유 퀴즈 온 더 블럭 372회 · 풀버전","유 퀴즈 온 더 튜브"],
    ["Ul5T41qRvkA","2026.10.30 · KBS2","영원히","원곡: 성시경 · 더 시즌즈-성시경의 고막남친","KBS Kpop"],
    ["D1Y-xmpuzHg","2026.10.30 · KBS2","서른 즈음에 외","원곡: 김광석 · 더 시즌즈 라이브 모음","KBS 한국방송"],
    ["kZ6et9sanKQ","2026.05.29 · KBS","리무진서비스 EP.217","당신은 참.. (성시경) · All of Me (John Legend) · 거짓말 거짓말 거짓말 (이적)","KBS Kpop"],
    ["to3sjq-CAvA","2026.05.29","생각을 멈추다 보면 (with 최유리)","원곡: 최유리 · 들어봐! 유리의 숲 2","들어봐! 유리의 숲",[["3Vr33LwOK-E","1시간 반복 재생 · 딩고 팝핀"]]],
    ["Lho0YdTRqwc","2025.06.06","City Of Stars (with 이재인 · 정용화)","원곡: Ryan Gosling & Emma Stone · 정용화의 엘피룸 EP.08","정용화의 엘피룸 LP Room"],
    ["2rNXtFeIevY@1059","2022.04.07 · MBC 라디오","서른 즈음에","원곡: 김광석 · GOT7 영재의 친한친구 · 2026.12.25에 올라온 모음 영상의 17분 39초부터","아이돌 라디오 유니버스"],
    ["0IMwrLxImmo","2021.03.25 · 인스타 라이브","At My Worst 외 3곡 (기타 커버)","At My Worst (Pink Sweat$)<br>comethru (Jeremy Zucker)<br>Shallow (Lady Gaga & Bradley Cooper)<br>Best Part (Daniel Caesar & H.E.R.)","rcsj9909"],
    ["bialsd8fY5Y","2018.12.28 · KBS2","이쁘다니까 (with 민혁 · 재현 · 민현)","원곡: 에디킴 · KBS 가요대축제 스페셜 무대 · 몬스타엑스, NCT 127, 워너원 멤버와 함께","KBS Kpop"],
    ["6Xg8w_XzysM","2018.12.02 · MBC","연애","복면가왕 '할리우드 토끼' 2라운드","MBCentertainment"],
    ["rVUlHPx3ta4","2018.11.25 · MBC","널 사랑하지 않아","복면가왕 '할리우드 토끼' 1라운드","MBCentertainment"],
    ["dkP1O3HqVPc","2017.03.24 · 채널A","I Love You","원곡: 포지션 · 싱데렐라 19회 개인기","play 채널A"],
    ["YVKLygHt-LU","2014.02.05 · MBC 라디오","내 여자라니까 (한 소절)","원곡: 이승기 · 윤하의 별이 빛나는 밤에","MBCkpop"]
  ],
  "OST":[
    ["b6RCtAC2ht4","2022.09.14 · CGV","You Can Be Loved (with 백아연)","프린세스 아야 OST · 바리 왕자 목소리 · 뮤직비디오","CGV 공식",[["HPvRF1vGNRo","더빙 메이킹 220906"],["9MmCsSzBcQQ","스페셜 예고편 220824"],["7-6IcBna21A","듀엣 챌린지 · 바리왕자 편 220929"]]],
    ["Qb066IkiK60","2022.06.24","달이 될게","유미의 세포들 시즌2 OST Part 3 · OFFICIAL AUDIO","박진영 PJY"],
    ["287DDtierH8","2018.11.15","이렇게 (Hold Me)","탑매니지먼트 OST · OFFICIAL AUDIO","박진영 PJY"],
    ["cQCIbDx5Iyg","2012.03.02","B급 인생 (with 정진운 · 강소라 · 김지수)","드림하이 2 OST Part 6 · 뮤직비디오","JYP Entertainment"]
  ],
  "음방 직캠":[
    ["tr1JfdQmErs","2025.01 · GOT7","PYTHON","〈WINTER HEPTAGON〉 · 엠카운트다운 250123","M2 MPD직캠",[["tr1JfdQmErs","엠카운트다운 250123 · MPD직캠"],["mEtVCIvOaD0","엠카운트다운 250123 · 입덕직캠"],["38ZsL_rRX9U","뮤직뱅크 250124"],["blWPe_yF_AY","뮤직뱅크 250124 · 얼빡직캠"],["tgKXrgTRpJw","음악중심 250125"],["jhZZURjxGSI","인기가요 250126"],["F5zsdYPV3tk","인기가요 250126 · 페이스캠"]]],
    ["d_-qSnfEajI","2020.12 · GOT7","Breath (넌 날 숨 쉬게 해)","뮤직뱅크 201204","KBS Kpop",[["d_-qSnfEajI","뮤직뱅크 201204"],["rlGABQVi_OA","가요대전 201225"],["kPljdrQQOXs","가요대전 201225 · 페이스캠"]]],
    ["WhQsRUBq-cE","2020.12 · GOT7","LAST PIECE","〈Breath of Love : Last Piece〉 · 음악중심 201205","MBCkpop 예능연구소",[["INfBdE1QOKg","뮤직뱅크 201204"],["WhQsRUBq-cE","음악중심 201205"],["SybkL92_jIs","인기가요 201206"],["Xx6DYDffwDU","인기가요 201206 · 페이스캠"],["9Chcd0FVU1E","가요대축제 201218 · OUT + LAST PIECE"],["aEU4ng58TXY","주간아이돌 201202 · 미방"]]],
    ["WC8DBre-WmU","2020.04 · GOT7","POISON","음악중심 200425 · 행커칩실종사건 🤭","MBCkpop 예능연구소",[["1qP6Qu_mqhw","뮤직뱅크 200424"],["WC8DBre-WmU","음악중심 200425"],["plnewvd1eXg","인기가요 200426 · 페이스캠"],["rlGABQVi_OA","가요대전 201225"],["kPljdrQQOXs","가요대전 201225 · 페이스캠"]]],
    ["vCb7RcJyPgA","2020.04 · GOT7","NOT BY THE MOON","〈DYE〉 · 엠카운트다운 200423","M2 MPD직캠",[["vCb7RcJyPgA","엠카운트다운 200423 · MPD직캠"],["2PttCA2iZM4","엠카운트다운 200423 · 입덕직캠"],["zSDPSf7IKZk","뮤직뱅크 200424"],["vBeD56OJVOE","음악중심 200425"],["L7elrqUWM4M","인기가요 200426"],["ZPy_a4Y5x5A","인기가요 200426 · 페이스캠"],["w6TxjAB4eik","엠카운트다운 200430"],["3HPE9gMgIG0","뮤직뱅크 200501"],["BjGtKLockPQ","음악중심 200502"],["_otAZ68GdqU","인기가요 200503"],["jYWcPrb36eA","주간아이돌 200422 · 미방"],["xIVqr3_szbI","스튜디오 춤 200423 · UNFILTERED"],["CakkrqrWKGY","LIVE PREMIERE 200503 · GOT7"]]],
    ["f2zgPqPRdEw","2020.04 · GOT7","AURA","〈DYE〉 · 엠카운트다운 200423","M2 MPD직캠",[["f2zgPqPRdEw","엠카운트다운 200423"],["7v9R4ORwCAs","LIVE PREMIERE 200502 · GOT7"]]],
    ["9yF7lGzd4Q0","2020.04 · GOT7","Girls Girls Girls (2020 ver.)","주간아이돌 200422 · 미방","ALL THE K-POP",[["9yF7lGzd4Q0","주간아이돌 200422 · 미방"]]],
    ["GUNFnZXvESI","2019.12 · GOT7","안 보여 (Come On)","가요대제전 191231","MBCkpop 예능연구소",[["GUNFnZXvESI","가요대제전 191231"]]],
    ["r4FMkREURqA","2019.11 · GOT7","니가 부르는 나의 이름 (You Calling My Name)","〈Call My Name〉 · 엠카운트다운 191107","M2 MPD직캠",[["r4FMkREURqA","엠카운트다운 191107 · MPD직캠"],["y8d32X6w-Cs","엠카운트다운 191107 · 입덕직캠"],["TC7YrpC3IsI","뮤직뱅크 191108"],["WJrkU2WvDd4","음악중심 191109"],["16wiPmRVdbw","인기가요 191110"],["SPziskcKtDA","인기가요 191110 · 페이스캠"],["LP-haNi3IzU","뮤직뱅크 191115"],["9EWXBagOvaM","음악중심 191116"],["g9jNqtuzoDE","인기가요 191117 · 페이스캠"],["KVizJPAZDfY","가요대축제 191227 · 하지하지마 + 니가 부르는 나의 이름"]]],
    ["uf_qV74hyHo","2019.11 · GOT7","Thursday","〈Call My Name〉 · 엠카운트다운 191107","M2 MPD직캠",[["uf_qV74hyHo","엠카운트다운 191107 · MPD직캠"],["4vxL2au0Z-0","엠카운트다운 191107 · 입덕직캠"],["zU1jnKDxBWk","뮤직뱅크 191122"],["f8Yed9VLiIg","음악중심 191123"],["97rLt2U2SXY","인기가요 191124 · 페이스캠"]]],
    ["hEcNAAbX2OE","2019.11 · GOT7","Crash & Burn","〈Call My Name〉 · 엠카운트다운 191107","M2 MPD직캠",[["hEcNAAbX2OE","엠카운트다운 191107"],["IViHIEO9zfA","인기가요 191110"]]],
    ["CdMWg2Nb9gc","2019.05 · GOT7","ECLIPSE","〈SPINNING TOP〉 · 엠카운트다운 190523","M2 MPD직캠",[["CdMWg2Nb9gc","엠카운트다운 190523 · MPD직캠"],["YXOMZ9KRgmA","엠카운트다운 190523 · 입덕직캠"],["b6mVKJJjN7E","뮤직뱅크 190524"],["WXcMaBOITfc","인기가요 190526"],["ch3Jxvdlwv0","인기가요 190526 · 페이스캠"],["5zR1S_Tpe3A","음악중심 190601"],["eNkF-KU4SpI","인기가요 190602"],["eKzZLLZGV5I","가요대전 191225"]]],
    ["OhqjLjDy4lI","2018.12 · GOT7","MIRACLE","뮤직뱅크 181207","KBS Kpop",[["OhqjLjDy4lI","뮤직뱅크 181207"],["FA3Y8HCki8c","음악중심 181208"]]],
    ["p_sA9oFFivs","2018.09 · GOT7","Lullaby","〈Present : YOU〉 · 컴백쇼 180917","M2 MPD직캠",[["p_sA9oFFivs","컴백쇼 180917"],["iM4ifPdTfWg","엠카운트다운 180920"],["ady0ZNsMXNs","뮤직뱅크 180921"],["2_XRFrKXTnc","음악중심 180922"],["SIRNJQ1ukKQ","음악중심 180922 · 4K"],["aBcpvxNcvG0","뮤직뱅크 180928"],["hQ9IxKRvJX0","음악중심 180929"],["sVJoevWwvXs","음악중심 181006"]]],
    ["npqKU_W62ak","2018.09 · GOT7","I Am Me","〈Present : YOU〉 · 컴백쇼 180917","M2 MPD직캠",[["npqKU_W62ak","컴백쇼 180917"]]],
    ["FY7-o7SExjo","2018.03 · GOT7","Look","〈Eyes On You〉 · 엠카운트다운 180322","M2 MPD직캠",[["iOdmz832oS4","엠카운트다운 180315"],["EpYumXCSAtU","음악중심 180317"],["FY7-o7SExjo","엠카운트다운 180322"],["P86Uqg3UwXM","음악중심 180331"]]],
    ["mnOlhMy3cvo","2017.10 · GOT7","You Are","〈7 for 7〉 · 엠카운트다운 171019","M2 MPD직캠",[["mnOlhMy3cvo","엠카운트다운 171019"]]],
    ["AjK8QqqD5v4","2017.08 · JJ Project","내일, 오늘 (Tomorrow, Today)","〈Verse 2〉 · 엠카운트다운 170810","M2 MPD직캠",[["LzU1MVih7mo","엠카운트다운 170803"],["CKlNKByi1I8","음악중심 170805"],["AjK8QqqD5v4","엠카운트다운 170810"],["xgj185j4jiw","음악중심 170812"]]],
    ["7REjtjU0NB0","2017.03 · GOT7","NEVER EVER","〈FLIGHT LOG : ARRIVAL〉 · 엠카운트다운 170316","M2 MPD직캠",[["7REjtjU0NB0","엠카운트다운 170316"],["9mBqhS63BNs","엠카운트다운 170323"],["46uaxF5lgSk","음악중심 170325"]]],
    ["w8cRHxNHPZ0","2017.03 · GOT7","Q","엠카운트다운 170316","M2 MPD직캠",[["w8cRHxNHPZ0","엠카운트다운 170316"]]],
    ["F_eB7pZSjwY","2016.09 · GOT7","하드캐리 (Hard Carry)","〈FLIGHT LOG : TURBULENCE〉 · 엠카운트다운 160929","M2 MPD직캠",[["F_eB7pZSjwY","엠카운트다운 160929"],["VpIcPvcOeZk","GOT7 공식 161003 · 진영 ver. 세로캠"],["-cq4ZPeGS70","음악중심 161015"],["clPGmim4cps","엠카운트다운 161027"]]],
    ["-GyKc034kys","2016.03 · GOT7","Fly","〈FLIGHT LOG : DEPARTURE〉 · 엠카운트다운 160324 (주니어)","M2 MPD직캠",[["-GyKc034kys","엠카운트다운 160324"],["79xxwCYgawc","음악중심 160329 · GOT7"],["YdLvvQH8XJg","엠카운트다운 160331"],["bZ3XISKI-sY","엠카운트다운 160428 · This Love"]]],
    ["r7brM5I4mEE","2015.10 · GOT7","니가 하면 (If You Do)","〈MAD〉 · 엠카운트다운 151008 (주니어)","M2 MPD직캠",[["r7brM5I4mEE","엠카운트다운 151008"]]],
    ["i1n12HDcw-g","2015.07 · GOT7","딱 좋아 (Just right)","〈Just right〉 · 엠카운트다운 150730 (주니어)","M2 MPD직캠",[["FyRYk6Df6cw","엠카운트다운 150716"],["9sJFrIo79No","음악중심 150720 · JYP"],["i1n12HDcw-g","엠카운트다운 150730"],["XvBG-qZNCB0","가요대전 201225"],["f3-gj6uzQmg","가요대전 201225 · 페이스캠"]]],
    ["PcocZdji5_s","2014.11 · GOT7","하지하지마 (Stop stop it)","〈IDENTIFY〉 · 엠카운트다운 141120 (주니어)","M2 MPD직캠",[["PcocZdji5_s","엠카운트다운 141120"],["gEItp2zI08g","엠카운트다운 150423"]]],
    ["HlA5ScCn_rI","2014.07 · GOT7","A","〈GOT♡〉 · 엠카운트다운 140703 (주니어)","M2 MPD직캠",[["HlA5ScCn_rI","엠카운트다운 140703"]]]
  ]
};
