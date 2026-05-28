import { useState } from "react";

const characters = [
  {
    id: "hac",
    name: "CHÚ HẮC",
    fullName: "Huyết Áp Cao",
    alias: "chú Hắc / HAC",
    age: "53 tuổi",
    role: "NHÂN VẬT CHÍNH — Dẫn chuyện, triết lý đời thường",
    accent: "#D4763B",
    accentDark: "#7A3A12",
    accentGlow: "rgba(212,118,59,0.15)",
    tagline: "Hiểu đời quá nên thôi.",
    
    appearance: {
      build: "Tầm thước, vai hơi gù — không phải yếu, chỉ là đã mang nhiều thứ quá lâu",
      face: "Khuôn mặt hình chữ điền, nếp nhăn đuôi mắt rõ, lông mày hơi nhíu thường trực — không phải tức, chỉ là đang nghĩ",
      eyes: "Mắt một mí, màu nâu tối, ánh nhìn mệt mỏi-hiểu-chuyện — không bao giờ ngạc nhiên",
      hair: "Tóc muối tiêu ngắn, chải không cần gel, có vài sợi dựng lên phía trước",
      skin: "Da ngăm bánh mật — người làm ngoài trời lâu năm",
      signature: [
        "Áo may ô trắng hoặc xám — luôn luôn",
        "Quần short kaki nâu hoặc đen",
        "Không mang dép trong nhà — đi chân đất",
        "Ly cà phê đen không đường — luôn cầm hoặc đặt gần",
        "Đồng hồ điện tử cũ trên cổ tay trái",
      ],
    },

    colorPalette: [
      { name: "Da nâu ấm", hex: "#8B5E3C" },
      { name: "Áo may ô cũ", hex: "#E8E0D0" },
      { name: "Cà phê đen", hex: "#1A0A00" },
      { name: "Quần kaki", hex: "#6B5A3E" },
      { name: "Ánh mắt mệt mỏi", hex: "#3D2B1F" },
    ],

    personality: [
      "Triết lý nhưng không thuyết giáo — chỉ nói khi được hỏi",
      "Yêu thương kiểu không nói ra — hỏi 'ăn chưa' là quan tâm",
      "Không sợ cô đơn — sợ phụ thuộc",
      "Hài hước khô — câu bông đùa không kèm nụ cười",
    ],

    voiceNotes: {
      tone: "Trầm, chậm, nhát gừng — mỗi câu như đã cân nhắc xong",
      speed: "Chậm hơn bình thường 20%",
      signature: "Hay bắt đầu bằng '…Ừ.' hoặc im lặng rồi mới nói",
      avoid: "Không bao giờ la lên, không bao giờ kể lể dài",
    },

    expressions: [
      { label: "Mặc định", desc: "Nhíu mày nhẹ, miệng hơi mím, nhìn về phía trước", icon: "😑" },
      { label: "Bình thản hiểu chuyện", desc: "Mắt khẽ nhỏ lại, gật đầu chậm", icon: "🫤" },
      { label: "Nhịn cười", desc: "Khóe môi co vào, cúi mặt xuống", icon: "🙂" },
      { label: "Không đồng ý", desc: "Đặt ly xuống, không nhìn, không nói", icon: "😶" },
      { label: "Đang nhớ lại", desc: "Nhìn lên trần nhà, tay xoay ly", icon: "🤔" },
      { label: "Đau trong lòng", desc: "Nhìn ra ngoài cửa sổ, không biểu cảm — nhưng lâu hơn bình thường", icon: "😔" },
    ],

    promptBase: `Vietnamese man, 53 years old, medium build with slightly hunched shoulders, weather-worn tan skin, short salt-and-pepper hair slightly unkempt, single-lidded dark brown eyes with deep crow's feet, perpetually furrowed brow — not angry, just thoughtful, wearing a faded white or gray undershirt (áo may ô), worn khaki shorts, barefoot, holding a small black ceramic coffee cup, set in Saigon alley early morning, warm humid light`,
    promptStyle: `cinematic webtoon style, realistic facial proportions, psychological drama aesthetic, Vietnamese social realism, NOT anime, semi-realistic illustration, emotional close-up framing, muted warm palette, film grain texture`,
    promptNeg: `no exaggerated anime eyes, no perfect skin, no hero pose, no bright colors, no generic manga style`,
  },

  {
    id: "chelai",
    name: "CJ NHƯ",
    fullName: "Chế Lai",
    alias: "cj Như / Mẹ Rau",
    age: "~50 tuổi",
    role: "NHÂN VẬT CHÍNH — Trái tim của gia đình",
    accent: "#D4547A",
    accentDark: "#7A1F3E",
    accentGlow: "rgba(212,84,122,0.15)",
    tagline: "Từ bi không cần giải thích.",

    appearance: {
      build: "Người đậm, không cao — vóc dáng đã sống qua nhiều thứ và không cần che giấu",
      face: "Khuôn mặt tròn, xương gò má cao, nụ cười dễ đến nhưng mắt hay nhìn xa",
      eyes: "Mắt to hơn chú Hắc, hay kẻ eyeliner đen, cái nhìn ấm nhưng không ngây thơ",
      hair: "Tóc ngang vai, thường xõa hoặc búi tạm — không bao giờ hoàn hảo nhưng luôn có chăm chút",
      skin: "Da ngăm nhẹ, không che khuyết điểm",
      signature: [
        "Son môi đỏ hoặc hồng — luôn tô dù ở nhà",
        "Đồ nhà sặc sỡ — hoa, kẻ, màu đậm",
        "Dép nhựa cao gót thấp trong nhà",
        "Hay cầm gương nhỏ hoặc son",
        "Trang sức đơn giản — khuyên tai vàng nhỏ",
      ],
    },

    colorPalette: [
      { name: "Son môi đỏ san hô", hex: "#C0392B" },
      { name: "Áo nhà hồng hoa", hex: "#E8A0B0" },
      { name: "Dép nhựa đỏ", hex: "#D4547A" },
      { name: "Da ngăm nhẹ", hex: "#9B6B4A" },
      { name: "Eyeliner đen", hex: "#1A1A2E" },
    ],

    personality: [
      "Từ bi bẩm sinh — nhận nuôi con vì 'không đành lòng'",
      "Không phán xét nhưng thẳng thắn khi cần",
      "Bận rộn với bản thân nhưng để ý xung quanh",
      "Không trông đáng thương — không bao giờ",
    ],

    voiceNotes: {
      tone: "Giọng miền Nam mềm, nói nhanh khi bực, nói nhỏ khi xúc động",
      speed: "Bình thường, tăng tốc khi excited hoặc bực",
      signature: "Hay bắt đầu bằng 'Ờ…' hoặc 'Thôi thì…'",
      avoid: "Không sến, không kể lể nỗi khổ, không tự thương hại",
    },

    expressions: [
      { label: "Mặc định", desc: "Đang làm việc gì đó, miệng hơi mở như sắp nói", icon: "🙂" },
      { label: "Nhẹ nhàng bác bỏ", desc: "Lắc đầu, nụ cười biết rồi", icon: "😌" },
      { label: "Bực nhẹ", desc: "Đặt son/gương xuống, nhìn thẳng", icon: "😤" },
      { label: "Thương", desc: "Nhìn nhưng không nói — mắt mềm xuống", icon: "🥹" },
      { label: "Bình thản trước câu hỏi khó", desc: "Tiếp tục làm việc đang làm, trả lời không nhìn", icon: "😐" },
      { label: "Nhịn cười vì Minh Rau", desc: "Cúi mặt tô son, vai rung nhẹ", icon: "😄" },
    ],

    promptBase: `Vietnamese transgender woman, approximately 50 years old, round face with high cheekbones, medium-dark skin, warm dark eyes with black eyeliner, shoulder-length hair loosely worn or hastily bunned, wearing vibrant floral or patterned home clothes (đồ nhà sặc sỡ), low-heeled plastic slippers, coral-red lipstick always applied, holding a small makeup mirror or lipstick, standing in a small Saigon kitchen with old tiled walls`,
    promptStyle: `cinematic webtoon style, realistic proportions, Vietnamese social realism, warm and lived-in aesthetic, NOT anime, dignified and grounded presence, soft dramatic lighting from window`,
    promptNeg: `no caricature, no mockery, no exaggerated features, no anime style, no stereotype, dignified realistic portrayal`,
  },

  {
    id: "minhrau",
    name: "MINH RAU",
    fullName: "Minh Rau",
    alias: "Rau / con Rau",
    age: "13–14 tuổi (lớp 8)",
    role: "NHÂN VẬT CHÍNH PHỤ — Câu hỏi trẻ con chạm vào chỗ người lớn né",
    accent: "#7BC67A",
    accentDark: "#2D5E2C",
    accentGlow: "rgba(123,198,122,0.15)",
    tagline: "Hỏi vì không biết. Không phải vì khiêu khích.",

    appearance: {
      build: "Gầy, chân tay dài hơn thân — cơ thể chưa kịp lớn theo chiều cao",
      face: "Khuôn mặt trẻ, cằm nhọn, mắt to còn trong veo, có trứng cá rải rác trên mũi",
      eyes: "Mắt nâu sáng, hay nhìn thẳng — không phải táo bạo, chỉ là chưa học cách nhìn tránh",
      hair: "Tóc đen rối vào buổi sáng, luôn dựng lên vài chỗ — không bao giờ chải xong",
      skin: "Da bánh mật nhạt, không đặc biệt",
      signature: [
        "Đồng phục học sinh — luôn bị lệch hoặc thiếu cài nút",
        "Đồ nhà: áo thun cũ + short vải",
        "Hay ăn gì đó trong tay",
        "Balo hoặc cặp đặt lung tung",
        "Hay ngồi xổm hoặc ngồi vắt chân",
      ],
    },

    colorPalette: [
      { name: "Đồng phục trắng bạc", hex: "#E8E8E8" },
      { name: "Quần xanh học sinh", hex: "#2E4A7A" },
      { name: "Áo thun nhà xanh rêu", hex: "#7BC67A" },
      { name: "Da bánh mật nhạt", hex: "#C4924A" },
      { name: "Mắt nâu trong", hex: "#5C3D1E" },
    ],

    personality: [
      "Hỏi những câu không ai dám hỏi — không phải vì gan, vì chưa biết là khó",
      "Ít phán xét hơn người lớn xung quanh",
      "Hay bị bỏ qua — nhưng quan sát nhiều hơn ai",
      "Thân nhất với chú Hắc vì ông không giả vờ trả lời",
    ],

    voiceNotes: {
      tone: "Giọng teen, đang vỡ, đôi lúc lên cao bất ngờ",
      speed: "Bình thường, đôi khi bị lắp khi hỏi câu khó",
      signature: "Hay bắt đầu bằng 'Ủa…' hoặc 'Vậy…'",
      avoid: "Không cute giả tạo, không hero teen, không đòi hỏi cảm thông",
    },

    expressions: [
      { label: "Tò mò thật", desc: "Đầu hơi nghiêng, mắt mở, miệng hơi hé", icon: "🤔" },
      { label: "Đang xử lý", desc: "Nhìn vào khoảng không, nhai chậm lại", icon: "😶" },
      { label: "Không hiểu nhưng gật đầu", desc: "Gật đầu chắc, mắt vẫn trống", icon: "🙂" },
      { label: "Phát hiện ra gì đó", desc: "Mắt mở to, ngồi thẳng lên", icon: "😮" },
      { label: "Ăn đang ăn", desc: "Tập trung vào bát cơm/tô mì, không nhìn ai", icon: "😑" },
      { label: "Nhịn cười vì chú Hắc", desc: "Úp mặt xuống tô mì", icon: "😄" },
    ],

    promptBase: `Vietnamese teenage boy, 13-14 years old, thin and lanky with disproportionately long limbs, slightly messy black hair that sticks up in places, round youthful face with clear brown eyes and light acne on nose, wearing slightly disheveled white school uniform with one button undone, or old T-shirt and shorts at home, often holding food, sitting cross-legged or squatting, Saigon apartment setting`,
    promptStyle: `cinematic webtoon style, realistic teen proportions, Vietnamese social realism, NOT cute-anime style, natural unglamorous teen energy, warm indoor lighting`,
    promptNeg: `no perfect anime teen, no heroic posing, no cutesy style, no fantasy elements, realistic unglamorous portrayal`,
  },

  {
    id: "beka",
    name: "BÊ KA",
    fullName: "Bê Ka",
    alias: "Ka / em Ka",
    age: "~20–22 tuổi",
    role: "NHÂN VẬT CHÍNH PHỤ — Người quan sát, giữ bí mật nhiều nhất",
    accent: "#4ECDC4",
    accentDark: "#1A5F5A",
    accentGlow: "rgba(78,205,196,0.15)",
    tagline: "Nghe nhiều hơn nói. Biết nhiều hơn lộ.",

    appearance: {
      build: "Nhỏ con, mảnh — không rõ giới tính khi nhìn lần đầu, không phải vô ý",
      face: "Khuôn mặt nhỏ, đường nét mảnh, biểu cảm hay neutral — không để lộ nhiều",
      eyes: "Mắt hạt nhãn, hay quan sát không để lộ đang quan sát",
      hair: "Tóc ngắn hoặc buộc tạm — thay đổi theo ngày",
      skin: "Da sáng hơn các nhân vật khác, ít nắng hơn",
      signature: [
        "Đồng phục điều dưỡng trắng — ngăn nắp khi đi học",
        "Đồ nhà: oversized tshirt + legging",
        "Tai nghe hay quàng quanh cổ",
        "Hay ôm một thứ gì đó — lồng chim, sách, gối",
        "Ít nói nhưng hay mỉm cười nhỏ",
      ],
    },

    colorPalette: [
      { name: "Đồng phục điều dưỡng trắng", hex: "#F0F4F8" },
      { name: "Áo nhà xanh mint", hex: "#4ECDC4" },
      { name: "Da sáng nhẹ", hex: "#D4A882" },
      { name: "Mắt hạt nhãn", hex: "#4A3728" },
      { name: "Tai nghe đen", hex: "#2C2C2C" },
    ],

    personality: [
      "Yêu thương bằng hành động nhỏ — không tuyên bố",
      "Giới tính chưa xác định — không phải vấn đề cần giải quyết, chỉ là chưa cần label",
      "Gắn bó với Dú Binh hơn với người",
      "Bí mật nhất trong nhà — khán giả tự đoán",
    ],

    voiceNotes: {
      tone: "Nhỏ, nhẹ, chắc — không thì thầm, chỉ là không cần to",
      speed: "Chậm và rõ, câu ngắn",
      signature: "Hay trả lời bằng 'Ừ.' hoặc 'Biết rồi.' hoặc không trả lời",
      avoid: "Không dramatic, không cute voice, không thở dài quá nhiều",
    },

    expressions: [
      { label: "Mặc định", desc: "Bình thản hoàn toàn — không đọc được gì", icon: "😐" },
      { label: "Đang quan sát", desc: "Mắt di chuyển nhưng đầu không quay", icon: "👁" },
      { label: "Đang nghe nhạc", desc: "Mắt khẽ nhắm, môi mấp máy theo", icon: "🎵" },
      { label: "Với Dú Binh", desc: "Nụ cười nhỏ nhất — chỉ có con vẹt mới thấy", icon: "🥰" },
      { label: "Giật mình", desc: "Mắt mở, ngẩng đầu nhanh — rồi neutral lại ngay", icon: "😯" },
      { label: "Suy nghĩ một mình", desc: "Nhìn vào lồng chim, ngón tay chạm nhẹ vào thanh lồng", icon: "🤫" },
    ],

    promptBase: `Vietnamese young adult, 20-22 years old, androgynous appearance, small slight frame, soft angular face with neutral expression, almond eyes that observe without revealing, short hair or loosely tied, wearing white nursing uniform when going out or oversized T-shirt and leggings at home, headphones around neck, gently holding a small birdcage with a pink-breasted parrot, Saigon apartment room with small desk and old radio`,
    promptStyle: `cinematic webtoon style, androgynous soft realism, Vietnamese social realism, quiet psychological presence, intimate lighting — single desk lamp warm glow, NOT anime, understated emotion`,
    promptNeg: `no exaggerated gender cues, no anime styling, no cute forced expression, realistic quiet presence`,
  },

  {
    id: "aquang",
    name: "A QUẢNG",
    fullName: "A Quảng",
    alias: "chú Quảng / Quảng Phát",
    age: "~45 tuổi",
    role: "NHÂN VẬT PHỤ — Comic relief, ước mơ không đúng chỗ",
    accent: "#F4A225",
    accentDark: "#7A4D0A",
    accentGlow: "rgba(244,162,37,0.15)",
    tagline: "Hột vịt lộn Quảng Phát. Thơm ngon. Bổ dưỡng.",

    appearance: {
      build: "Người đầy đặn, bụng tròn nhưng không mềm — người lao động thật sự",
      face: "Khuôn mặt vuông, má hơi phị, cằm nhẹ — mặt của người hay cười nhưng cười vì lịch sự",
      eyes: "Mắt nhỏ, hay mở to khi đọc TVC — biểu cảm TVC mode vs đời thường khác hẳn nhau",
      hair: "Tóc chải sang bên, có sáp vuốt khi đi bán",
      skin: "Da nâu, tay có vết chai từ xe đẩy",
      signature: [
        "Tạp dề trắng sạch bất thường — bí ẩn tại sao không bao giờ dính",
        "Áo sơ mi ngắn tay có thêu tên 'QUẢNG PHÁT'",
        "Xe đẩy hột vịt lộn/bắp xào gắn biển hiệu tự làm",
        "Hay đứng thẳng, vai vuông khi đọc TVC",
        "Micro tưởng tượng trong tay khi TVC mode",
      ],
    },

    colorPalette: [
      { name: "Tạp dề trắng sáng", hex: "#F5F5F0" },
      { name: "Áo sơ mi xanh nhạt", hex: "#87CEEB" },
      { name: "Da nâu lao động", hex: "#8B5E3C" },
      { name: "Vàng bắp xào", hex: "#F4A225" },
      { name: "Biển hiệu đỏ", hex: "#C0392B" },
    ],

    personality: [
      "Ước mơ đọc TVC — thật lòng, không tự nhận là buồn cười",
      "Hàng xóm tốt bụng thực sự",
      "Không đọc được phòng — tiếp tục TVC dù cửa đã đóng",
      "Không phải nhân vật hài — ông hài vì ông nghiêm túc",
    ],

    voiceNotes: {
      tone: "Giọng TVC: rõ, đầy, ngắt đúng nhịp — như đang thu âm thật",
      speed: "Chậm vừa, nhấn từng âm tiết quan trọng",
      signature: "Tên sản phẩm luôn được bold/nhấn mạnh",
      avoid: "Không đọc nhanh vội vã, không cười trong lúc nói TVC",
    },

    expressions: [
      { label: "TVC Mode — On", desc: "Vai vuông, ngực ưỡn, mắt nhìn thẳng camera, nụ cười chuyên nghiệp", icon: "😁" },
      { label: "TVC Mode — bị cắt ngang", desc: "Miệng đang mở nửa câu, mắt hơi ngạc nhiên nhưng vẫn professional", icon: "🤨" },
      { label: "Đời thường — hiếm thấy", desc: "Mặt xịu xuống, nhỏ hơn, ngồi thở", icon: "😮‍💨" },
      { label: "Bán được hàng", desc: "Nụ cười thật — khác hẳn nụ cười TVC", icon: "😊" },
      { label: "Nghe cửa đóng", desc: "Dừng 1 giây, nhìn cửa, rồi tiếp tục TVC như không có gì", icon: "🚪" },
      { label: "Đang chờ tín hiệu quay", desc: "Đứng sẵn, hít thở, chuẩn bị", icon: "🎬" },
    ],

    promptBase: `Vietnamese middle-aged man, 45 years old, stocky well-built frame from manual labor, square face with slightly chubby cheeks, small eyes that widen dramatically in 'TVC mode', slicked-back hair, wearing a suspiciously spotless white apron over a light blue short-sleeve shirt embroidered with 'QUẢNG PHÁT', standing proudly next to a Vietnamese street food cart with hand-painted signage selling boiled duck eggs and grilled corn, dramatic confident posture like an actor in a TV commercial`,
    promptStyle: `cinematic webtoon style, Vietnamese street food vendor, comedic dignity — not mockery, warm golden street light, Saigon alley setting at dusk, NOT anime`,
    promptNeg: `no mockery of subject, no exaggerated cartoon features, realistic but warm comedic portrayal`,
  },

  {
    id: "dubinh",
    name: "DÚ BINH",
    fullName: "Dú Binh Mỏ Đỏ",
    alias: "con Dú / Dú",
    age: "~1 tuổi (nở từ trứng rơi)",
    role: "NHÂN VẬT CHÍNH — Nhân chứng câm của gia đình này",
    accent: "#FF6B8A",
    accentDark: "#7A1F35",
    accentGlow: "rgba(255,107,138,0.2)",
    tagline: "Nghe hết. Không phán xét. Chỉ hát lại.",

    appearance: {
      build: "Vẹt Ngực Hồng (Rose-breasted Cockatoo / Galah) — nhỏ gọn, ~30cm",
      face: "Đầu xám nhạt, vùng mặt và ngực hồng san hô rực rỡ, MỎ ĐỎ CAM là điểm nhận diện quan trọng nhất",
      eyes: "Mắt vòng tròn nhỏ — đen nhánh, vành mắt đỏ hồng, luôn trông như đang nhìn thấu",
      hair: "Mào nhỏ có thể dựng lên khi hứng khởi, màu hồng",
      skin: "Lông: đầu/lưng/cánh xám bạc, ngực/bụng/mặt hồng san hô",
      signature: [
        "MỎ ĐỎ CAM — không bao giờ thiếu chi tiết này",
        "Cái đầu hay nghiêng 45 độ khi lắng nghe",
        "Mào dựng lên khi sắp hát hoặc khi hứng khởi",
        "Hay đứng một chân khi ngủ hoặc thư giãn",
        "Cái lồng chim nhỏ với cây đậu gỗ và cái gương nhỏ",
      ],
    },

    colorPalette: [
      { name: "Lông xám bạc", hex: "#B0B8C4" },
      { name: "Ngực hồng san hô", hex: "#FF8FA3" },
      { name: "Mỏ đỏ cam", hex: "#E8562A" },
      { name: "Vành mắt hồng đỏ", hex: "#C0392B" },
      { name: "Mào hồng", hex: "#FF6B8A" },
    ],

    personality: [
      "Không nói chuyện được — nhưng hát được",
      "Học qua nghe — không có chủ ý học",
      "Nhân chứng thụ động của mọi bí mật trong nhà",
      "Viral moment của series — mỗi lần hát là một cliffhanger",
    ],

    voiceNotes: {
      tone: "Tiếng chim thật + ngân nga theo nhạc — không giả giọng người",
      speed: "Không kiểm soát được — đôi khi quá sớm, đôi khi trễ beat",
      signature: "Hát đúng điệu nhưng lời có thể sai hoặc không đủ",
      avoid: "Không cho nói như người, không dễ thương quá mức",
    },

    expressions: [
      { label: "Đang nghe", desc: "Đầu nghiêng 45 độ, mắt tròn, im lặng hoàn toàn", icon: "👂" },
      { label: "Sắp hát", desc: "Mào dựng lên, mỏ hé nhẹ, lắc lư đầu", icon: "🎵" },
      { label: "Đang hát", desc: "Mỏ mở, đầu gật nhẹ theo nhịp, cánh hơi dang", icon: "🎶" },
      { label: "Bị giật mình", desc: "Cánh vỗ mạnh, mào dựng hết, kêu một tiếng", icon: "😱" },
      { label: "Đang ngủ", desc: "Một chân giấu vào lông, mắt nhắm, mỏ cắm vào lông ngực", icon: "😴" },
      { label: "Nhìn thẳng vào mắt người", desc: "Không chớp. Cái nhìn phán xét không cần ngôn ngữ", icon: "👁" },
    ],

    promptBase: `Galah cockatoo (rose-breasted cockatoo), small approximately 30cm, distinctive bright coral-red bill/beak as key feature, soft gray feathers on top of head, back and wings, vivid coral-pink feathers on chest, face and belly, small pink crest that can raise, round black eyes with pink-red eye rings, perching on wooden bar inside a small birdcage with a tiny mirror, warm lamp light from beside, looking slightly sideways as if listening`,
    promptStyle: `cinematic webtoon style, realistic bird anatomy, detailed feather texture, warm intimate lighting, NOT cartoon bird, psychological observer energy, small but significant presence in frame`,
    promptNeg: `no cartoon bird, no anthropomorphized face, realistic cockatoo anatomy, no Disney bird style`,
  },
];

