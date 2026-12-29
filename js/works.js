// 작업 목록. 작업을 추가하려면 { } 묶음을 하나 복사해 내용을 바꾸면 화면, 필터, 목록에 자동으로 나옵니다.
// kind: Project / Redesign / Web design
// image: 정사각형 대표 이미지, detail: 눌렀을 때 보이는 이미지(없으면 image 사용)
var WORKS = [
    {
        title: '한잔', type: 'Mini shopping mall', kind: 'Project', image: 'img/work_hanjan.jpg', detail: 'img/redeing06.png',
        date: '2024.06.03 ~ 2024.07.17', people: '4명', role: '기획 100% / 디자인 100%',
        tool: 'html/css, JavaScript, mysql, vue3, Laravel, figma, jira, git',
        text: '전통주를 소개하기 위해 제작한 반응형 미니쇼핑몰입니다. 프로젝트 진행 중의 개인 정리와 한잔에 대한 상세한 설명은 노션에 있습니다. 사이트는 고급 > 안전하지 않음을 클릭하시면 보실 수 있습니다.',
        links: [['Design', 'https://112.222.157.156:6425/'], ['Notion', 'https://invited-eucalyptus-704.notion.site/b291f725a0d64774a9b684b1b0a96bad?pvs=4']]
    },
    {
        title: 'Pixel Forest', type: 'Todo list', kind: 'Project', image: 'img/work_pixel.jpg', detail: 'img/redeing05.png',
        date: '2024.04.03 ~ 2024.04.18', people: '3명', role: '기획 100% / 디자인 100%',
        tool: 'html/css, php, mysql, figma, jira, git',
        text: '픽셀 컨셉의 todo list입니다. 노션에는 todo list 회의자료를 정리했습니다.',
        links: [['Design', 'http://112.222.157.156:6421/login.php'], ['Notion', 'https://www.notion.so/d433f0c21f1442bca83d768837f87539?v=728b4b2894a94eae90f8a1c2d773a893']]
    },
    {
        title: 'CGV', type: 'Redesign', kind: 'Redesign', image: 'img/work_cgv.jpg', detail: 'img/redeing07.png',
        date: '2024.08.05 ~ 2024.08.16', people: '1명', role: '기획 100% / 디자인 100%',
        tool: 'html/css, JavaScript, figma, git',
        text: '기존 디자인에서 제 스타일로 리디자인을 했습니다.',
        links: [['Design', 'https://minsea1256.github.io/re-design-cgv/'], ['Original', 'https://www.cgv.co.kr/']]
    },
    {
        title: '산해들', type: 'Web redesign', kind: 'Redesign', image: 'img/work_sanhaedeul.jpg', detail: 'img/redeing01.png',
        date: '2024.05.14 ~ 2024.05.20', people: '1명', role: '기획 100% / 디자인 100%',
        tool: 'html/css, Photoshop, git',
        text: '산해들 웹 사이트 리뉴얼 디자인입니다.',
        links: [['Design', 'https://minsea1256.github.io/sandeulhae/'], ['Original', 'http://www.shdfood.co.kr/']]
    },
    {
        title: 'IBC펜션', type: 'Web design', kind: 'Web design', image: 'img/work_ibc.jpg', detail: 'img/redeing03.png',
        date: '2022', people: '1명', role: '기획 100% / 디자인 100%',
        text: 'IBC펜션 웹 사이트 디자인입니다.',
        links: [['Design', 'https://minsea1256.github.io/sub_main02/'], ['Original', 'http://www.w-ibc.com/']]
    }
];
