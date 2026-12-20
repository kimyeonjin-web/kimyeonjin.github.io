// 목록 순서와 상세 페이지의 내용. 이미지 파일은 assets/images 안에 둡니다.
const email = 'kimyeonjin4051@naver.com';
const works = [
  {
    archiveTitle: 'KERN',
    summary: 'A door handle becomes a pepper grinder in a collection of objects for the table.',
    id: 'kern', name: 'KERN', label: 'Brand Identity, Object Design',
    thumbnail: 'kern.jpeg', size: [161, 228], headingWidth: 709,
    text: ['KERN is an experimental lifestyle brand that discovers unexpected similarities between everyday objects. Through dissection, reinterpretation, and recombination, familiar forms and functions are transformed into objects with new identities. The brand extends its philosophy across physical objects, visual identity, editorial design, packaging, and moving images.'],
    images: [
      ['kern.jpeg', 'Identity', 'Adding to Kern — typographic grid poster'],
      ['kern-parts.png', 'Structure', 'GRINNOB — exploded view of the pepper grinder'],
      ['kern-object.png', 'Object', 'GRINNOB — assembled pepper grinder']
    ]
  },
  {
    archiveTitle: 'Whoose',
    summary: 'A lost camera takes center stage in a visual identity and campaign for a lost and found.',
    id: 'whoose', name: 'Whoose', label: 'Brand Identity, Campaign',
    thumbnail: 'thumb-whoose.jpeg', size: [163, 231], headingWidth: 800,
    text: ['Whoose is a brand that reimagines the experience of losing and finding everyday belongings. Rather than treating lost objects as forgotten possessions, Whoose discovers the stories and memories they carry. Through a distinctive visual identity, brand experience, and musical campaign, the brand transforms the process of recovery into an engaging and meaningful experience.'],
    images: [
      ['whoose.jpeg', 'Poster', 'Whoose? Lost & Found Archive 404 — yellow campaign poster'],
      ['whoose-yellow.svg', 'Camera I', 'Whoose — yellow camera graphic'],
      ['whoose-grey.svg', 'Camera II', 'Whoose — charcoal camera with the archive exhibition dates']
    ]
  },
  {
    archiveTitle: 'Pair Toucan',
    summary: 'A natural history field guide traces the shape of a toucan’s beak in the strokes of a typeface.',
    id: 'type', name: 'Typeface Specimen', title: 'Type Specimen', label: 'Typography, Editorial Design',
    thumbnail: 'thumb-type.jpeg', size: [260, 131], headingWidth: 668,
    credits: [['PAIR TOUCAN','The Anatomy of Type'], ['Typeface Specimen','2026 / Academic Project']],
    text: ['Pair Toucan is a typeface specimen project that explores the relationship between the anatomy of a toucan and the visual characteristics of a typeface.\nInspired by the elongated proportions and sharp terminals of the letterforms, the project reinterprets the conventional type specimen as a natural history field guide. Through anatomical illustrations, typographic compositions, and moving images, the distinctive characteristics of the typeface are revealed through a visual narrative.'],
    images: [
      ['type.jpeg', 'Cover', 'Pair Toucan — natural history field guide cover'],
      ['type-2.jpeg', 'Anatomy', 'Pair Toucan — toucan anatomy and letterforms']
    ]
  },
  {
    archiveTitle: 'We Almost Got Lost',
    summary: 'Winding lines and shifting type map the experience of getting lost across a vinyl sleeve and its inserts.',
    id: 'album', name: 'Album Artwork', title: 'Album', label: 'Album Artwork, Graphic Design',
    thumbnail: 'thumb-album.jpeg', size: [260, 133], headingWidth: 727,
    credits: [['WE ALMOST GOT LOST','Domenique Dumont'], ['Album Artwork','2026 / Personal Project']],
    text: ['We Almost Got Lost is an album artwork project inspired by Domenique Dumont’s track from People on Sunday (2020), a soundtrack composed for the 1930 German silent film Menschen am Sonntag.', 'Exploring the temporal distance between early cinema and contemporary electronic music, the project translates the experience of wandering into visual language. Through meandering lines, geometric forms, and rhythmic typography, movement, memory, and the uncertainty of direction are expressed across the vinyl sleeve and its inner artwork.'],
    images: [
      ['album.jpeg', 'Sleeve', 'We Almost Got Lost — vinyl sleeve'],
      ['album-2.jpeg', 'Inner artwork', 'Honeycomb and typographic paths'],
      ['album-3.jpeg', 'Track list', 'Typographic spread with track list'],
      ['album-4.jpeg', 'Artist', 'Domenique Dumont — artist spread']
    ]
  }
];