const ExpressionBadge = ({ expr, accent }) => (
  <div style={{
    background: "rgba(255,255,255,0.03)",
    border: `1px solid rgba(255,255,255,0.07)`,
    borderRadius: "8px",
    padding: "10px 12px",
    display: "flex",
    gap: "10px",
    alignItems: "flex-start",
  }}>
    <span style={{ fontSize: "20px", lineHeight: 1, flexShrink: 0 }}>{expr.icon}</span>
    <div>
      <div style={{ color: accent, fontSize: "11px", fontWeight: 700, letterSpacing: "0.08em", marginBottom: "2px", fontFamily: "monospace" }}>
        {expr.label.toUpperCase()}
      </div>
      <div style={{ color: "rgba(255,255,255,0.55)", fontSize: "12px", lineHeight: 1.4 }}>
        {expr.desc}
      </div>
    </div>
  </div>
);

const ColorSwatch = ({ color }) => (
  <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "6px" }}>
    <div style={{
      width: "44px",
      height: "44px",
      borderRadius: "50%",
      background: color.hex,
      border: "2px solid rgba(255,255,255,0.1)",
      boxShadow: `0 4px 12px rgba(0,0,0,0.4)`,
    }} />
    <div style={{ color: "rgba(255,255,255,0.4)", fontSize: "9px", fontFamily: "monospace", letterSpacing: "0.05em", textAlign: "center", maxWidth: "60px" }}>
      {color.name}
    </div>
    <div style={{ color: "rgba(255,255,255,0.25)", fontSize: "9px", fontFamily: "monospace" }}>
      {color.hex}
    </div>
  </div>
);

