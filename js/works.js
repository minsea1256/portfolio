// 작업 목록. 작업을 추가하려면 { } 묶음을 하나 복사해 내용을 바꾸면 화면, 필터, 목록에 자동으로 나옵니다.
// 순서는 작업 시작일이 최신인 것부터입니다. 번호도 이 순서를 따라 붙습니다.
// kind: Project / Redesign / Web design / Game / Shopping mall
// image: 홈페이지 메인 화면. 썸네일과 상세 창에 같이 씁니다(가로 1400, 세로 1094 비율).
// back: 상세 창에서 이미지를 자르지 않고 다 보여줄 때 남는 자리에 칠할 색(없어도 됨)
// text: 설명, pages: 주요 화면
var WORKS = [
    {
        title: '조각보', type: 'Block puzzle game', kind: 'Game', image: 'img/main_jogakbo.jpg', back: '#d3c39f',
        date: '2026', tool: 'html/css, JavaScript',
        text: '조각을 놓아 줄을 채우는 블록 퍼즐 게임입니다. 양피지색 바탕에 코발트색 판과 감색 버튼을 쓰고, 블록에 표정을 넣었습니다. 매주 바뀌는 30단계 모험을 깨거나 혼자 점수를 쌓을 수 있고, 친구와 같은 조각을 받아 3분 동안 1:1로 겨룰 수도 있습니다. 코인을 모아 배경과 블록 모양을 바꾸고, 폰에 앱처럼 추가할 수 있습니다.',
        pages: '첫 화면, 모험 지도, 혼자 하기, 1:1 초대 대결, 기록 대결, 리워드',
        links: [['Play', 'https://minseo0-0.github.io/jogakbo/']]
    },
    {
        title: '레더랑', type: 'Cafe24 shopping mall', kind: 'Shopping mall', image: 'img/main_leatherrang.jpg',
        date: '2025.08 ~', people: '1명', tool: 'Cafe24, CSS',
        text: '가죽 원단과 도구, 부자재를 파는 가죽공예 쇼핑몰의 리뉴얼 작업입니다. 구매한 카페24 스킨을 바탕으로 리뉴얼을 주도했습니다. 글과 이미지를 교체하고 레이아웃과 CSS를 다듬었으며, 잘못 연결된 링크와 버그를 고쳤습니다. 로그인, 공지사항, 상품 리스트 페이지를 크게 수정하고 혜택과 기획전 페이지를 새로 만들었습니다.',
        pages: '메인, 로그인, 공지사항, 상품 리스트, 혜택, 기획전',
        links: [['Site', 'https://leatherrang.com/']]
    },
    {
        title: 'CGV', type: 'Redesign', kind: 'Redesign', image: 'img/main_cgv.jpg',
        date: '2024.08.05 ~ 2024.08.16', people: '1명', role: '기획 100% / 디자인 100%',
        tool: 'html/css, JavaScript, figma, git',
        text: '기존 CGV 홈페이지를 제 스타일로 리디자인했습니다. 첫 화면에 영화 예고편을 크게 깔고 줄거리와 예매 버튼을 그 위에 올렸으며, 바로 아래에서 상영작 포스터를 넘겨 볼 수 있습니다. 짙은 남색 바탕에 CGV의 빨강을 버튼 색으로 썼습니다.',
        pages: '예고편과 상영작, 이벤트, 특별관, 패키지와 관람권, 공지사항과 고객센터',
        links: [['Design', 'https://minsea1256.github.io/re-design-cgv/'], ['Original', 'https://www.cgv.co.kr/']]
    },
    {
        title: '한잔', type: 'Mini shopping mall', kind: 'Project', image: 'img/main_hanjan.jpg',
        date: '2024.06.03 ~ 2024.07.17', people: '4명', role: '기획 100% / 디자인 100%',
        tool: 'html/css, JavaScript, mysql, vue3, Laravel, figma, jira, git',
        text: '전통주를 소개하기 위해 제작한 반응형 미니쇼핑몰입니다. 큰 상품 사진 슬라이드로 시작해 전통주 이야기, 계절별 추천 술, 후기로 이어지고, 탁주와 과실주, 증류주, 약·청주로 나누어 술을 찾아볼 수 있습니다. 다크 모드도 지원합니다. 프로젝트 진행 중의 개인 정리와 상세한 설명은 노션에 있습니다.',
        pages: '메인, 상품 목록과 검색, 상품 상세, 장바구니, 주문, 회원, 후기, 문의, 관리자',
        links: [['Design', 'https://minsea1256.github.io/portfolio/hanjan/'], ['Notion', 'https://invited-eucalyptus-704.notion.site/b291f725a0d64774a9b684b1b0a96bad?pvs=4']]
    },
    {
        title: '산해들', type: 'Web redesign', kind: 'Redesign', image: 'img/main_sanhaedeul.jpg',
        date: '2024.05.14 ~ 2024.05.20', people: '1명', role: '기획 100% / 디자인 100%',
        tool: 'html/css, Photoshop, git',
        text: '육수와 소스를 만드는 산해들 웹 사이트의 리뉴얼 디자인입니다. 첫 화면에 음식 사진을 크게 넣고, 소스는 영업용과 가정용으로 나누어 용도별로 고르게 했습니다. 흰 바탕에 로고의 초록과 주황을 버튼 색으로 썼습니다.',
        pages: '메인, 영업용 소스, 가정용 소스, 주요 사업 분야, 온라인 개설 문의',
        links: [['Design', 'https://minsea1256.github.io/sandeulhae/'], ['Original', 'http://www.shdfood.co.kr/']]
    },
    {
        title: 'Pixel Forest', type: 'Todo list', kind: 'Project', image: 'img/main_pixel.jpg',
        date: '2024.04.03 ~ 2024.04.18', people: '3명', role: '기획 100% / 디자인 100%',
        tool: 'html/css, php, mysql, figma, jira, git',
        text: '픽셀 컨셉의 todo list입니다. 숲을 배경으로 창 하나를 띄운 화면에서 달력의 날짜를 눌러 할 일을 적고 완료 표시를 합니다. 오늘, 이번 주, 이번 달에 얼마나 끝냈는지 막대로 보여 주고, 픽셀 캐릭터 4종 중에서 하나를 고를 수 있습니다. 노션에는 todo list 회의자료를 정리했습니다.',
        pages: '로그인, 메인 달력, 하루 목록, 작성, 상세, 수정, 삭제',
        links: [['Design', 'https://minsea1256.github.io/portfolio/pixel-forest/'], ['Notion', 'https://www.notion.so/d433f0c21f1442bca83d768837f87539?v=728b4b2894a94eae90f8a1c2d773a893']]
    },
    {
        title: 'IBC펜션', type: 'Web design', kind: 'Web design', image: 'img/main_ibc.jpg',
        date: '2022', people: '1명', role: '기획 100% / 디자인 100%',
        text: '자연에서 쉴 수 있는 컨셉으로 만든 IBC펜션 웹 사이트 디자인입니다. 심플, 깔끔, 통일성을 키워드로 잡고 파란색을 포인트로 썼습니다. 예약하기 쉽도록 메인 사진 바로 아래에 예약 칸을 두었습니다.',
        pages: '메인과 예약, 객실, 펜션 소개, 주변 여행지, 공지사항',
        links: [['Design', 'https://minsea1256.github.io/portfolio/ibc-pension/'], ['Original', 'http://www.w-ibc.com/']]
    }
];
