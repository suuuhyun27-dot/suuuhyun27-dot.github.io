const ratios={'capacity-trial.webp':'2048/1151','capacity-roadmap.webp':'2048/1152','capacity-venue.webp':'2048/1149','capacity-flow.webp':'2048/1156','capacity-concert.webp':'2048/1153','pretcoord.webp':'2048/969','presentation.avif': '1536/812', 'cosmo.avif': '1536/840', 'sketches.avif': '1440/800', 'ealing.avif': '1179/1871', 'blueprint.avif': '1536/388', 'testing.avif': '1536/861', 'hazzys.webp': '2144/1496', 'pipeline.webp': '2560/1432', 'reverse.avif': '1024/552', 'creator.avif': '624/420', 'beta.avif': '1536/405', 'capacity.avif': '1536/932', 'showcase.webp': '2560/1920', 'hood.png': '2560/1480', 'paper.avif': '1536/865'}
const main = document.querySelector('main')
const email = 'suuuhyun27@gmail.com'
const linkedin = 'https://linkedin.com/in/su-soohyun-kim'
const asset = file=>'img/'+file
const englishProjects = [
{
 id:'hazzys', title:'Enterprise 3D Transformation', tags:'Digital transformation · Change management',
 image:'img/hazzys.webp', alt:'Four virtual models in the Hazzys menswear collection',
 desc:'Hazzys moved over 30% of its production samples into 3D and cut design lead time by 45%.',
 summary:'Hazzys wanted to shorten its design cycle. I spent three months alongside its menswear team to understand what made 3D review difficult, then worked with designers and LF leadership to change how the team adopted CLO.',
 org:'LF Hazzys Menswear × CLO', role:'3D Implementation Specialist', time:'12 months',
 sections:[
 ['Outcome','A shorter design cycle','Hazzys replaced more than 30% of its production samples with 3D garments during the first phase of adoption. Design lead time fell by 45%. The team later reused the same digital garments for e-commerce imagery and marketing.', ['showcase.webp','The menswear collection on display alongside virtual garments.']],
 ['Challenge','A digital sample still ended up on paper','Leadership backed the change, but designers already had full workloads. Some reviewed printouts of digital garments because the 3D viewer felt unfamiliar. Others wanted the reassurance of handling real fabrics before approving a design.'],
 ['My role','Three months alongside the team','I worked with two business developers and led stakeholder research. I shadowed designers and met regularly with pattern makers and 3D specialists. I traced how teams recorded garment details, passed them on and made decisions about fit and fabric.', ['sketches.avif','Paper sketches and garment specifications from the original design process.']],
 ['What changed','From a blank file to a familiar starting point','I used the language I heard on the studio floor to explain CLO tools. I also brought forward the work on modular garment templates, so designers could begin with a familiar shape.','We digitised fabrics and trims and compared the virtual samples with physical ones. I worked with LF leadership to recognise 3D work in performance reviews, giving designers a reason to invest their time.', ['pipeline.webp','The display follows a garment from design development to its 3D model and e-commerce imagery.']]
 ]},
{
 id:'ealing',title:'Redesigning Employment Support',tags:'Service design · Ealing Council',
 image:'img/ealing.avif',alt:'A hand holding a phone with the wellbeing prototype',
 desc:'A wellbeing prototype for long-term jobseekers, tested with Ealing Council designers and at a job fair.',
 summary:'A service design project for Ealing Council exploring how people can keep a sense of identity, routine and connection during a long job search.',
 org:'Ealing Council',role:'Service Designer',time:'7 months',
 sections:[
 ['Outcome','A two-part wellbeing prototype','Our team of three designed a local directory of free and low-cost activities, from hobbies to community groups. A companion widget, Mini-you, suggests small daily habits based on the NHS’s five steps to mental wellbeing.','Ayana, Harshita and I shared the prototype with Ealing Council service designers and tested it at a job fair.', ['paper.avif','An early paper prototype shared with Ealing Council.']],
 ['Challenge','What fits into ten minutes?','We started with the brief appointment between a jobseeker and a work coach. We interviewed Universal Credit claimants, Jobcentre Plus and DWP staff, a benefits adviser and a social inclusion researcher.','We mapped the experience around that ten-minute meeting. Administrative checks took up much of the available time. Outside the appointment, people described losing touch with friends and routines as job searching filled their days.', ['blueprint.avif','Mapping the service around a work coach appointment.']],
 ['Design decision','Moving support into the community','Our first idea was to give work coaches better information to share during appointments. Staffing shortages and centralised processes left little room for an extra task. We shifted our focus to the time between appointments, when community organisations could help people reconnect.',['testing.avif','Prototype feedback session with service designers at Ealing Council.']],
 ['Next step','Who keeps the directory useful?','The prototype still needs an operating plan. Even a simple directory depends on someone checking listings every week. Before a pilot, we would need to agree who owns that work, estimate its cost and test how much of the service a local team can sustain.', ['presentation.avif','Presenting Work in Progress at the Ealing Council and Royal College of Art showcase.']]
 ]},
{
 id:'creator',title:'3D Creator Platform Delivery',tags:'Project planning · UX research',
 image:'img/creator.avif',alt:'A virtual garment adapted to avatars with different proportions',
 desc:'Beta users reported a 25% reduction in the time it took to transfer 3D assets between platforms.',
 summary:'I coordinated around 20 people across VFX, UX and engineering to deliver a closed beta for creators making avatar clothing. I managed the production schedule in Jira and helped prioritise features using creator interviews.',
 org:'Giantstep VFX Studio', role:'Project Manager',time:'16 months',
 sections:[
 ['Outcome','Less time spent converting files','Lead users reported that automatic asset mapping cut transfer time by 25%. This estimate came from qualitative interviews during testing. Giantstep later discontinued the project when its investment priorities shifted to XR and digital humans.'],
 ['Challenge','A different file for every platform','Moving a garment between worlds meant switching tools and repeatedly adapting files to meet different requirements. Creators often settled for a marketplace item instead. We interviewed 3D generalists, metaverse users and a professor specialising in 3D engines to decide what to build first.'],
 ['Beta testing','Testing two crucial features',{rows:[
 ['Automatic 3D Asset Mapping','We tested whether an asset created on one platform could be imported into another without manual file edits. The mapping tool automatically converted the file properties to match the destination platform’s requirements.'],
 ['Virtual Garment Template Development','We tested whether creators could customise a garment’s details using presets developed with Adobe Substance, then export the finished garment in the format required by their chosen platform.']
 ]},{betaFilm:'A sequence from the closed beta of the creator platform.'}],
 ['Delivery','Coordinating the 3D pipeline','I coordinated the content, UX and engineering teams, tracked schedules in Jira and managed handovers across modelling, rigging and animation. I also worked with developers to prepare assets for Unreal Engine.','Technical details are limited under a non-disclosure agreement.']
 ]},
{
 id:'capacity',title:'AI-assisted Event Planning',tags:'AI service design · Concept',
 image:'img/capacity.avif',alt:'Capacity event platform concept on a laptop',
 desc:'An AI-assisted event planning concept for independent musicians, awarded second place for social impact.',
  summary:'Capacity is a platform concept for independent musicians to manage their own live shows. It brings venue matching, AI readiness checks and turnout forecasts into one workflow, from finding a stage to bringing audiences back.',
 org:'Imperial Business School',role:'Service Designer',time:'6 months',
 sections:[
 ['Outcome','Social Impact Award, second place','Capacity received second place in the 2026 Social Impact Award at Imperial Business School. The project is a service concept in development.'],
 ['Research','Two sides of the same gig','I mapped the event planning journey using interviews with more than 20 musicians and 15 venue owners. Looking at both perspectives helped us identify moments when progress depended on a decision by the other person.'],
 ['My role','Deciding when AI should hand over','I defined which steps the AI could handle autonomously and which decisions needed human judgement. I then designed how control would pass back to the organiser at those points.']
 ]}
]
const englishGallery=[
 ['BTheHood','LEVVELS · 2025–2026','I designed, styled and modelled over 30 digital looks for a virtual idol group. The looks featured in a music video, a lookbook and a teaser for social media promotion.','img/hood.png'],
 ['Seoul Light Show','Seoul Design Foundation · 2023','I drew on the fashion of Dongdaemun to design and animate 3D garments for Cosmo Walker, a media façade installation.',asset('cosmo.avif')],
 ['Virtual Model Campaigns','Beauty · Automotive','These digital marketing campaigns feature a virtual model in a beauty film, campaign stills and automotive posters.','media/campaign-beauty.webp'],
 ['Girl’s Re:Verse','Parable Entertainment × Kakao Entertainment · 2023','I designed 3D costumes for the contestants in a virtual idol competition.',asset('reverse.avif')],
 ['Disney Merchandise','Disney Korea · 2022','I designed a fashion merchandise collection around 12 characters and developed the garments in 3D. Selected details are blurred for confidentiality.','media/disney-red.webp']
]
const koreanProjects = {
 hazzys: {
  title:'헤지스 남성복의 3D 전환',tags:'디지털 전환 · 변화 관리',alt:'헤지스 남성복 컬렉션을 입은 가상 모델 네 명',
  desc:'헤지스는 생산 샘플의 30% 이상을 3D로 전환하고 디자인 소요 시간을 45% 단축했습니다.',
  summary:'헤지스의 목표는 디자인 기간 단축이었습니다. 3개월간 남성복 디자인팀과 함께 일하며 3D 샘플 검토가 어려운 이유를 파악하고, 현업 디자이너와 LF 경영진을 연결해 교육 방식과 평가 기준을 바꿨습니다.',
  org:'LF 헤지스 × CLO',role:'3D 솔루션 도입 전문가',time:'12개월',
  sections:[
   ['성과','디자인 소요 시간 45% 단축','헤지스는 도입 초기부터 생산 샘플의 30% 이상을 3D 의상으로 대체했습니다. 디자인에 걸리는 시간은 45% 줄었고, 이후에는 같은 3D 의상을 온라인 쇼핑몰 상품 이미지와 마케팅 콘텐츠에도 활용했습니다.', ['showcase.webp','실물 의상과 3D 의상을 나란히 선보인 헤지스 남성복 전시 현장']],
   ['문제','3D 샘플을 종이에 출력한 이유','경영진은 3D 도입에 적극적이었지만, 디자이너들은 기존 업무만으로도 바빴습니다. 3D 뷰어가 낯설어 화면을 출력해 검토하는 사람도 있었고, 원단을 직접 만져봐야 디자인을 확정할 수 있다는 사람도 있었습니다.'],
   ['담당 역할','디자인팀과 함께한 세 달','사업개발 담당자 두 명과 협업하며 이해관계자 조사를 주도했습니다. 디자이너의 업무를 곁에서 관찰하고 패턴사, 3D 전문가와 정기적으로 만났습니다. 옷의 세부 사양을 어떻게 기록하고 전달하는지, 핏과 원단은 누가 어떤 기준으로 결정하는지 파악했습니다.', ['sketches.avif','기존 디자인 과정에서 사용한 종이 스케치와 의류 작업지시서']],
   ['개선 과정','익숙한 옷의 형태에서 시작하기','디자인실에서 실제로 쓰는 표현으로 CLO의 기능을 설명했습니다. 매번 처음부터 옷을 만들 필요가 없도록, 익숙한 기본형을 조합해 쓸 수 있는 의상 템플릿 개발 일정도 앞당겼습니다.','원단과 부자재를 디지털로 구현한 뒤 실물 샘플과 비교했습니다. 디자이너가 3D 작업에 들인 시간과 노력을 인정받을 수 있도록 LF 경영진과 협의해 인사 평가에도 반영했습니다.', ['pipeline.webp','디자인 개발부터 3D 모델 제작, 온라인 쇼핑몰 이미지 활용까지의 과정을 보여주는 전시']]
  ]},
 ealing: {
  title:'장기 구직자 지원 서비스 재설계',tags:'서비스 디자인 · 런던 일링구청',alt:'구직자의 일상과 마음 건강을 위한 서비스 시안이 보이는 스마트폰',
  desc:'장기 구직자의 일상을 돕는 서비스를 설계하고 일링구청 서비스 디자이너들과 채용 박람회 참가자에게 시제품을 선보여 의견을 들었습니다.',
  summary:'구직이 길어질 때도 나다운 일상과 주변 사람들과의 관계를 지켜갈 수 있을까요? 런던 일링구청과 함께 장기 구직자의 마음 건강을 지원하는 서비스를 설계했습니다.',
  org:'런던 일링구청',role:'서비스 디자이너',time:'7개월',
  sections:[
   ['결과물','동네 활동을 찾고 작은 습관을 되찾는 서비스','저희 세 명은 취미 수업부터 주민 모임까지 무료 또는 적은 비용으로 참여할 수 있는 지역 활동을 한곳에 모았습니다. 함께 설계한 위젯 ‘Mini-you’는 영국 국민보건서비스(NHS)의 마음 건강을 위한 다섯 가지 실천 방법을 바탕으로 일상에서 시도할 수 있는 작은 습관을 제안합니다.','팀원 아야나, 하르시타와 함께 일링구청 서비스 디자이너들에게 시제품을 보여주고, 채용 박람회에서 구직자들과 직접 테스트했습니다.', ['paper.avif','일링구청과 공유한 초기 종이 프로토타입']],
   ['문제','10분의 상담 시간에 무엇을 담을 수 있을까?','구직자와 취업 상담사가 만나는 짧은 상담에서 조사를 시작했습니다. 영국의 통합 복지급여인 유니버설 크레딧 수급자, 고용센터와 노동연금부 직원, 복지급여 상담사, 사회통합 연구자를 인터뷰했습니다.','10분간의 상담을 중심으로 구직자의 경험을 그려 보니 행정 절차를 확인하는 데 대부분의 시간이 쓰였습니다. 상담실 밖에서는 구직 활동이 하루를 채우면서 친구들과의 연락이 뜸해지고 생활 리듬도 무너진다는 이야기를 들었습니다.', ['blueprint.avif','취업 상담 전후의 구직자 경험과 기관의 업무를 정리한 서비스 블루프린트']],
   ['설계 방향','상담과 상담 사이, 지역사회가 할 수 있는 일','처음에는 상담사가 더 유용한 정보를 전달하도록 도우려 했습니다. 하지만 인력이 부족하고 절차를 중앙에서 일괄적으로 관리하는 상황에서 상담사에게 새 업무를 맡기기는 어려웠습니다. 그래서 다음 상담을 기다리는 동안 구직자가 지역 모임을 통해 다른 사람들과 다시 연결될 방법을 찾았습니다.', ['testing.avif','일링구청 서비스 디자이너들과 시제품에 대한 의견을 나눈 현장']],
   ['다음 과제','지역 활동 정보는 누가 관리할까?','지역 활동 목록이 계속 쓸모 있으려면 매주 누군가가 정보를 확인하고 갱신해야 합니다. 시범 운영에 앞서 담당 주체를 정하고 비용을 산정한 뒤, 현지 운영팀이 꾸준히 관리할 수 있는 서비스 범위를 검증해야 합니다.', ['presentation.avif','일링구청과 영국 왕립예술대학이 공동 주최한 행사에서 Work in Progress를 발표하는 모습']]
  ]},
 creator: {
  title:'3D 크리에이터 플랫폼',tags:'사용자 경험 연구 · 프로젝트 관리',alt:'체형과 비율이 다른 아바타에 같은 3D 의상을 적용한 모습',
  desc:'베타 테스트 참가자들은 플랫폼 간 3D 에셋 전송 시간이 25% 줄었다고 답했습니다.',
  summary:'VFX·UX·개발 분야 약 20명의 협업을 조율해 아바타 의상 제작 플랫폼의 비공개 베타 테스트를 진행했습니다. Jira로 제작 일정을 관리하고, 크리에이터 인터뷰를 토대로 기능의 우선순위를 조정했습니다.',
  org:'자이언트스텝 VFX 스튜디오',role:'프로젝트 매니저',time:'16개월',
  sections:[
   ['성과','파일 변환에 드는 시간 단축','베타 테스트에서 핵심 사용자들은 자동 에셋 매핑 기능을 사용한 뒤 전송 시간이 25% 줄었다고 답했습니다. 이 수치는 사용자 인터뷰를 바탕으로 한 추정치입니다. 이후 회사가 확장현실(XR)과 디지털 휴먼 분야에 투자를 집중하면서 프로젝트는 종료됐습니다.'],
   ['문제','플랫폼이 바뀔 때마다 달라지는 파일 규격','다른 가상 세계로 의상 하나를 옮기려 해도 여러 도구를 오가며 플랫폼 규격에 맞춰 파일을 반복해서 수정해야 했습니다. 이 때문에 직접 만든 옷 대신 마켓에서 판매하는 의상을 쓰는 경우가 많았습니다. 3D 제너럴리스트, 메타버스 사용자, 3D 엔진 전공 교수를 인터뷰해 개발 우선순위를 정했습니다.'],
   ['베타 테스트','두 가지 핵심 기능 검증',{rows:[
 ['3D 에셋 자동 매핑','한 플랫폼에서 만든 3D 에셋을 다른 플랫폼으로 옮길 때, 파일 속성이 대상 플랫폼의 규격에 맞게 자동으로 변환되는지 테스트했습니다. 사용자가 파일을 직접 수정하지 않고도 에셋을 불러올 수 있는지 확인했습니다.'],
 ['가상 의상 템플릿 개발','Adobe Substance와 협업해 만든 프리셋으로 크리에이터가 의상의 세부 요소를 직접 조정할 수 있는지 테스트했습니다. 완성한 의상을 원하는 플랫폼의 파일 규격에 맞춰 내보내는 과정까지 확인했습니다.']
 ]},{betaFilm:'크리에이터 플랫폼의 비공개 베타 테스트 화면'}],
   ['프로젝트 관리','3D 제작 단계별 협업 조율','콘텐츠팀, UX팀, 개발팀의 일정을 Jira로 관리하고 모델링에서 리깅, 애니메이션으로 이어지는 작업 인계를 조율했습니다. 개발자들과 함께 언리얼 엔진에 사용할 에셋도 준비했습니다.','비밀유지계약에 따라 기술 세부 사항은 생략했습니다.']
  ]},
 capacity: {
  title:'AI 기반 공연 기획 서비스',tags:'AI 서비스 디자인 · 서비스 콘셉트',alt:'노트북에 표시된 Capacity 공연 기획 플랫폼 시안',
  desc:'독립 뮤지션의 공연 기획을 돕는 AI 서비스로 소셜 임팩트 부문 2위를 수상했습니다.',
  summary:'Capacity는 독립 뮤지션이 공연장을 찾고 관객의 재방문을 유도하기까지 공연 전 과정을 직접 관리할 수 있도록 설계한 서비스입니다. 공연장 추천, AI 기반 준비 상태 점검, 예상 관객 수 확인을 한곳에서 할 수 있습니다.',
  org:'임페리얼 경영대학원',role:'서비스 디자이너',time:'6개월',
  sections:[
   ['성과','소셜 임팩트 부문 2위','Capacity는 2026년 임페리얼 경영대학원 소셜 임팩트 어워드에서 2위를 수상했습니다. 현재 서비스 콘셉트를 구체화하고 있습니다.'],
   ['사용자 조사','하나의 공연을 바라보는 두 시선','뮤지션 20여 명과 공연장 운영자 15여 명의 인터뷰를 바탕으로 공연 기획 과정을 정리했습니다. 양쪽의 경험을 나란히 놓고 보니 상대방의 결정을 기다리느라 일이 멈추는 지점이 보였습니다.'],
   ['담당 역할','AI가 사람에게 결정을 넘겨야 할 때','AI가 스스로 처리할 수 있는 단계와 사람의 판단이 필요한 단계를 구분했습니다. 이어서 공연 기획자가 필요한 순간에 직접 결정하고 진행을 이어갈 수 있도록 화면 흐름을 설계했습니다.']
  ]}
}
const koreanGallery=[
 ['BTheHood','LEVVELS · 2025–2026','버추얼 아이돌 그룹을 위해 30벌이 넘는 디지털 의상을 디자인하고 스타일링했습니다. 뮤직비디오와 룩북, 소셜 미디어 홍보용 티저에 등장하는 의상의 3D 모델링도 맡았습니다.'],
 ['서울라이트','서울디자인재단 · 2023','동대문 패션에서 영감을 받아 미디어 파사드 작품 ‘코스모 워커’의 3D 의상을 디자인하고 애니메이션을 제작했습니다.'],
 ['버추얼 모델 캠페인','뷰티 · 자동차','뷰티·자동차 브랜드의 디지털 마케팅 캠페인에 버추얼 모델을 활용한 작업입니다. 뷰티 영상과 화보, 자동차 광고 포스터를 선보입니다.'],
 ['소녀 리버스','패러블 엔터테인먼트 × 카카오엔터테인먼트 · 2023','버추얼 아이돌 경연 프로그램에 참가하는 캐릭터들의 3D 무대 의상을 디자인했습니다.'],
 ['디즈니 패션 상품','디즈니코리아 · 2022','디즈니 캐릭터 12종을 활용해 패션 상품을 기획하고 의상을 3D로 제작했습니다. 비밀유지계약에 따라 시안 일부를 흐리게 처리했습니다.']
]

