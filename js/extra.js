// Kho câu hỏi bổ sung, gộp vào EN và VN. sort: "nhóm A:từ,từ|nhóm B:từ,từ"
const EN2={
1:{words:{'hoạt động':'run|chạy|,jump|nhảy|,sing|hát|,read|đọc|,write|viết|,draw|vẽ|,swim|bơi|','thiên nhiên':'sun|mặt trời|🌞,moon|mặt trăng|🌙,star|ngôi sao|⭐,tree|cái cây|🌳,flower|bông hoa|🌸,rain|cơn mưa|'},
 sent:'I have a new pencil.;That is my father.;It is a small fish.;My name is Linda.;I can jump and run.;The sun is yellow.;She has two brothers.;Open your book, please.;This is a green tree.;I see three stars.;He is my friend.;The baby likes milk.;We are at school.;Is it an elephant?'},
2:{words:{'con số':'eleven|số mười một|,twelve|số mười hai|,fifteen|số mười lăm|,twenty|số hai mươi|,thirteen|số mười ba|','đồ vật trong nhà':'table|cái bàn|,chair|cái ghế|🪑,lamp|cái đèn|💡,clock|đồng hồ|⏰,bed|cái giường|🛏️,mirror|cái gương|,sofa|ghế sô pha|🛋️'},
 sent:'There are two beds in my room.;She is wearing a red dress.;The lion is very big.;I have twelve balloons.;Where is my yellow hat?;He cannot swim.;My mother has short hair.;The clock is on the wall.;It is cloudy and cold today.;Let us play with the ball.;Her shoes are under the bed.;They have a white horse.;I wash my hands every day.;Dad is in the bathroom.'},
3:{words:{'cảm xúc, ngoại hình':'happy|vui vẻ|,tired|mệt mỏi|,angry|tức giận|,tall|cao|,short|thấp hoặc ngắn|,young|trẻ|,old|già hoặc cũ|','thời gian trong ngày':'morning|buổi sáng|,afternoon|buổi chiều|,evening|buổi tối|,night|ban đêm|,noon|buổi trưa|'},
 sent:'She goes to bed at nine every night.;My father drives a big truck.;The boys are swimming in the lake.;I do my homework in the evening.;Is your sister a singer?;We play badminton at break time.;The nurse works in a hospital.;He likes chicken and rice.;There is a gym near my school.;My grandmother is very old.;What time do you get up?;Those are my new notebooks.;The farmer has many ducks.;Please close the door.'},
4:{words:{'động vật':'crocodile|cá sấu|,giraffe|hươu cao cổ|,peacock|con công|,kangaroo|chuột túi|,penguin|chim cánh cụt|,dolphin|cá heo|','cơ thể, bề ngoài':'shoulder|cái vai|,finger|ngón tay|,knee|đầu gối|,slim|mảnh mai|,round face|khuôn mặt tròn|,moustache|ria mép|'},
 sent:'The giraffe is taller than the lion.;Were you at home last Sunday?;My friend comes from Australia.;We had a picnic by the lake.;He bought a new pair of shoes.;The museum opens at nine every day.;She can play the piano very well.;I am going to clean my room.;They stayed in a small hotel.;Our school festival is in December.;She has a round face and big eyes.;Tom did not watch television yesterday.;You must stop at the red light.;The supermarket is opposite the cinema.'},
5:{words:{'học tập':'dictionary|từ điển|,project|dự án|,vocabulary|từ vựng|,grammar|ngữ pháp|,partner|bạn cùng học|,lesson|bài học|','môi trường':'pollution|sự ô nhiễm|,energy|năng lượng|,plastic|nhựa|,recycle|tái chế|,rubbish|rác thải|,planet|hành tinh|'},
 sent:'Nobody was late for school this morning.;How do you practise speaking English?;She was cooking when I came home.;We should save water and energy.;The story is about a clever fox.;My uncle works for a big company.;I will visit my grandparents next weekend.;They were dancing at the party last night.;He learns ten new words every day.;The weather in the north is colder.;You must wear a helmet on a motorbike.;The children enjoyed the festival very much.;My favourite character is kind and generous.;Go straight ahead and turn left.'}};
