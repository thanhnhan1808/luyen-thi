// Ngân hàng Tiếng Việt tự soạn. syn/ant: "từ|đồng nghĩa/trái nghĩa"; prov: "câu có ___|từ thiếu|nghĩa";
// spell: "đúng|sai|sai|sai"; mc: "câu hỏi|đúng|sai|sai|sai|giải thích"
const VN = {
1: { syn: 'bố|ba,mẹ|má,heo|lợn,bát|chén,to|lớn,hổ|cọp,quả|trái,ngô|bắp',
 ant: 'cao|thấp,dài|ngắn,ngày|đêm,nóng|lạnh,khóc|cười,trong|ngoài,trên|dưới,đóng|mở',
 prov: `Công cha như núi Thái ___|Sơn|Công lao của cha to lớn như núi cao.
Gần mực thì đen, gần đèn thì ___|rạng|Ở gần người tốt sẽ học được điều tốt.
Ăn quả nhớ kẻ trồng ___|cây|Biết ơn người đã làm ra thành quả cho mình hưởng.
Tốt gỗ hơn tốt nước ___|sơn|Phẩm chất bên trong quý hơn vẻ ngoài.
Anh em như thể tay ___|chân|Anh em trong nhà gắn bó, thương yêu nhau.
Uống nước nhớ ___|nguồn|Luôn nhớ ơn những người đi trước.
Chị ngã em ___|nâng|Anh chị em giúp đỡ nhau lúc khó khăn.`,
 spell: 'con nghé|con ngé|con nhgé|con gé;cái kéo|cái céo|cái qéo|cái ceo;quả gấc|quả ghấc|quả gất|quả ghất;ngôi nhà|nghôi nhà|ngôi dhà|gôi nhà;con cua|con kua|con qua|con coa;ghế gỗ|gế gỗ|ghế ghỗ|gế ghỗ;cây tre|cây che|cây tlê|cây chre;nghỉ hè|ngỉ hè|nghĩ hè|ngĩ hè',
 mc: `Con gì kêu "meo meo", hay bắt chuột?|con mèo|con chó|con gà|con vịt|Mèo kêu "meo meo" và bắt chuột.
Con gì gáy ò ó o, gọi người thức dậy?|con gà trống|con vịt|con trâu|con lợn|Gà trống gáy mỗi buổi sáng.
Tiếng nào có vần "oa"?|hoa|hao|hoe|hua|"hoa" gồm âm h và vần oa.
Tiếng nào có vần "anh"?|chanh|chan|chang|chăn|"chanh" gồm ch và vần anh.
Từ nào chỉ đồ dùng học tập?|bút chì|cái chảo|cái giường|đôi dép|Bút chì dùng để học tập.
Từ nào KHÔNG cùng nhóm: hoa hồng, hoa cúc, hoa mai, con ong?|con ong|hoa hồng|hoa cúc|hoa mai|Con ong là con vật, còn lại là hoa.
Trong câu "Bé Na đi học.", có mấy tiếng?|4|3|5|2|Bé - Na - đi - học: 4 tiếng.
Quả gì vỏ xanh có sọc, ruột đỏ, ăn mát vào mùa hè?|quả dưa hấu|quả chuối|quả táo|quả khế|Dưa hấu vỏ xanh, ruột đỏ.
Chữ nào điền vào "con ...oi" để có tên con vật có vòi dài?|v|n|t|m|Con voi có cái vòi dài.
Cuối câu hỏi ta dùng dấu gì?|dấu chấm hỏi|dấu chấm|dấu phẩy|dấu chấm than|Câu hỏi kết thúc bằng dấu chấm hỏi.
Khi được bạn giúp đỡ, em nói gì?|Cảm ơn bạn!|Xin lỗi bạn!|Tạm biệt bạn!|Chào bạn!|Được giúp đỡ thì nói lời cảm ơn.
Mặt trời mọc vào buổi nào?|buổi sáng|buổi trưa|buổi tối|nửa đêm|Mặt trời mọc vào buổi sáng.`,
 sent: 'Bé giúp mẹ quét nhà.;Mẹ nấu cơm rất ngon.;Đàn cá bơi dưới hồ.;Em yêu trường của em.;Ông kể chuyện cho bé nghe.;Chú mèo nằm bên bếp lửa.' },
2: { syn: 'chăm chỉ|siêng năng,xinh|đẹp,vui vẻ|hớn hở,yêu|mến,nhanh|mau,gọn gàng|ngăn nắp,bé nhỏ|tí hon,hiền|lành',
 ant: 'chăm chỉ|lười biếng,vui|buồn,sáng|tối,khỏe|yếu,rộng|hẹp,nặng|nhẹ,nhanh|chậm,đầu tiên|cuối cùng',
 prov: `Có công mài sắt, có ngày nên ___|kim|Kiên trì, nhẫn nại thì việc khó cũng thành công.
Đi một ngày đàng, học một sàng ___|khôn|Đi nhiều nơi sẽ học được nhiều điều hay.
Kính thầy, yêu ___|bạn|Kính trọng thầy cô và quý mến bạn bè.
Nhanh như ___|cắt|Rất nhanh, như con chim cắt.
Con hơn cha là nhà có ___|phúc|Con cái giỏi giang là niềm vui của gia đình.
Một giọt máu đào hơn ao nước ___|lã|Đề cao tình cảm họ hàng ruột thịt.
Nói ngọt lọt đến ___|xương|Lời nói nhẹ nhàng dễ thuyết phục người nghe.
Con có cha như nhà có ___|nóc|Cha là chỗ dựa vững chắc của con cái.`,
 spell: 'giọt sương|giọt xương|dọt sương|rọt sương;chăn chiếu|trăn chiếu|chăn triếu|trăn triếu;nghề nghiệp|ngề nghiệp|nghề ngiệp|ngề ngiệp;rửa bát|dửa bát|giửa bát|rữa bát;xinh xắn|sinh xắn|xinh sắn|sinh sắn;lo lắng|no lắng|lo nắng|no nắng;kiên nhẫn|ciên nhẫn|kiên nhẩn|kiêng nhẫn;bánh rán|bánh dán|bánh gián|bánh rạn',
 mc: `Từ nào chỉ hoạt động?|chạy nhảy|xinh đẹp|cái bàn|màu xanh|"chạy nhảy" chỉ hoạt động.
Từ nào chỉ đặc điểm?|mềm mại|quyển vở|ca hát|bác sĩ|"mềm mại" chỉ đặc điểm.
Từ nào chỉ sự vật?|dòng sông|chảy|trong xanh|hiền hòa|"dòng sông" là sự vật.
Câu nào là câu giới thiệu?|Mẹ em là bác sĩ.|Mẹ em rất hiền.|Mẹ em đang nấu ăn.|Mẹ ơi!|Câu giới thiệu có dạng "Ai là gì?".
Câu "Đàn trâu đang gặm cỏ." thuộc kiểu câu nào?|Ai làm gì?|Ai là gì?|Ai thế nào?|Câu hỏi|"đang gặm cỏ" là hoạt động: Ai làm gì?
Câu "Bầu trời cao và xanh." thuộc kiểu câu nào?|Ai thế nào?|Ai là gì?|Ai làm gì?|Câu hỏi|"cao và xanh" là đặc điểm: Ai thế nào?
Từ nào viết đúng quy tắc viết hoa tên người?|Nguyễn Thị Minh Khai|Nguyễn thị Minh Khai|Nguyễn Thị minh Khai|nguyễn Thị Minh Khai|Tên người Việt Nam viết hoa chữ cái đầu mỗi tiếng.
Mùa nào nóng nhất, có tiếng ve kêu?|mùa hè|mùa xuân|mùa thu|mùa đông|Ve kêu vào mùa hè.
Em trai của mẹ gọi là gì?|cậu|bác|chú|dượng|Em trai của mẹ là cậu, em gái của mẹ là dì.
Từ nào KHÔNG cùng nhóm: chăm chỉ, thật thà, tốt bụng, cái cặp?|cái cặp|chăm chỉ|thật thà|tốt bụng|"cái cặp" là đồ vật, còn lại chỉ phẩm chất.
Bộ phận nào trả lời câu hỏi "Khi nào?" trong câu "Mùa xuân, hoa đào nở rộ."?|Mùa xuân|hoa đào|nở rộ|hoa|"Mùa xuân" chỉ thời gian.
Dấu câu nào cần điền: "Em thích cam( ) xoài và nho."?|dấu phẩy|dấu chấm|dấu chấm hỏi|dấu chấm than|Dấu phẩy ngăn cách các từ cùng loại.`,
 sent: 'Bà em tóc đã bạc trắng.;Những bông hoa cúc nở vàng rực.;Chúng em chăm chỉ học bài.;Mùa xuân cây cối đâm chồi nảy lộc.;Cô giáo giảng bài rất dễ hiểu.;Có công mài sắt có ngày nên kim.' },
3: { syn: 'đất nước|giang sơn,dũng cảm|gan dạ,im lặng|lặng thinh,bảo vệ|giữ gìn,xây dựng|kiến thiết,mênh mông|bao la,thông minh|sáng dạ,chăm sóc|săn sóc',
 ant: 'dũng cảm|hèn nhát,ồn ào|yên tĩnh,mềm mại|cứng cáp,thật thà|gian dối,giàu có|nghèo khổ,đoàn kết|chia rẽ,bắt đầu|kết thúc,khô ráo|ẩm ướt',
 prov: `Một con ngựa đau, cả tàu bỏ ___|cỏ|Thương yêu, chia sẻ khi người trong tập thể gặp khó khăn.
Lá lành đùm lá ___|rách|Người đủ đầy giúp người khó khăn.
Bầu ơi thương lấy bí ___|cùng|Người trong một nước phải thương yêu nhau.
Một cây làm chẳng nên non, ba cây chụm lại nên hòn núi ___|cao|Đoàn kết tạo nên sức mạnh.
Muốn sang thì bắc cầu ___|kiều|Muốn học tốt phải biết kính trọng thầy cô.
Không thầy đố mày làm ___|nên|Đề cao vai trò của người thầy.
Bán anh em xa, mua láng giềng ___|gần|Coi trọng tình làng nghĩa xóm.
Nhiễu điều phủ lấy giá ___|gương|Người cùng một nước phải thương nhau.`,
 spell: 'suôn sẻ|suông sẻ|suôn xẻ|xuôn xẻ;sản xuất|sản suất|xản xuất|xản suất;trong trẻo|chong trẻo|trong chẻo|chong chẻo;giản dị|dản dị|giản rị|dản rị;xuất sắc|suất sắc|xuất xắc|suất xắc;dành dụm|giành dụm|dành giụm|rành dụm;chiến trường|triến trường|chiến chường|triến chường;nóng nực|lóng nực|nóng lực|lóng lực',
 mc: `Câu nào có hình ảnh so sánh?|Trăng tròn như cái đĩa.|Trăng lên cao.|Trăng rất sáng.|Em ngắm trăng.|So sánh trăng với cái đĩa qua từ "như".
Trong câu "Tiếng suối trong như tiếng hát xa", sự vật nào được so sánh?|tiếng suối|tiếng hát|dòng suối|người hát|"Tiếng suối" được so sánh với "tiếng hát xa".
Câu nào có dùng biện pháp nhân hóa?|Ông mặt trời thức dậy.|Mặt trời mọc.|Mặt trời đỏ rực.|Mặt trời như quả cầu lửa.|Mặt trời được gọi là "ông" và biết "thức dậy".
Từ nào là từ chỉ trạng thái?|lo âu|chạy|viết|cái ghế|"lo âu" chỉ trạng thái cảm xúc.
Câu "Bạn đã làm bài tập chưa?" là câu gì?|câu hỏi|câu kể|câu cảm|câu khiến|Câu dùng để hỏi, cuối có dấu chấm hỏi.
Câu "Ôi, bức tranh đẹp quá!" là câu gì?|câu cảm|câu kể|câu hỏi|câu khiến|Câu bộc lộ cảm xúc.
Câu "Em hãy mở cửa sổ ra!" là câu gì?|câu khiến|câu kể|câu hỏi|câu cảm|Câu dùng để yêu cầu, đề nghị.
Từ nào KHÔNG cùng nhóm: bác sĩ, kĩ sư, nông dân, bệnh viện?|bệnh viện|bác sĩ|kĩ sư|nông dân|"bệnh viện" chỉ nơi chốn, còn lại chỉ người.
Bộ phận nào trả lời câu hỏi "Ở đâu?" trong câu "Trên cành cây, chim hót líu lo."?|Trên cành cây|chim|hót|líu lo|"Trên cành cây" chỉ nơi chốn.
Dấu hai chấm trong câu "Bà bảo: Cháu ngoan lắm!" dùng để làm gì?|báo hiệu lời nói|kết thúc câu|ngăn cách từ|bày tỏ cảm xúc|Sau dấu hai chấm là lời nói của bà.
Tên địa danh nào viết đúng?|Thành phố Hồ Chí Minh|Thành phố Hồ chí Minh|Thành phố hồ Chí Minh|Thành phố Hồ Chí minh|Tên người, tên địa lí Việt Nam viết hoa chữ đầu mỗi tiếng.
Ai là người anh hùng nhỏ tuổi phá cường địch, báo hoàng ân với lá cờ thêu sáu chữ vàng?|Trần Quốc Toản|Kim Đồng|Võ Thị Sáu|Lê Văn Tám|Trần Quốc Toản thêu cờ "Phá cường địch, báo hoàng ân".`,
 sent: 'Tiếng suối trong như tiếng hát xa.;Cánh diều bay cao giữa bầu trời xanh.;Một cây làm chẳng nên non.;Mặt trăng tròn như quả bóng vàng.;Lá lành đùm lá rách.;Ông mặt trời vừa thức dậy sau dãy núi.' },
4: { syn: 'trung thực|thật thà,ước mơ|khát vọng,nhân hậu|hiền từ,can đảm|quả cảm,rực rỡ|sặc sỡ,khó khăn|gian nan,hoàn thành|làm xong,lạc quan|yêu đời',
 ant: 'nhân hậu|độc ác,trung thực|dối trá,lạc quan|bi quan,kiên trì|nản chí,tiết kiệm|lãng phí,khiêm tốn|kiêu căng,rộng rãi|chật chội,thành công|thất bại',
 prov: `Đói cho sạch, rách cho ___|thơm|Dù nghèo khó vẫn giữ phẩm giá trong sạch.
Thẳng như ruột ___|ngựa|Rất thẳng tính, nghĩ sao nói vậy.
Lửa thử vàng, gian nan thử ___|sức|Khó khăn là thử thách rèn luyện con người.
Chớ thấy sóng cả mà ngã tay ___|chèo|Không nản lòng trước khó khăn.
Thua keo này, bày keo ___|khác|Thất bại thì làm lại, không nản chí.
Cây ngay không sợ chết ___|đứng|Người ngay thẳng không sợ lời gièm pha.
Người ta là hoa ___|đất|Con người là tinh hoa, quý giá nhất trên đời.
Có chí thì ___|nên|Có ý chí, quyết tâm thì sẽ thành công.`,
 spell: 'sáng suốt|xáng suốt|sáng xuốt|xáng xuốt;trau chuốt|chau chuốt|trau truốt|chau truốt;sắp xếp|xắp xếp|sắp sếp|xắp sếp;bổ sung|bổ xung|bỗ sung|bỗ xung;chân thành|trân thành|chân thàng|trân thàng;xôn xao|sôn xao|xôn sao|sôn sao;tranh giành|tranh dành|chanh giành|chanh dành;lưu luyến|nưu luyến|lưu nuyến|nưu nuyến',
 mc: `Từ nào là từ láy?|long lanh|học tập|bàn ghế|nhà cửa|"long lanh" lặp lại âm đầu "l".
Từ nào là từ ghép?|xe đạp|xinh xắn|lung linh|rì rào|"xe đạp" gồm hai tiếng có nghĩa ghép lại.
Từ nào là danh từ?|niềm vui|vui vẻ|vui chơi|vui mừng|"niềm vui" là danh từ chỉ khái niệm.
Từ nào là động từ?|suy nghĩ|thông thái|hiền hậu|cuộc sống|"suy nghĩ" chỉ hoạt động trí óc.
Từ nào là tính từ?|đỏ thắm|bông hoa|nở rộ|cánh đồng|"đỏ thắm" chỉ màu sắc.
Chủ ngữ trong câu "Những cánh buồm nâu trên biển được nắng chiếu vào hồng rực lên." là gì?|Những cánh buồm nâu trên biển|Những cánh buồm|trên biển|được nắng chiếu vào|Bộ phận trả lời câu hỏi "Cái gì?".
Vị ngữ trong câu "Đàn chim bay về phương nam." là gì?|bay về phương nam|Đàn chim|về phương nam|phương nam|Bộ phận trả lời câu hỏi "làm gì?".
Trạng ngữ trong câu "Sáng nay, em đi học sớm." là gì?|Sáng nay|em|đi học|sớm|"Sáng nay" chỉ thời gian.
Tiếng "chí" trong từ nào có nghĩa là ý muốn bền bỉ theo đuổi mục đích tốt đẹp?|ý chí|chí lí|chí thân|chí phải|"chí" trong các từ còn lại nghĩa là rất, hết mức.
Truyện "Dế Mèn phiêu lưu kí" của nhà văn nào?|Tô Hoài|Nguyễn Nhật Ánh|Nam Cao|Võ Quảng|Tô Hoài là tác giả "Dế Mèn phiêu lưu kí".
Từ nào KHÔNG cùng nhóm: lom khom, lênh khênh, lác đác, lúa gạo?|lúa gạo|lom khom|lênh khênh|lác đác|"lúa gạo" là từ ghép, còn lại là từ láy.
Dấu gạch ngang đầu dòng trong đoạn hội thoại dùng để làm gì?|đánh dấu lời nói của nhân vật|kết thúc đoạn văn|ngăn cách các vế câu|nhấn mạnh cảm xúc|Đánh dấu chỗ bắt đầu lời nói trong đối thoại.`,
 sent: 'Ngoài đồng lúa chín vàng óng ả.;Những cánh buồm trắng lướt nhẹ trên sông.;Đói cho sạch rách cho thơm.;Tre xanh xanh tự bao giờ.;Dòng sông quê em uốn lượn như dải lụa.;Lửa thử vàng gian nan thử sức.' },
5: { syn: 'hòa bình|thái bình,hoàn cầu|thế giới,hạnh phúc|sung sướng,to lớn|vĩ đại,siêng năng|cần cù,vắng vẻ|hiu quạnh,trẻ em|nhi đồng,hi sinh|xả thân',
 ant: 'hòa bình|chiến tranh,hạnh phúc|bất hạnh,đoàn kết|chia rẽ,cao thượng|hèn hạ,phá hoại|bảo vệ,sung túc|thiếu thốn,mở đầu|kết thúc,yêu thương|căm ghét',
 prov: `Đất lành chim ___|đậu|Nơi yên lành sẽ có nhiều người đến sinh sống.
Muôn người như ___|một|Mọi người đoàn kết, một lòng.
Trẻ cậy cha, già cậy ___|con|Tình cảm nương tựa giữa cha mẹ và con cái.
Khoai đất lạ, mạ đất ___|quen|Kinh nghiệm trồng trọt của ông cha.
Kính già, già để tuổi ___|cho|Kính trọng người già sẽ được hưởng phúc lành.
Đi hỏi già, về nhà hỏi ___|trẻ|Người già có kinh nghiệm, trẻ nhỏ thật thà.
Giấy rách phải giữ lấy ___|lề|Dù khó khăn vẫn giữ nếp nhà, phẩm cách.
Ăn vóc học ___|hay|Ăn thì có sức, học thì mới hiểu biết.
Chết vinh còn hơn sống ___|nhục|Đề cao danh dự, khí tiết.`,
 spell: 'sơ suất|sơ xuất|xơ suất|xơ xuất;tham quan|thăm quan|tham quang|thăm quang;xán lạn|sáng lạn|xán lạng|sáng lạng;đường sá|đường xá|đườn sá|đườn xá;vô hình trung|vô hình chung|vô hình trum|vô hình chum;cọ xát|cọ sát|cọ xác|cọ sác;khuếch đại|khuyếch đại|khuyết đại|khuếc đại;giấu giếm|dấu diếm|giấu diếm|dấu giếm',
 mc: `Từ "chân" nào được dùng theo nghĩa gốc?|Bé bị đau chân.|Chân núi phủ mây.|Chân bàn bị gãy.|Phía chân trời ửng hồng.|Nghĩa gốc: bộ phận cơ thể dùng để đi, đứng.
Cặp từ in trong câu "Con ngựa đá con ngựa đá": hai từ "đá" có quan hệ gì?|đồng âm|đồng nghĩa|trái nghĩa|nhiều nghĩa|Một từ chỉ hoạt động, một từ chỉ chất liệu, chỉ giống nhau về âm.
Cặp quan hệ từ nào phù hợp: "___ trời mưa to ___ em vẫn đi học đúng giờ."?|Tuy ... nhưng|Vì ... nên|Nếu ... thì|Không những ... mà|Hai vế có ý tương phản: Tuy ... nhưng.
Cặp quan hệ từ nào phù hợp: "___ chăm chỉ ___ bạn Lan đạt kết quả cao."?|Nhờ ... mà|Tuy ... nhưng|Mặc dù ... nhưng|Nếu ... nhưng|Quan hệ nguyên nhân, kết quả tốt: Nhờ ... mà.
Câu nào là câu ghép?|Trời mưa to, đường ngập nước.|Trời mưa rất to.|Trên đường, xe cộ đi lại đông đúc.|Em và Lan cùng đi học.|Câu có hai cụm chủ ngữ - vị ngữ.
Từ nào là đại từ xưng hô trong câu "Chúng tôi đi cắm trại."?|Chúng tôi|đi|cắm trại|trại|"Chúng tôi" dùng để tự xưng.
Từ nào có tiếng "công" nghĩa là "không thiên vị"?|công bằng|công nhân|công cộng|công viên|"công bằng" nghĩa là đúng lẽ phải, không thiên vị.
Bài thơ "Hạt gạo làng ta" của tác giả nào?|Trần Đăng Khoa|Tố Hữu|Huy Cận|Phạm Hổ|Trần Đăng Khoa viết bài thơ này khi còn nhỏ.
Từ nào KHÔNG đồng nghĩa với các từ còn lại: Tổ quốc, giang sơn, non sông, quê ngoại?|quê ngoại|Tổ quốc|giang sơn|non sông|"quê ngoại" chỉ quê của mẹ, còn lại chỉ đất nước.
Câu "Mặt trời xuống biển như hòn lửa" dùng biện pháp nào?|so sánh|nhân hóa|điệp từ|đảo ngữ|Có từ "như" so sánh mặt trời với hòn lửa.
Dòng nào chỉ gồm từ láy?|lấp lánh, xào xạc, rì rầm|lấp lánh, sách vở, rì rầm|xào xạc, học hành, nhà cửa|quần áo, mênh mông, xinh xắn|Các từ đều lặp âm đầu hoặc vần.
Người anh hùng nào lấy thân mình lấp lỗ châu mai ở Điện Biên Phủ?|Phan Đình Giót|Bế Văn Đàn|Tô Vĩnh Diện|La Văn Cầu|Phan Đình Giót lấp lỗ châu mai trong trận Him Lam.`,
 sent: 'Mặt trời xuống biển như hòn lửa.;Hạt gạo làng ta có vị phù sa.;Trẻ cậy cha già cậy con.;Rừng xanh là lá phổi của Trái Đất.;Em muốn trở thành nhà khoa học.;Tuy nhà xa nhưng bạn ấy luôn đến sớm.' }
};