englishProjects.splice(1,0,englishProjects.splice(2,1)[0])
for(const kr of [false,true]){
 const [h,g,e,c]=kr?['hazzys','creator','ealing','capacity'].map(k=>koreanProjects[k]):englishProjects
 const pick=(en,ko)=>kr?ko:en
 const [result,problem,research,plan]=h.sections
 h.sections=[
 [problem[0],problem[1],pick('LF leadership backed 3D, yet designers still brought printouts of virtual samples to approval meetings. I wanted to understand why the team left the 3D viewer at the very point when it could help them decide.','LF 경영진은 3D 도입을 지지했지만, 디자인 승인 회의에는 여전히 3D 샘플을 출력한 종이가 올라왔습니다. 정작 디자인을 결정하는 순간에 왜 뷰어를 쓰지 않는지 알아보고자 했습니다.')],
 [pick('The approach','현장 조사'),research[1],research[2],pick('In interviews, I asked designers where they hesitated to use 3D. I then watched those steps in the studio, noting the words they used and the tasks they already knew. I used those tasks to introduce simple CLO functions.','인터뷰에서 디자이너들에게 3D 사용을 망설이는 순간을 물었습니다. 이어 해당 업무를 곁에서 관찰하며 현장에서 쓰는 용어를 기록하고, 익숙한 작업을 예로 들어 간단한 CLO 기능부터 소개했습니다.'),research.at(-1)],
 [pick('Key pain points','도입 장벽'),pick('Four barriers to using 3D in design reviews','디자인 검토에서 3D를 쓰기 어려웠던 네 가지 이유'),{rows:pick([
 ['Workload','Designers had to learn a new tool while keeping up with a full production schedule.'],
 ['Terminology','Designers struggled to match unfamiliar software terms to tasks they performed every day.'],
 ['Approval process','3D specialists received little guidance on LF’s workflow. Their position relative to designers made it difficult to change how the team approved designs, so reviews still relied on printouts.'],
 ['Trust in materials','Designers wanted to see and touch the fabric before signing off on a garment.']
 ],[
 ['업무 부담','이미 과도한 업무량과 정해진 생산 일정으로 새로운 디지털 툴을 배우기에 큰 부담이 가해짐'],
 ['낯선 용어','한국 디자이너들에게 프로그램의 전문 용어와 영단어들은 많이 낯설고 어렵게 느껴졌습니다.'],
 ['승인 절차','3D 작업을 위해 고용된 인턴들은 디자인실의 업무 절차를 충분히 인계받지 못했습니다. 또한 디자이너와의 위계 때문에 검토 방식을 바꿀 수 없어, 3D 결과물을 종이 출력물로 사용하는 비효율적인 프로세스를 거치고 있었습니다.'],
 ['소재에 대한 신뢰','디자이너들은 원단을 직접 보고 만져봐야 안심하고 디자인을 확정할 수 있었습니다.']
 ])}],
 [pick('Strategic adjustments','도입 전략'),pick('How I adapted the rollout to the studio','디자인실의 업무에 맞춰 도입 방식을 바꾸다'),{rows:pick([
 ['Training in the team’s own words','I used the terms I heard while shadowing designers to explain what each CLO command did.'],
 ['Regular design reviews','I brought designers, pattern makers, 3D specialists and the creative director together regularly. In separate daily check-ins, I worked with the 3D specialists on how to use the viewer in upcoming reviews.'],
 ['Side-by-side comparisons','I provided CLO’s fabric digitisation tool so the team could recreate actual fabrics and trims. Designers compared the resulting 3D garments with physical samples and judged the match themselves.'],
 ['Reusable garment templates','I brought forward a project to organise 3D metadata into reusable modules. The aim was to let designers start with a familiar garment shape and adapt it to a new design.'],
 ['Recognition in performance reviews','I worked with LF leadership to introduce rewards for 3D work through performance reviews, giving designers credit for the time they invested.']
 ],[
 ['현장 용어로 진행한 교육','디자이너의 업무를 관찰하며 익힌 표현으로 CLO의 각 기능을 설명했습니다.'],
 ['정기 회의와 일일 점검','디자이너, 패턴사, 3D 전문가, 크리에이티브 디렉터가 함께하는 정기 회의를 열었습니다. 3D 전문가와는 매일 따로 만나 다음 디자인 검토에서 뷰어를 어떻게 활용할지 논의했습니다.'],
 ['실물과 3D 샘플 비교','CLO의 원단 디지털화 도구를 제공해 실제 원단과 부자재를 3D로 구현했습니다. 디자이너들이 실물 샘플과 나란히 놓고 재현 정도를 직접 판단하도록 했습니다.'],
 ['재사용 가능한 의상 템플릿','3D 메타데이터를 모듈로 구성하는 프로젝트의 착수 시점을 앞당겼습니다. 디자이너가 익숙한 의상 기본형을 불러와 새 디자인에 맞게 수정할 수 있도록 하기 위해서였습니다.'],
 ['인사평가와 보상','LF 경영진과 협의해 디자이너가 3D 작업에 들인 노력을 인사평가에서 인정하고 보상하는 제도를 마련했습니다.']
 ])},result.at(-1)],
 [pick('Business impact','비즈니스 성과'),pick('From the design studio to the online store','디자인실에서 온라인 매장까지'),result[2],plan.at(-1)]]
 const [outcome,challenge,beta,management]=g.sections
 g.sections=[[pick('Project delivery','프로젝트 관리'),management[1],management[2],management[3]],[...challenge,['pretcoord.webp',pick('PRETCOORD automates retopology and rigging in the 3D garment workflow.','PRETCOORD는 3D 의상 제작 과정에서 리토폴로지와 리깅을 자동화합니다.')]],
 pick(['Prioritisation','Choosing what to build first','I contacted over 150 potential users for research. I translated interview findings into personas and journey maps so the team could see where creators spent time repeating work and use that evidence to set priorities.'],
 ['개발 우선순위','어떤 기능을 먼저 개발할까?','잠재 사용자 150여 명에게 조사 참여를 요청했습니다. 인터뷰 결과를 페르소나와 사용자 여정 지도로 정리하고, 크리에이터가 반복 작업에 시간을 쓰는 구간을 기준으로 팀과 기능 개발 순서를 논의했습니다.']),beta,outcome]
 g.title=pick(g.title,'3D 크리에이터 플랫폼 개발')
 g.tags=pick(g.tags,'프로젝트 관리 · 사용자 조사')
 e.sections=[e.sections[1],e.sections[2],e.sections[0],e.sections[3]]
 e.org=pick('Ealing Council × RCA','런던 일링구청 × RCA')
 c.org=pick('Capacity · Imperial Business School','Capacity · 임페리얼 경영대학원')
 const [award,interviews,aiRole]=c.sections
 c.sections=[
  [pick('Challenge','문제'),pick('One musician, many jobs','무대에 오르기까지 뮤지션이 맡는 일'),
   pick('To put on a show, musicians have to negotiate venue fees, promote the event, sell tickets and manage guest lists. With each task in a different tool and no clear guide to what comes next, even keeping track of what still needs doing becomes a job in itself.', '독립 뮤지션은 대관료 협상부터 홍보, 티켓 판매, 초대 명단 관리까지 직접 맡습니다. 업무마다 사용하는 도구가 다르고 준비 순서를 알려주는 가이드도 없어, 무엇을 마쳤고 어떤 일이 남았는지 파악하는 데도 시간이 듭니다.')],
  interviews,
  [pick('Service design','서비스 설계'),pick('From finding a venue to bringing audiences back','공연장 탐색부터 관객의 재방문까지'),
   pick('We organised the service around five decisions musicians face before, during and after a show.', '공연 전후와 당일에 뮤지션이 내려야 하는 결정을 중심으로 서비스를 다섯 단계로 설계했습니다.'),
   {rows:pick([
    ['Discover','Compare venues that match the needs of the show.'],
    ['Pre-plan','Use an AI readiness check to spot gaps in the plan before show day.'],
    ['Promote','Review the turnout forecast to decide whether to step up promotion.'],
    ['Operate','Manage the guest list and coordinate with venue staff on the day.'],
    ['Retain','Review post-show insights to plan how to bring the audience back.']
   ],[
    ['공연장 탐색','공연 조건에 맞춰 추천받은 장소를 비교합니다.'],
    ['사전 준비','AI로 준비 상태를 점검하고 공연 전에 보완할 사항을 확인합니다.'],
    ['홍보','예상 관객 수를 바탕으로 홍보를 더 진행할지 결정합니다.'],
    ['현장 운영','공연 당일 초대 명단을 관리하고 공연장 담당자와 진행 상황을 조율합니다.'],
    ['관객 유지','공연 결과를 분석해 관객이 다음 공연에도 찾아오도록 유도할 방법을 정합니다.']
   ])}],
  [aiRole[0],pick('When should AI hand control back?','AI가 기획자에게 결정을 넘겨야 할 때'),
   pick('I was responsible for customer success and retention. I looked at what would help musicians return to Capacity to organise their next show.', '고객 성공과 재이용 전략을 맡아 뮤지션이 다음 공연을 기획할 때도 Capacity를 찾게 하려면 어떤 지원이 필요한지 살펴봤습니다.'),aiRole[2]],
  [pick('Validation','서비스 검증'),pick('A concierge MVP and a product demo','팀이 직접 운영한 MVP와 제품 데모'),
   pick('We tested a concierge MVP by providing the service to musicians ourselves. We also built a product demo to show how musicians could manage the same tasks on their own.', '팀이 직접 뮤지션에게 공연 준비 서비스를 제공하는 방식으로 최소 기능 제품(MVP)을 테스트했습니다. 뮤지션이 같은 일을 플랫폼에서 스스로 처리하는 과정을 보여주는 제품 데모도 제작했습니다.')],
  [pick('Business strategy','사업 전략'),pick('Starting with local gigs in London','런던 지역 공연에서 시작하는 확장 전략'),
   pick('We chose South and East London as our starting point. The next steps were to build and launch the first version, bring musicians and venues on board and pilot ticketed shows.', '첫 서비스 지역으로 런던 남부와 동부를 선정했습니다. 다음 단계로 첫 버전을 개발해 출시하고, 초기 참여 뮤지션과 공연장을 모집해 유료 티켓 공연을 시범 운영할 계획을 세웠습니다.'),
   pick('We proposed a free basic service with an optional paid subscription for creators. Ticket sales, equipment hire and bookings for artists and venues would also generate transaction fees.', '기본 서비스는 무료로 제공하고 크리에이터가 필요에 따라 유료 구독을 선택하도록 설계했습니다. 티켓 판매, 장비 대여, 아티스트 섭외, 공연장 예약에는 거래 수수료를 적용하는 수익 모델을 제안했습니다.')],
  award
 ]
 c.sections[2].push(['capacity-flow.webp',pick('The five stages of planning a show on mobile.','모바일 화면으로 보는 공연 기획의 다섯 단계')])
 c.sections[3].push(['capacity-venue.webp',pick('Capacity ranks venues by fit so musicians can compare options and choose where to perform.','공연 조건에 따른 추천 순위를 보고 뮤지션이 직접 공연장을 비교하고 선택하는 화면')])
 c.sections[4].push(['capacity-trial.webp',pick('Interviews with musicians and venue owners, and a look at the team’s fieldwork.','뮤지션과 공연장 운영자 인터뷰 규모 및 현장 조사 모습')])
 c.sections[5].push(['capacity-roadmap.webp',pick('The proposed expansion from South and East London to other UK cities.','런던 남부와 동부에서 영국 주요 도시로 확장하는 단계별 계획')])
}