for(const g in EN2){Object.assign(EN[g].words,EN2[g].words);EN[g].sent+=';'+EN2[g].sent}
// Mẫu ngữ pháp: [lớp nhỏ nhất, lớp lớn nhất, r => [câu, đúng, [sai], giải thích]]
const SUBJ=[['I','am','have',''],['You','are','have',''],['He','is','has','s'],['She','is','has','s'],['We','are','have',''],['They','are','have',''],['My brother','is','has','s'],['Lan','is','has','s'],['My parents','are','have',''],['The children','are','have','']];
const VERB=[['play','plays','playing','played','football'],['watch','watches','watching','watched','a film'],['read','reads','reading','read','a story'],['drink','drinks','drinking','drank','milk'],['draw','draws','drawing','drew','a picture'],['eat','eats','eating','ate','noodles'],['write','writes','writing','wrote','a letter'],['ride','rides','riding','rode','a bike'],['clean','cleans','cleaning','cleaned','the house'],['sing','sings','singing','sang','a song'],['make','makes','making','made','a cake'],['fly','flies','flying','flew','a kite'],['visit','visits','visiting','visited','a museum'],['cook','cooks','cooking','cooked','dinner']];
const GRAM=[
[1,3,r=>{const s=r.pick(SUBJ),x=r.pick(['happy','at school','tired','hungry','in the garden','late']);return[`${s[0]} ___ ${x}.`,s[1],['am','is','are','be'].filter(y=>y!==s[1]),`Chủ ngữ "${s[0]}" đi với "${s[1]}".`]}],
[1,3,r=>{const [a,w]=r.pick([['an','egg'],['an','orange'],['an','umbrella'],['an','elephant'],['an','ant'],['an','ice cream'],['a','ball'],['a','robot'],['a','tiger'],['a','ruler'],['a','flower'],['a','hat'],['a','book']]);return[`This is ___ ${w}.`,a,[a==='a'?'an':'a','two','are'],a==='an'?`"${w}" bắt đầu bằng nguyên âm nên dùng "an".`:`"${w}" bắt đầu bằng phụ âm nên dùng "a".`]}],
[1,3,r=>{const n=r.pick(['two','three','five','ten']),[o,p,b]=r.pick([['cat','cats','cates'],['box','boxes','boxs'],['bird','birds','birdes'],['baby','babies','babys'],['child','children','childs'],['bus','buses','buss'],['mouse','mice','mouses'],['pencil','pencils','penciles'],['fox','foxes','foxs'],['star','stars','stares']]);return[`I can see ${n} ___.`,p,[o,b,'a '+o],`Sau "${n}" dùng danh từ số nhiều: "${p}".`]}],
[1,4,r=>{const s=r.pick(SUBJ),x=r.pick(['a new bike','two dogs','a big house','long hair','a blue bag']);return[`${s[0]} ___ ${x}.`,s[2],[s[2]==='has'?'have':'has','is','having'],`Chủ ngữ "${s[0]}" đi với "${s[2]}".`]}],
[1,3,r=>{const[p,w]=r.pick([['She','mother'],['He','father'],['She','sister'],['He','brother'],['He','grandfather'],['She','grandmother'],['She','aunt'],['He','uncle']]),x=r.pick(['kind','tall','nice','happy']);return[`This is my ${w}. ___ is ${x}.`,p,['They','I',p==='He'?'She':'He'],`"${w}" thay bằng "${p}".`]}],
[2,4,r=>{const[s,p]=r.pick([['I','my'],['He','his'],['She','her'],['We','our'],['They','their'],['You','your']]),w=r.pick(['bag','house','dog','car','ball']),h=s==='He'||s==='She'?'has':'have';return[`${s} ${h} a ${w}. It is ___ ${w}.`,p,r.mix(['my','his','her','our','their','your'].filter(y=>y!==p)).slice(0,3),`Tính từ sở hữu của "${s}" là "${p}".`]}],
[1,3,r=>{const n=r.pick([['a','is'],['two','are'],['some','are'],['four','are'],['one','is']]),w=r.pick(['ball','book','chair','duck','lamp']),pl=n[1]==='are'?w+'s':w,pos=r.pick(['on the table','in the garden','near the door']);return[`There ___ ${n[0]} ${pl} ${pos}.`,n[1],[n[1]==='is'?'are':'is','am','have'],`"${n[0]} ${pl}" là số ${n[1]==='is'?'ít':'nhiều'} nên dùng "There ${n[1]}".`]}],
[1,4,r=>{const v=r.pick(VERB),s=r.pick(SUBJ);return[`${s[0]} can ___ ${v[4]}.`,v[0],[v[1],v[2],'to '+v[0]],'Sau "can" dùng động từ nguyên mẫu.']}],
[3,5,r=>{const v=r.pick(VERB),s=r.pick(SUBJ),a=s[3]?v[1]:v[0];return[`${s[0]} often ___ ${v[4]} on Sundays.`,a,[s[3]?v[0]:v[1],v[2],'to '+v[0]],`Hiện tại đơn với chủ ngữ "${s[0]}": "${a}".`]}],
[3,5,r=>{const v=r.pick(VERB),s=r.pick(SUBJ);return[`Look! ${s[0]} ___ ${v[4]}.`,`${s[1]} ${v[2]}`,[`${s[1]} ${v[0]}`,`${s[1]==='are'?'is':'are'} ${v[2]}`,v[2]],`"Look!" báo hiệu hiện tại tiếp diễn: ${s[1]} + ${v[2]}.`]}],
[3,5,r=>{const[p,w]=r.pick([['on','Monday'],['on','Saturday'],['on','Friday morning'],['in','May'],['in','summer'],['in','the morning'],['in','2025'],['at','seven o\'clock'],['at','noon'],['at','half past six'],['on','the second of September'],['in','the evening']]);return[`We have a party ___ ${w}.`,p,['on','in','at','to'].filter(y=>y!==p),{on:'Trước thứ, ngày cụ thể dùng "on".',in:'Trước tháng, mùa, năm, buổi dùng "in".',at:'Trước giờ dùng "at".'}[p]]}],
[3,5,r=>{const s=r.pick([['she',1],['he',1],['they',0],['you',0],['your brother',1],['Mai',1],['your friends',0]]),x=r.pick(['like milk','play chess','live here','go to school by bus','have a pet']);return[`___ ${s[0]} ${x}?`,s[1]?'Does':'Do',[s[1]?'Do':'Does','Is','Are'],`Câu hỏi hiện tại đơn với "${s[0]}" dùng "${s[1]?'Does':'Do'}".`]}],
[3,5,r=>{const v=r.pick(VERB),s=r.pick(SUBJ),d=s[3]?"doesn't":"don't";return[`${s[0]} ___ ${v[0]} ${v[4]} every day.`,d,[s[3]?"don't":"doesn't","isn't","aren't"],`Phủ định hiện tại đơn với "${s[0]}" dùng "${d}".`]}],
[4,5,r=>{const v=r.pick(VERB.filter(v=>v[0]!==v[3])),s=r.pick(SUBJ),t=r.pick(['yesterday','last Sunday','last night','two days ago']);return[`${s[0]} ___ ${v[4]} ${t}.`,v[3],[v[0],v[1],v[2]],`"${t}" báo hiệu quá khứ đơn: "${v[3]}".`]}],
[4,5,r=>{const v=r.pick(VERB),s=r.pick(['he','she','they','you','Nam']);return[`Did ${s} ___ ${v[4]} yesterday?`,v[0],[v[1],v[2],'to '+v[0]],'Sau "Did" dùng động từ nguyên mẫu.']}],
[4,5,r=>{const s=r.pick(SUBJ),a=['I','He','She','My brother','Lan'].includes(s[0])?'was':'were',x=r.pick(['at the zoo','in Hanoi','at home','at the beach']);return[`${s[0]} ___ ${x} yesterday.`,a,[a==='was'?'were':'was','is','are'],`Quá khứ của "to be" với "${s[0]}" là "${a}".`]}],
[4,5,r=>{const[a,c,b]=r.pick([['big','bigger','biger'],['tall','taller','more tall'],['small','smaller','more small'],['hot','hotter','hoter'],['happy','happier','happyer'],['fast','faster','more fast'],['good','better','gooder'],['bad','worse','badder'],['old','older','more old'],['heavy','heavier','heavyer'],['beautiful','more beautiful','beautifuler'],['expensive','more expensive','expensiver']]);return[`This one is ___ than that one.`+` (${a})`,c,[a,b,`the ${a}`],`So sánh hơn của "${a}" là "${c}".`]}],
[5,5,r=>{const[a,c,b]=r.pick([['tall','tallest','most tall'],['big','biggest','bigest'],['good','best','goodest'],['bad','worst','baddest'],['old','oldest','most old'],['beautiful','most beautiful','beautifulest'],['happy','happiest','happyest'],['long','longest','most long']]);return[`It is the ___ of all. (${a})`,c,[a,b,`${a} than`],`So sánh nhất của "${a}" là "the ${c}".`]}],
[5,5,r=>{const[p,a,b]=r.pick([['a toothache','should','see a dentist'],['a toothache',"shouldn't",'eat sweets'],['a fever','should','stay in bed'],['a sore throat',"shouldn't",'drink cold water'],['a headache','should','take a rest'],['a headache',"shouldn't",'play computer games'],['a stomach ache',"shouldn't",'eat too much'],['a backache',"shouldn't",'carry heavy things']]);return[`You have ${p}. You ___ ${b}.`,a,[a==='should'?"shouldn't":'should','are','have'],a==='should'?'Lời khuyên nên làm dùng "should".':'Lời khuyên không nên làm dùng "shouldn\'t".']}],
[2,5,r=>{const[a,q,t]=r.pick([['What','is your name? - My name is Lan.','tên'],['How old','are you? - I am nine years old.','tuổi'],['Where','is the cat? - It is under the bed.','nơi chốn'],['Who','is that woman? - She is my aunt.','người'],['How many','pens do you have? - I have five.','số lượng'],['What colour','is your bag? - It is green.','màu sắc'],['When','is your birthday? - It is in July.','thời gian'],['Why','are you sad? - Because I lost my pen.','lí do'],['How','do you go to school? - By bike.','cách thức, phương tiện'],['How much','is this book? - It is ten thousand dong.','giá tiền'],['Whose','hat is this? - It is Peter\'s hat.','sự sở hữu'],['What time','do you get up? - At six o\'clock.','giờ']]);const near={How:['Who','What','Where'],When:['Where','Who','Why'],'What time':['Where','Who','How old']}[a]||r.mix(['Where','Why','How old','Whose','Who'].filter(x=>x!==a)).slice(0,3);return[`___ ${q}`,a,near,`Câu trả lời nói về ${t} nên hỏi bằng "${a}".`]}],
[4,5,r=>{const v=r.pick(VERB),s=r.pick([['He','wants'],['She','wants'],['They','want'],['We','want']]);return[`${s[0]} ${s[1]} ___ ${v[4]}.`,'to '+v[0],[v[0],v[1],v[2]],'"want" + to + động từ nguyên mẫu.']}],
[3,5,r=>{const v=r.pick(VERB),s=r.pick([['He','enjoys'],['She','enjoys'],['They','enjoy'],['We','enjoy']]);return[`${s[0]} ${s[1]} ___ ${v[4]}.`,v[2],[v[0],v[1],'to '+v[0]],'"enjoy" + V-ing.']}]];
const VN2={
1:{syn:'cha|tía,vịt xiêm|ngan,tàu hỏa|xe lửa,máy bay|phi cơ',ant:'đen|trắng,mập|gầy,già|trẻ,to|nhỏ,đứng|ngồi,đúng|sai',
prov:`Đói cho sạch, rách cho ___|thơm|Dù nghèo khó vẫn sống trong sạch.
Có chí thì ___|nên|Có quyết tâm sẽ thành công.
Học ăn, học nói, học gói, học ___|mở|Phải học từ những điều nhỏ nhất.
Đi một ngày đàng, học một sàng ___|khôn|Đi nhiều sẽ biết nhiều.
Tiên học lễ, hậu học ___|văn|Học lễ phép trước, học chữ sau.
Trên kính, dưới ___|nhường|Kính trọng người trên, nhường nhịn người dưới.`,
spell:'chong chóng|trong chóng|chong tróng|trong tróng;quả khế|quả ghế|cuả khế|quả khé;cá rô|cá dô|cá gô|cá giô;kính mắt|cính mắt|kính mắc|cính mắc;nghe nhạc|nge nhạc|nghe nhạt|nge nhạt;gà gô|ghà gô|gà ghô|ghà ghô',
mc:`Tiếng nào có vần "ong"?|bóng|bống|bún|bán|"bóng" có vần ong và dấu sắc.
Từ nào chỉ con vật?|con ốc|cái áo|quả na|cây tre|Con ốc là con vật.
Từ nào viết đúng?|nghỉ ngơi|ngỉ ngơi|nghỉ nghơi|ngĩ ngơi|Trước i viết "ngh", trước ơ viết "ng".
Chữ nào điền vào "...ế gỗ" để có tên đồ vật dùng để ngồi?|gh|g|ng|kh|Trước ê viết "gh": ghế gỗ.
Con vật nào sống dưới nước?|con cá|con gà|con mèo|con bò|Cá sống dưới nước.
Từ nào chỉ người trong gia đình?|ông bà|bác sĩ|cô giáo|bạn bè|Ông bà là người trong gia đình.
Khi làm bạn ngã, em cần nói gì?|Xin lỗi bạn!|Cảm ơn bạn!|Chúc mừng bạn!|Tạm biệt bạn!|Có lỗi thì nói lời xin lỗi.
Cây gì thân có nhiều đốt, lá nhỏ, măng dùng làm thức ăn?|cây tre|cây cam|cây bàng|cây phượng|Măng là cây tre non.`,
sent:'Bà cho bé quả cam chín.;Chim hót líu lo trên cành.;Bạn Hà vẽ ngôi nhà nhỏ.;Con gà trống gáy ò ó o.',
sort:['Con vật:hổ,mèo,thỏ,cá|Cây cối:tre,bàng,dừa,phượng','Đồ dùng học tập:bút,thước,vở,tẩy|Đồ dùng nhà bếp:nồi,chảo,bát,đũa','Quả:cam,xoài,ổi,na|Hoa:hồng,cúc,sen,đào']},
2:{syn:'bố mẹ|cha mẹ,giúp đỡ|hỗ trợ,học sinh|học trò,ngoan ngoãn|vâng lời',ant:'dày|mỏng,cũ|mới,xa|gần,gọn gàng|bừa bộn,ngoan|hư,sâu|nông',
prov:`Ăn quả nhớ kẻ trồng ___|cây|Biết ơn người làm ra thành quả.
Tốt gỗ hơn tốt nước ___|sơn|Phẩm chất quý hơn hình thức.
Chuồn chuồn bay thấp thì mưa, bay cao thì nắng, bay vừa thì ___|râm|Kinh nghiệm dự báo thời tiết của ông cha.
Lên thác xuống ___|ghềnh|Vất vả, gặp nhiều khó khăn.
Hiền như ___|bụt|Rất hiền lành, nhân từ.
Khỏe như ___|voi|Rất khỏe.`,
spell:'che chở|tre chở|che trở|tre trở;sạch sẽ|xạch xẽ|sạch xẽ|xạch sẽ;con trâu|con châu|con trâo|con châo;dòng sông|giòng sông|ròng sông|dòng xông;chăm sóc|trăm sóc|chăm xóc|trăm xóc;quyển lịch|quyển nịch|cuyển lịch|quyển lịt',
mc:`Từ nào chỉ tình cảm?|yêu quý|cao lớn|quả bóng|chạy bộ|"yêu quý" chỉ tình cảm.
Từ nào chỉ màu sắc?|xanh biếc|thơm ngát|cao vút|tròn xoe|"xanh biếc" là màu xanh.
Câu nào dùng dấu chấm hỏi là đúng?|Bạn tên là gì?|Em đi học?|Trời đẹp quá?|Mẹ đang nấu cơm?|Câu có từ để hỏi "gì".
Từ nào chỉ nghề nghiệp?|thợ may|cái kim|vải vóc|khâu vá|"thợ may" là người làm nghề may.
Từ nào KHÔNG cùng nhóm: ông nội, bà ngoại, anh họ, bạn thân?|bạn thân|ông nội|bà ngoại|anh họ|"bạn thân" không phải họ hàng.
Mùa nào lá cây thường ngả vàng, có Tết Trung thu?|mùa thu|mùa hè|mùa xuân|mùa đông|Tết Trung thu vào mùa thu.
Bộ phận nào trả lời câu hỏi "Ở đâu?" trong câu "Ngoài sân, các bạn đang nhảy dây."?|Ngoài sân|các bạn|đang nhảy dây|nhảy dây|"Ngoài sân" chỉ nơi chốn.
Từ nào điền vào: "Hoa phượng nở ___ rực."?|đỏ|xanh|tím|đen|Hoa phượng nở đỏ rực.`,
sent:'Đàn chim én bay về báo hiệu mùa xuân.;Bạn Nam giúp bà cụ qua đường.;Em tưới cây cùng ông mỗi buổi chiều.;Chú gà con lông vàng như tơ.',
sort:['Từ chỉ sự vật:bàn,sông,hoa,mây|Từ chỉ hoạt động:chạy,viết,hát,đọc','Từ chỉ đặc điểm:đẹp,cao,hiền,xanh|Từ chỉ hoạt động:bơi,nhảy,quét,nấu','Họ nội:ông nội,bà nội,chú,cô|Họ ngoại:ông ngoại,bà ngoại,cậu,dì']},
3:{syn:'non sông|đất nước,quê hương|quê quán,cần cù|chăm chỉ,mong ngóng|chờ đợi',ant:'đông đúc|vắng vẻ,hiền lành|hung dữ,cẩn thận|cẩu thả,sạch sẽ|bẩn thỉu,nhanh nhẹn|chậm chạp,tiến lên|lùi lại',
prov:`Tay làm hàm nhai, tay quai miệng ___|trễ|Có làm thì mới có ăn.
Học thầy không tày học ___|bạn|Ngoài học thầy còn cần học hỏi bạn bè.
Chậm như ___|rùa|Rất chậm chạp.
Đen như ___|mực|Rất đen.
Ruột để ngoài ___|da|Người thẳng tính, vô tâm, không giữ kín điều gì.
Non xanh nước ___|biếc|Phong cảnh thiên nhiên tươi đẹp.`,
spell:'sum họp|xum họp|sum hộp|xum hộp;chung thủy|trung thủy|chung thũy|trung thũy;giục giã|dục dã|giục dã|dục giã;dập dềnh|giập giềnh|rập dềnh|dập giềnh;nỗi buồn|nổi buồn|lỗi buồn|nỗi buồng;sương sớm|xương sớm|sương xớm|xương xớm',
mc:`Trong câu "Cây bàng như chiếc ô khổng lồ.", từ nào dùng để so sánh?|như|chiếc|cây|khổng lồ|"như" là từ so sánh.
Từ nào chỉ người lao động trí óc?|kĩ sư|thợ hồ|thợ mỏ|công nhân vệ sinh|Kĩ sư chủ yếu lao động trí óc.
Trong câu "Bác gấu lặc lè đi kiếm mật.", con vật được nhân hóa bằng từ nào?|Bác|lặc lè|kiếm|mật|Gọi gấu là "Bác" như gọi người.
Tên nước ngoài nào viết đúng?|Lu-i Pa-xtơ|Lu-I Pa-Xtơ|lu-i pa-xtơ|Lu-i pa-Xtơ|Viết hoa chữ cái đầu mỗi bộ phận tên, có gạch nối giữa các tiếng.
Từ nào điền vào: "Trẻ em như ___ trên cành"?|búp|lá|hoa|quả|"Trẻ em như búp trên cành" là câu thơ của Bác Hồ.
Từ nào có nghĩa là "nơi mình sinh ra và lớn lên"?|quê hương|đất đai|khu phố|đồng quê|Đó là nghĩa của "quê hương".
Dấu ngoặc kép thường dùng để làm gì?|đánh dấu lời nói trực tiếp|kết thúc câu hỏi|ngăn cách các từ|nối các tiếng|Đánh dấu lời nói trực tiếp của nhân vật.
Câu "Hương rừng thơm đồi vắng" miêu tả bằng giác quan nào?|khứu giác|thính giác|vị giác|xúc giác|Mùi hương được cảm nhận bằng mũi.`,
sent:'Nắng vàng trải nhẹ trên cánh đồng lúa.;Những ngôi sao lấp lánh như hạt kim cương.;Chúng em trồng cây xanh ở sân trường.;Trẻ em như búp trên cành.',
sort:['Từ chỉ trạng thái:vui,buồn,lo lắng,ngủ|Từ chỉ sự vật:sách,núi,thuyền,gió','Miền núi:nương rẫy,nhà sàn,ruộng bậc thang,thác nước|Thành phố:cao ốc,vỉa hè,tàu điện,đại lộ','Thể thao:bóng đá,cầu lông,bơi lội,điền kinh|Nghệ thuật:ca múa,hội họa,điêu khắc,xiếc']},
4:{syn:'đoàn kết|gắn bó,dũng cảm|gan góc,đẹp đẽ|tươi đẹp,kiên cường|bất khuất',ant:'can đảm|nhút nhát,yêu thương|ghét bỏ,đoàn tụ|chia li,bền bỉ|mỏng manh,sung sướng|đau khổ,nhộn nhịp|vắng lặng',
prov:`Uống nước nhớ ___|nguồn|Nhớ ơn những người đi trước.
Trâu buộc ghét trâu ___|ăn|Phê phán thói ghen ghét, đố kị.
Một sự nhịn, chín sự ___|lành|Nhường nhịn thì yên ổn.
Vào sinh ra ___|tử|Trải qua nhiều nguy hiểm.
Gan vàng dạ ___|sắt|Rất dũng cảm, không nao núng.
Ở hiền gặp ___|lành|Sống tốt sẽ gặp điều tốt.`,
spell:'xúc động|súc động|xúc độn|súc độn;sừng sững|xừng xững|sừng xững|xừng sững;dõng dạc|rõng rạc|giõng giạc|dõng giạc;chạm trổ|trạm trổ|chạm chổ|trạm chổ;khúc khuỷu|khúc khỉu|khút khuỷu|khúc khủyu;nghiêng ngả|ngiêng ngả|nghiêng nghả|nghiêng ngã',
mc:`Từ nào là danh từ riêng?|Hạ Long|vịnh|biển|hòn đảo|"Hạ Long" là tên riêng.
Từ "vui" trong câu "Em rất vui." là từ loại gì?|tính từ|danh từ|quan hệ từ|đại từ|"vui" kết hợp với "rất", chỉ trạng thái, tính chất.
Câu nào có trạng ngữ chỉ nguyên nhân?|Vì mưa to, trận đấu bị hoãn.|Hôm qua, trời mưa to.|Trên sân, các bạn chơi bóng.|Để khỏe mạnh, em tập thể dục.|"Vì mưa to" chỉ nguyên nhân.
Câu nào có trạng ngữ chỉ mục đích?|Để học giỏi, em chăm đọc sách.|Vì ốm, em nghỉ học.|Trong lớp, em đọc sách.|Sáng sớm, em đọc sách.|"Để học giỏi" chỉ mục đích.
Từ nào là từ láy âm đầu và vần?|ngoan ngoãn|nhỏ nhẹ|mệt mỏi|tươi tốt|"ngoan ngoãn" lặp cả âm đầu và vần.
Từ nào có tiếng "nhân" nghĩa là "người"?|nhân dân|nhân hậu|nhân ái|nhân đức|"nhân dân" là người dân; các từ khác "nhân" là lòng thương người.
Ai là tác giả bài thơ "Bài thơ về tiểu đội xe không kính"?|Phạm Tiến Duật|Tố Hữu|Trần Đăng Khoa|Xuân Quỳnh|Phạm Tiến Duật viết bài thơ này.
Tên cơ quan nào viết đúng?|Trường Tiểu học Kim Đồng|Trường tiểu học Kim đồng|trường Tiểu Học Kim Đồng|Trường tiểu học kim đồng|Viết hoa chữ cái đầu của từng bộ phận tạo thành tên.`,
sent:'Mặt hồ phẳng lặng như tấm gương khổng lồ.;Bác nông dân cần mẫn cày ruộng từ sáng sớm.;Tiếng ve ngân vang khắp sân trường.;Uống nước nhớ nguồn.',
sort:['Từ láy:lung linh,rì rào,long lanh,xinh xắn|Từ ghép:sách vở,nhà cửa,xe đạp,bạn học','Danh từ:học sinh,cơn mưa,hòa bình,bàn|Động từ:nghiên cứu,chạy,suy nghĩ,xây','Tính từ:đỏ thắm,cao lớn,dịu dàng,chua|Động từ:trồng,gọi,bay,thảo luận']},
5:{syn:'kiến thiết|xây dựng,chung sức|hợp lực,bao la|bát ngát,lấp lánh|long lanh',ant:'giữ gìn|phá hoại,đồng ý|phản đối,vinh quang|nhục nhã,ngắn ngủi|dài lâu,tươi tốt|héo úa,siêng năng|lười nhác',
prov:`Uống nước nhớ ___|nguồn|Nhớ ơn những người đi trước.
Trọng nghĩa khinh ___|tài|Coi trọng tình nghĩa hơn tiền của.
Hẹp nhà rộng ___|bụng|Nhà tuy nhỏ nhưng tấm lòng rộng rãi.
Xấu người đẹp ___|nết|Hình thức không đẹp nhưng tính nết tốt.
Kề vai sát ___|cánh|Đoàn kết, cùng nhau vượt khó.
Nước chảy đá ___|mòn|Kiên trì, bền bỉ sẽ thành công.`,
spell:'trăn trở|chăn trở|trăn chở|chăn chở;xuất xứ|suất xứ|xuất sứ|suất sứ;chỉn chu|chỉnh chu|chỉn tru|chỉnh tru;dở dang|giở giang|dở giang|giở dang;rốt cuộc|rút cuột|dốt cuộc|rốt cuột;sửng sốt|xửng xốt|sửng xốt|xửng sốt',
mc:`Từ "ăn" nào được dùng theo nghĩa gốc?|Cả nhà đang ăn cơm.|Xe này ăn xăng lắm.|Da em ăn nắng.|Tàu vào cảng ăn hàng.|Nghĩa gốc: đưa thức ăn vào miệng, nhai và nuốt.
Hai câu "Em thích đọc sách. Sách cho em nhiều điều bổ ích." liên kết bằng cách nào?|lặp từ ngữ|thay thế từ ngữ|dùng từ nối|không liên kết|Từ "sách" được lặp lại.
Hai câu "Lan học rất giỏi. Bạn ấy còn hát hay." liên kết bằng cách nào?|thay thế từ ngữ|lặp từ ngữ|dùng từ nối|không liên kết|"Bạn ấy" thay cho "Lan".
Cặp từ hô ứng nào phù hợp: "Trời ___ hửng sáng, bác nông dân ___ ra đồng."?|vừa ... đã|tuy ... nhưng|nếu ... thì|vì ... nên|"vừa ... đã" nối hai việc xảy ra liền nhau.
Từ nào có tiếng "truyền" nghĩa là "trao lại cho người khác"?|truyền nghề|truyền hình|truyền tin|truyền nhiễm|"truyền nghề" là trao lại nghề cho người khác.
Từ nào chỉ khu vực "được bảo vệ, giữ gìn các loài sinh vật lâu dài"?|khu bảo tồn thiên nhiên|khu dân cư|khu sản xuất|khu công nghiệp|Đó là nghĩa của "khu bảo tồn thiên nhiên".
Trong câu "Vì trời rét đậm nên cây trồng chậm lớn.", hai vế có quan hệ gì?|nguyên nhân - kết quả|tương phản|tăng tiến|điều kiện - kết quả|Cặp "vì ... nên" chỉ nguyên nhân, kết quả.
Bài thơ "Tiếng đàn ba-la-lai-ca trên sông Đà" của tác giả nào?|Quang Huy|Định Hải|Tố Hữu|Nguyễn Duy|Quang Huy viết bài thơ này.`,
sent:'Dưới ánh trăng dòng sông sáng rực lên.;Nước chảy đá mòn.;Mỗi quyển sách là một người bạn tốt.;Vì trời mưa to nên trận đấu bị hoãn.',
sort:['Từ láy:mênh mông,rì rầm,lác đác,thoang thoảng|Từ ghép:mặt trời,học hỏi,yêu thương,cây cỏ','Đồng nghĩa với "hòa bình":bình yên,thanh bình,thái bình,yên ổn|Trái nghĩa với "hòa bình":chiến tranh,xung đột,loạn lạc,binh đao','Quan hệ từ:và,nhưng,của,vì|Đại từ:tôi,chúng ta,họ,nó']}};
for(const g in VN2){const a=VN[g],b=VN2[g];a.syn+=','+b.syn;a.ant+=','+b.ant;a.prov+='\n'+b.prov;a.mc+='\n'+b.mc;a.spell+=';'+b.spell;a.sent+=';'+b.sent;a.sort=b.sort}
