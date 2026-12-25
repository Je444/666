/* ============ 只需要改這一區 ============ */
// 改文字、影片、圖片只要改這個檔案。
// 貼上 YouTube 網址即可（一般網址、youtu.be、Shorts 都行）。可放多支影片。
const VIDEOS = [
  { url: "", title: "教學 1" },
  // { url: "https://youtu.be/xxxxxxxxxxx", title: "教學 2" },
];
const HERO_IMAGE = "images/hero.jpg";          // 例如 "images/hero.jpg"，空白就顯示插圖
const DEFAULT_THEME = "ocean";  // forest / ocean / coral / lavender / gray / night
const firebaseConfig = {
  apiKey: "AIzaSyAJnq1ohEMahG99wIYTH5Pl2H1IGAsTmt4",
  authDomain: "project-5105117209802096570.firebaseapp.com",
  projectId: "project-5105117209802096570"
};

/* ============ 多國語言（改文字在這裡）============ */
const I18N = {
"zh-Hant":{title:"多功能繩杯套教學",brand:"多功能繩杯套教室",gBrowse:"瀏覽",gTalk:"交流",home:"首頁",features:"產品介紹",origin:"產品理念",heroText:"環保局資料顯示：每天少買一個常用塑膠袋，就可以減少 0.057 公斤碳排放。積少成多，積沙成塔，減塑路上有你真好。Welcome to join.",introText:"作品以耐水洗、快乾的彈性線材製作杯身，並於底部結合四小塊扇形三角形的珪藻土吸水底墊，兼具吸水排濕、除臭擴香與穩固支撐效果；平時可摺疊收納為小金字塔型吊飾，搭配掛勾隨身掛於包包或鑰匙上，徹底解決攜帶不便與遺忘問題。本作品不會只侷限於一般的手搖杯飲，可以有彈性地適用各種造形的飲品杯，更能延伸作為「網狀購物提袋」裝小型商品，讓使用者能以單一載具同時取代飲料袋與購物袋，落實減塑生活。",originText:"繩杯套的產品定位是隨身杯套，但核心理念是「減塑」，而市場定位則是「只要有心減塑，人人都可以DIY」。讓手作者可以依自己的需求，在DIY的杯墊上自由裝飾，或是滴上喜愛的香水、防蚊液等，增加產品外觀亮點，營造個人特色，掛著拿著也是一場時髦秀，進而提升個人攜帶率以達成減塑目的。",video:"教學影片",board:"留言版",color:"網站顏色",watch:"觀看教學",leave:"留言提問",
bgLabel:"背景樣式",bgs:["星空", "泡泡", "落葉", "海浪"],
phName:"你的名字",phText:"寫下你的留言…",send:"送出留言",anon:"匿名",now:"剛剛",empty:"影片即將上架",nEmpty:"請先輸入留言內容。",nWait:"請稍等幾秒再留言。",nRead:"讀取留言失敗：",nSend:"送出失敗：",nOff:"留言功能目前無法使用。",sz:["小","中","大"]},
"zh-Hans":{title:"多功能绳杯套教学",brand:"多功能绳杯套教室",gBrowse:"浏览",gTalk:"交流",home:"首页",features:"产品介绍",origin:"产品理念",heroText:"环保局资料显示：每天少买一个常用塑料袋，就可以减少 0.057 公斤碳排放。积少成多，积沙成塔，减塑路上有你真好。Welcome to join.",introText:"作品以耐水洗、快干的弹性线材制作杯身，并于底部结合四小块扇形三角形的硅藻土吸水底垫，兼具吸水排湿、除臭扩香与稳固支撑效果；平时可折叠收纳为小金字塔型吊饰，搭配挂钩随身挂于包包或钥匙上，彻底解决携带不便与遗忘问题。本作品不只局限于一般的手摇杯饮品，可以弹性适用各种造型的饮品杯，更能延伸作为“网状购物提袋”装小型商品，让使用者以单一载具同时取代饮料袋与购物袋，落实减塑生活。",originText:"绳杯套的产品定位是随身杯套，但核心理念是“减塑”，市场定位则是“只要有心减塑，人人都可以DIY”。手作者可以依自己的需求，在DIY的杯垫上自由装饰，或滴上喜爱的香水、防蚊液等，增加产品外观亮点，营造个人特色，挂着拿着也是一场时髦秀，进而提升个人携带率以达成减塑目的。",video:"教学视频",board:"留言板",color:"网站颜色",watch:"观看教学",leave:"留言提问",
bgLabel:"背景样式",bgs:["星空", "泡泡", "落叶", "海浪"],
phName:"你的名字",phText:"写下你的留言…",send:"发送留言",anon:"匿名",now:"刚刚",empty:"视频即将上线",nEmpty:"请先输入留言内容。",nWait:"请稍等几秒再留言。",nRead:"读取留言失败：",nSend:"发送失败：",nOff:"留言功能目前无法使用。",sz:["小","中","大"]},
"en":{title:"Multi-use Rope Cup Holder",brand:"Multi-use Cup Holder Class",gBrowse:"BROWSE",gTalk:"COMMUNITY",home:"Home",features:"About the product",origin:"Our Philosophy",heroText:"According to Environmental Protection Bureau data, using one fewer common plastic bag each day cuts 0.057 kg of carbon emissions. Every little bit adds up. It is great to have you on the plastic-reduction journey. Welcome to join.",introText:"The holder is woven from washable, quick-drying elastic cord, with four small fan-shaped triangular diatomaceous earth pads at the base that absorb water, remove moisture and odors, diffuse scent and give stable support. It folds into a small pyramid charm that clips onto a bag or keys, so it is easy to carry and hard to forget. It is not limited to bubble tea cups: it stretches to fit drink cups of many shapes, and also works as a mesh shopping bag for small items, replacing both the drink bag and the shopping bag.",originText:"The rope cup holder is a carry-along cup sleeve, but its core idea is reducing plastic. Anyone who cares about cutting plastic can DIY one. Makers can decorate the pads as they like, or add a few drops of a favorite perfume or insect repellent. It becomes a stylish accessory with personal character, so people carry it more often and use less plastic.",video:"Tutorials",board:"Messages",color:"Theme color",watch:"Watch tutorial",leave:"Ask a question",
bgLabel:"Background",bgs:["Stars", "Bubbles", "Leaves", "Waves"],
phName:"Your name",phText:"Write your message…",send:"Send",anon:"Anonymous",now:"just now",empty:"Video coming soon",nEmpty:"Please write a message first.",nWait:"Please wait a few seconds.",nRead:"Could not load messages: ",nSend:"Could not send: ",nOff:"Messages are unavailable right now.",sz:["S","M","L"]},
"ja":{title:"多機能ロープカップホルダー講座",brand:"多機能ロープホルダー教室",gBrowse:"メニュー",gTalk:"交流",home:"ホーム",features:"製品紹介",origin:"製品コンセプト",heroText:"環境保護局の資料によると、よく使うレジ袋を1日1枚減らすと、二酸化炭素排出量を0.057kg削減できます。小さな積み重ねが大きな力になります。脱プラスチックの仲間になってくれてうれしいです。Welcome to join.",introText:"本体は洗える速乾性の伸縮コードで編み、底には扇形の三角形をした珪藻土の吸水パッドを4枚組み合わせています。吸水・除湿、消臭、香りの拡散、安定した支えを兼ね備えます。使わないときは小さなピラミッド型のチャームに折りたため、フックでバッグや鍵に付けられるので、持ち運びやすく忘れません。タピオカなどのカップに限らずさまざまな形の飲み物に対応し、小物を入れるネット型の買い物袋としても使えます。",originText:"ロープカップホルダーは携帯用のカップホルダーですが、中心にある考えは「脱プラスチック」です。その気があれば誰でも手作りできます。パッドを自由に飾ったり、好きな香水や虫よけを垂らしたりして、自分らしさを楽しめます。おしゃれに持ち歩くことで携帯する機会が増え、プラスチック削減につながります。",video:"解説動画",board:"掲示板",color:"テーマカラー",watch:"動画を見る",leave:"質問する",
bgLabel:"背景スタイル",bgs:["星空", "泡", "落ち葉", "波"],
phName:"お名前",phText:"メッセージを入力…",send:"送信",anon:"匿名",now:"たった今",empty:"動画は近日公開",nEmpty:"メッセージを入力してください。",nWait:"数秒お待ちください。",nRead:"読み込みに失敗しました：",nSend:"送信に失敗しました：",nOff:"現在、掲示板は利用できません。",sz:["小","中","大"]},
"ko":{title:"다용도 로프 컵홀더 강좌",brand:"다용도 로프 홀더 교실",gBrowse:"둘러보기",gTalk:"소통",home:"홈",features:"제품 소개",origin:"제품 철학",heroText:"환경보호국 자료에 따르면, 자주 쓰는 비닐봉지를 하루에 하나 덜 쓰면 탄소 배출 0.057kg을 줄일 수 있습니다. 작은 실천이 모여 큰 힘이 됩니다. 플라스틱 줄이기에 함께해 주셔서 반갑습니다. Welcome to join.",introText:"세탁이 가능하고 빨리 마르는 신축성 끈으로 몸체를 짜고, 바닥에는 부채꼴 삼각형 모양의 규조토 흡수 패드 4개를 결합했습니다. 흡수와 제습, 탈취와 발향, 안정적인 받침 기능을 갖췄습니다. 평소에는 작은 피라미드 모양 참으로 접어 고리로 가방이나 열쇠에 걸 수 있어, 휴대가 편하고 잊어버리지 않습니다. 일반 테이크아웃 컵뿐 아니라 다양한 모양의 음료 컵에 맞고, 작은 물건을 담는 그물 장바구니로도 쓸 수 있습니다.",originText:"로프 컵홀더는 휴대용 컵 홀더이지만, 핵심은 플라스틱 줄이기입니다. 마음만 있다면 누구나 직접 만들 수 있습니다. 패드를 자유롭게 꾸미거나 좋아하는 향수, 모기 기피제를 떨어뜨려 개성을 더해 보세요. 멋스럽게 들고 다니면 휴대하는 횟수가 늘어 플라스틱 감축으로 이어집니다.",video:"강의 영상",board:"게시판",color:"테마 색상",watch:"영상 보기",leave:"질문하기",
bgLabel:"배경 스타일",bgs:["별하늘", "비눗방울", "낙엽", "파도"],
phName:"이름",phText:"메시지를 입력하세요…",send:"보내기",anon:"익명",now:"방금",empty:"영상 준비 중",nEmpty:"메시지를 먼저 입력하세요.",nWait:"몇 초 후 다시 시도하세요.",nRead:"불러오기 실패: ",nSend:"전송 실패: ",nOff:"지금은 게시판을 사용할 수 없습니다.",sz:["작게","보통","크게"]}
};