englishProjects.unshift({
 id:'elevenlabs',title:'ElevenLabs-Integrated B2B Customer Support for Software Companies',image:'img/denim-hem.webp',alt:'Frayed denim hem in CLO',tags:'Voice AI · Service design',
 org:'Independent prototype',role:'AI agent design & customer experience transformation',time:'December 2026',
 summary:'How can a designer find the one step they missed without leaving their CLO project?',
 desc:'I built a searchable guide for creating frayed denim hems in CLO. A question takes the designer straight to the relevant action, with Korean narration and captions.',
 sections:[
 ["Discovery","Why did customers struggle to find answers while our team kept answering the same questions?","When I supported B2B customers at CLO, designers could often describe exactly <strong style=\"font-weight:700\">what they wanted to create but didn’t know which feature to use. Without its name, they struggled to find the right section of the official manual or YouTube tutorial</strong>.","As Implementation Specialists, my colleagues and I repeatedly looked up the same manual entries and video timestamps for similar enquiries by phone and email. <strong style='font-weight:700'>Answering the same questions and logging each enquiry by hand was tiring.</strong> It also made us question how much we could rely on the data we collected.","I wanted to see whether designers could describe their goal and get the right instructions directly, reducing repetitive work for our team. I started with a common request, creating a frayed denim hem. I built a Korean-language support agent in ElevenAgents and tested its responses to follow-up questions based on real enquiries."],
 ['Interaction design','Keep the instructions beside the work','Two similar questions need different answers. “How do I hide the hem fabric?” opens the front opacity setting. “Why is it still visible?” shows how to check the back face.','Clicking outside the video shrinks it without interrupting the narration. The designer can move it away from the controls, follow along and reopen a question from the project history.'],
 ['Implementation','From a question to a timestamp','I used <strong style=\"font-weight:700\">Python and the ElevenLabs Text to Speech API to generate 23 Korean clips</strong> with the Mr. K voice. I adjusted playback to 0.9× and held the last frame in three scenes so each instruction could finish. I then timed 40 caption cues to the narration.','I <strong style=\"font-weight:700\">prototyped keyword search with FastAPI</strong>. This web demo runs the same matching rules in the browser and plays the recorded audio. The live ElevenAgents conversation was a separate test.'],
 ]})