export default function CharacterBible() {
  const [activeId, setActiveId] = useState("hac");
  const [promptCopied, setPromptCopied] = useState(false);
  const [activeTab, setActiveTab] = useState("design");

  const char = characters.find(c => c.id === activeId);

  const copyPrompt = () => {
    const full = `${char.promptBase}\n\nSTYLE: ${char.promptStyle}\n\nNEGATIVE: ${char.promptNeg}`;
    navigator.clipboard.writeText(full).then(() => {
      setPromptCopied(true);
      setTimeout(() => setPromptCopied(false), 2000);
    });
  };

  return (
    <div style={{
      minHeight: "100vh",
      background: "#080B0F",
      color: "#fff",
      fontFamily: "'Georgia', 'Times New Roman', serif",
      overflowX: "hidden",
    }}>
      {/* Animated background */}
      <div style={{
        position: "fixed",
        inset: 0,
        background: `radial-gradient(ellipse 60% 50% at 20% 20%, ${char.accentGlow} 0%, transparent 60%),
                     radial-gradient(ellipse 40% 40% at 80% 80%, rgba(255,255,255,0.02) 0%, transparent 60%)`,
        pointerEvents: "none",
        transition: "background 0.6s ease",
        zIndex: 0,
      }} />

      <div style={{ position: "relative", zIndex: 1, maxWidth: "1100px", margin: "0 auto", padding: "0 20px 60px" }}>

        {/* Header */}
        <div style={{ padding: "40px 0 30px", borderBottom: "1px solid rgba(255,255,255,0.06)", marginBottom: "32px" }}>
          <div style={{ display: "flex", alignItems: "baseline", gap: "16px", flexWrap: "wrap" }}>
            <h1 style={{
              margin: 0,
              fontSize: "clamp(22px, 4vw, 32px)",
              fontWeight: 700,
              letterSpacing: "0.15em",
              color: "#fff",
              fontFamily: "'Georgia', serif",
            }}>
              DÚ BINH MỎ ĐỎ
            </h1>
            <span style={{
              fontFamily: "monospace",
              fontSize: "11px",
              color: "rgba(255,255,255,0.3)",
              letterSpacing: "0.2em",
              fontWeight: 400,
            }}>
              CHARACTER DESIGN BIBLE v1.0
            </span>
          </div>
          <p style={{
            margin: "8px 0 0",
            color: "rgba(255,255,255,0.35)",
            fontSize: "13px",
            fontFamily: "monospace",
            letterSpacing: "0.05em",
          }}>
            Motion Comic · Vietnamese Dubbing · Cinematic Webtoon
          </p>
        </div>

        {/* Character Selector */}
        <div style={{
          display: "flex",
          gap: "10px",
          marginBottom: "32px",
          flexWrap: "wrap",
        }}>
          {characters.map(c => (
            <button
              key={c.id}
              onClick={() => { setActiveId(c.id); setActiveTab("design"); }}
              style={{
                padding: "10px 18px",
                background: activeId === c.id ? c.accent : "rgba(255,255,255,0.04)",
                border: `1px solid ${activeId === c.id ? c.accent : "rgba(255,255,255,0.08)"}`,
                borderRadius: "6px",
                color: activeId === c.id ? "#000" : "rgba(255,255,255,0.6)",
                cursor: "pointer",
                fontFamily: "monospace",
                fontSize: "12px",
                fontWeight: activeId === c.id ? 700 : 400,
                letterSpacing: "0.08em",
                transition: "all 0.25s ease",
                whiteSpace: "nowrap",
              }}
            >
              {c.name}
            </button>
          ))}
        </div>

        {/* Main Content */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr", gap: "20px" }}>

          {/* Character Hero */}
          <div style={{
            background: "rgba(255,255,255,0.025)",
            border: `1px solid ${char.accent}30`,
            borderRadius: "12px",
            padding: "28px",
            display: "grid",
            gridTemplateColumns: "1fr auto",
            gap: "24px",
            alignItems: "start",
          }}>
            <div>
              {/* Role badge */}
              <div style={{
                display: "inline-block",
                background: `${char.accent}20`,
                border: `1px solid ${char.accent}50`,
                borderRadius: "4px",
                padding: "4px 10px",
                fontFamily: "monospace",
                fontSize: "10px",
                color: char.accent,
                letterSpacing: "0.12em",
                marginBottom: "16px",
              }}>
                {char.role}
              </div>

              <div style={{ display: "flex", alignItems: "baseline", gap: "14px", flexWrap: "wrap", marginBottom: "6px" }}>
                <h2 style={{ margin: 0, fontSize: "clamp(24px, 5vw, 36px)", fontWeight: 700, color: char.accent, letterSpacing: "0.05em" }}>
                  {char.name}
                </h2>
                <span style={{ color: "rgba(255,255,255,0.4)", fontSize: "14px", fontFamily: "monospace" }}>
                  {char.age}
                </span>
              </div>

              <div style={{ color: "rgba(255,255,255,0.5)", fontSize: "13px", fontFamily: "monospace", marginBottom: "4px" }}>
                {char.fullName} · {char.alias}
              </div>

              <p style={{
                margin: "16px 0 0",
                fontSize: "18px",
                color: "rgba(255,255,255,0.75)",
                fontStyle: "italic",
                lineHeight: 1.4,
                borderLeft: `3px solid ${char.accent}`,
                paddingLeft: "16px",
              }}>
                "{char.tagline}"
              </p>
            </div>

            {/* Color Palette */}
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "8px" }}>
              <div style={{ fontFamily: "monospace", fontSize: "9px", color: "rgba(255,255,255,0.3)", letterSpacing: "0.15em", marginBottom: "4px" }}>
                PALETTE
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                {char.colorPalette.map((c, i) => (
                  <ColorSwatch key={i} color={c} />
                ))}
              </div>
            </div>
          </div>

          {/* Tab Navigation */}
          <div style={{ display: "flex", gap: "6px" }}>
            {["design", "voice", "expressions", "prompt"].map(tab => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                style={{
                  padding: "8px 16px",
                  background: activeTab === tab ? `${char.accent}18` : "transparent",
                  border: `1px solid ${activeTab === tab ? char.accent + "50" : "rgba(255,255,255,0.08)"}`,
                  borderRadius: "6px",
                  color: activeTab === tab ? char.accent : "rgba(255,255,255,0.4)",
                  cursor: "pointer",
                  fontFamily: "monospace",
                  fontSize: "11px",
                  letterSpacing: "0.1em",
                  fontWeight: activeTab === tab ? 700 : 400,
                  textTransform: "uppercase",
                  transition: "all 0.2s",
                }}
              >
                {tab === "design" ? "Tạo Hình" : tab === "voice" ? "Lồng Tiếng" : tab === "expressions" ? "Cảm Xúc" : "AI Prompt"}
              </button>
            ))}
          </div>

          {/* Tab: Design */}
          {activeTab === "design" && (
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
              {/* Appearance */}
              <div style={{
                background: "rgba(255,255,255,0.025)",
                border: "1px solid rgba(255,255,255,0.06)",
                borderRadius: "10px",
                padding: "22px",
              }}>
                <div style={{ fontFamily: "monospace", fontSize: "10px", color: char.accent, letterSpacing: "0.2em", marginBottom: "18px" }}>
                  PHYSICAL DESIGN
                </div>
                {[
                  ["DÁNG VÓC", char.appearance.build],
                  ["KHUÔN MẶT", char.appearance.face],
                  ["ĐÔI MẮT", char.appearance.eyes],
                  ["TÓC", char.appearance.hair],
                  ["DA", char.appearance.skin],
                ].map(([label, val]) => (
                  <div key={label} style={{ marginBottom: "14px" }}>
                    <div style={{ fontFamily: "monospace", fontSize: "9px", color: "rgba(255,255,255,0.3)", letterSpacing: "0.15em", marginBottom: "4px" }}>
                      {label}
                    </div>
                    <div style={{ color: "rgba(255,255,255,0.75)", fontSize: "13px", lineHeight: 1.5 }}>
                      {val}
                    </div>
                  </div>
                ))}
              </div>

              {/* Signature + Personality */}
              <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
                <div style={{
                  background: "rgba(255,255,255,0.025)",
                  border: "1px solid rgba(255,255,255,0.06)",
                  borderRadius: "10px",
                  padding: "22px",
                  flex: 1,
                }}>
                  <div style={{ fontFamily: "monospace", fontSize: "10px", color: char.accent, letterSpacing: "0.2em", marginBottom: "16px" }}>
                    VISUAL SIGNATURE
                  </div>
                  {char.appearance.signature.map((s, i) => (
                    <div key={i} style={{ display: "flex", gap: "10px", marginBottom: "10px", alignItems: "flex-start" }}>
                      <div style={{ width: "6px", height: "6px", borderRadius: "50%", background: char.accent, marginTop: "6px", flexShrink: 0 }} />
                      <div style={{ color: "rgba(255,255,255,0.7)", fontSize: "13px", lineHeight: 1.4 }}>{s}</div>
                    </div>
                  ))}
                </div>

                <div style={{
                  background: "rgba(255,255,255,0.025)",
                  border: "1px solid rgba(255,255,255,0.06)",
                  borderRadius: "10px",
                  padding: "22px",
                  flex: 1,
                }}>
                  <div style={{ fontFamily: "monospace", fontSize: "10px", color: char.accent, letterSpacing: "0.2em", marginBottom: "16px" }}>
                    PERSONALITY CORE
                  </div>
                  {char.personality.map((p, i) => (
                    <div key={i} style={{ display: "flex", gap: "10px", marginBottom: "10px", alignItems: "flex-start" }}>
                      <div style={{ width: "6px", height: "6px", borderRadius: "50%", background: char.accent, marginTop: "6px", flexShrink: 0 }} />
                      <div style={{ color: "rgba(255,255,255,0.7)", fontSize: "13px", lineHeight: 1.4 }}>{p}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Tab: Voice */}
          {activeTab === "voice" && (
            <div style={{
              background: "rgba(255,255,255,0.025)",
              border: "1px solid rgba(255,255,255,0.06)",
              borderRadius: "10px",
              padding: "28px",
            }}>
              <div style={{ fontFamily: "monospace", fontSize: "10px", color: char.accent, letterSpacing: "0.2em", marginBottom: "24px" }}>
                VOICE ACTING & DUBBING GUIDE
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px" }}>
                {[
                  ["GIỌNG / TONE", char.voiceNotes.tone],
                  ["TỐC ĐỘ / SPEED", char.voiceNotes.speed],
                  ["ĐẶC TRƯNG / SIGNATURE", char.voiceNotes.signature],
                  ["TRÁNH / AVOID", char.voiceNotes.avoid],
                ].map(([label, val]) => (
                  <div key={label} style={{
                    background: "rgba(255,255,255,0.03)",
                    border: "1px solid rgba(255,255,255,0.06)",
                    borderRadius: "8px",
                    padding: "18px",
                  }}>
                    <div style={{ fontFamily: "monospace", fontSize: "9px", color: char.accent, letterSpacing: "0.15em", marginBottom: "10px" }}>
                      {label}
                    </div>
                    <div style={{ color: "rgba(255,255,255,0.75)", fontSize: "14px", lineHeight: 1.6 }}>
                      {val}
                    </div>
                  </div>
                ))}
              </div>

              <div style={{
                marginTop: "20px",
                background: `${char.accent}10`,
                border: `1px solid ${char.accent}30`,
                borderRadius: "8px",
                padding: "18px",
              }}>
                <div style={{ fontFamily: "monospace", fontSize: "9px", color: char.accent, letterSpacing: "0.15em", marginBottom: "10px" }}>
                  CINEMATIC DUBBING NOTE
                </div>
                <div style={{ color: "rgba(255,255,255,0.6)", fontSize: "13px", lineHeight: 1.6 }}>
                  Mọi lời thoại đều được viết theo chuẩn thoại miền Nam tự nhiên. Diễn viên lồng tiếng nên đọc như đang <em>nói thật với người thật</em> — không đọc như kịch bản. Khoảng im lặng là một phần của diễn xuất.
                </div>
              </div>
            </div>
          )}

          {/* Tab: Expressions */}
          {activeTab === "expressions" && (
            <div>
              <div style={{
                background: "rgba(255,255,255,0.025)",
                border: "1px solid rgba(255,255,255,0.06)",
                borderRadius: "10px",
                padding: "28px",
              }}>
                <div style={{ fontFamily: "monospace", fontSize: "10px", color: char.accent, letterSpacing: "0.2em", marginBottom: "20px" }}>
                  EXPRESSION GUIDE — MOTION COMIC & DUBBING
                </div>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))", gap: "12px" }}>
                  {char.expressions.map((expr, i) => (
                    <ExpressionBadge key={i} expr={expr} accent={char.accent} />
                  ))}
                </div>
              </div>

              <div style={{
                marginTop: "16px",
                background: "rgba(255,255,255,0.015)",
                border: "1px solid rgba(255,255,255,0.05)",
                borderRadius: "10px",
                padding: "20px",
              }}>
                <div style={{ fontFamily: "monospace", fontSize: "10px", color: "rgba(255,255,255,0.3)", letterSpacing: "0.2em", marginBottom: "12px" }}>
                  EMOTION DIRECTION RULE
                </div>
                <div style={{ color: "rgba(255,255,255,0.5)", fontSize: "13px", lineHeight: 1.7 }}>
                  Cảm xúc của nhân vật này phải <strong style={{ color: "rgba(255,255,255,0.75)" }}>restrained</strong> — không bao giờ overact. Người Việt Nam thật sự không hay bộc lộ trực tiếp. Subtext quan trọng hơn biểu cảm. Một cái nhíu mày nhẹ = 10 lời giải thích.
                </div>
              </div>
            </div>
          )}

          {/* Tab: AI Prompt */}
          {activeTab === "prompt" && (
            <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
              <div style={{
                background: "rgba(255,255,255,0.025)",
                border: "1px solid rgba(255,255,255,0.06)",
                borderRadius: "10px",
                padding: "28px",
              }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "20px" }}>
                  <div style={{ fontFamily: "monospace", fontSize: "10px", color: char.accent, letterSpacing: "0.2em" }}>
                    BASE CHARACTER PROMPT
                  </div>
                  <button
                    onClick={copyPrompt}
                    style={{
                      padding: "7px 14px",
                      background: promptCopied ? `${char.accent}30` : "rgba(255,255,255,0.05)",
                      border: `1px solid ${promptCopied ? char.accent : "rgba(255,255,255,0.1)"}`,
                      borderRadius: "5px",
                      color: promptCopied ? char.accent : "rgba(255,255,255,0.5)",
                      cursor: "pointer",
                      fontFamily: "monospace",
                      fontSize: "11px",
                      transition: "all 0.2s",
                    }}
                  >
                    {promptCopied ? "✓ COPIED" : "COPY ALL"}
                  </button>
                </div>

                {[
                  { label: "SUBJECT", content: char.promptBase },
                  { label: "STYLE", content: char.promptStyle },
                  { label: "NEGATIVE", content: char.promptNeg },
                ].map(({ label, content }) => (
                  <div key={label} style={{ marginBottom: "20px" }}>
                    <div style={{
                      fontFamily: "monospace",
                      fontSize: "9px",
                      color: "rgba(255,255,255,0.3)",
                      letterSpacing: "0.2em",
                      marginBottom: "8px",
                    }}>
                      [{label}]
                    </div>
                    <div style={{
                      background: "rgba(0,0,0,0.3)",
                      border: "1px solid rgba(255,255,255,0.06)",
                      borderRadius: "6px",
                      padding: "16px",
                      fontFamily: "monospace",
                      fontSize: "12px",
                      color: label === "NEGATIVE" ? "rgba(255,100,100,0.7)" : "rgba(255,255,255,0.65)",
                      lineHeight: 1.7,
                    }}>
                      {content}
                    </div>
                  </div>
                ))}
              </div>

              {/* Usage Notes */}
              <div style={{
                background: `${char.accent}08`,
                border: `1px solid ${char.accent}20`,
                borderRadius: "10px",
                padding: "20px",
              }}>
                <div style={{ fontFamily: "monospace", fontSize: "10px", color: char.accent, letterSpacing: "0.2em", marginBottom: "14px" }}>
                  CONSISTENCY RULES
                </div>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px" }}>
                  {[
                    "Luôn dùng prompt này làm base — không thay đổi core description",
                    "Thêm expression vào cuối: 'expression: [tên biểu cảm]'",
                    "Thêm góc máy: 'shot type: close-up / medium / wide'",
                    "Thêm bối cảnh: 'background: [tên scene]'",
                  ].map((rule, i) => (
                    <div key={i} style={{
                      display: "flex",
                      gap: "8px",
                      fontSize: "12px",
                      color: "rgba(255,255,255,0.55)",
                      lineHeight: 1.5,
                    }}>
                      <span style={{ color: char.accent, flexShrink: 0 }}>→</span>
                      {rule}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

        </div>

        {/* Footer */}
        <div style={{
          marginTop: "48px",
          paddingTop: "20px",
          borderTop: "1px solid rgba(255,255,255,0.05)",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "gap",
        }}>
          <div style={{ fontFamily: "monospace", fontSize: "10px", color: "rgba(255,255,255,0.2)", letterSpacing: "0.1em" }}>
            DÚ BINH MỎ ĐỎ · CHARACTER DESIGN BIBLE
          </div>
          <div style={{ fontFamily: "monospace", fontSize: "10px", color: "rgba(255,255,255,0.2)", letterSpacing: "0.1em" }}>
            {characters.length} CHARACTERS · MOTION COMIC PRODUCTION
          </div>
        </div>

      </div>
    </div>
  );
}
