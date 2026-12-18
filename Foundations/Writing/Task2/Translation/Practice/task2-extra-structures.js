/* Extra original Task 2 translation practice; distinct from in-class handouts. */
(function(){
const base=window.SC_FOUNDATION_PROCESS_DATA;
if(!base||!base.task2)return;
const extras=[
  {
    "id": 9,
    "structureKey": "despite",
    "structure": "Despite + noun phrase / V-ing, S + V",
    "explanation": "Luyện chuyển quan hệ lập luận bằng cấu trúc Despite + noun phrase / V-ing, S + V.",
    "example": "",
    "prompt": "Mặc dù chi phí lắp đặt ban đầu cao, các tòa nhà tiết kiệm năng lượng có thể giảm hóa đơn điện trong dài hạn.",
    "answer": "Despite the high initial installation costs, energy-efficient buildings can reduce electricity bills in the long term.",
    "vocabulary": [
      [
        "initial installation costs",
        "chi phí lắp đặt ban đầu"
      ],
      [
        "energy-efficient buildings",
        "tòa nhà tiết kiệm năng lượng"
      ],
      [
        "electricity bills",
        "hóa đơn điện"
      ]
    ],
    "topic": "Ứng dụng trong Writing Task 2"
  },
  {
    "id": 10,
    "structureKey": "despite",
    "structure": "Despite + V-ing, S + V",
    "explanation": "Luyện chuyển quan hệ lập luận bằng cấu trúc Despite + V-ing, S + V.",
    "example": "",
    "prompt": "Dù phải dành thêm thời gian chuẩn bị bài, giáo viên có thể thiết kế hoạt động phù hợp với trình độ từng học sinh.",
    "answer": "Despite spending additional time preparing lessons, teachers can design activities suited to individual students' abilities.",
    "vocabulary": [
      [
        "spend additional time",
        "dành thêm thời gian"
      ],
      [
        "prepare lessons",
        "chuẩn bị bài"
      ],
      [
        "suited to",
        "phù hợp với"
      ]
    ],
    "topic": "Ứng dụng trong Writing Task 2"
  },
  {
    "id": 11,
    "structureKey": "in-spite-of",
    "structure": "In spite of + noun phrase, S + V",
    "explanation": "Luyện chuyển quan hệ lập luận bằng cấu trúc In spite of + noun phrase, S + V.",
    "example": "",
    "prompt": "Bất chấp sự phát triển nhanh của mua sắm trực tuyến, cửa hàng địa phương vẫn đóng vai trò quan trọng trong cộng đồng.",
    "answer": "In spite of the rapid growth of online shopping, local shops still play an important role in communities.",
    "vocabulary": [
      [
        "rapid growth",
        "sự phát triển nhanh"
      ],
      [
        "local shops",
        "cửa hàng địa phương"
      ],
      [
        "play an important role",
        "đóng vai trò quan trọng"
      ]
    ],
    "topic": "Ứng dụng trong Writing Task 2"
  },
  {
    "id": 12,
    "structureKey": "as-a-result",
    "structure": "S + V. As a result, S + V",
    "explanation": "Luyện chuyển quan hệ lập luận bằng cấu trúc S + V. As a result, S + V.",
    "example": "",
    "prompt": "Nhiều khu dân cư thiếu không gian xanh. Kết quả là trẻ em có ít cơ hội vui chơi ngoài trời hơn.",
    "answer": "Many residential areas lack green spaces. As a result, children have fewer opportunities to play outdoors.",
    "vocabulary": [
      [
        "residential areas",
        "khu dân cư"
      ],
      [
        "green spaces",
        "không gian xanh"
      ],
      [
        "opportunities to play outdoors",
        "cơ hội vui chơi ngoài trời"
      ]
    ],
    "topic": "Ứng dụng trong Writing Task 2"
  },
  {
    "id": 13,
    "structureKey": "therefore",
    "structure": "S + V; therefore, S + V",
    "explanation": "Luyện chuyển quan hệ lập luận bằng cấu trúc S + V; therefore, S + V.",
    "example": "",
    "prompt": "Các khóa đào tạo nghề cung cấp kỹ năng thực hành; vì vậy, chúng có thể giúp người học tìm việc dễ dàng hơn.",
    "answer": "Vocational courses provide practical skills; therefore, they can help learners find employment more easily.",
    "vocabulary": [
      [
        "vocational courses",
        "khóa đào tạo nghề"
      ],
      [
        "practical skills",
        "kỹ năng thực hành"
      ],
      [
        "find employment",
        "tìm việc"
      ]
    ],
    "topic": "Ứng dụng trong Writing Task 2"
  },
  {
    "id": 14,
    "structureKey": "thereby",
    "structure": "S + V, thereby + V-ing",
    "explanation": "Luyện chuyển quan hệ lập luận bằng cấu trúc S + V, thereby + V-ing.",
    "example": "",
    "prompt": "Các thành phố có thể bổ sung làn đường dành riêng cho xe đạp, nhờ đó khuyến khích thêm người đi lại bằng phương tiện này.",
    "answer": "Cities can introduce dedicated cycling lanes, thereby encouraging more people to travel by bicycle.",
    "vocabulary": [
      [
        "dedicated cycling lanes",
        "làn đường riêng cho xe đạp"
      ],
      [
        "encourage",
        "khuyến khích"
      ],
      [
        "travel by bicycle",
        "đi xe đạp"
      ]
    ],
    "topic": "Ứng dụng trong Writing Task 2"
  },
  {
    "id": 15,
    "structureKey": "consequently",
    "structure": "S + V. Consequently, S + V",
    "explanation": "Luyện chuyển quan hệ lập luận bằng cấu trúc S + V. Consequently, S + V.",
    "example": "",
    "prompt": "Các hộ gia đình đang dành nhiều tiền hơn cho thực phẩm thiết yếu. Do đó, họ còn ít ngân sách cho các hoạt động giải trí.",
    "answer": "Households are spending more on essential food items. Consequently, they have less money available for leisure activities.",
    "vocabulary": [
      [
        "households",
        "hộ gia đình"
      ],
      [
        "essential food items",
        "thực phẩm thiết yếu"
      ],
      [
        "leisure activities",
        "hoạt động giải trí"
      ]
    ],
    "topic": "Ứng dụng trong Writing Task 2"
  },
  {
    "id": 16,
    "structureKey": "as-a-result-of",
    "structure": "As a result of + noun / V-ing, S + V",
    "explanation": "Luyện chuyển quan hệ lập luận bằng cấu trúc As a result of + noun / V-ing, S + V.",
    "example": "",
    "prompt": "Do việc mở rộng hệ thống tàu điện, người dân ở các khu ngoại ô có thể tiếp cận trung tâm thành phố thuận tiện hơn.",
    "answer": "As a result of expanding the metro network, residents in suburban areas can reach the city centre more conveniently.",
    "vocabulary": [
      [
        "expand the metro network",
        "mở rộng mạng lưới tàu điện"
      ],
      [
        "suburban areas",
        "khu ngoại ô"
      ],
      [
        "conveniently",
        "thuận tiện"
      ]
    ],
    "topic": "Ứng dụng trong Writing Task 2"
  },
  {
    "id": 17,
    "structureKey": "due-to",
    "structure": "S + V + due to + noun phrase",
    "explanation": "Luyện chuyển quan hệ lập luận bằng cấu trúc S + V + due to + noun phrase.",
    "example": "",
    "prompt": "Một số học sinh gặp khó khăn khi tập trung do tiếng ồn liên tục trong môi trường học tập.",
    "answer": "Some students struggle to concentrate due to constant noise in their learning environment.",
    "vocabulary": [
      [
        "struggle to concentrate",
        "khó tập trung"
      ],
      [
        "constant noise",
        "tiếng ồn liên tục"
      ],
      [
        "learning environment",
        "môi trường học tập"
      ]
    ],
    "topic": "Ứng dụng trong Writing Task 2"
  },
  {
    "id": 18,
    "structureKey": "owing-to",
    "structure": "Owing to + noun phrase, S + V",
    "explanation": "Luyện chuyển quan hệ lập luận bằng cấu trúc Owing to + noun phrase, S + V.",
    "example": "",
    "prompt": "Do chi phí thuê nhà tăng, nhiều lao động trẻ lựa chọn sống xa trung tâm.",
    "answer": "Owing to rising rental costs, many young workers choose to live farther from the city centre.",
    "vocabulary": [
      [
        "rising rental costs",
        "chi phí thuê nhà tăng"
      ],
      [
        "young workers",
        "lao động trẻ"
      ],
      [
        "farther from",
        "xa hơn so với"
      ]
    ],
    "topic": "Ứng dụng trong Writing Task 2"
  },
  {
    "id": 19,
    "structureKey": "whereas",
    "structure": "S + V, whereas + S + V",
    "explanation": "Luyện chuyển quan hệ lập luận bằng cấu trúc S + V, whereas + S + V.",
    "example": "",
    "prompt": "Các thư viện công cộng cung cấp tài liệu miễn phí, trong khi dịch vụ học trực tuyến thường yêu cầu trả phí đăng ký.",
    "answer": "Public libraries provide free resources, whereas online learning services often require subscription fees.",
    "vocabulary": [
      [
        "public libraries",
        "thư viện công cộng"
      ],
      [
        "free resources",
        "tài liệu miễn phí"
      ],
      [
        "subscription fees",
        "phí đăng ký"
      ]
    ],
    "topic": "Ứng dụng trong Writing Task 2"
  },
  {
    "id": 20,
    "structureKey": "while",
    "structure": "While + clause, + main clause",
    "explanation": "Luyện chuyển quan hệ lập luận bằng cấu trúc While + clause, + main clause.",
    "example": "",
    "prompt": "Trong khi làm việc từ xa giúp giảm thời gian đi lại, nó có thể khiến việc phối hợp trong nhóm trở nên khó khăn hơn.",
    "answer": "While remote work reduces commuting time, it can make team coordination more difficult.",
    "vocabulary": [
      [
        "remote work",
        "làm việc từ xa"
      ],
      [
        "commuting time",
        "thời gian đi lại"
      ],
      [
        "team coordination",
        "phối hợp nhóm"
      ]
    ],
    "topic": "Ứng dụng trong Writing Task 2"
  },
  {
    "id": 21,
    "structureKey": "not-only",
    "structure": "S + not only + V + but also + V",
    "explanation": "Luyện chuyển quan hệ lập luận bằng cấu trúc S + not only + V + but also + V.",
    "example": "",
    "prompt": "Các hoạt động thể thao ở trường không chỉ cải thiện sức khỏe thể chất mà còn giúp học sinh xây dựng kỹ năng hợp tác.",
    "answer": "School sports activities not only improve physical health but also help students develop teamwork skills.",
    "vocabulary": [
      [
        "physical health",
        "sức khỏe thể chất"
      ],
      [
        "develop teamwork skills",
        "phát triển kỹ năng hợp tác"
      ],
      [
        "sports activities",
        "hoạt động thể thao"
      ]
    ],
    "topic": "Ứng dụng trong Writing Task 2"
  },
  {
    "id": 22,
    "structureKey": "so-that",
    "structure": "S + V + so that + S + can + V",
    "explanation": "Luyện chuyển quan hệ lập luận bằng cấu trúc S + V + so that + S + can + V.",
    "example": "",
    "prompt": "Trường học nên cung cấp tài liệu ở nhiều định dạng để học sinh khuyết tật có thể tiếp cận bài học dễ dàng hơn.",
    "answer": "Schools should provide materials in different formats so that students with disabilities can access lessons more easily.",
    "vocabulary": [
      [
        "different formats",
        "nhiều định dạng"
      ],
      [
        "students with disabilities",
        "học sinh khuyết tật"
      ],
      [
        "access lessons",
        "tiếp cận bài học"
      ]
    ],
    "topic": "Ứng dụng trong Writing Task 2"
  },
  {
    "id": 23,
    "structureKey": "in-order-to",
    "structure": "In order to + V, S + should + V",
    "explanation": "Luyện chuyển quan hệ lập luận bằng cấu trúc In order to + V, S + should + V.",
    "example": "",
    "prompt": "Để giảm rác thải nhựa dùng một lần, các siêu thị nên khuyến khích khách hàng mang theo túi có thể tái sử dụng.",
    "answer": "In order to reduce single-use plastic waste, supermarkets should encourage customers to bring reusable bags.",
    "vocabulary": [
      [
        "single-use plastic waste",
        "rác thải nhựa dùng một lần"
      ],
      [
        "reusable bags",
        "túi tái sử dụng"
      ],
      [
        "encourage customers",
        "khuyến khích khách hàng"
      ]
    ],
    "topic": "Ứng dụng trong Writing Task 2"
  },
  {
    "id": 24,
    "structureKey": "provided-that",
    "structure": "S + can + V, provided that + clause",
    "explanation": "Luyện chuyển quan hệ lập luận bằng cấu trúc S + can + V, provided that + clause.",
    "example": "",
    "prompt": "Học sinh có thể sử dụng công cụ AI để nghiên cứu, miễn là các em kiểm tra thông tin và tự hoàn thành bài tập.",
    "answer": "Students can use AI tools for research, provided that they verify information and complete their assignments independently.",
    "vocabulary": [
      [
        "AI tools for research",
        "công cụ AI để nghiên cứu"
      ],
      [
        "verify information",
        "kiểm tra thông tin"
      ],
      [
        "independently",
        "một cách độc lập"
      ]
    ],
    "topic": "Ứng dụng trong Writing Task 2"
  },
  {
    "id": 25,
    "structureKey": "unless",
    "structure": "Unless + clause, + main clause",
    "explanation": "Luyện chuyển quan hệ lập luận bằng cấu trúc Unless + clause, + main clause.",
    "example": "",
    "prompt": "Nếu chính quyền không đầu tư vào xử lý nước thải, chất lượng sông ngòi khó có thể cải thiện.",
    "answer": "Unless local authorities invest in wastewater treatment, river water quality is unlikely to improve.",
    "vocabulary": [
      [
        "local authorities",
        "chính quyền địa phương"
      ],
      [
        "wastewater treatment",
        "xử lý nước thải"
      ],
      [
        "unlikely to improve",
        "khó có thể cải thiện"
      ]
    ],
    "topic": "Ứng dụng trong Writing Task 2"
  },
  {
    "id": 26,
    "structureKey": "even-though",
    "structure": "Even though + clause, + main clause",
    "explanation": "Luyện chuyển quan hệ lập luận bằng cấu trúc Even though + clause, + main clause.",
    "example": "",
    "prompt": "Dù sách điện tử rất thuận tiện, một số người đọc vẫn thích sách giấy vì chúng giúp họ tập trung hơn.",
    "answer": "Even though e-books are convenient, some readers still prefer printed books because they help them concentrate.",
    "vocabulary": [
      [
        "e-books",
        "sách điện tử"
      ],
      [
        "printed books",
        "sách giấy"
      ],
      [
        "concentrate",
        "tập trung"
      ]
    ],
    "topic": "Ứng dụng trong Writing Task 2"
  },
  {
    "id": 27,
    "structureKey": "rather-than",
    "structure": "Rather than + V-ing, S + should + V",
    "explanation": "Luyện chuyển quan hệ lập luận bằng cấu trúc Rather than + V-ing, S + should + V.",
    "example": "",
    "prompt": "Thay vì cấm hoàn toàn điện thoại trong lớp, nhà trường nên hướng dẫn học sinh sử dụng chúng có trách nhiệm.",
    "answer": "Rather than banning phones completely in classrooms, schools should teach students to use them responsibly.",
    "vocabulary": [
      [
        "ban completely",
        "cấm hoàn toàn"
      ],
      [
        "responsibly",
        "có trách nhiệm"
      ],
      [
        "classrooms",
        "lớp học"
      ]
    ],
    "topic": "Ứng dụng trong Writing Task 2"
  },
  {
    "id": 28,
    "structureKey": "which-in-turn",
    "structure": "S + V, which in turn + V(s)",
    "explanation": "Luyện chuyển quan hệ lập luận bằng cấu trúc S + V, which in turn + V(s).",
    "example": "",
    "prompt": "Việc đọc sách thường xuyên mở rộng vốn từ của trẻ, và điều này tiếp tục cải thiện khả năng diễn đạt của các em.",
    "answer": "Regular reading expands children's vocabulary, which in turn improves their ability to express ideas.",
    "vocabulary": [
      [
        "regular reading",
        "đọc sách thường xuyên"
      ],
      [
        "expand vocabulary",
        "mở rộng vốn từ"
      ],
      [
        "express ideas",
        "diễn đạt ý tưởng"
      ]
    ],
    "topic": "Ứng dụng trong Writing Task 2"
  },
  {
    "id": 29,
    "structureKey": "by-doing-so",
    "structure": "S + can + V. By doing so, S + can + V",
    "explanation": "Luyện chuyển quan hệ lập luận bằng cấu trúc S + can + V. By doing so, S + can + V.",
    "example": "",
    "prompt": "Các doanh nghiệp có thể cho phép nhân viên chọn giờ làm linh hoạt. Bằng cách đó, họ có thể giảm áp lực trong giờ cao điểm.",
    "answer": "Companies can allow employees to choose flexible working hours. By doing so, they can reduce pressure during rush hour.",
    "vocabulary": [
      [
        "flexible working hours",
        "giờ làm linh hoạt"
      ],
      [
        "rush hour",
        "giờ cao điểm"
      ],
      [
        "reduce pressure",
        "giảm áp lực"
      ]
    ],
    "topic": "Ứng dụng trong Writing Task 2"
  },
  {
    "id": 30,
    "structureKey": "regardless-of",
    "structure": "Regardless of + noun phrase, S + should + V",
    "explanation": "Luyện chuyển quan hệ lập luận bằng cấu trúc Regardless of + noun phrase, S + should + V.",
    "example": "",
    "prompt": "Bất kể mức thu nhập của gia đình, mọi trẻ em đều nên được tiếp cận giáo dục chất lượng.",
    "answer": "Regardless of their family's income, all children should have access to quality education.",
    "vocabulary": [
      [
        "family income",
        "thu nhập gia đình"
      ],
      [
        "have access to",
        "được tiếp cận"
      ],
      [
        "quality education",
        "giáo dục chất lượng"
      ]
    ],
    "topic": "Ứng dụng trong Writing Task 2"
  },
  {
    "id": 31,
    "structureKey": "so-as-to",
    "structure": "S + V + so as to + V",
    "explanation": "Luyện chuyển quan hệ lập luận bằng cấu trúc S + V + so as to + V.",
    "example": "",
    "prompt": "Thành phố nên cải thiện hệ thống đèn đường nhằm tăng mức độ an toàn cho người đi bộ vào ban đêm.",
    "answer": "Cities should improve street lighting so as to increase pedestrian safety at night.",
    "vocabulary": [
      [
        "street lighting",
        "đèn đường"
      ],
      [
        "pedestrian safety",
        "an toàn cho người đi bộ"
      ],
      [
        "at night",
        "vào ban đêm"
      ]
    ],
    "topic": "Ứng dụng trong Writing Task 2"
  },
  {
    "id": 32,
    "structureKey": "thereby",
    "structure": "By + V-ing, S + can + V, thereby + V-ing",
    "explanation": "Luyện chuyển quan hệ lập luận bằng cấu trúc By + V-ing, S + can + V, thereby + V-ing.",
    "example": "",
    "prompt": "Bằng cách số hóa hồ sơ y tế, bệnh viện có thể giảm thủ tục giấy tờ và nhờ đó tiết kiệm thời gian cho nhân viên.",
    "answer": "By digitising medical records, hospitals can reduce paperwork, thereby saving staff time.",
    "vocabulary": [
      [
        "digitise medical records",
        "số hóa hồ sơ y tế"
      ],
      [
        "reduce paperwork",
        "giảm thủ tục giấy tờ"
      ],
      [
        "save staff time",
        "tiết kiệm thời gian nhân viên"
      ]
    ],
    "topic": "Ứng dụng trong Writing Task 2"
  }
];
const originalKeys=['contribute-to','although','by-ing','if','encouraged-to','likely-to','one-solution','lead-to'];
const originalHints=[
 [['excessive use','sử dụng quá mức'],['private vehicles','xe cá nhân'],['air pollution','ô nhiễm không khí']],
 [['online learning','học trực tuyến'],['convenient','tiện lợi'],['face-to-face interaction','tương tác trực tiếp']],
 [['invest in','đầu tư vào'],['public transport','giao thông công cộng'],['traffic congestion','ùn tắc giao thông']],
 [['financial literacy','kiến thức tài chính'],['manage money','quản lý tiền'],['teach','giảng dạy']],
 [['young people','giới trẻ'],['volunteer activities','hoạt động tình nguyện'],['take part in','tham gia']],
 [['automation','tự động hóa'],['skills required','kỹ năng được yêu cầu'],['workers','người lao động']],
 [['funding','ngân sách'],['public transport','phương tiện công cộng'],['increase','tăng']],
 [['academic pressure','áp lực học tập'],['students','học sinh'],['increased','gia tăng']]
];
base.task2.guided.slice(0,8).forEach((item,i)=>{item.structureKey=originalKeys[i];item.vocabulary=originalHints[i];});
const examples=[
 'Despite limited resources, small schools can provide effective support.',
 'Despite working long hours, many parents spend time with their children.',
 'In spite of traffic delays, the delivery service remains popular.',
 'Many jobs require digital skills. As a result, training is increasingly important.',
 'Recycling reduces household waste; therefore, it can protect natural resources.',
 'The government improved park facilities, thereby attracting more visitors.',
 'Public transport fares increased. Consequently, some passengers began cycling.',
 'As a result of better lighting, pedestrians feel safer after dark.',
 'Many employees experience fatigue due to irregular working hours.',
 'Owing to poor road conditions, buses often run late.',
 'Urban schools may be crowded, whereas rural schools often have smaller classes.',
 'While public transport is affordable, it may be less convenient in remote areas.',
 'Regular exercise not only strengthens the body but also improves mood.',
 'Libraries provide quiet rooms so that students can study effectively.',
 'In order to conserve water, households should repair leaking taps.',
 'Residents may use the facilities, provided that they follow safety rules.',
 'Unless factories reduce emissions, air quality will continue to worsen.',
 'Even though the scheme is expensive, it may provide long-term benefits.',
 'Rather than driving short distances, people should consider walking.',
 'Greater confidence encourages participation, which in turn improves communication.',
 'Schools can provide nutritious meals. By doing so, they support pupils’ health.',
 'Regardless of their location, students should have access to educational resources.',
 'Cities should install ramps so as to make stations more accessible.',
 'By improving waste collection, councils can cut pollution, thereby protecting wildlife.'
];
const descriptions={
 'despite':'Despite + danh từ/cụm danh từ hoặc V-ing; không dùng trực tiếp một mệnh đề hoàn chỉnh sau despite.',
 'in-spite-of':'In spite of + danh từ/cụm danh từ hoặc V-ing.',
 'as-a-result':'As a result nối kết quả với ý nguyên nhân đã nêu ở câu trước.',
 'therefore':'Therefore là trạng từ liên kết kết quả; cần ngăn cách hai mệnh đề đúng dấu câu.',
 'thereby':'Thereby + V-ing mô tả kết quả trực tiếp của hành động ở mệnh đề chính.',
 'consequently':'Consequently kết nối nguyên nhân và hệ quả.',
 'as-a-result-of':'As a result of + danh từ/cụm danh từ/V-ing diễn đạt nguyên nhân.',
 'due-to':'Due to + danh từ/cụm danh từ/V-ing, không đứng trực tiếp trước mệnh đề.',
 'owing-to':'Owing to + danh từ/cụm danh từ/V-ing.',
 'whereas':'Whereas nối hai mệnh đề có ý đối lập.',
 'while':'While + mệnh đề nhượng bộ, sau đó là mệnh đề chính.',
 'not-only':'Not only ... but also ... nối hai thành phần song song.',
 'so-that':'So that + mệnh đề diễn đạt mục đích.',
 'in-order-to':'In order to + động từ nguyên mẫu.',
 'provided-that':'Provided that + mệnh đề điều kiện.',
 'unless':'Unless + mệnh đề tương đương if ... not; không phủ định hai lần.',
 'even-though':'Even though + mệnh đề nhượng bộ.',
 'rather-than':'Rather than + V-ing/danh từ, diễn đạt lựa chọn thay thế.',
 'which-in-turn':'Which in turn diễn đạt hệ quả tiếp theo của ý trước.',
 'by-doing-so':'By doing so nhắc lại hành động trước đó, nêu hệ quả.',
 'regardless-of':'Regardless of + danh từ/cụm danh từ/V-ing.',
 'so-as-to':'So as to + động từ nguyên mẫu, nêu mục đích.'
};
extras.forEach((item,i)=>{item.example=examples[i];item.explanation=descriptions[item.structureKey];});
for(const item of extras){if(!base.task2.guided.some(q=>q.id===item.id))base.task2.guided.push(item);}
const reviewTasks=[
  {
    "id": 33,
    "structureKey": "although",
    "structure": "Although + S + V, S + V",
    "explanation": "Vận dụng lại mẫu câu Although + S + V, S + V; giữ đúng quan hệ ý nghĩa và chú ý ngữ pháp.",
    "example": "Although the course is demanding, students enjoy it.",
    "prompt": "Mặc dù học phí cao, nhiều sinh viên vẫn chọn học đại học.",
    "answer": "Although tuition fees are high, many students still choose to attend university.",
    "vocabulary": [
      [
        "tuition fees",
        "học phí"
      ],
      [
        "attend university",
        "học đại học"
      ]
    ],
    "topic": "Ôn tập Writing Task 2"
  },
  {
    "id": 34,
    "structureKey": "by-ing",
    "structure": "By + V-ing, S + can + V",
    "explanation": "Vận dụng lại mẫu câu By + V-ing, S + can + V; giữ đúng quan hệ ý nghĩa và chú ý ngữ pháp.",
    "example": "By walking to work, people can improve their fitness.",
    "prompt": "Bằng cách đọc sách thường xuyên, trẻ em có thể mở rộng vốn từ.",
    "answer": "By reading books regularly, children can expand their vocabulary.",
    "vocabulary": [
      [
        "read regularly",
        "đọc thường xuyên"
      ],
      [
        "expand vocabulary",
        "mở rộng vốn từ"
      ]
    ],
    "topic": "Ôn tập Writing Task 2"
  },
  {
    "id": 35,
    "structureKey": "lead-to",
    "structure": "S + can lead to + N/V-ing",
    "explanation": "Vận dụng lại mẫu câu S + can lead to + N/V-ing; giữ đúng quan hệ ý nghĩa và chú ý ngữ pháp.",
    "example": "Poor planning can lead to delays.",
    "prompt": "Thiếu ngủ có thể dẫn đến giảm năng suất làm việc.",
    "answer": "A lack of sleep can lead to lower productivity at work.",
    "vocabulary": [
      [
        "lack of sleep",
        "thiếu ngủ"
      ],
      [
        "productivity",
        "năng suất"
      ]
    ],
    "topic": "Ôn tập Writing Task 2"
  },
  {
    "id": 36,
    "structureKey": "if",
    "structure": "If + S + V, S + can/may + V",
    "explanation": "Vận dụng lại mẫu câu If + S + V, S + can/may + V; giữ đúng quan hệ ý nghĩa và chú ý ngữ pháp.",
    "example": "If prices fall, demand may increase.",
    "prompt": "Nếu trường học cung cấp bữa ăn lành mạnh, học sinh có thể tập trung tốt hơn.",
    "answer": "If schools provide healthy meals, students may concentrate better.",
    "vocabulary": [
      [
        "healthy meals",
        "bữa ăn lành mạnh"
      ],
      [
        "concentrate",
        "tập trung"
      ]
    ],
    "topic": "Ôn tập Writing Task 2"
  },
  {
    "id": 37,
    "structureKey": "contribute-to",
    "structure": "S + contribute(s) to + N/V-ing",
    "explanation": "Vận dụng lại mẫu câu S + contribute(s) to + N/V-ing; giữ đúng quan hệ ý nghĩa và chú ý ngữ pháp.",
    "example": "Exercise can contribute to improving health.",
    "prompt": "Việc sử dụng năng lượng tái tạo có thể góp phần giảm khí thải.",
    "answer": "The use of renewable energy can contribute to reducing emissions.",
    "vocabulary": [
      [
        "renewable energy",
        "năng lượng tái tạo"
      ],
      [
        "emissions",
        "khí thải"
      ]
    ],
    "topic": "Ôn tập Writing Task 2"
  },
  {
    "id": 38,
    "structureKey": "likely-to",
    "structure": "S + be likely to + V",
    "explanation": "Vận dụng lại mẫu câu S + be likely to + V; giữ đúng quan hệ ý nghĩa và chú ý ngữ pháp.",
    "example": "Regular readers are likely to learn new words.",
    "prompt": "Những người tập thể dục thường xuyên có khả năng ngủ ngon hơn.",
    "answer": "People who exercise regularly are likely to sleep better.",
    "vocabulary": [
      [
        "exercise regularly",
        "tập thể dục thường xuyên"
      ],
      [
        "sleep better",
        "ngủ ngon hơn"
      ]
    ],
    "topic": "Ôn tập Writing Task 2"
  },
  {
    "id": 39,
    "structureKey": "encouraged-to",
    "structure": "S + should be encouraged to + V",
    "explanation": "Vận dụng lại mẫu câu S + should be encouraged to + V; giữ đúng quan hệ ý nghĩa và chú ý ngữ pháp.",
    "example": "Children should be encouraged to read.",
    "prompt": "Học sinh nên được khuyến khích đặt câu hỏi trong lớp.",
    "answer": "Students should be encouraged to ask questions in class.",
    "vocabulary": [
      [
        "ask questions",
        "đặt câu hỏi"
      ],
      [
        "in class",
        "trong lớp"
      ]
    ],
    "topic": "Ôn tập Writing Task 2"
  },
  {
    "id": 40,
    "structureKey": "one-solution",
    "structure": "One possible solution is to + V",
    "explanation": "Vận dụng lại mẫu câu One possible solution is to + V; giữ đúng quan hệ ý nghĩa và chú ý ngữ pháp.",
    "example": "One possible solution is to improve bus services.",
    "prompt": "Một giải pháp khả thi là xây dựng thêm thư viện công cộng.",
    "answer": "One possible solution is to build more public libraries.",
    "vocabulary": [
      [
        "public libraries",
        "thư viện công cộng"
      ],
      [
        "build",
        "xây dựng"
      ]
    ],
    "topic": "Ôn tập Writing Task 2"
  },
  {
    "id": 41,
    "structureKey": "despite",
    "structure": "Despite + noun phrase / V-ing, S + V",
    "explanation": "Vận dụng lại mẫu câu Despite + noun phrase / V-ing, S + V; giữ đúng quan hệ ý nghĩa và chú ý ngữ pháp.",
    "example": "Despite limited resources, small schools can provide effective support.",
    "prompt": "Mặc dù có ít kinh nghiệm, nhân viên trẻ có thể đưa ra ý tưởng sáng tạo.",
    "answer": "Despite having little experience, young employees can offer creative ideas.",
    "vocabulary": [
      [
        "experience",
        "kinh nghiệm"
      ],
      [
        "creative ideas",
        "ý tưởng sáng tạo"
      ]
    ],
    "topic": "Ôn tập Writing Task 2"
  },
  {
    "id": 42,
    "structureKey": "therefore",
    "structure": "S + V; therefore, S + V",
    "explanation": "Vận dụng lại mẫu câu S + V; therefore, S + V; giữ đúng quan hệ ý nghĩa và chú ý ngữ pháp.",
    "example": "Recycling reduces household waste; therefore, it can protect natural resources.",
    "prompt": "Nhiều vùng nông thôn thiếu bác sĩ. Vì vậy, việc mở thêm phòng khám là cần thiết.",
    "answer": "Many rural areas lack doctors. Therefore, opening more clinics is necessary.",
    "vocabulary": [
      [
        "rural areas",
        "vùng nông thôn"
      ],
      [
        "clinics",
        "phòng khám"
      ]
    ],
    "topic": "Ôn tập Writing Task 2"
  },
  {
    "id": 43,
    "structureKey": "as-a-result",
    "structure": "S + V. As a result, S + V",
    "explanation": "Vận dụng lại mẫu câu S + V. As a result, S + V; giữ đúng quan hệ ý nghĩa và chú ý ngữ pháp.",
    "example": "Many jobs require digital skills. As a result, training is increasingly important.",
    "prompt": "Giá nhà tăng nhanh. Do đó, nhiều gia đình phải thuê nhà lâu hơn.",
    "answer": "Housing prices have risen rapidly. As a result, many families have to rent for longer.",
    "vocabulary": [
      [
        "housing prices",
        "giá nhà"
      ],
      [
        "rent",
        "thuê nhà"
      ]
    ],
    "topic": "Ôn tập Writing Task 2"
  },
  {
    "id": 44,
    "structureKey": "thereby",
    "structure": "S + V, thereby + V-ing",
    "explanation": "Vận dụng lại mẫu câu S + V, thereby + V-ing; giữ đúng quan hệ ý nghĩa và chú ý ngữ pháp.",
    "example": "The government improved park facilities, thereby attracting more visitors.",
    "prompt": "Thư viện cung cấp tài liệu miễn phí, nhờ đó giảm chi phí học tập.",
    "answer": "Libraries provide free materials, thereby reducing learning costs.",
    "vocabulary": [
      [
        "free materials",
        "tài liệu miễn phí"
      ],
      [
        "learning costs",
        "chi phí học tập"
      ]
    ],
    "topic": "Ôn tập Writing Task 2"
  },
  {
    "id": 45,
    "structureKey": "whereas",
    "structure": "S + V, whereas + S + V",
    "explanation": "Vận dụng lại mẫu câu S + V, whereas + S + V; giữ đúng quan hệ ý nghĩa và chú ý ngữ pháp.",
    "example": "Urban schools may be crowded, whereas rural schools often have smaller classes.",
    "prompt": "Người trẻ thường thích mua sắm trực tuyến, trong khi người cao tuổi có thể thích cửa hàng truyền thống.",
    "answer": "Young people often prefer online shopping, whereas older people may prefer traditional shops.",
    "vocabulary": [
      [
        "online shopping",
        "mua sắm trực tuyến"
      ],
      [
        "traditional shops",
        "cửa hàng truyền thống"
      ]
    ],
    "topic": "Ôn tập Writing Task 2"
  },
  {
    "id": 46,
    "structureKey": "unless",
    "structure": "Unless + clause, + main clause",
    "explanation": "Vận dụng lại mẫu câu Unless + clause, + main clause; giữ đúng quan hệ ý nghĩa và chú ý ngữ pháp.",
    "example": "Unless factories reduce emissions, air quality will continue to worsen.",
    "prompt": "Nếu không giảm lượng rác nhựa, các thành phố sẽ đối mặt với nhiều vấn đề môi trường hơn.",
    "answer": "Unless they reduce plastic waste, cities will face more environmental problems.",
    "vocabulary": [
      [
        "plastic waste",
        "rác nhựa"
      ],
      [
        "environmental problems",
        "vấn đề môi trường"
      ]
    ],
    "topic": "Ôn tập Writing Task 2"
  },
  {
    "id": 47,
    "structureKey": "in-order-to",
    "structure": "In order to + V, S + should + V",
    "explanation": "Vận dụng lại mẫu câu In order to + V, S + should + V; giữ đúng quan hệ ý nghĩa và chú ý ngữ pháp.",
    "example": "In order to conserve water, households should repair leaking taps.",
    "prompt": "Để giảm áp lực thi cử, trường học nên cung cấp dịch vụ tư vấn.",
    "answer": "In order to reduce exam pressure, schools should provide counselling services.",
    "vocabulary": [
      [
        "exam pressure",
        "áp lực thi cử"
      ],
      [
        "counselling services",
        "dịch vụ tư vấn"
      ]
    ],
    "topic": "Ôn tập Writing Task 2"
  },
  {
    "id": 48,
    "structureKey": "not-only",
    "structure": "S + not only + V + but also + V",
    "explanation": "Vận dụng lại mẫu câu S + not only + V + but also + V; giữ đúng quan hệ ý nghĩa và chú ý ngữ pháp.",
    "example": "Regular exercise not only strengthens the body but also improves mood.",
    "prompt": "Du lịch không chỉ tạo việc làm mà còn hỗ trợ doanh nghiệp địa phương.",
    "answer": "Tourism not only creates jobs but also supports local businesses.",
    "vocabulary": [
      [
        "create jobs",
        "tạo việc làm"
      ],
      [
        "local businesses",
        "doanh nghiệp địa phương"
      ]
    ],
    "topic": "Ôn tập Writing Task 2"
  },
  {
    "id": 49,
    "structureKey": "due-to",
    "structure": "S + V + due to + noun phrase",
    "explanation": "Vận dụng lại mẫu câu S + V + due to + noun phrase; giữ đúng quan hệ ý nghĩa và chú ý ngữ pháp.",
    "example": "Many employees experience fatigue due to irregular working hours.",
    "prompt": "Nhiều người đi làm đến muộn do ùn tắc giao thông.",
    "answer": "Many commuters arrive late due to traffic congestion.",
    "vocabulary": [
      [
        "commuters",
        "người đi làm"
      ],
      [
        "traffic congestion",
        "ùn tắc giao thông"
      ]
    ],
    "topic": "Ôn tập Writing Task 2"
  },
  {
    "id": 50,
    "structureKey": "provided-that",
    "structure": "S + can + V, provided that + clause",
    "explanation": "Vận dụng lại mẫu câu S + can + V, provided that + clause; giữ đúng quan hệ ý nghĩa và chú ý ngữ pháp.",
    "example": "Residents may use the facilities, provided that they follow safety rules.",
    "prompt": "Làm việc từ xa có thể hiệu quả, miễn là nhân viên có kết nối mạng ổn định.",
    "answer": "Remote work can be effective, provided that employees have a stable internet connection.",
    "vocabulary": [
      [
        "remote work",
        "làm việc từ xa"
      ],
      [
        "stable internet connection",
        "kết nối mạng ổn định"
      ]
    ],
    "topic": "Ôn tập Writing Task 2"
  },
  {
    "id": 51,
    "structureKey": "while",
    "structure": "While + clause, + main clause",
    "explanation": "Vận dụng lại mẫu câu While + clause, + main clause; giữ đúng quan hệ ý nghĩa và chú ý ngữ pháp.",
    "example": "While public transport is affordable, it may be less convenient in remote areas.",
    "prompt": "Mặc dù xe cá nhân thuận tiện, chúng chiếm nhiều diện tích đường.",
    "answer": "While private cars are convenient, they take up considerable road space.",
    "vocabulary": [
      [
        "private cars",
        "xe cá nhân"
      ],
      [
        "road space",
        "diện tích đường"
      ]
    ],
    "topic": "Ôn tập Writing Task 2"
  },
  {
    "id": 52,
    "structureKey": "rather-than",
    "structure": "Rather than + V-ing, S + should + V",
    "explanation": "Vận dụng lại mẫu câu Rather than + V-ing, S + should + V; giữ đúng quan hệ ý nghĩa và chú ý ngữ pháp.",
    "example": "Rather than driving short distances, people should consider walking.",
    "prompt": "Thay vì vứt bỏ đồ cũ, người tiêu dùng nên sửa chữa chúng.",
    "answer": "Rather than throwing away old items, consumers should repair them.",
    "vocabulary": [
      [
        "throw away",
        "vứt bỏ"
      ],
      [
        "repair",
        "sửa chữa"
      ]
    ],
    "topic": "Ôn tập Writing Task 2"
  },
  {
    "id": 53,
    "structureKey": "by-ing",
    "structure": "By + V-ing, S + can + V",
    "explanation": "Vận dụng lại mẫu câu By + V-ing, S + can + V; giữ đúng quan hệ ý nghĩa và chú ý ngữ pháp.",
    "example": "By walking to work, people can improve their fitness.",
    "prompt": "Bằng cách đào tạo nhân viên, doanh nghiệp có thể cải thiện chất lượng dịch vụ.",
    "answer": "By training employees, businesses can improve service quality.",
    "vocabulary": [
      [
        "train employees",
        "đào tạo nhân viên"
      ],
      [
        "service quality",
        "chất lượng dịch vụ"
      ]
    ],
    "topic": "Ôn tập Writing Task 2"
  },
  {
    "id": 54,
    "structureKey": "consequently",
    "structure": "S + V. Consequently, S + V",
    "explanation": "Vận dụng lại mẫu câu S + V. Consequently, S + V; giữ đúng quan hệ ý nghĩa và chú ý ngữ pháp.",
    "example": "Public transport fares increased. Consequently, some passengers began cycling.",
    "prompt": "Nhiều công viên đã bị thay thế bằng các tòa nhà. Do đó, cư dân có ít không gian giải trí hơn.",
    "answer": "Many parks have been replaced by buildings. Consequently, residents have less recreational space.",
    "vocabulary": [
      [
        "replace",
        "thay thế"
      ],
      [
        "recreational space",
        "không gian giải trí"
      ]
    ],
    "topic": "Ôn tập Writing Task 2"
  },
  {
    "id": 55,
    "structureKey": "even-though",
    "structure": "Even though + clause, + main clause",
    "explanation": "Vận dụng lại mẫu câu Even though + clause, + main clause; giữ đúng quan hệ ý nghĩa và chú ý ngữ pháp.",
    "example": "Even though the scheme is expensive, it may provide long-term benefits.",
    "prompt": "Mặc dù thực phẩm hữu cơ đắt hơn, một số người vẫn ưu tiên mua chúng.",
    "answer": "Even though organic food is more expensive, some people still prioritise buying it.",
    "vocabulary": [
      [
        "organic food",
        "thực phẩm hữu cơ"
      ],
      [
        "prioritise",
        "ưu tiên"
      ]
    ],
    "topic": "Ôn tập Writing Task 2"
  },
  {
    "id": 56,
    "structureKey": "so-that",
    "structure": "S + V + so that + S + can + V",
    "explanation": "Vận dụng lại mẫu câu S + V + so that + S + can + V; giữ đúng quan hệ ý nghĩa và chú ý ngữ pháp.",
    "example": "Libraries provide quiet rooms so that students can study effectively.",
    "prompt": "Các trường nên cung cấp tài liệu trực tuyến để học sinh có thể ôn bài tại nhà.",
    "answer": "Schools should provide online materials so that students can revise at home.",
    "vocabulary": [
      [
        "online materials",
        "tài liệu trực tuyến"
      ],
      [
        "revise",
        "ôn bài"
      ]
    ],
    "topic": "Ôn tập Writing Task 2"
  },
  {
    "id": 57,
    "structureKey": "as-a-result-of",
    "structure": "As a result of + noun / V-ing, S + V",
    "explanation": "Vận dụng lại mẫu câu As a result of + noun / V-ing, S + V; giữ đúng quan hệ ý nghĩa và chú ý ngữ pháp.",
    "example": "As a result of better lighting, pedestrians feel safer after dark.",
    "prompt": "Nhờ cải thiện hệ thống giao thông, nhiều cư dân có thể tiếp cận việc làm dễ dàng hơn.",
    "answer": "As a result of improvements in transport systems, many residents can access jobs more easily.",
    "vocabulary": [
      [
        "transport systems",
        "hệ thống giao thông"
      ],
      [
        "access jobs",
        "tiếp cận việc làm"
      ]
    ],
    "topic": "Ôn tập Writing Task 2"
  },
  {
    "id": 58,
    "structureKey": "which-in-turn",
    "structure": "S + V, which in turn + V(s)",
    "explanation": "Vận dụng lại mẫu câu S + V, which in turn + V(s); giữ đúng quan hệ ý nghĩa và chú ý ngữ pháp.",
    "example": "Greater confidence encourages participation, which in turn improves communication.",
    "prompt": "Phản hồi thường xuyên giúp học sinh tự tin hơn, từ đó khuyến khích các em tham gia thảo luận.",
    "answer": "Regular feedback builds students' confidence, which in turn encourages them to participate in discussions.",
    "vocabulary": [
      [
        "regular feedback",
        "phản hồi thường xuyên"
      ],
      [
        "participate in discussions",
        "tham gia thảo luận"
      ]
    ],
    "topic": "Ôn tập Writing Task 2"
  },
  {
    "id": 59,
    "structureKey": "regardless-of",
    "structure": "Regardless of + noun phrase, S + should + V",
    "explanation": "Vận dụng lại mẫu câu Regardless of + noun phrase, S + should + V; giữ đúng quan hệ ý nghĩa và chú ý ngữ pháp.",
    "example": "Regardless of their location, students should have access to educational resources.",
    "prompt": "Bất kể tuổi tác, mọi người nên có cơ hội học kỹ năng số.",
    "answer": "Regardless of age, everyone should have opportunities to learn digital skills.",
    "vocabulary": [
      [
        "regardless of",
        "bất kể"
      ],
      [
        "digital skills",
        "kỹ năng số"
      ]
    ],
    "topic": "Ôn tập Writing Task 2"
  },
  {
    "id": 60,
    "structureKey": "lead-to",
    "structure": "S + can lead to + N/V-ing",
    "explanation": "Vận dụng lại mẫu câu S + can lead to + N/V-ing; giữ đúng quan hệ ý nghĩa và chú ý ngữ pháp.",
    "example": "Poor planning can lead to delays.",
    "prompt": "Việc phụ thuộc quá mức vào công nghệ có thể dẫn đến giảm kỹ năng giao tiếp trực tiếp.",
    "answer": "Excessive reliance on technology can lead to weaker face-to-face communication skills.",
    "vocabulary": [
      [
        "excessive reliance",
        "phụ thuộc quá mức"
      ],
      [
        "communication skills",
        "kỹ năng giao tiếp"
      ]
    ],
    "topic": "Ôn tập Writing Task 2"
  },
  {
    "id": 61,
    "structureKey": "owing-to",
    "structure": "Owing to + noun phrase, S + V",
    "explanation": "Vận dụng lại mẫu câu Owing to + noun phrase, S + V; giữ đúng quan hệ ý nghĩa và chú ý ngữ pháp.",
    "example": "Owing to poor road conditions, buses often run late.",
    "prompt": "Do thiếu nhà ở giá phải chăng, nhiều lao động phải sống xa nơi làm việc.",
    "answer": "Owing to a shortage of affordable housing, many workers have to live far from their workplaces.",
    "vocabulary": [
      [
        "shortage",
        "sự thiếu hụt"
      ],
      [
        "affordable housing",
        "nhà ở giá phải chăng"
      ]
    ],
    "topic": "Ôn tập Writing Task 2"
  },
  {
    "id": 62,
    "structureKey": "by-doing-so",
    "structure": "S + can + V. By doing so, S + can + V",
    "explanation": "Vận dụng lại mẫu câu S + can + V. By doing so, S + can + V; giữ đúng quan hệ ý nghĩa và chú ý ngữ pháp.",
    "example": "Schools can provide nutritious meals. By doing so, they support pupils’ health.",
    "prompt": "Chính quyền có thể mở thêm làn đường dành cho xe đạp. Bằng cách đó, họ có thể khuyến khích lối sống năng động.",
    "answer": "Local authorities can introduce more cycle lanes. By doing so, they can encourage active lifestyles.",
    "vocabulary": [
      [
        "cycle lanes",
        "làn đường xe đạp"
      ],
      [
        "active lifestyles",
        "lối sống năng động"
      ]
    ],
    "topic": "Ôn tập Writing Task 2"
  },
  {
    "id": 63,
    "structureKey": "although",
    "structure": "Although + S + V, S + V",
    "explanation": "Vận dụng lại mẫu câu Although + S + V, S + V; giữ đúng quan hệ ý nghĩa và chú ý ngữ pháp.",
    "example": "Although the course is demanding, students enjoy it.",
    "prompt": "Mặc dù các khóa học trực tuyến linh hoạt, chúng đòi hỏi tính tự giác cao.",
    "answer": "Although online courses are flexible, they require considerable self-discipline.",
    "vocabulary": [
      [
        "flexible",
        "linh hoạt"
      ],
      [
        "self-discipline",
        "tính tự giác"
      ]
    ],
    "topic": "Ôn tập Writing Task 2"
  },
  {
    "id": 64,
    "structureKey": "thereby",
    "structure": "S + V, thereby + V-ing",
    "explanation": "Vận dụng lại mẫu câu S + V, thereby + V-ing; giữ đúng quan hệ ý nghĩa và chú ý ngữ pháp.",
    "example": "The government improved park facilities, thereby attracting more visitors.",
    "prompt": "Các công ty có thể cho phép làm việc linh hoạt, nhờ đó cải thiện sự hài lòng của nhân viên.",
    "answer": "Companies can allow flexible working, thereby improving employee satisfaction.",
    "vocabulary": [
      [
        "flexible working",
        "làm việc linh hoạt"
      ],
      [
        "employee satisfaction",
        "sự hài lòng của nhân viên"
      ]
    ],
    "topic": "Ôn tập Writing Task 2"
  },
  {
    "id": 65,
    "structureKey": "if",
    "structure": "If + S + V, S + can/may + V",
    "explanation": "Vận dụng lại mẫu câu If + S + V, S + can/may + V; giữ đúng quan hệ ý nghĩa và chú ý ngữ pháp.",
    "example": "If prices fall, demand may increase.",
    "prompt": "Nếu người dân được tiếp cận dịch vụ y tế dự phòng, nhiều bệnh có thể được phát hiện sớm.",
    "answer": "If people have access to preventive healthcare, many diseases can be detected early.",
    "vocabulary": [
      [
        "preventive healthcare",
        "y tế dự phòng"
      ],
      [
        "detect early",
        "phát hiện sớm"
      ]
    ],
    "topic": "Ôn tập Writing Task 2"
  },
  {
    "id": 66,
    "structureKey": "despite",
    "structure": "Despite + noun phrase / V-ing, S + V",
    "explanation": "Vận dụng lại mẫu câu Despite + noun phrase / V-ing, S + V; giữ đúng quan hệ ý nghĩa và chú ý ngữ pháp.",
    "example": "Despite limited resources, small schools can provide effective support.",
    "prompt": "Mặc dù có nhiều nguồn thông tin, người dùng vẫn khó xác định nguồn đáng tin cậy.",
    "answer": "Despite having access to numerous sources of information, users may struggle to identify reliable sources.",
    "vocabulary": [
      [
        "sources of information",
        "nguồn thông tin"
      ],
      [
        "reliable sources",
        "nguồn đáng tin cậy"
      ]
    ],
    "topic": "Ôn tập Writing Task 2"
  },
  {
    "id": 67,
    "structureKey": "so-as-to",
    "structure": "S + V + so as to + V",
    "explanation": "Vận dụng lại mẫu câu S + V + so as to + V; giữ đúng quan hệ ý nghĩa và chú ý ngữ pháp.",
    "example": "Cities should install ramps so as to make stations more accessible.",
    "prompt": "Các nhà máy nên nâng cấp thiết bị nhằm giảm mức tiêu thụ năng lượng.",
    "answer": "Factories should upgrade their equipment so as to reduce energy consumption.",
    "vocabulary": [
      [
        "upgrade equipment",
        "nâng cấp thiết bị"
      ],
      [
        "energy consumption",
        "mức tiêu thụ năng lượng"
      ]
    ],
    "topic": "Ôn tập Writing Task 2"
  },
  {
    "id": 68,
    "structureKey": "therefore",
    "structure": "S + V; therefore, S + V",
    "explanation": "Vận dụng lại mẫu câu S + V; therefore, S + V; giữ đúng quan hệ ý nghĩa và chú ý ngữ pháp.",
    "example": "Recycling reduces household waste; therefore, it can protect natural resources.",
    "prompt": "Nhiều công việc đòi hỏi kỹ năng số. Vì vậy, đào tạo nghề nên bao gồm các kỹ năng này.",
    "answer": "Many jobs require digital skills. Therefore, vocational training should include these skills.",
    "vocabulary": [
      [
        "vocational training",
        "đào tạo nghề"
      ],
      [
        "digital skills",
        "kỹ năng số"
      ]
    ],
    "topic": "Ôn tập Writing Task 2"
  },
  {
    "id": 69,
    "structureKey": "not-only",
    "structure": "S + not only + V + but also + V",
    "explanation": "Vận dụng lại mẫu câu S + not only + V + but also + V; giữ đúng quan hệ ý nghĩa và chú ý ngữ pháp.",
    "example": "Regular exercise not only strengthens the body but also improves mood.",
    "prompt": "Hoạt động tình nguyện không chỉ phát triển kỹ năng xã hội mà còn tăng ý thức trách nhiệm.",
    "answer": "Volunteering not only develops social skills but also increases a sense of responsibility.",
    "vocabulary": [
      [
        "volunteering",
        "hoạt động tình nguyện"
      ],
      [
        "sense of responsibility",
        "ý thức trách nhiệm"
      ]
    ],
    "topic": "Ôn tập Writing Task 2"
  },
  {
    "id": 70,
    "structureKey": "unless",
    "structure": "Unless + clause, + main clause",
    "explanation": "Vận dụng lại mẫu câu Unless + clause, + main clause; giữ đúng quan hệ ý nghĩa và chú ý ngữ pháp.",
    "example": "Unless factories reduce emissions, air quality will continue to worsen.",
    "prompt": "Nếu không có hỗ trợ tài chính, nhiều sinh viên sẽ không thể tiếp tục học tập.",
    "answer": "Unless they receive financial support, many students will be unable to continue their studies.",
    "vocabulary": [
      [
        "financial support",
        "hỗ trợ tài chính"
      ],
      [
        "continue studies",
        "tiếp tục học tập"
      ]
    ],
    "topic": "Ôn tập Writing Task 2"
  },
  {
    "id": 71,
    "structureKey": "contribute-to",
    "structure": "S + contribute(s) to + N/V-ing",
    "explanation": "Vận dụng lại mẫu câu S + contribute(s) to + N/V-ing; giữ đúng quan hệ ý nghĩa và chú ý ngữ pháp.",
    "example": "Exercise can contribute to improving health.",
    "prompt": "Không gian xanh có thể góp phần cải thiện sức khỏe tinh thần của cư dân.",
    "answer": "Green spaces can contribute to improving residents' mental health.",
    "vocabulary": [
      [
        "green spaces",
        "không gian xanh"
      ],
      [
        "mental health",
        "sức khỏe tinh thần"
      ]
    ],
    "topic": "Ôn tập Writing Task 2"
  },
  {
    "id": 72,
    "structureKey": "whereas",
    "structure": "S + V, whereas + S + V",
    "explanation": "Vận dụng lại mẫu câu S + V, whereas + S + V; giữ đúng quan hệ ý nghĩa và chú ý ngữ pháp.",
    "example": "Urban schools may be crowded, whereas rural schools often have smaller classes.",
    "prompt": "Các thành phố lớn có nhiều cơ hội việc làm, trong khi vùng nông thôn thường có chi phí sinh hoạt thấp hơn.",
    "answer": "Large cities offer many employment opportunities, whereas rural areas often have lower living costs.",
    "vocabulary": [
      [
        "employment opportunities",
        "cơ hội việc làm"
      ],
      [
        "living costs",
        "chi phí sinh hoạt"
      ]
    ],
    "topic": "Ôn tập Writing Task 2"
  },
  {
    "id": 73,
    "structureKey": "rather-than",
    "structure": "Rather than + V-ing, S + should + V",
    "explanation": "Vận dụng lại mẫu câu Rather than + V-ing, S + should + V; giữ đúng quan hệ ý nghĩa và chú ý ngữ pháp.",
    "example": "Rather than driving short distances, people should consider walking.",
    "prompt": "Thay vì tăng số lượng bài tập về nhà, giáo viên nên chú trọng chất lượng phản hồi.",
    "answer": "Rather than increasing the amount of homework, teachers should focus on the quality of feedback.",
    "vocabulary": [
      [
        "amount of homework",
        "lượng bài tập"
      ],
      [
        "quality of feedback",
        "chất lượng phản hồi"
      ]
    ],
    "topic": "Ôn tập Writing Task 2"
  },
  {
    "id": 74,
    "structureKey": "provided-that",
    "structure": "S + can + V, provided that + clause",
    "explanation": "Vận dụng lại mẫu câu S + can + V, provided that + clause; giữ đúng quan hệ ý nghĩa và chú ý ngữ pháp.",
    "example": "Residents may use the facilities, provided that they follow safety rules.",
    "prompt": "Trí tuệ nhân tạo có thể hỗ trợ học tập, miễn là học sinh sử dụng nó có trách nhiệm.",
    "answer": "Artificial intelligence can support learning, provided that students use it responsibly.",
    "vocabulary": [
      [
        "artificial intelligence",
        "trí tuệ nhân tạo"
      ],
      [
        "responsibly",
        "có trách nhiệm"
      ]
    ],
    "topic": "Ôn tập Writing Task 2"
  },
  {
    "id": 75,
    "structureKey": "in-spite-of",
    "structure": "In spite of + noun phrase, S + V",
    "explanation": "Vận dụng lại mẫu câu In spite of + noun phrase, S + V; giữ đúng quan hệ ý nghĩa và chú ý ngữ pháp.",
    "example": "In spite of traffic delays, the delivery service remains popular.",
    "prompt": "Mặc dù ngân sách hạn chế, một số trường vẫn cung cấp hoạt động ngoại khóa đa dạng.",
    "answer": "In spite of limited budgets, some schools still offer diverse extracurricular activities.",
    "vocabulary": [
      [
        "limited budgets",
        "ngân sách hạn chế"
      ],
      [
        "extracurricular activities",
        "hoạt động ngoại khóa"
      ]
    ],
    "topic": "Ôn tập Writing Task 2"
  },
  {
    "id": 76,
    "structureKey": "as-a-result",
    "structure": "S + V. As a result, S + V",
    "explanation": "Vận dụng lại mẫu câu S + V. As a result, S + V; giữ đúng quan hệ ý nghĩa và chú ý ngữ pháp.",
    "example": "Many jobs require digital skills. As a result, training is increasingly important.",
    "prompt": "Các doanh nghiệp đầu tư vào tự động hóa. Do đó, nhu cầu về một số công việc lặp lại giảm xuống.",
    "answer": "Businesses invest in automation. As a result, demand for some routine jobs decreases.",
    "vocabulary": [
      [
        "automation",
        "tự động hóa"
      ],
      [
        "routine jobs",
        "công việc lặp lại"
      ]
    ],
    "topic": "Ôn tập Writing Task 2"
  },
  {
    "id": 77,
    "structureKey": "in-order-to",
    "structure": "In order to + V, S + should + V",
    "explanation": "Vận dụng lại mẫu câu In order to + V, S + should + V; giữ đúng quan hệ ý nghĩa và chú ý ngữ pháp.",
    "example": "In order to conserve water, households should repair leaking taps.",
    "prompt": "Để bảo vệ đa dạng sinh học, chính phủ cần hạn chế phá rừng.",
    "answer": "In order to protect biodiversity, governments need to restrict deforestation.",
    "vocabulary": [
      [
        "biodiversity",
        "đa dạng sinh học"
      ],
      [
        "deforestation",
        "phá rừng"
      ]
    ],
    "topic": "Ôn tập Writing Task 2"
  },
  {
    "id": 78,
    "structureKey": "likely-to",
    "structure": "S + be likely to + V",
    "explanation": "Vận dụng lại mẫu câu S + be likely to + V; giữ đúng quan hệ ý nghĩa và chú ý ngữ pháp.",
    "example": "Regular readers are likely to learn new words.",
    "prompt": "Những học sinh nhận được phản hồi mang tính xây dựng có khả năng cải thiện bài viết nhanh hơn.",
    "answer": "Students who receive constructive feedback are likely to improve their writing more quickly.",
    "vocabulary": [
      [
        "constructive feedback",
        "phản hồi mang tính xây dựng"
      ],
      [
        "improve writing",
        "cải thiện bài viết"
      ]
    ],
    "topic": "Ôn tập Writing Task 2"
  },
  {
    "id": 79,
    "structureKey": "due-to",
    "structure": "S + V + due to + noun phrase",
    "explanation": "Vận dụng lại mẫu câu S + V + due to + noun phrase; giữ đúng quan hệ ý nghĩa và chú ý ngữ pháp.",
    "example": "Many employees experience fatigue due to irregular working hours.",
    "prompt": "Một số doanh nghiệp nhỏ gặp khó khăn do chi phí vận hành tăng.",
    "answer": "Some small businesses struggle due to rising operating costs.",
    "vocabulary": [
      [
        "small businesses",
        "doanh nghiệp nhỏ"
      ],
      [
        "operating costs",
        "chi phí vận hành"
      ]
    ],
    "topic": "Ôn tập Writing Task 2"
  },
  {
    "id": 80,
    "structureKey": "which-in-turn",
    "structure": "S + V, which in turn + V(s)",
    "explanation": "Vận dụng lại mẫu câu S + V, which in turn + V(s); giữ đúng quan hệ ý nghĩa và chú ý ngữ pháp.",
    "example": "Greater confidence encourages participation, which in turn improves communication.",
    "prompt": "Giao thông công cộng đáng tin cậy làm giảm nhu cầu lái xe, từ đó giảm ùn tắc.",
    "answer": "Reliable public transport reduces the need to drive, which in turn eases congestion.",
    "vocabulary": [
      [
        "reliable public transport",
        "giao thông công cộng đáng tin cậy"
      ],
      [
        "ease congestion",
        "giảm ùn tắc"
      ]
    ],
    "topic": "Ôn tập Writing Task 2"
  },
  {
    "id": 81,
    "structureKey": "one-solution",
    "structure": "One possible solution is to + V",
    "explanation": "Vận dụng lại mẫu câu One possible solution is to + V; giữ đúng quan hệ ý nghĩa và chú ý ngữ pháp.",
    "example": "One possible solution is to improve bus services.",
    "prompt": "Một giải pháp khả thi là trợ cấp các khóa đào tạo kỹ năng cho người thất nghiệp.",
    "answer": "One possible solution is to subsidise skills training courses for unemployed people.",
    "vocabulary": [
      [
        "subsidise",
        "trợ cấp"
      ],
      [
        "unemployed people",
        "người thất nghiệp"
      ]
    ],
    "topic": "Ôn tập Writing Task 2"
  },
  {
    "id": 82,
    "structureKey": "while",
    "structure": "While + clause, + main clause",
    "explanation": "Vận dụng lại mẫu câu While + clause, + main clause; giữ đúng quan hệ ý nghĩa và chú ý ngữ pháp.",
    "example": "While public transport is affordable, it may be less convenient in remote areas.",
    "prompt": "Mặc dù quảng cáo giúp người tiêu dùng biết đến sản phẩm mới, nó có thể khuyến khích chi tiêu quá mức.",
    "answer": "While advertising introduces consumers to new products, it may encourage excessive spending.",
    "vocabulary": [
      [
        "advertising",
        "quảng cáo"
      ],
      [
        "excessive spending",
        "chi tiêu quá mức"
      ]
    ],
    "topic": "Ôn tập Writing Task 2"
  },
  {
    "id": 83,
    "structureKey": "by-ing",
    "structure": "By + V-ing, S + can + V",
    "explanation": "Vận dụng lại mẫu câu By + V-ing, S + can + V; giữ đúng quan hệ ý nghĩa và chú ý ngữ pháp.",
    "example": "By walking to work, people can improve their fitness.",
    "prompt": "Bằng cách cải thiện khả năng tiếp cận thư viện, chính quyền có thể thúc đẩy việc học suốt đời.",
    "answer": "By improving access to libraries, local authorities can promote lifelong learning.",
    "vocabulary": [
      [
        "access to libraries",
        "tiếp cận thư viện"
      ],
      [
        "lifelong learning",
        "học suốt đời"
      ]
    ],
    "topic": "Ôn tập Writing Task 2"
  },
  {
    "id": 84,
    "structureKey": "consequently",
    "structure": "S + V. Consequently, S + V",
    "explanation": "Vận dụng lại mẫu câu S + V. Consequently, S + V; giữ đúng quan hệ ý nghĩa và chú ý ngữ pháp.",
    "example": "Public transport fares increased. Consequently, some passengers began cycling.",
    "prompt": "Nhiều lao động thiếu kỹ năng cần thiết cho công việc mới. Do đó, họ có thể gặp khó khăn khi tìm việc.",
    "answer": "Many workers lack the skills required for new jobs. Consequently, they may struggle to find employment.",
    "vocabulary": [
      [
        "skills required",
        "kỹ năng cần thiết"
      ],
      [
        "find employment",
        "tìm việc"
      ]
    ],
    "topic": "Ôn tập Writing Task 2"
  },
  {
    "id": 85,
    "structureKey": "even-though",
    "structure": "Even though + clause, + main clause",
    "explanation": "Vận dụng lại mẫu câu Even though + clause, + main clause; giữ đúng quan hệ ý nghĩa và chú ý ngữ pháp.",
    "example": "Even though the scheme is expensive, it may provide long-term benefits.",
    "prompt": "Mặc dù các thiết bị thông minh giúp tiết kiệm thời gian, chúng có thể làm tăng sự phụ thuộc vào công nghệ.",
    "answer": "Even though smart devices save time, they may increase dependence on technology.",
    "vocabulary": [
      [
        "smart devices",
        "thiết bị thông minh"
      ],
      [
        "dependence on technology",
        "phụ thuộc công nghệ"
      ]
    ],
    "topic": "Ôn tập Writing Task 2"
  },
  {
    "id": 86,
    "structureKey": "so-that",
    "structure": "S + V + so that + S + can + V",
    "explanation": "Vận dụng lại mẫu câu S + V + so that + S + can + V; giữ đúng quan hệ ý nghĩa và chú ý ngữ pháp.",
    "example": "Libraries provide quiet rooms so that students can study effectively.",
    "prompt": "Chính phủ nên công khai thông tin ngân sách để người dân có thể giám sát chi tiêu công.",
    "answer": "Governments should publish budget information so that citizens can monitor public spending.",
    "vocabulary": [
      [
        "budget information",
        "thông tin ngân sách"
      ],
      [
        "public spending",
        "chi tiêu công"
      ]
    ],
    "topic": "Ôn tập Writing Task 2"
  },
  {
    "id": 87,
    "structureKey": "regardless-of",
    "structure": "Regardless of + noun phrase, S + should + V",
    "explanation": "Vận dụng lại mẫu câu Regardless of + noun phrase, S + should + V; giữ đúng quan hệ ý nghĩa và chú ý ngữ pháp.",
    "example": "Regardless of their location, students should have access to educational resources.",
    "prompt": "Bất kể nơi cư trú, trẻ em nên được tiếp cận dịch vụ giáo dục có chất lượng.",
    "answer": "Regardless of where they live, children should have access to quality education.",
    "vocabulary": [
      [
        "access to",
        "tiếp cận"
      ],
      [
        "quality education",
        "giáo dục chất lượng"
      ]
    ],
    "topic": "Ôn tập Writing Task 2"
  },
  {
    "id": 88,
    "structureKey": "lead-to",
    "structure": "S + can lead to + N/V-ing",
    "explanation": "Vận dụng lại mẫu câu S + can lead to + N/V-ing; giữ đúng quan hệ ý nghĩa và chú ý ngữ pháp.",
    "example": "Poor planning can lead to delays.",
    "prompt": "Việc mở rộng đô thị thiếu kiểm soát có thể dẫn đến mất môi trường sống tự nhiên.",
    "answer": "Uncontrolled urban expansion can lead to the loss of natural habitats.",
    "vocabulary": [
      [
        "urban expansion",
        "mở rộng đô thị"
      ],
      [
        "natural habitats",
        "môi trường sống tự nhiên"
      ]
    ],
    "topic": "Ôn tập Writing Task 2"
  },
  {
    "id": 89,
    "structureKey": "as-a-result-of",
    "structure": "As a result of + noun / V-ing, S + V",
    "explanation": "Vận dụng lại mẫu câu As a result of + noun / V-ing, S + V; giữ đúng quan hệ ý nghĩa và chú ý ngữ pháp.",
    "example": "As a result of better lighting, pedestrians feel safer after dark.",
    "prompt": "Nhờ đầu tư vào đào tạo nghề, nhiều lao động có thể thích nghi với nhu cầu mới của thị trường.",
    "answer": "As a result of investment in vocational training, many workers can adapt to changing market demands.",
    "vocabulary": [
      [
        "vocational training",
        "đào tạo nghề"
      ],
      [
        "market demands",
        "nhu cầu thị trường"
      ]
    ],
    "topic": "Ôn tập Writing Task 2"
  },
  {
    "id": 90,
    "structureKey": "not-only",
    "structure": "S + not only + V + but also + V",
    "explanation": "Vận dụng lại mẫu câu S + not only + V + but also + V; giữ đúng quan hệ ý nghĩa và chú ý ngữ pháp.",
    "example": "Regular exercise not only strengthens the body but also improves mood.",
    "prompt": "Đầu tư vào năng lượng sạch không chỉ giảm ô nhiễm mà còn tạo cơ hội việc làm mới.",
    "answer": "Investment in clean energy not only reduces pollution but also creates new employment opportunities.",
    "vocabulary": [
      [
        "clean energy",
        "năng lượng sạch"
      ],
      [
        "employment opportunities",
        "cơ hội việc làm"
      ]
    ],
    "topic": "Ôn tập Writing Task 2"
  },
  {
    "id": 91,
    "structureKey": "unless",
    "structure": "Unless + clause, + main clause",
    "explanation": "Vận dụng lại mẫu câu Unless + clause, + main clause; giữ đúng quan hệ ý nghĩa và chú ý ngữ pháp.",
    "example": "Unless factories reduce emissions, air quality will continue to worsen.",
    "prompt": "Nếu các nền tảng trực tuyến không bảo vệ dữ liệu cá nhân, niềm tin của người dùng có thể suy giảm.",
    "answer": "Unless online platforms protect personal data, users' trust may decline.",
    "vocabulary": [
      [
        "personal data",
        "dữ liệu cá nhân"
      ],
      [
        "trust",
        "niềm tin"
      ]
    ],
    "topic": "Ôn tập Writing Task 2"
  },
  {
    "id": 92,
    "structureKey": "thereby",
    "structure": "S + V, thereby + V-ing",
    "explanation": "Vận dụng lại mẫu câu S + V, thereby + V-ing; giữ đúng quan hệ ý nghĩa và chú ý ngữ pháp.",
    "example": "The government improved park facilities, thereby attracting more visitors.",
    "prompt": "Việc cung cấp bữa ăn miễn phí tại trường có thể giảm gánh nặng tài chính cho gia đình, nhờ đó thúc đẩy bình đẳng giáo dục.",
    "answer": "Providing free school meals can reduce the financial burden on families, thereby promoting educational equality.",
    "vocabulary": [
      [
        "financial burden",
        "gánh nặng tài chính"
      ],
      [
        "educational equality",
        "bình đẳng giáo dục"
      ]
    ],
    "topic": "Ôn tập Writing Task 2"
  },
  {
    "id": 93,
    "structureKey": "although",
    "structure": "Although + S + V, S + V",
    "explanation": "Vận dụng lại mẫu câu Although + S + V, S + V; giữ đúng quan hệ ý nghĩa và chú ý ngữ pháp.",
    "example": "Although the course is demanding, students enjoy it.",
    "prompt": "Mặc dù tăng trưởng kinh tế có thể nâng cao mức sống, nó không nhất thiết làm giảm bất bình đẳng thu nhập.",
    "answer": "Although economic growth can raise living standards, it does not necessarily reduce income inequality.",
    "vocabulary": [
      [
        "living standards",
        "mức sống"
      ],
      [
        "income inequality",
        "bất bình đẳng thu nhập"
      ]
    ],
    "topic": "Ôn tập Writing Task 2"
  },
  {
    "id": 94,
    "structureKey": "provided-that",
    "structure": "S + can + V, provided that + clause",
    "explanation": "Vận dụng lại mẫu câu S + can + V, provided that + clause; giữ đúng quan hệ ý nghĩa và chú ý ngữ pháp.",
    "example": "Residents may use the facilities, provided that they follow safety rules.",
    "prompt": "Các chương trình tái chế có thể giảm lượng rác chôn lấp, miễn là cư dân phân loại rác đúng cách.",
    "answer": "Recycling programmes can reduce landfill waste, provided that residents sort their waste correctly.",
    "vocabulary": [
      [
        "landfill waste",
        "rác chôn lấp"
      ],
      [
        "sort waste",
        "phân loại rác"
      ]
    ],
    "topic": "Ôn tập Writing Task 2"
  },
  {
    "id": 95,
    "structureKey": "rather-than",
    "structure": "Rather than + V-ing, S + should + V",
    "explanation": "Vận dụng lại mẫu câu Rather than + V-ing, S + should + V; giữ đúng quan hệ ý nghĩa và chú ý ngữ pháp.",
    "example": "Rather than driving short distances, people should consider walking.",
    "prompt": "Thay vì chỉ dựa vào hình phạt, trường học nên giúp học sinh hiểu hậu quả của hành vi sai trái.",
    "answer": "Rather than relying solely on punishment, schools should help students understand the consequences of misconduct.",
    "vocabulary": [
      [
        "rely solely on",
        "chỉ dựa vào"
      ],
      [
        "misconduct",
        "hành vi sai trái"
      ]
    ],
    "topic": "Ôn tập Writing Task 2"
  },
  {
    "id": 96,
    "structureKey": "therefore",
    "structure": "S + V; therefore, S + V",
    "explanation": "Vận dụng lại mẫu câu S + V; therefore, S + V; giữ đúng quan hệ ý nghĩa và chú ý ngữ pháp.",
    "example": "Recycling reduces household waste; therefore, it can protect natural resources.",
    "prompt": "Nhiều người cao tuổi gặp khó khăn khi sử dụng dịch vụ số. Vì vậy, cần duy trì các lựa chọn trực tiếp.",
    "answer": "Many older people struggle to use digital services. Therefore, face-to-face options should be maintained.",
    "vocabulary": [
      [
        "digital services",
        "dịch vụ số"
      ],
      [
        "face-to-face options",
        "lựa chọn trực tiếp"
      ]
    ],
    "topic": "Ôn tập Writing Task 2"
  },
  {
    "id": 97,
    "structureKey": "whereas",
    "structure": "S + V, whereas + S + V",
    "explanation": "Vận dụng lại mẫu câu S + V, whereas + S + V; giữ đúng quan hệ ý nghĩa và chú ý ngữ pháp.",
    "example": "Urban schools may be crowded, whereas rural schools often have smaller classes.",
    "prompt": "Các doanh nghiệp lớn có thể đầu tư vào công nghệ mới, trong khi doanh nghiệp nhỏ thường thiếu nguồn lực tài chính.",
    "answer": "Large businesses can invest in new technology, whereas small businesses often lack financial resources.",
    "vocabulary": [
      [
        "financial resources",
        "nguồn lực tài chính"
      ],
      [
        "invest in",
        "đầu tư vào"
      ]
    ],
    "topic": "Ôn tập Writing Task 2"
  },
  {
    "id": 98,
    "structureKey": "in-order-to",
    "structure": "In order to + V, S + should + V",
    "explanation": "Vận dụng lại mẫu câu In order to + V, S + should + V; giữ đúng quan hệ ý nghĩa và chú ý ngữ pháp.",
    "example": "In order to conserve water, households should repair leaking taps.",
    "prompt": "Để giảm khoảng cách giáo dục giữa thành thị và nông thôn, chính phủ nên đầu tư vào cơ sở hạ tầng số.",
    "answer": "In order to narrow the educational gap between urban and rural areas, governments should invest in digital infrastructure.",
    "vocabulary": [
      [
        "educational gap",
        "khoảng cách giáo dục"
      ],
      [
        "digital infrastructure",
        "cơ sở hạ tầng số"
      ]
    ],
    "topic": "Ôn tập Writing Task 2"
  },
  {
    "id": 99,
    "structureKey": "which-in-turn",
    "structure": "S + V, which in turn + V(s)",
    "explanation": "Vận dụng lại mẫu câu S + V, which in turn + V(s); giữ đúng quan hệ ý nghĩa và chú ý ngữ pháp.",
    "example": "Greater confidence encourages participation, which in turn improves communication.",
    "prompt": "Đào tạo kỹ năng giúp người lao động thích nghi với thay đổi công nghệ, từ đó cải thiện triển vọng nghề nghiệp.",
    "answer": "Skills training helps workers adapt to technological change, which in turn improves their career prospects.",
    "vocabulary": [
      [
        "technological change",
        "thay đổi công nghệ"
      ],
      [
        "career prospects",
        "triển vọng nghề nghiệp"
      ]
    ],
    "topic": "Ôn tập Writing Task 2"
  },
  {
    "id": 100,
    "structureKey": "thereby",
    "structure": "S + V, thereby + V-ing",
    "explanation": "Vận dụng lại mẫu câu S + V, thereby + V-ing; giữ đúng quan hệ ý nghĩa và chú ý ngữ pháp.",
    "example": "The government improved park facilities, thereby attracting more visitors.",
    "prompt": "Bằng cách cải thiện hệ thống giao thông công cộng, thành phố có thể giảm sự phụ thuộc vào xe cá nhân, nhờ đó hạn chế ô nhiễm không khí.",
    "answer": "By improving public transport systems, cities can reduce reliance on private vehicles, thereby limiting air pollution.",
    "vocabulary": [
      [
        "reliance on private vehicles",
        "sự phụ thuộc xe cá nhân"
      ],
      [
        "air pollution",
        "ô nhiễm không khí"
      ]
    ],
    "topic": "Ôn tập Writing Task 2"
  }
];
for(const item of reviewTasks){if(!base.task2.guided.some(q=>q.id===item.id))base.task2.guided.push(item);}
base.task2.title='Writing Task 2 · Luyện dịch cấu trúc câu';
base.task2.source='Luyện diễn đạt lập luận bằng nhiều cấu trúc học thuật';
})();