koreanProjects.elevenlabs={title:'ElevenLabs와 통합된 소프트웨어 개발사 B2B 고객 서포트',alt:'CLO로 표현한 데님 밑단 올 풀림',tags:'음성 AI · 서비스 디자인',org:'개인 프로젝트',role:'AI 에이전트 디자인, 고객 경험 전환',time:'2026년 12월',
 summary:'디자이너가 CLO 작업 화면을 떠나지 않고, 놓친 단계만 찾아서 따라 할 수 있을까요?',
 desc:'CLO에서 데님 밑단의 올 풀림을 만드는 과정을 23개 장면으로 나눴습니다. 질문을 입력하면 해당 장면부터 한국어 음성과 자막을 보며 따라 할 수 있는 가이드를 만들었습니다.',
 sections:[
 ["문제 발견","고객은 왜 답을 찾기 어렵고, 지원팀은 왜 같은 질문에 반복해서 답할까요?","CLO에서 B2B 고객을 지원할 때, 고객들은 원하는 결과를 구체적으로 설명하면서도 어떤 기능을 써야 할지 몰라 어려움을 겪었습니다. 기능 이름을 모르면 공식 매뉴얼이나 유튜브 튜토리얼에서 어디를 찾아봐야 할지도 막막했습니다.","저를 비롯한 Implementation Specialist들은 전화와 이메일로 비슷한 문의가 들어올 때마다 매뉴얼의 해당 항목이나 영상 속 시연 장면을 찾아 안내했습니다. <strong style='font-weight:700'>같은 설명을 반복하고 문의 내역까지 일일이 기록하다 보니 피로가 쌓였고,</strong> 이렇게 모은 데이터를 얼마나 신뢰할 수 있을지도 의문이 들었습니다.","고객이 원하는 결과를 말하면 필요한 기능을 바로 안내해 지원팀의 반복 업무도 줄일 수 있을지 알아보고자 했습니다. 첫 사례로 데님 밑단의 올 풀림 효과를 골라 ElevenAgents로 한국어 기술 지원 에이전트를 구성하고, 실제 문의를 바탕으로 후속 질문에 대한 응답을 테스트했습니다."],
 ['가이드 설계','설명을 들으며 작업하기','“밑단을 투명하게 하려면 어떻게 해요?”는 앞면의 불투명도 설정으로, “0으로 바꿨는데 원단이 계속 보여요”는 뒷면의 재질 설정으로 연결됩니다. 같은 기능에 관한 질문이라도 사용자가 어디에서 막혔는지에 따라 보여 줄 장면이 달라집니다.','영상 바깥을 누르면 설명은 계속되고 창만 작아집니다. 작은 창을 도구가 가려지지 않는 곳으로 옮기거나, 프로젝트별 검색 기록에서 이전 질문을 다시 열 수 있습니다.'],
 ['기술 구현','질문과 영상 시점을 연결하는 방법','Python과 ElevenLabs 음성 합성 API로 장면별 한국어 음성 23개를 만들었습니다. Mr. K의 목소리를 0.9배속으로 조절하고, 설명이 더 긴 세 장면은 마지막 화면을 늘렸습니다. 음성에 맞춰 자막도 40개 구간으로 나눴습니다.','FastAPI로 키워드 검색을 구현한 뒤, 웹 데모에서는 같은 규칙으로 브라우저가 재생 위치를 찾도록 했습니다. 음성은 미리 생성해 두었고, ElevenAgents와의 실시간 대화는 별도로 테스트했습니다.'],
 ]}
const walkthrough=()=>`<figure class="clo-lab">
 <div class="lab-head"><div><h2>${t('Software guide demo with ElevenAgents','ElevenAgents를 활용한 소프트웨어 가이드 데모')}</h2>
 <p>${t('Choose a question in Guide or type “How do I make the hem transparent?”','가이드에서 질문을 선택하거나 “밑단을 투명하게 하려면 어떻게 해요?”라고 검색해 보세요.')}</p></div>
 <button class="lab-launch" type="button" aria-expanded="false"><svg aria-hidden="true" width="18" height="18" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M3 8V3h5m4 0h5v5m0 4v5h-5m-4 0H3v-5"/></svg>${t('Launch demo','데모 크게 열기')}</button>
 </div>
 <div class="lab-stage"><div class="lab-toolbar"><span>${t('CLO · Interactive prototype','CLO · 체험용 프로토타입')}</span><button type="button" class="lab-return">${t('Return to portfolio','포트폴리오로 돌아가기')} &nbsp; ✕</button></div>
 <iframe loading="lazy" src="guide/${language}.html" title="${t('Interactive CLO support guide with English subtitles','CLO 데님 밑단 작업 가이드')}" allow="autoplay"></iframe></div>
 <figcaption>${t('Independent simulation of the CLO workspace. Korean audio with English subtitles. Click outside the video to keep watching in a floating window.','CLO 작업 화면을 재현한 개인 프로젝트입니다. 영상 바깥을 누르면 음성과 자막이 작은 창에서 이어집니다.')}</figcaption>
 </figure>`
