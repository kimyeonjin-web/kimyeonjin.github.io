# YEONJIN© — Visual Design Portfolio

## 맥에서 열기

압축을 풀고 index.html을 Chrome이나 Safari에서 엽니다. 별도 설치나 빌드는 필요하지 않습니다. VS Code에서 압축을 푼 폴더 전체를 열어 수정할 수 있습니다.

## GitHub Pages에 올리기

1. GitHub에서 사용할 저장소를 엽니다. 새 저장소를 만들 경우 공개 범위를 확인합니다. 사이트에는 프로필 사진, 메일 주소, 인스타그램 아이디가 포함됩니다.
2. 압축을 푼 폴더 안의 파일과 assets 폴더를 함께 업로드하고 변경 사항을 커밋합니다. 저장소 첫 화면에서 index.html이 바로 보여야 합니다.
3. 저장소 Settings → Pages → Build and deployment로 이동합니다.
4. Source에서 Deploy from a branch를 선택합니다. 파일을 올린 브랜치(예시 main)와 / (root)를 선택한 뒤 Save를 누릅니다.
5. 배포가 끝나면 Pages에 표시되는 사이트 주소로 접속합니다. 제출할 때는 이 주소를 사용합니다.
6. 실제 스마트폰에서 세로와 가로로 열어 아래 동작을 확인합니다. 메일 작성은 기본 메일 앱 설정에 따라 달라집니다.

[GitHub Pages 게시 소스 설정 안내](https://docs.github.com/ko/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)

## 확인할 동작

- 스크롤, 위아래 스와이프, 방향키, 양쪽 괄호로 작품을 이동합니다. 중앙 이미지의 노이즈는 0, 불투명도는 100%입니다.
- 목록에서 작품을 누르면 중앙으로 이동합니다. 선택된 작품, 중앙 이미지 또는 작품명을 누르면 상세 페이지가 열립니다.
- 상세 페이지의 이미지나 Project Index의 작품 항목을 누르면 확대됩니다. Zoom +로 세부를 확인하고 Close X로 닫습니다.
- 메인 상단의 2026 Archive(좁은 화면에서는 2026)를 누르면 네 프로젝트의 이미지와 소개가 표시됩니다. 각 항목은 해당 프로젝트로 연결됩니다.
- Whoose의 포스터와 두 카메라 그래픽은 개별 확대가 가능합니다.
- About에서 소개와 연락처를 확인합니다. Playground에는 네 프로젝트의 이미지를 한데 모았습니다.
- Contact에서 제목과 메시지를 작성한 뒤 Open email app을 누릅니다. 기본 메일 앱에서 최종 전송합니다. 앱이 열리지 않으면 Copy로 주소를 복사해 웹메일에서 작성합니다. 사이트는 입력한 내용을 별도 서버로 전송하거나 저장하지 않습니다.
- Close X 또는 Esc로 메인에 돌아오면 선택했던 작품이 유지됩니다.

## 수정 위치

| 파일 | 내용 |
| --- | --- |
| index.html | 메뉴, 소개, Contact 화면 |
| work.js | 수신 주소, 프로젝트명, 아카이브 제목과 요약, 순서, 설명, 이미지, 분류 |
| style.css | 레이아웃, 서체, 기기별 크기 |
| app.js | 스크롤, 터치, 화면 전환, 확대, 메일 작성 |
| assets/images | PDF에서 분리한 이미지 |
| assets/type | 시안의 로고와 프로젝트 제목 SVG |

로고와 제목은 PDF의 벡터 윤곽선을 사용합니다. 프로젝트명을 변경할 때는 해당 SVG도 바꿔 주세요. 본문은 로컬 Neue Haas Grotesk Display Pro를 우선 사용하며, 없으면 Helvetica Neue, Helvetica, Arial 또는 기본 산세리프체로 표시합니다. 별도의 상용 웹폰트 파일은 포함하지 않았습니다.
