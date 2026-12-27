// Ngân hàng tiếng Anh tự soạn, lớp 1-5.
// words: chủ đề -> "từ|nghĩa|hình"; gram: "câu|đúng|sai|sai|sai|giải thích"; sent: câu để sắp xếp và nghe chép.
const EN = {
1: { words: {
  'con vật': 'cat|con mèo|🐱,dog|con chó|🐶,fish|con cá|🐟,bird|con chim|🐦,duck|con vịt|🦆,rabbit|con thỏ|🐰,monkey|con khỉ|🐵,tiger|con hổ|🐯,elephant|con voi|🐘',
  'màu sắc': 'red|màu đỏ|🔴,blue|màu xanh dương|🔵,green|màu xanh lá|🟢,yellow|màu vàng|🟡,black|màu đen|⚫,white|màu trắng|⚪,brown|màu nâu|🟤',
  'số đếm': 'one|số một|1️⃣,three|số ba|3️⃣,five|số năm|5️⃣,six|số sáu|6️⃣,seven|số bảy|7️⃣,nine|số chín|9️⃣,ten|số mười|🔟',
  'gia đình': 'mother|mẹ|,father|bố|,sister|chị hoặc em gái|,brother|anh hoặc em trai|,baby|em bé|👶',
  'đồ dùng học tập': 'book|quyển sách|📕,pen|bút mực|🖊️,pencil|bút chì|✏️,ruler|thước kẻ|📏,bag|cặp sách|🎒,desk|bàn học|',
  'đồ ăn': 'apple|quả táo|🍎,banana|quả chuối|🍌,cake|bánh ngọt|🎂,milk|sữa|🥛,egg|quả trứng|🥚,rice|cơm|🍚' },
 gram: `This is ___ apple.|an|a|two|some|"apple" bắt đầu bằng nguyên âm nên dùng "an".
I have ___ cat.|a|an|two|many|"cat" bắt đầu bằng phụ âm, số ít nên dùng "a".
What's your name? - My ___ is Nam.|name|book|cat|pen|"My name is..." dùng để giới thiệu tên.
What ___ is it? - It's red.|colour|name|number|toy|Câu trả lời là màu đỏ nên hỏi về màu: "What colour".
How ___ are you? - I'm six.|old|many|much|big|"How old" dùng để hỏi tuổi.
I ___ a student.|am|is|are|be|Chủ ngữ "I" đi với "am".
She ___ my sister.|is|am|are|be|Chủ ngữ "she" đi với "is".
They ___ my friends.|are|is|am|be|Chủ ngữ "they" đi với "are".
I have two ___.|dogs|dog|a dog|one dog|Sau "two" danh từ phải ở số nhiều.
Stand ___, please.|up|in|on|at|"Stand up" nghĩa là đứng lên.
Sit ___, please.|down|in|off|to|"Sit down" nghĩa là ngồi xuống.
Good ___! It is 7 a.m.|morning|night|evening|bye|7 giờ sáng nên chào "Good morning".
I can see with my ___.|eyes|ears|nose|hands|Ta nhìn bằng mắt: "eyes".
A bird can ___.|fly|read|write|sing a book|Con chim có thể bay: "fly".
How many pens? - ___ pens.|Three|Red|Big|Yes|"How many" hỏi số lượng nên trả lời bằng số.
Is it a dog? - Yes, it ___.|is|isn't|are|am|Trả lời ngắn khẳng định: "Yes, it is."
Is it a cat? - No, it ___.|isn't|is|aren't|am|Trả lời ngắn phủ định: "No, it isn't."
The sun is ___.|yellow|black|green|purple|Mặt trời thường được tô màu vàng: "yellow".
Open your ___, please.|book|dog|sister|milk|"Open your book" nghĩa là mở sách ra.
Thank you. - You're ___.|welcome|fine|good|please|"You're welcome" là lời đáp khi được cảm ơn.`,
 sent: 'This is my mother.;I have a red pen.;What is your name?;It is a big dog.;I like my school.;She is my sister.;How old are you?;I can see a bird.;My bag is blue.;The cat is black.;There are two ducks.;He has a yellow ball.',
 read: [['My name is Mai. I am six years old. I have a dog. His name is Lu. Lu is brown. He can run and jump.', 'How old is Mai?|six|five|seven|ten', 'What colour is Lu?|brown|black|white|red', 'What can Lu do?|run and jump|fly|read|swim and sing'],
  ['This is my bag. It is green. I have two books, a ruler and three pencils in my bag. I like my bag.', 'What colour is the bag?|green|blue|red|yellow', 'How many pencils are there?|three|two|one|four', 'What is NOT in the bag?|a pen|a ruler|books|pencils']] },
2: { words: {
  'bộ phận cơ thể': 'head|cái đầu|,hand|bàn tay|✋,nose|cái mũi|👃,mouth|cái miệng|👄,ear|cái tai|👂,foot|bàn chân|🦶,hair|mái tóc|',
  'quần áo': 'shirt|áo sơ mi|👔,dress|váy liền|👗,shoes|đôi giày|👟,hat|cái mũ|👒,socks|đôi tất|🧦,trousers|quần dài|👖',
  'đồ chơi': 'ball|quả bóng|⚽,doll|búp bê|🪆,kite|con diều|🪁,robot|người máy|🤖,balloon|bóng bay|🎈,puzzle|trò xếp hình|🧩',
  'trong nhà': 'kitchen|nhà bếp|,bedroom|phòng ngủ|,bathroom|phòng tắm|,garden|khu vườn|,door|cửa ra vào|🚪,window|cửa sổ|🪟',
  'thời tiết': 'sunny|trời nắng|☀️,rainy|trời mưa|🌧️,windy|trời nhiều gió|🌬️,cloudy|trời nhiều mây|☁️,snowy|trời có tuyết|🌨️',
  'động vật hoang dã và nông trại': 'horse|con ngựa|🐴,cow|con bò sữa|🐮,sheep|con cừu|🐑,goat|con dê|🐐,lion|con sư tử|🦁,zebra|con ngựa vằn|🦓,snake|con rắn|🐍' },
 gram: `There ___ a ball under the table.|is|are|am|have|"a ball" là số ít nên dùng "There is".
There ___ four kites in the sky.|are|is|am|has|"four kites" là số nhiều nên dùng "There are".
The cat is ___ the box. It is inside.|in|on|under|behind|"inside" nghĩa là ở trong nên dùng "in".
She ___ a new dress.|has|have|are|having|Chủ ngữ "she" đi với "has".
We ___ two hands.|have|has|is|having|Chủ ngữ "we" đi với "have".
He can ___ a bike.|ride|rides|riding|to ride|Sau "can" dùng động từ nguyên mẫu.
Can you swim? - Yes, I ___.|can|can't|am|do|Trả lời ngắn: "Yes, I can."
What are ___? - They're socks.|these|this|that|it|Hỏi số nhiều nên dùng "these".
This is my father. ___ is tall.|He|She|It|They|"father" là nam nên thay bằng "He".
This is Lan. ___ hair is long.|Her|His|He|She|Lan ở đây là bạn gái, tóc của bạn ấy: "Her hair".
I smell with my ___.|nose|ears|eyes|feet|Ta ngửi bằng mũi: "nose".
Where is Mum? - She's cooking in the ___.|kitchen|bathroom|bedroom|garden|Nấu ăn trong nhà bếp: "kitchen".
It's raining. Take your ___.|umbrella|kite|ball|doll|Trời mưa cần mang ô: "umbrella".
I wear ___ on my feet.|shoes|a hat|a shirt|glasses|Ta đi giày ở chân: "shoes".
Do you like fish? - No, I ___.|don't|do|am not|can't|Hỏi bằng "Do you" thì trả lời "No, I don't."
A cow gives us ___.|milk|eggs|bread|juice|Bò cho ta sữa: "milk".
One foot, two ___.|feet|foots|foot|feets|Số nhiều bất quy tắc của "foot" là "feet".
Whose bag is it? - It's ___ bag.|my|I|me|mine|Đứng trước danh từ "bag" cần tính từ sở hữu "my".
Let's ___ a kite.|fly|flies|flying|to fly|Sau "Let's" dùng động từ nguyên mẫu.
The bird is ___ the tree. It is on a branch.|in|under|behind|next|Chim đậu trên cành cây: "in the tree".`,
 sent: 'There is a ball under the chair.;She has long black hair.;He can ride a bike.;My shoes are very small.;We are in the garden.;What is the weather like today?;I can fly a kite.;Mum is in the kitchen.;Do you like ice cream?;The horse is behind the house.;They are playing with a robot.;How many windows are there?',
 read: [['It is sunny today. Tom and Anna are in the garden. Tom is flying a kite. Anna has a doll. Their dog is under the tree.', 'What is the weather like?|sunny|rainy|snowy|cloudy', 'What is Tom doing?|flying a kite|playing with a doll|sleeping|cooking', 'Where is the dog?|under the tree|in the house|on the bed|behind the door'],
  ['This is my house. It has two bedrooms, a kitchen and a bathroom. My bedroom is small. There is a bed and a desk in it. I love my house.', 'How many bedrooms are there?|two|one|three|four', 'What is the bedroom like?|small|big|new|dark', 'What is in the bedroom?|a bed and a desk|a bed and a TV|a bike|a table and a door']] },
3: { words: {
  'nghề nghiệp': 'teacher|giáo viên|,doctor|bác sĩ|,nurse|y tá|,farmer|nông dân|,driver|tài xế|,singer|ca sĩ|,worker|công nhân|',
  'hoạt động': 'swimming|bơi lội|,dancing|nhảy múa|,drawing|vẽ tranh|,cooking|nấu ăn|,skating|trượt patin|,cycling|đạp xe|,running|chạy bộ|',
  'thức ăn, đồ uống': 'bread|bánh mì|,chicken|thịt gà|,juice|nước ép|,meat|thịt|,water|nước lọc|,beans|đậu|,noodles|mì sợi|',
  'trường học': 'library|thư viện|,classroom|lớp học|,playground|sân chơi|,gym|phòng thể dục|,computer room|phòng máy tính|,music room|phòng âm nhạc|',
  'ngày trong tuần': 'Monday|thứ Hai|,Tuesday|thứ Ba|,Wednesday|thứ Tư|,Thursday|thứ Năm|,Friday|thứ Sáu|,Saturday|thứ Bảy|,Sunday|Chủ nhật|',
  'phương tiện': 'car|ô tô|,truck|xe tải|,bus|xe buýt|,plane|máy bay|,ship|tàu thủy|,train|tàu hỏa|,bicycle|xe đạp|' },
 gram: `What does your mother do? - She's a ___.|teacher|kitchen|Monday|happy|Câu hỏi về nghề nghiệp.
My father ___ in a hospital.|works|work|working|to work|Chủ ngữ số ít ngôi thứ ba, hiện tại đơn thêm "s".
They ___ playing football now.|are|is|am|do|Hiện tại tiếp diễn: they + are + V-ing.
Look! The baby is ___.|sleeping|sleeps|sleep|to sleep|"Look!" báo hiệu hiện tại tiếp diễn: is + V-ing.
Would you like ___ juice?|some|a|an|many|"juice" không đếm được, lời mời dùng "some".
I ___ like meat, but I like fish.|don't|doesn't|isn't|not|Chủ ngữ "I" phủ định dùng "don't".
She ___ like cooking.|doesn't|don't|isn't|aren't|Chủ ngữ "she" phủ định dùng "doesn't".
What day is it today? - It's ___.|Tuesday|sunny|two o'clock|May|Hỏi thứ trong tuần.
The day after Monday is ___.|Tuesday|Sunday|Wednesday|Friday|Sau thứ Hai là thứ Ba.
We read books in the ___.|library|gym|playground|bathroom|Đọc sách ở thư viện.
How many ___ do you have?|toys|toy|a toy|the toy|Sau "How many" là danh từ số nhiều.
May I go out? - Yes, you ___.|can|do|are|have|Cho phép: "Yes, you can."
Those ___ my new trucks.|are|is|am|be|"Those" là số nhiều nên dùng "are".
I like ___ to music.|listening|listen|listens|listened|"like" + V-ing để nói về sở thích.
He is ___ than his brother.|taller|tall|tallest|the tall|So sánh hơn với "than": taller.
My birthday is ___ June.|in|on|at|to|Trước tháng dùng "in".
We don't go to school ___ Sunday.|on|in|at|of|Trước thứ trong tuần dùng "on".
I get up ___ six o'clock.|at|on|in|to|Trước giờ dùng "at".
A ___ drives a bus.|driver|nurse|singer|farmer|Người lái xe buýt là "driver".
This is Peter's hat. It's ___ hat.|his|her|he|him|Peter ở đây là bạn nam: "his".`,
 sent: 'My mother is a doctor.;He is drawing a picture.;Would you like some water?;I have English on Monday.;They are playing in the playground.;What are you doing now?;My brother likes riding a bike.;We go to school by bus.;She does not like noodles.;There are thirty students in my class.;Can I open the window?;How many trucks do you have?',
 read: [['Linda is eight years old. Her father is a farmer and her mother is a nurse. On Sunday, Linda helps her father on the farm. They have ten cows and many chickens.', "What is Linda's mother's job?|a nurse|a farmer|a teacher|a doctor", 'When does Linda help her father?|on Sunday|on Monday|on Friday|every day', 'How many cows are there?|ten|eight|two|many'],
  ['It is break time. The children are in the playground. Nam and Phong are playing football. Mai is skipping with Hoa. Linh is not playing. She is reading in the library.', 'Where are Nam and Phong?|in the playground|in the library|at home|in the gym', 'Who is skipping with Hoa?|Mai|Linh|Nam|Phong', 'What is Linh doing?|reading|skipping|playing football|sleeping']] },
4: { words: {
  'môn học': 'maths|môn Toán|,science|môn Khoa học|,history|môn Lịch sử|,geography|môn Địa lí|,art|môn Mĩ thuật|,music|môn Âm nhạc|',
  'nơi chốn': 'bakery|tiệm bánh mì|,supermarket|siêu thị|,cinema|rạp chiếu phim|,museum|bảo tàng|,bookshop|hiệu sách|,hospital|bệnh viện|,stadium|sân vận động|',
  'tháng': 'January|tháng Một|,February|tháng Hai|,March|tháng Ba|,August|tháng Tám|,September|tháng Chín|,October|tháng Mười|,December|tháng Mười hai|',
  'quốc gia': 'Japan|nước Nhật Bản|,America|nước Mỹ|,England|nước Anh|,Australia|nước Úc|,Malaysia|nước Ma-lai-xi-a|,Thailand|nước Thái Lan|,Singapore|nước Xin-ga-po|',
  'tính từ': 'friendly|thân thiện|,beautiful|xinh đẹp|,strong|khỏe mạnh|,dangerous|nguy hiểm|,hungry|đói bụng|,thirsty|khát nước|,expensive|đắt tiền|',
  'việc nhà': 'cook dinner|nấu bữa tối|,wash the dishes|rửa bát đĩa|,clean the floor|lau sàn nhà|,water the plants|tưới cây|,feed the cat|cho mèo ăn|' },
 gram: `Where were you yesterday? - I ___ at the zoo.|was|were|am|is|Quá khứ của "to be" với "I" là "was".
We ___ in Da Nang last summer.|were|was|are|be|Quá khứ của "to be" với "we" là "were".
I ___ TV last night.|watched|watch|watches|watching|"last night" báo hiệu quá khứ đơn: watched.
She ___ to the market yesterday.|went|goes|go|going|Quá khứ của "go" là "went".
What did you ___ last Sunday?|do|did|does|doing|Sau "did" dùng động từ nguyên mẫu.
Why do you like monkeys? - ___ they're funny.|Because|So|But|And|Trả lời "Why" bằng "Because".
Where is she from? - She's from ___.|Japan|Japanese|English|Vietnamese|Sau "from" là tên nước.
He is Australian. He is from ___.|Australia|America|England|Austria|"Australian" là người Úc: Australia.
What's your nationality? - I'm ___.|Vietnamese|Vietnam|Hanoi|from Vietnam city|Hỏi quốc tịch nên trả lời "Vietnamese".
My birthday is ___ the fifth of May.|on|in|at|from|Trước ngày cụ thể dùng "on".
How ___ is this T-shirt? - It's 80,000 dong.|much|many|old|long|"How much" hỏi giá tiền.
I want to buy some bread. Let's go to the ___.|bakery|cinema|museum|stadium|Mua bánh mì ở "bakery".
A tiger is ___ than a cat.|bigger|big|biggest|more big|So sánh hơn của "big" là "bigger".
What time do you go to bed? - ___ 9:30 p.m.|At|On|In|To|Trước giờ dùng "at".
She always ___ her teeth before bed.|brushes|brush|brushing|brushed teeth|Ngôi thứ ba số ít: brushes.
They are going to ___ a film tonight.|watch|watching|watches|watched|"be going to" + động từ nguyên mẫu.
What's he like? - He's ___.|friendly|a doctor|playing chess|from England|"What's he like?" hỏi tính cách.
There aren't ___ chairs in the room.|any|some|a|much|Câu phủ định với danh từ số nhiều dùng "any".
We learn about animals and plants in ___.|Science|Music|Art|Maths|Động vật, thực vật thuộc môn Khoa học.
Please don't make noise. The baby ___.|is sleeping|sleeps every day|slept|sleep|Việc đang diễn ra dùng "is sleeping".`,
 sent: 'I was at the museum yesterday.;What subjects do you have today?;She is going to visit Japan.;He gets up at six every morning.;Why do you want to go there?;We watched an interesting film last night.;My sister is taller than me.;How much are these books?;I want to buy some bread.;They were not at home last night.;What time do you have lunch?;Let us go to the bookshop.',
 read: [['Last Saturday, Minh and his family went to the zoo. They saw tigers, bears and monkeys. Minh liked the monkeys because they were funny. His sister liked the zebras. They had lunch at the zoo and went home at four o\'clock.', 'When did they go to the zoo?|last Saturday|last Sunday|yesterday|today', 'Why did Minh like the monkeys?|because they were funny|because they were big|because they were slow|because they were beautiful', 'What time did they go home?|at four o\'clock|at five o\'clock|at noon|at two o\'clock'],
  ['Akiko is from Tokyo, Japan. She is ten years old. She gets up at six thirty and walks to school. She has Maths, Science and Japanese every day. Her favourite subject is Art because she likes drawing.', 'How does Akiko go to school?|on foot|by bus|by train|by bike', "What is Akiko's favourite subject?|Art|Maths|Science|Japanese", 'What time does she get up?|at 6:30|at 6:00|at 7:30|at 10:00']] },
5: { words: {
  'sức khỏe': 'headache|đau đầu|,toothache|đau răng|,fever|bị sốt|,sore throat|đau họng|,stomach ache|đau bụng|,cough|bị ho|',
  'nghề nghiệp': 'architect|kiến trúc sư|,pilot|phi công|,writer|nhà văn|,engineer|kĩ sư|,scientist|nhà khoa học|,astronaut|phi hành gia|,firefighter|lính cứu hỏa|',
  'thiên nhiên': 'mountain|ngọn núi|,island|hòn đảo|,river|dòng sông|,forest|khu rừng|,desert|sa mạc|,waterfall|thác nước|,cave|hang động|',
  'lễ hội, sự kiện': 'wedding|đám cưới|,festival|lễ hội|,competition|cuộc thi|,party|bữa tiệc|,exhibition|triển lãm|',
  'tính từ': 'generous|hào phóng|,clever|thông minh|,peaceful|yên bình|,crowded|đông đúc|,modern|hiện đại|,polite|lịch sự|,brave|dũng cảm|',
  'giao thông': 'pavement|vỉa hè|,crossroads|ngã tư|,traffic lights|đèn giao thông|,motorbike|xe máy|,underground|tàu điện ngầm|,coach|xe khách|' },
 gram: `You ___ see a dentist. You have a toothache.|should|shouldn't|can't|mustn't to|Lời khuyên nên làm: "should".
You shouldn't ___ too much ice cream.|eat|eating|eats|to eat|Sau "shouldn't" dùng động từ nguyên mẫu.
What's the matter ___ you?|with|for|on|at|Cụm cố định: "What's the matter with you?"
She would like ___ a pilot.|to be|be|being|is|"would like" + to V.
How ___ do you go swimming? - Twice a week.|often|many|long|far|"Twice a week" là tần suất: How often.
How ___ is it from here to the park? - Two kilometres.|far|long|often|tall|Hỏi khoảng cách: How far.
I think it ___ rain tomorrow.|will|did|was|is|Dự đoán tương lai dùng "will".
Hanoi is ___ than my village.|more crowded|crowdeder|most crowded|crowded|Tính từ dài so sánh hơn dùng "more".
This is the ___ building in the city.|tallest|taller|tall|more tall|So sánh nhất với "the": tallest.
What ___ you doing at 8 p.m. yesterday?|were|was|are|did|Quá khứ tiếp diễn với "you": were.
He fell ___ his bike and hurt his knee.|off|on|in|at|"fall off" nghĩa là ngã khỏi (xe).
Don't play with matches because you may get a ___.|burn|cold|cough|fever|Nghịch diêm có thể bị bỏng: "burn".
Turn left ___ the traffic lights.|at|in|of|to|Tại một điểm cụ thể dùng "at".
We went to Hue ___ plane.|by|on|in|with|"by" + phương tiện.
Everyone ___ happy at the party last night.|was|were|are|be|"Everyone" chia như số ít, quá khứ: was.
She sings very ___.|beautifully|beautiful|beauty|more beautiful|Bổ nghĩa cho động từ "sings" cần trạng từ.
If it is sunny, we ___ go camping.|will|did|were|would to|Câu điều kiện loại 1: will + V.
There is ___ milk left. Let's buy some.|no|any|many|a few|Hết sữa nên phải mua: "no milk".
I'm interested ___ reading comic books.|in|on|at|of|Cụm cố định: "interested in".
My brother is good ___ English.|at|in|on|for|Cụm cố định: "good at".`,
 sent: 'You should go to the doctor.;How often do you play badminton?;I would like to be an astronaut.;What will the weather be like tomorrow?;My village is smaller than your village.;He is reading a story about Aladdin.;You should not swim in that river.;How far is it from here?;We had a great time at the festival.;She wants to become a famous writer.;Which one is more peaceful?;They will travel to the island by boat.',
 read: [['Quang wants to be an architect. He likes drawing houses and tall buildings. In his free time, he visits exhibitions with his uncle, who is an engineer. Quang thinks that he will design a green school for his village one day.', 'What would Quang like to be?|an architect|an engineer|a pilot|a teacher', "What is his uncle's job?|an engineer|an architect|an artist|a builder", 'What will he design one day?|a school|a hospital|a bridge|a museum'],
  ['Yesterday Hoa did not go to school because she had a fever and a sore throat. Her mother took her to the doctor. The doctor said, "You should rest and drink a lot of warm water. You shouldn\'t eat ice cream." Hoa feels better today.', 'Why did Hoa stay at home?|She was ill.|It was Sunday.|She was late.|It rained.', 'Who took Hoa to the doctor?|her mother|her father|her teacher|her sister', "What shouldn't Hoa do?|eat ice cream|drink water|rest|see the doctor"]] }
};