let language='en',cases=englishProjects,gallery=englishGallery
const t=(en,ko)=>language==='ko'?ko:en
const picture=p=>p.id==='elevenlabs'?`<div class="picture elevenlabs agent-cover" role="img" aria-label="${t('ElevenAgents assistant generating a response over a CLO workspace','CLO 작업 화면 위에서 ElevenAgents 어시스턴트의 답변이 생성되는 모습')}"><div class="agent-cover-workspace" aria-hidden="true"></div><div class="agent-cover-chat"><video class="agent-cover-loop" src="media/elevenlabs-cover-loop.mp4?v=3" poster="img/elevenlabs-cover-poster.webp?v=3" muted loop playsinline preload="metadata" aria-hidden="true"></video></div></div>`:`<div class="picture ${p.id}"><img src="${p.image}" alt="${p.alt}"></div>`
const intro=(title,sub)=>`<div class="intro"><h1>${title}</h1><p>${sub}</p></div>`
const profileLink=()=>`<div class="profileLink"><a class="textlink" href="${href('about')}">${t('About me','경력과 역량 보기')}</a></div>`
const profile=()=>`${intro(t('About me','김수현입니다'),t('I’m Soo-hyun Kim, a project manager and service designer from Seoul.<br>Over seven years, I’ve moved from creating 3D samples to helping clients adopt software and coordinating teams building digital products.','패션, 소프트웨어, 디지털 플랫폼 분야에서 약 7년간 일해 온 프로젝트 매니저이자 서비스 디자이너입니다.'))}
<section class="bio"><h2>${t('Core capabilities','핵심 역량')}</h2><div class="skills">${t([['Transformation','Client discovery, process analysis and software adoption'],['Project delivery','Jira scheduling, team handovers and feature prioritisation'],['Service design','Stakeholder interviews, service blueprints and prototype testing']],[['디지털 전환','고객 요구 파악, 업무 프로세스 분석, 소프트웨어 도입 지원'],['프로젝트 관리','Jira 일정 관리, 직군 간 업무 인계, 기능 우선순위 조율'],['서비스 디자인','이해관계자 인터뷰, 서비스 블루프린트, 프로토타입 검증']]).map(([h,p])=>`<div><h3>${h}</h3><p>${p}</p></div>`).join('')}</div></section>`
const card=p=>`<a class="card" href="${href(p.id)}">${picture(p)}<div><h3>${p.title}</h3><p class="tags">${p.role} · ${p.time}</p></div><p class="desc">${p.desc}</p></a>`
let view='grid'
const workTags={
 elevenlabs:['AI Transformation','API','Customer Experience'],
 hazzys:['Digital Transformation','Change Management'],
 creator:['Project Management','UX Research'],
 ealing:['Service Design','User Research','Public Service'],
 capacity:['AI-driven Management Platform','Startup Business Strategy']
}
const orderedProjects=()=>[...cases].sort((a,b)=>['elevenlabs','hazzys','capacity','creator','ealing'].indexOf(a.id)-['elevenlabs','hazzys','capacity','creator','ealing'].indexOf(b.id))
const otherProjects=p=>`<section class="other-projects" aria-labelledby="other-projects-heading"><h2 id="other-projects-heading">${t('Other projects','다른 프로젝트')}</h2><div class="other-projects-grid">${orderedProjects().filter(q=>q.id!==p.id).map(q=>`<a class="related-project" href="${href(q.id)}">${picture(q)}<div class="work-info"><div class="work-tags">${(workTags[q.id]||[]).join(', ')}</div><h3>${q.title}${q.id==='ealing' ? ' x Ealing Council' : ''}</h3></div></a>`).join('')}</div></section>`
const home=()=>`<section class="editor-intro">
<div class="studio"><img src="img/soo-hyun.webp" alt="${t('Soo-hyun Kim at the 2026 Service Design MA show','2026 서비스 디자인 석사 전시 현장의 김수현')}"></div>
<h1>${t('I’m Soo-hyun Kim, a project manager and service designer.<br>I help teams bring new technology into their everyday work.','프로젝트 매니저이자 서비스 디자이너인 김수현입니다.<br>팀이 새로운 기술을 일상 업무에 활용할 수 있도록 돕습니다.')}</h1>
<button id="explore">${t('Explore selected projects','주요 프로젝트 보기')} &nbsp;↓</button></section>
<section class="editor-grid" id="cases" aria-label="${t('Selected projects','주요 프로젝트')}">${orderedProjects().map(p=>`<a class="editor-card" href="${href(p.id)}">${picture(p)}<div class="work-info"><div class="work-tags">${(workTags[p.id]||[]).join(', ')}</div><h2>${p.title}${p.id==='ealing' ? ' x Ealing Council' : ''}</h2></div></a>`).join('')}</section>`
const collections = [
 [
  ['img/hood.png','BTheHood group portrait','BTheHood 단체 이미지'],
  ['hood-city','City looks','도시를 배경으로 한 스타일링'],
  ['hood-lineup','Digital wardrobe','디지털 의상 라인업'],
  ['hood-process','3D garment studies · Details blurred for confidentiality','3D 의상 작업 과정 · 일부 흐림 처리']
 ],
 [
  ['seoul-stage','Cosmo Walker at Dongdaemun Design Plaza','동대문디자인플라자에서 선보인 코스모 워커'],
  ['seoul-live.mp4','Light show filmed on site','서울라이트 현장 영상'],
  ['seoul-film.mp4','DDP · Dream in Light','DDP · Dream in Light 영상'],
  ['seoul-development','Research and garment development','리서치와 의상 개발 과정'],
  ['seoul-sequence','Animation and projection sequence','애니메이션과 프로젝션 연출']
 ],
 [
  ['campaign-beauty','Beauty campaign stills','뷰티 캠페인 이미지'],
  ['campaign-film.mp4','Beauty campaign film','뷰티 캠페인 영상'],
  ['campaign-car','Automotive campaign stills','자동차 캠페인 이미지'],
  ['campaign-poster','Automotive campaign poster','자동차 캠페인 포스터']
 ],
 [
  ['img/reverse.avif','Girl’s Re:Verse','소녀 리버스'],
  ['reverse-cast','Character and costume references','캐릭터와 의상 레퍼런스'],
  ['reverse-looks','Costume concepts and styling','의상 콘셉트와 스타일링'],
  ['reverse-stage','Virtual stage','가상 무대'],
  ['reverse-research','Research and project context','프로젝트 배경과 리서치']
 ],
 [
  ['disney-red','Red and black collection','레드와 블랙 컬렉션'],
  ['disney-pink','Colour and print combinations','컬러와 프린트 조합'],
  ['disney-black','Outerwear and styling','아우터와 스타일링'],
  ['disney-layout','Design guide layout','디자인 가이드 구성']
 ]
]
const isFilm=file=>file.endsWith('.mp4')
const mediaSrc=file=>file.startsWith('img/')?file:'media/'+file+(isFilm(file)?'':'.webp')
const previewSrc=file=>isFilm(file)?mediaSrc(file).replace('.mp4','.jpg'):'media/thumb/'+file.split('/').pop().split('.')[0]+'.webp'
const creative=()=>`${intro(t('Creative work','크리에이티브'),t('3D clothing and costume design for virtual performers, public installations and fashion collections.','버추얼 아티스트의 무대 의상부터 공공 미디어 아트, 패션 컬렉션까지 3D로 제작한 의상 작업입니다.'))}<div class="grid creative">${gallery.map(([name,team,desc],i)=>{
 const items=collections[i], videos=items.filter(([f])=>isFilm(f)).length, photos=items.length-videos
 const count=t(photos+' images'+(videos?' · '+videos+(videos===1?' video':' videos'):''),'이미지 '+photos+'장'+(videos?' · 영상 '+videos+'개':''))
 return `<article class="album"><figure class="picture"><img src="${mediaSrc(i===1?"img/cosmo.avif":items[0][0])}" alt="${t(items[0][1],items[0][2])}" loading="lazy"><span class="media-count">${count}</span></figure><h2><button type="button" data-album="${i}" aria-haspopup="dialog" aria-label="${name} · ${t('Open gallery','갤러리 열기')}">${name}</button></h2><div class="tags">${team}</div><p>${desc}</p></article>`
}).join('')}</div>`
const box=document.createElement('dialog')
box.className='lightbox'
box.setAttribute('aria-labelledby','album-title')
document.body.append(box)
let currentAlbum=0, slide=0
function showSlide(index,play=false){
 const items=collections[currentAlbum]
 slide=(index+items.length)%items.length
 const [file,en,ko]=items[slide],label=t(en,ko)
 const stage=box.querySelector('.stage')
 const film=isFilm(file)
 box.querySelector('video')?.pause()
 stage.classList.remove('zoomed')
 stage.innerHTML=film?`<video controls playsinline preload="metadata" aria-label="${label}" poster="${previewSrc(file)}" src="${mediaSrc(file)}"></video>`:`<button class="enlarge" type="button" aria-label="${t('Zoom image','이미지 확대')}" aria-pressed="false"><img src="${mediaSrc(file)}" alt="${label}"></button>`
 stage.classList.toggle('paper',file.startsWith('disney-'))
 stage.scrollTo(0,0)
 if(film&&play)stage.querySelector('video').play().catch(()=>{})
 box.querySelector('.caption').textContent=label
 box.querySelector('.position').textContent=(slide+1)+' / '+items.length
 box.querySelectorAll('[data-item]').forEach((b,i)=>b.setAttribute('aria-pressed',String(i===slide)))
 const thumb=box.querySelector('[data-item="'+slide+'"]')
 thumb.scrollIntoView({block:'nearest',inline:'center'})
}
function openAlbum(index){
 currentAlbum=index
 const items=collections[index]
 box.innerHTML=`<div class="viewer"><div class="viewer-head"><h2 id="album-title">${gallery[index][0]}</h2><span class="position"></span><button class="dismiss" autofocus aria-label="${t('Close gallery','갤러리 닫기')}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 5 14 14M19 5 5 19"/></svg></button></div>
 <div class="screen"><button data-step="-1" aria-label="${t('Previous','이전 자료')}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m15 4-8 8 8 8"/></svg></button><div class="stage"></div><button data-step="1" aria-label="${t('Next','다음 자료')}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9 4 8 8-8 8"/></svg></button></div>
 <div class="caption" aria-live="polite"></div>
 <div class="thumbs">${items.map(([f,en,ko],i)=>`<button type="button" data-item="${i}" aria-label="${i+1}. ${t(en,ko)}"><img alt="" src="${previewSrc(f)}">${isFilm(f)?'<span aria-hidden="true">▶</span>':''}</button>`).join('')}</div></div>`
 box.showModal()
 showSlide(0)
}
main.addEventListener('click',event=>{
 const card=event.target.closest('[data-album]')
 if(card)openAlbum(Number(card.dataset.album))
})
box.addEventListener('click',event=>{
 const b=event.target.closest('button')
 if(event.target===box||b?.matches('.dismiss')){box.close();return}
 if(!b)return
 if(b.hasAttribute('data-step'))showSlide(slide+Number(b.dataset.step),true)
 if(b.hasAttribute('data-item'))showSlide(Number(b.dataset.item),true)
 if(b.matches('.enlarge')){
  const pane=b.parentNode
  const zoom=pane.classList.toggle('zoomed')
  b.setAttribute('aria-pressed',String(zoom))
  b.setAttribute('aria-label',zoom?t('Zoom out','이미지 축소'):t('Zoom image','이미지 확대'))
  if(zoom)pane.scrollTo((pane.scrollWidth-pane.clientWidth)/2,(pane.scrollHeight-pane.clientHeight)/2)
 }
})
box.addEventListener('keydown',e=>{
 if(e.target.tagName==='VIDEO')return
 if(['ArrowRight','ArrowLeft'].includes(e.key)){
  e.preventDefault()
  const inStrip=e.target.hasAttribute('data-item')
  showSlide(slide+(e.key==='ArrowRight'?1:-1))
  if(inStrip)box.querySelector('[aria-pressed="true"][data-item]').focus()
 }
})
let touchStart
box.addEventListener('touchstart',e=>{
 touchStart=e.touches.length===1&&e.target.closest('.stage:not(.zoomed) .enlarge')?e.touches[0]:null
},{passive:true})
box.addEventListener('touchend',e=>{
 if(!touchStart)return
 const dx=e.changedTouches[0].clientX-touchStart.clientX,dy=e.changedTouches[0].clientY-touchStart.clientY
 if(Math.abs(dx)>50&&Math.abs(dx)>Math.abs(dy)*1.4){if(e.cancelable)e.preventDefault();showSlide(slide+(dx<0?1:-1))}
 touchStart=null
},{passive:false})
box.addEventListener('close',()=>{box.querySelector('video')?.pause();box.replaceChildren();touchStart=null})


const lfImpact=()=>`<section class="lf-impact"><h2>IMPACT</h2><ul>${[['30%+',t('Production samples digitised in 3D','생산 샘플 3D 전환율')],['1.8×',t('Design speed','디자인 진행 속도')],['55%',t('Estimated reduction in pollution per garment','의류 한 벌당 환경오염 감소율(추정)')]].map(([value,label])=>`<li><strong>${value}</strong>${label}</li>`).join('')}</ul></section>`
const lfFilm=i=>{
 if(i!==3&&i!==4)return ''
 const name=i===3?'demo':'campaign',caption=i===3?t('Hazzys 3D presentation','헤지스 3D 시연 현장'):t('Hazzys campaign film','헤지스 캠페인 영상')
 if(i===4)return `<div class="picture hazzys"><video controls playsinline preload="metadata" aria-label="${caption}" poster="media/hazzys-campaign.jpg" src="media/hazzys-campaign.mp4"></video></div>`
 return `<figure><video class="lf-film ${name}" controls playsinline preload="none" aria-label="${caption}" poster="media/hazzys-${name}.jpg" src="media/hazzys-${name}.mp4"></video><figcaption>${caption}</figcaption></figure>`
}
const lfQuotes=()=>`<section class="story lf-quotes"><h2>${t('Testimonials','고객 후기')}</h2><div>
<figure><blockquote>“${t('CLO makes our work eco-friendly, and very quick by using the digitalised programme.','CLO로 작업을 디지털화하면서 환경 부담을 줄이고 작업 속도도 크게 높일 수 있었습니다.')}”</blockquote><figcaption>Hoon Kim, ${t('Creative Director, LF HAZZYS','LF 헤지스 크리에이티브 디렉터')}</figcaption></figure>
<figure><blockquote>“${t('The production lead time usually takes 60 days on average, but we managed to shorten it to just two days, dramatically saving time. And 3D visualisation lets us make reasonable decisions easily.','평균 60일 걸리던 생산 기간을 단 이틀로 줄여 시간을 크게 절약했습니다. 3D 시각화 덕분에 합리적인 결정을 내리기도 한결 수월해졌습니다.')}”</blockquote><figcaption>Jong-Wook Woo, ${t('Design Director, LF HAZZYS','LF 헤지스 디자인 디렉터')}</figcaption></figure>
<div class="interview-still"><img loading="lazy" src="media/hazzys-interview.webp" width="2048" height="1174" alt="${t('LF Hazzys interview on choosing CLO','CLO를 선택한 이유를 설명하는 LF 헤지스 인터뷰 장면')}"></div>
</div></section>`
const cxPlan=()=>{
 const lanes=language==='ko'?[
 ['지원 단계','문의 접수','사용법 안내','미해결 시 이관','후속 관리'],
 ['고객 접점','웹 · 이메일 · 전화','공식 매뉴얼 링크','상담 이력','만족도 설문'],
 ['고객 여정','Fray 위치 문의','안내 경로 확인','상담원 연결 요청','해결 확인 및 평가'],
 ['상호작용 경계'],
 ['고객 응대','AI의 사용 버전 확인','AI의 메뉴 경로 안내','상담원의 추가 진단','해결 안내 및 의견 요청'],
 ['가시성 경계'],
 ['내부 처리','채널별 문의 통합','버전별 문서 검색','대화 요약 및 담당자 배정','재문의 원인 검토'],
 ['내부 협업 경계'],
 ['지원 시스템','Zendesk 티켓 생성','지식 베이스 조회','상담 기록과 티켓 연동','기술 문서 보완']
 ]:[
 ['Stage','Intake','Guidance','Escalation if needed','Follow-up'],
 ['Touchpoints','Web · email · phone','Manual link','Chat history','Feedback survey'],
 ['Customer journey','Ask where to find Fray','Try the menu path','Request a specialist','Confirm resolution and rate support'],
 ['Line of interaction'],
 ['Frontstage','AI version check','AI menu guidance','Specialist diagnosis','Resolution and feedback request'],
 ['Line of visibility'],
 ['Backstage','Consolidate enquiries','Find version-specific guidance','Summarise and assign the case','Review repeat enquiries'],
 ['Line of internal interaction'],
 ['Support processes','Zendesk ticket creation','Knowledge base retrieval','Ticket and chat history sync','Manual updates']
 ]
 return `<section class="story cx-plan"><h2>${t('Scaling up','확장 가능성')}</h2><div><h3>${t('How could this fit into an existing support system?','기업의 기존 고객 지원 시스템에 어떻게 적용할 수 있을까?')}</h3>
 <p>${t('I designed a workflow that brings web, email and phone enquiries into Zendesk. An AI agent would use the company’s technical documentation and support history to answer recurring questions. When a case needs human judgement, the support team would receive the conversation and the steps already tried, so the customer could pick up where they left off.','웹사이트와 이메일, 전화로 들어오는 문의를 Zendesk에서 통합 관리하는 흐름을 구상했습니다. AI 에이전트는 기업이 보유한 기술 문서와 고객 지원 이력을 활용해 반복적인 질문에 답합니다. 상담원의 판단이 필요할 때는 대화 내용과 이미 시도한 방법을 함께 전달해 고객이 같은 설명을 반복하지 않도록 합니다.')}</p></div>
 <div class="cx-map"><h3>${t('Proposed CX service blueprint','CX 통합 서비스 블루프린트 제안')}</h3>
 <div class="cx-scroll" tabindex="0" role="region" aria-label="${t('Support workflow','고객 지원 흐름')}"><div class="blueprint">${lanes.map(([name,...cells],j)=>`<div class="bp-row bp-${j}"><b>${name}</b>${cells.length?cells.map((v,k)=>`<div class="bp-node">${v}${[4,6,8].includes(j)?`<i aria-hidden="true" class="${[[0,2],[0,2,3],[0,2]][[4,6,8].indexOf(j)].includes(k)?'down':'up'}"></i>`:''}</div>`).join(''):'<span></span>'}</div>`).join('')}</div></div></div>
 <div class="cx-measure"><h3>${t('How I would measure success','성과 측정 기준')}</h3><p>${t('I would compare similar enquiries before and after a pilot, tracking time to first substantive response, AI resolution rate, handoff rate and customer satisfaction. I would review reopened tickets to check whether customers who received an AI answer actually resolved their issue.','시범 도입 전후에 같은 유형의 문의를 비교해 첫 답변까지 걸린 시간, AI 자체 해결률, 상담원 이관률, 고객 만족도를 측정할 계획입니다. 자동 접수 알림은 첫 답변에서 제외하고, 다시 열린 티켓을 검토해 AI가 해결한 것으로 집계된 문제가 실제로 해결됐는지 확인합니다.')}</p></div></section>`
}
const kbTroubleshooting=()=>`<section class="story kb-story">
 <h2>${t('Troubleshooting','트러블 슈팅')}</h2>
 <div><h3>${t('Improving the agent with official documentation','공식 기술 문서로 에이전트 답변 개선하기')}</h3>
 <p>${t('When I asked where to find the Fray tool, the initial agent suggested the Fur tool as an alternative and could not identify the exact menu location or supported version. I identified a gap in its knowledge base.','Fray 도구의 위치를 물었을 때 기존 에이전트는 Fur 도구를 대안으로 제시했지만, 정확한 메뉴 위치와 지원 버전은 확인하지 못했습니다. 지식 베이스에 필요한 기술 문서가 부족하다는 점을 발견했습니다.')}</p>
 <p>${t('Direct URL ingestion from the CLO Help Center was blocked by its anti-bot protection. For the prototype, I saved the relevant manual locally, used Python to extract and clean its text and source URL, converted it to Markdown, and uploaded it to the ElevenLabs Knowledge Base.','CLO 공식 도움말 사이트의 봇 차단으로 URL을 직접 등록할 수 없었습니다. 프로토타입에서는 필요한 매뉴얼을 로컬에 저장한 뒤 Python으로 본문과 출처 URL을 추출·정리하고, Markdown으로 변환해 ElevenLabs Knowledge Base에 업로드했습니다.')}</p></div>
 <div class="kb-evidence">
  <div class="kb-comparison-copy"><h3>${t('Testing an alternative when a client’s existing assets can’t be used directly','고객의 기존 에셋으로 바로 사용하지 못하는 경우 대체 적용 방식 테스트')}</h3></div>
  <figure class="kb-workflow">
   <a href="img/elevenlabs-kb-workflow.webp" target="_blank" rel="noopener" aria-label="${t('Open full-size workflow in a new tab','워크플로우 원본을 새 탭에서 열기')}"><img loading="lazy" src="img/elevenlabs-kb-workflow.webp" width="1712" height="1462" alt="${t('Screenshot of blocked URL ingestion and a proposed workflow for official documentation, Zendesk API, Python processing, and ElevenLabs Knowledge Base','URL 등록 차단 화면과 공식 문서, Zendesk API, Python 전처리, ElevenLabs 지식 베이스의 확장 워크플로우')}"></a>
   <figcaption>${t('If URL import fails, the Zendesk API could retrieve documents once access is authorised. For this prototype, I converted locally saved HTML files to Markdown (.md).','URL 등록 오류 시 문서 수집 권한을 확보한 후 Zendesk API를 활용하는 확장안 예시입니다. 이번 프로토타입에서는 로컬에 저장한 HTML 파일을 Markdown(.md)으로 변환해 사용했습니다.')}</figcaption>
  </figure>
  <figure class="kb-comparison">
   <video class="kb-compare-video" width="1560" height="1120" src="media/elevenlabs-kb-before-after.mp4?v=2" poster="img/elevenlabs-kb-comparison.webp?v=2" controls muted playsinline preload="metadata" aria-label="${t('Recorded agent test before and after updating the knowledge base, played sequentially','Knowledge Base 업데이트 전후의 실제 테스트 영상, Before 다음 After 순차 재생')}"></video>
  <figcaption>${t('After updating the Knowledge Base, I asked the same question again, “Where can I find the Fray tool?” I confirmed that the agent’s directions matched the official manual.','Knowledge Base 업데이트 후 “Where can I find the Fray tool?”이라는 동일한 질문을 다시 던져, 에이전트가 매뉴얼대로 정확히 안내하는 것을 확인했습니다.')}</figcaption>
  </figure>
 </div>
 </section>`
let kbObserver,blueprintSize
const detail=p=>{
 return `<article class="detail"><div class="intro"><div class="eyebrow"><a class="textlink" href="${href('work')}">${t('Work','프로젝트')}</a> &nbsp;/&nbsp; ${p.tags}</div><h1>${p.title}</h1><p>${p.summary}</p></div>
 <dl class="facts"><div><dt>${t('Organisation','참여 기관')}</dt><dd>${p.org}</dd></div><div><dt>${t('My role','담당 역할')}</dt><dd>${p.role}</dd></div><div><dt>${t('Timeline','프로젝트 기간')}</dt><dd>${p.time}</dd></div></dl>${p.id==='elevenlabs'?'':`<div class="result"><b>${t("Outcome","프로젝트 성과")}</b>${p.desc}</div>`}${p.id==='hazzys'?lfFilm(4)+lfImpact():p.id==='elevenlabs'?walkthrough() :p.id==='ealing'?`<video style="display:block;width:100%;height:auto;border-radius:8px" width="1280" height="720" controls muted autoplay playsinline preload="metadata" poster="${p.image}" src="media/ealing-showreel.mp4" aria-label="${t('Ealing Council project showreel','일링 카운슬 프로젝트 쇼릴')}"></video>`:p.id==='capacity'?picture({id:'concert',image:asset('capacity-concert.webp'),alt:t('Capacity — a crowd under amber stage lights','Capacity — 주황빛 무대 조명 아래 공연을 즐기는 관객') }):picture(p)}
 ${p.sections.map(([label,title,...parts],i)=>`<section class="story"><h2>${label}</h2><div><h3>${title}</h3>${parts.map(v=>v.betaFilm?`<figure><video class="beta-film" src="media/creator-beta.mp4" width="2538" height="1388" autoplay muted loop playsinline controls aria-label="${v.betaFilm}"></video><figcaption>${v.betaFilm}</figcaption></figure>`:v.rows?`<dl class="lf-rows">${v.rows.map(([key,body])=>`<div><dt>${key}</dt><dd>${body}</dd></div>`).join('')}</dl>`:Array.isArray(v)?`<figure><img style="aspect-ratio:${ratios[v[0]]}" loading="lazy" src="${asset(v[0])}" alt="${v[1]}"><figcaption>${v[1]}</figcaption></figure>`:`<p>${v}</p>`).join('')}${p.id==='hazzys'&&i===3?lfFilm(i):''}</div></section>${p.id==='elevenlabs'&&i===2?kbTroubleshooting()+cxPlan():''}`).join('')}
 ${p.id==='hazzys'?lfQuotes():''}
 ${otherProjects(p)}</article>`
}
const cv=(heading,items)=>`<section class="resume"><h2>${heading}</h2><div>${items.map(([name,role,summary])=>`<article><h3>${name}</h3><div class="tags">${role}</div><p>${summary}</p></article>`).join('')}</div></section>`
const linkedInLink=()=>`<a class="linkedin" href="${linkedin}" target="_blank" rel="noopener noreferrer" aria-label="${t('Soo-hyun Kim on LinkedIn (opens in new tab)','김수현 LinkedIn 프로필 (새 탭)')}"><svg viewBox="0 0 24 24" width="30" height="30" aria-hidden="true"><rect width="24" height="24" rx="2" fill="#0A66C2"/><g fill="white"><circle cx="5.4" cy="5.5" r="2.05"/><path d="M3.64 9h3.5v11.4h-3.5zM9.4 9h3.4v1.56h.04c.47-.9 1.62-1.85 3.34-1.85 3.58 0 4.24 2.36 4.24 5.43v6.26h-3.54v-5.55c0-1.32-.02-3.03-1.84-3.03-1.85 0-2.13 1.44-2.13 2.93v5.65H9.4Z"/></g></svg>LinkedIn</a>`
const about=()=>`${profile()}
${cv('Experience',[
 ['Giantstep VFX Studio','Project Manager · May 2022 – Jul 2024','I coordinated around 20 colleagues across VFX, engineering and UX. I contacted over 150 potential users for research and turned findings into personas and journey maps that informed feature priorities.'],
 ['CLO Virtual Fashion','3D Implementation Specialist · Feb 2020 – Apr 2022','I supported around 20 B2B accounts, interviewed over 80 stakeholders and delivered onboarding and workshops for more than 250 users. I used product activity data to identify teams that needed extra support.'],
 ['Li & Fung','3D Product Developer · Dec 2017 – Jan 2020','I managed digital sampling for global fashion brands and checked over 300 samples. At Brooks Korea, 3D review reduced the number of physical samples from four to one.']
])}
${cv('Education',[
 ['Royal College of Art','MA Service Design · 2025 – 2026','I also took MBA modules at Imperial Business School, where our teams placed second in the Social Impact and Deep Technology Acceleration competitions.'],
 ['Seoul Women’s University','BSc Clothing Science &amp; BA International Studies · 2012 – 2017','As one of four students selected from 40 for the Honors Project, I completed an internship in New York.']
])}`
const aboutKR=()=>`${profile()}
${cv('경력',[
 ['자이언트스텝 VFX 스튜디오','프로젝트 매니저 · 2022년 5월 – 2024년 7월','VFX, 개발, UX 분야에서 약 20명이 함께하는 프로젝트를 조율했습니다. 사용자 조사를 위해 잠재 사용자 150여 명에게 연락했고, 조사 결과를 페르소나와 사용자 여정 지도로 정리해 기능 개발의 우선순위를 정하는 데 활용했습니다.'],
 ['클로버추얼패션','3D 솔루션 도입 전문가 · 2020년 2월 – 2022년 4월','기업 고객사 약 20곳을 지원하며 이해관계자 80여 명을 인터뷰하고 사용자 250여 명을 대상으로 도입 교육과 워크숍을 진행했습니다. 제품 사용 데이터를 분석해 추가 지원이 필요한 팀을 찾았습니다.'],
 ['리앤펑','3D 제품 개발자 · 2017년 12월 – 2020년 1월','글로벌 패션 브랜드의 디지털 샘플 제작을 관리하고 300개 이상의 샘플을 직접 검수했습니다. 브룩스 코리아에서는 3D 디자인 검토를 도입해 실물 샘플 수를 4개에서 1개로 줄였습니다.']
])}
${cv('학력',[
 ['영국 왕립예술대학 (RCA)','서비스 디자인 석사 · 2025 – 2026','임페리얼 경영대학원의 MBA 과목도 수강했습니다. 참여한 두 팀이 소셜 임팩트와 딥테크 사업화 경진대회에서 각각 2위를 차지했습니다.'],
 ['서울여자대학교','의류학 이학사 및 국제학 문학사 · 2012 – 2017','40명 중 4명을 선발하는 Honors Project에 뽑혀 뉴욕에서 인턴십을 마쳤습니다.']
])}`
const prefKey='shkim.portfolio.language'
function getRoute(){
 const match=location.hash.match(/^#(?:(en|ko|kr)\/)?([a-z]+)$/i)
 let preferred='en'
 try{preferred=localStorage.getItem(prefKey)||preferred}catch{}
 const code=(match?.[1]||preferred).toLowerCase()
 return {id:match?.[2]?.toLowerCase()||'work',language:['ko','kr'].includes(code)?'ko':'en',explicit:!!match?.[1]}
}
const href=(id,code=language)=>'#'+code+'/'+id
function portfolioStats(path,kr){
 if(location.hostname!=='suuuhyun27-dot.github.io')return
 const id='G-JRKEYZR52D',key='portfolio-analytics',state=portfolioStats
 state.path=path
 if(!state.panel){
   try{state.choice=localStorage.getItem(key)}catch{}
   const panel=state.panel=document.createElement('aside')
   panel.style.cssText='position:fixed;bottom:16px;right:16px;width:min(380px,calc(100% - 32px));box-sizing:border-box;background:white;color:#15171b;border:1px solid #ddd;border-radius:12px;padding:16px;box-shadow:0 4px 24px #0001;z-index:9999;font:15px/1.45 system-ui'
   panel.innerHTML='<div></div><button type="button"></button><button type="button"></button>'
   document.body.append(panel)
   const settings=state.settings=document.createElement('button')
   settings.style.cssText='display:block;margin:0 auto 18px;font:13px system-ui;color:#555;background:none;border:none;cursor:pointer;text-decoration:underline'
   document.querySelector('footer').after(settings)
   settings.onclick=()=>{panel.hidden=false;panel.children[1].focus()}
   Array.from(panel.querySelectorAll('button')).forEach((b,i)=>{
     b.style.cssText='margin:12px 10px 0 0;padding:6px 14px;background:#fff;border:1px solid #225ecc;border-radius:6px;color:#225ecc;cursor:pointer;font:inherit'
     b.onclick=()=>{
       state.choice=i?'no':'yes'
       try{localStorage.setItem(key,state.choice)}catch{}
       panel.hidden=true
       if(i){
         window['ga-disable-'+id]=true
         if(state.started){
           for(const name of ['_ga','_ga_JRKEYZR52D'])document.cookie=name+'=;Max-Age=0;Path=/'
           location.reload()
         }
       }else portfolioStats(state.path,language==='ko')
     }
   })
   panel.hidden=!!state.choice
 }
 state.settings.textContent=kr?'통계 쿠키 설정':'Analytics cookies'
 state.panel.children[0].textContent=kr?'방문자 수와 프로젝트별 조회수를 파악하기 위해 Google Analytics 쿠키를 사용해도 될까요?':'May I use Google Analytics cookies to count visitors and see which projects they view?'
 state.panel.children[1].textContent=kr?'허용':'Allow'
 state.panel.children[2].textContent=kr?'거절':'Decline'
 if(state.choice!=='yes'||state.last===path)return
 window['ga-disable-'+id]=false
 window.dataLayer=window.dataLayer||[]
 function tag(){window.dataLayer.push(arguments)}
 if(!state.started){
   state.started=true
   tag('consent','default',{analytics_storage:'granted',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'})
   tag('js',new Date())
   tag('config',id,{send_page_view:false,cookie_domain:'none',allow_google_signals:false,allow_ad_personalization_signals:false})
   const script=document.createElement('script')
   script.async=true
   script.src='https://www.googletagmanager.com/gtag/js?id='+id
   document.head.append(script)
 }
 const url=location.origin+path
 tag('event','page_view',{page_location:url,page_title:document.title,page_referrer:state.last?location.origin+state.last:document.referrer.split(/[?#]/)[0]})
 state.last=path
}
function render(){
 if(box.open)box.close()
 const route=getRoute()
 language=route.language
 if(route.explicit)try{localStorage.setItem(prefKey,language)}catch{}
 const kr=language==='ko'
 cases=kr?englishProjects.map(p=>({...p,...koreanProjects[p.id]})):englishProjects
 gallery=kr?koreanGallery.map((item,i)=>[...item,englishGallery[i][3]]):englishGallery
 const project=cases.find(c=>c.id===route.id)
 const pages={work:home,creative,about:kr?aboutKR:about}
 const active=Object.hasOwn(pages,route.id)?route.id:'work'
 const pageId=project?.id||active
 const labels=kr?{work:'프로젝트',creative:'크리에이티브',about:'소개'}:{work:'Work',creative:'Creative',about:'About'}
 const titles=kr?{work:'고객 경험 혁신과 프로젝트 매니지먼트',creative:'크리에이티브',about:'소개'}:{work:'Experience Transformation & Project Management',creative:'Creative work',about:'About'}
 const name=t('Soo-hyun Kim','김수현')
 document.documentElement.lang=kr?'ko':'en-GB'
 document.title=(project?.title||titles[active])+' — '+name
 portfolioStats('/'+language+'/'+pageId,kr)
 document.querySelector('meta[name="description"]').content=project?.summary||t('Soo-hyun Kim’s work in enterprise software adoption, project delivery and service design.','디지털 전환, 플랫폼 개발, 서비스 디자인 프로젝트를 이끈 김수현의 포트폴리오입니다.')
 document.querySelector('.brand span').textContent=name
 document.querySelector('.brand').href=href('work')
 document.querySelector('.skip').textContent=t('Skip to content','본문 바로가기')
 document.querySelector('nav').setAttribute('aria-label',t('Portfolio','포트폴리오'))
 document.querySelector('.language').setAttribute('aria-label',t('Language','언어 선택'))
 document.querySelector('footer span').textContent='© 2026 '+name
 document.querySelector('#top').textContent=t('Back to top','맨 위로')
 document.querySelectorAll('nav a[data-page]').forEach(a=>{
   const key=a.dataset.page
   a.href=href(key)
   a.textContent=labels[key]
   if(key===active)a.setAttribute('aria-current','page')
   else a.removeAttribute('aria-current')
 })
 document.querySelectorAll('[data-lang]').forEach(a=>{
   a.href=href(pageId,a.dataset.lang)
   if(a.dataset.lang===language)a.setAttribute('aria-current','true')
   else a.removeAttribute('aria-current')
 })
 kbObserver?.disconnect()
 blueprintSize?.disconnect()
 main.querySelector(".bp-light[open]")?.close()
 main.innerHTML=project?detail(project):pages[active]()
 main.querySelectorAll('.agent-cover-loop').forEach(video=>{
   video.muted=true;
   if(!matchMedia('(prefers-reduced-motion: reduce)').matches){
     video.autoplay=true;
     video.play().catch(()=>{});
   }
 })
 document.body.classList.toggle('editorial',!project)
 document.body.dataset.section=pageId
 document.querySelector('#social').innerHTML=linkedInLink()
 const lab=main.querySelector('.clo-lab')
 if(lab){
  const frame=lab.querySelector('iframe'), open=lab.querySelector('.lab-launch'), back=lab.querySelector('.lab-return')
  const setExpanded=on=>{
   lab.classList.toggle('expanded',on)
   open.setAttribute('aria-expanded',String(on))
   if(on)back.focus({preventScroll:true})
   else {frame.contentWindow?.postMessage('pause-guide',location.origin);open.focus({preventScroll:true})}
  }
  open.onclick=()=>setExpanded(true)
  back.onclick=()=>setExpanded(false)
  lab.addEventListener('keydown',e=>{if(e.key==='Escape'&&lab.classList.contains('expanded'))setExpanded(false)})
 }
 const explore=main.querySelector('#explore')
 if(explore)explore.onclick=()=>main.querySelector('#cases').scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'})
 const preview=main.querySelector('.cx-map .cx-scroll')
 if(preview){
   const diagram=preview.firstElementChild
   const title=preview.previousElementSibling.textContent
   preview.setAttribute('role','button')
   preview.setAttribute('aria-haspopup','dialog')
   preview.setAttribute('aria-label',t('Enlarge ','확대 보기 · ')+title)
   const modal=document.createElement('dialog')
   modal.className='bp-light'
   modal.setAttribute('aria-label',title)
   modal.innerHTML=`<div class="bp-head"><strong>${title}</strong><button type="button" autofocus aria-label="${t('Close','닫기')}">×</button></div><div class="bp-view" tabindex="0"></div>`
   modal.lastElementChild.append(diagram.cloneNode(true))
   preview.after(modal)
   modal.querySelector('button').onclick=()=>modal.close()
   modal.onclick=e=>{if(e.target===modal)modal.close()}
   preview.onclick=()=>modal.showModal()
   preview.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();modal.showModal()}}
   const fit=()=>{
     const w=preview.clientWidth
     if(!w)return
     diagram.style.width=Math.max(w,1040)+'px'
     const scale=w/diagram.offsetWidth
     diagram.style.transform='scale('+scale+')'
     preview.style.height=Math.ceil(diagram.offsetHeight*scale)+'px'
   }
   blueprintSize=new ResizeObserver(fit)
   blueprintSize.observe(preview)
   blueprintSize.observe(diagram)
   fit()
 }
 const kbVideo=main.querySelector('.kb-compare-video')
 if(kbVideo&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
   kbVideo.muted=true
   const start=()=>{kbVideo.play().catch(()=>{})}
   if('IntersectionObserver' in window){
     kbObserver=new IntersectionObserver(([entry],observer)=>{
       if(entry.isIntersecting && entry.intersectionRatio>=0.45 && kbVideo.isConnected){
         observer.disconnect()
         start()
       }
     },{threshold:0.45})
     kbObserver.observe(kbVideo)
     kbVideo.addEventListener('play',()=>kbObserver?.disconnect(),{once:true})
   }else start()
 }

 main.querySelectorAll('[data-mode]').forEach(button=>button.onclick=()=>{
   view=button.dataset.mode
   document.querySelector('#cases').className=view
   main.querySelectorAll('[data-mode]').forEach(b=>b.setAttribute('aria-pressed',String(b===button)))
 })

}
main.addEventListener('error',e=>{
 if(e.target.matches('figure img'))e.target.closest('figure').hidden=true
},true)
document.querySelector('#top').onclick=()=>{window.scrollTo(0,0);document.querySelector('.brand').focus()}
document.querySelector('.skip').onclick=e=>{e.preventDefault();main.focus()}
window.addEventListener('hashchange',()=>{render();window.scrollTo(0,0);main.focus({preventScroll:true})})
render()

const navGlass=document.querySelector('.nav-glass')
let navAnchor=0
function showNavigation(){
 navAnchor=Math.max(0,window.scrollY)
 navGlass.classList.remove('nav-away')
}
function updateNavigation(){
 if(box.open)return
 const limit=Math.max(0,document.documentElement.scrollHeight-window.innerHeight)
 const y=Math.max(0,Math.min(window.scrollY,limit))
 const delta=y-navAnchor
 if(y<=8||delta<=-5)navGlass.classList.remove('nav-away')
 else if(delta>=10 && y>navGlass.offsetHeight)navGlass.classList.add('nav-away')
 else if(Math.abs(delta)<10)return
 navAnchor=y
}
navGlass.addEventListener('focusin',showNavigation)
window.addEventListener('scroll',updateNavigation,{passive:true})
window.addEventListener('hashchange',showNavigation)
window.addEventListener('pageshow',showNavigation)
