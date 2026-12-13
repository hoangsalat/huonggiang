export interface CareerDomain {
  id: string;
  name: string;
  keywords: string[];
  majors: string;
  universities: string;
  reason: string;
  followUps: string[];
}

export interface StudentProfile {
  subjects: string;
  interests: string;
  skills: string;
  wishes: string;
}

export const CAREER_DOMAINS: CareerDomain[] = [
  {
    id: 'tech',
    name: 'Công nghệ thông tin & Khoa học dữ liệu',
    keywords: [
      'tin học',
      'tin',
      'máy tính',
      'lập trình',
      'code',
      'công nghệ',
      'phần mềm',
      'dữ liệu',
      'toán',
      'logic',
      'thuật toán',
      'game',
      'mạng',
    ],
    majors:
      'Khoa học máy tính, Kỹ thuật phần mềm, An toàn thông tin, Trí tuệ nhân tạo & Khoa học dữ liệu',
    universities:
      'ĐH Bách khoa Hà Nội, ĐH Công nghệ (ĐHQGHN), ĐH Bách khoa TP.HCM, ĐH Công nghệ Thông tin (ĐHQG-HCM), ĐH FPT',
    reason:
      'Bạn có nền tảng tư duy logic và sự yêu thích với công nghệ/máy tính, rất hợp với các ngành giải quyết vấn đề bằng kỹ thuật số.',
    followUps: [
      'Bạn thích hướng lập trình phát triển ứng dụng/web hay thích phân tích dữ liệu và hệ thống hơn?',
      'Bạn dự định xét tuyển theo tổ hợp nào (ví dụ A00, A01 hay D07)?',
    ],
  },
  {
    id: 'engineering',
    name: 'Kỹ thuật – Cơ khí – Tự động hóa',
    keywords: [
      'vật lý',
      'lý',
      'kỹ thuật',
      'cơ khí',
      'điện',
      'điện tử',
      'tự động hóa',
      'robot',
      'xây dựng',
      'ô tô',
      'chế tạo',
      'sửa chữa',
    ],
    majors:
      'Kỹ thuật điều khiển & Tự động hóa, Kỹ thuật điện – điện tử, Kỹ thuật cơ khí, Kỹ thuật ô tô',
    universities:
      'ĐH Bách khoa Hà Nội, ĐH Bách khoa TP.HCM, ĐH Sư phạm Kỹ thuật TP.HCM, ĐH Giao thông Vận tải',
    reason:
      'Thế mạnh ở môn Vật lý và sự hứng thú với máy móc, nguyên lý vận hành là điểm tựa tốt cho nhóm ngành kỹ thuật ứng dụng.',
    followUps: [
      'Bạn thích làm việc thực hành với thiết bị, dây chuyền thực tế hay thiên về thiết kế bản vẽ kỹ thuật?',
      'Mức học phí và khu vực học tập bạn ưu tiên là ở miền Bắc, miền Trung hay miền Nam?',
    ],
  },
  {
    id: 'economics',
    name: 'Kinh tế – Quản trị – Tài chính – Marketing',
    keywords: [
      'kinh tế',
      'kinh doanh',
      'quản trị',
      'tài chính',
      'kế toán',
      'ngân hàng',
      'marketing',
      'thương mại',
      'bán hàng',
      'khởi nghiệp',
      'tiếng anh',
      'anh',
      'giao tiếp',
      'năng động',
    ],
    majors:
      'Quản trị kinh doanh, Marketing, Tài chính – Ngân hàng, Kinh doanh quốc tế, Thương mại điện tử',
    universities:
      'ĐH Ngoại thương, ĐH Kinh tế Quốc dân, ĐH Kinh tế TP.HCM (UEH), ĐH Thương mại, Học viện Tài chính',
    reason:
      'Sự nhanh nhạy trong giao tiếp, ngoại ngữ hoặc tư duy tính toán giúp bạn dễ thích nghi với môi trường thị trường và quản lý.',
    followUps: [
      'Trong kinh doanh, bạn nghiêng về làm việc với con số (tài chính, kế toán) hay làm việc với con người và ý tưởng (marketing, quản trị)?',
      'Khả năng Tiếng Anh hiện tại của bạn ở mức khá/tốt để học các chương trình liên kết hay chuẩn không?',
    ],
  },
  {
    id: 'health',
    name: 'Y – Dược & Chăm sóc sức khỏe',
    keywords: [
      'sinh học',
      'sinh',
      'hóa học',
      'hóa',
      'y',
      'dược',
      'bác sĩ',
      'điều dưỡng',
      'sức khỏe',
      'bệnh viện',
      'chăm sóc',
      'xét nghiệm',
      'răng hàm mặt',
    ],
    majors: 'Y khoa, Dược học, Điều dưỡng, Kỹ thuật xét nghiệm y học, Răng – Hàm – Mặt',
    universities:
      'ĐH Y Hà Nội, ĐH Y Dược TP.HCM, ĐH Y khoa Phạm Ngọc Thạch, ĐH Dược Hà Nội, ĐH Y Dược Cần Thơ',
    reason:
      'Sự cẩn trọng, kiên trì cùng thế mạnh khối B (Toán – Hóa – Sinh) rất phù hợp với lĩnh vực chăm sóc sức khỏe.',
    followUps: [
      'Ngành Y thường học 6 năm và áp lực khá cao, bạn đã sẵn sàng cho lộ trình học dài hạn này chưa?',
      'Ngoài bác sĩ đa khoa, bạn có quan tâm tới ngành Dược hoặc Kỹ thuật y học với thời gian học ngắn hơn không?',
    ],
  },
  {
    id: 'design',
    name: 'Thiết kế – Kiến trúc – Nghệ thuật ứng dụng',
    keywords: [
      'vẽ',
      'thiết kế',
      'đồ họa',
      'mỹ thuật',
      'kiến trúc',
      'nội thất',
      'thời trang',
      'sáng tạo',
      'thẩm mỹ',
      'chụp ảnh',
      'dựng phim',
      'đa phương tiện',
    ],
    majors: 'Thiết kế đồ họa, Truyền thông đa phương tiện, Kiến trúc, Thiết kế nội thất',
    universities:
      'ĐH Kiến trúc Hà Nội, ĐH Kiến trúc TP.HCM, ĐH Mỹ thuật Công nghiệp, Học viện Công nghệ Bưu chính Viễn thông',
    reason:
      'Khả năng cảm nhận thẩm mỹ và niềm yêu thích sáng tạo hình ảnh là lợi thế rõ rệt của nhóm ngành thiết kế.',
    followUps: [
      'Bạn đã từng luyện vẽ tay (khối V, H) chưa hay bạn thích thiết kế trên máy tính (đồ họa, UI/UX, truyền thông)?',
      'Bạn mong muốn học ở trường công lập truyền thống hay các trường thiên về thực hành dự án sáng tạo?',
    ],
  },
  {
    id: 'language_media',
    name: 'Ngôn ngữ – Báo chí – Truyền thông – Quan hệ công chúng',
    keywords: [
      'ngữ văn',
      'văn',
      'viết',
      'viết lách',
      'báo chí',
      'truyền thông',
      'ngôn ngữ',
      'ngoại ngữ',
      'dịch',
      'du lịch',
      'mc',
      'thuyết trình',
      'sự kiện',
    ],
    majors:
      'Ngôn ngữ Anh/Trung/Nhật/Hàn, Báo chí, Truyền thông đa phương tiện, Quan hệ công chúng (PR)',
    universities:
      'Học viện Báo chí và Tuyên truyền, ĐH Khoa học Xã hội & Nhân văn (Hà Nội & TP.HCM), ĐH Hà Nội',
    reason:
      'Khả năng diễn đạt, viết lách và sử dụng ngôn ngữ linh hoạt giúp bạn tỏa sáng trong các ngành kết nối thông tin và văn hóa.',
    followUps: [
      'Bạn thích công việc sáng tạo nội dung/tổ chức sự kiện hay nghiên cứu sâu về biên – phiên dịch ngoại ngữ?',
      'Bạn có ngại môi trường làm việc cường độ nhanh và thường xuyên di chuyển không?',
    ],
  },
  {
    id: 'education_law',
    name: 'Sư phạm – Tâm lý học – Luật – Hành chính',
    keywords: [
      'sư phạm',
      'giáo viên',
      'dạy học',
      'luật',
      'pháp lý',
      'tâm lý',
      'lịch sử',
      'sử',
      'địa lý',
      'địa',
      'gdcd',
      'xã hội',
      'lắng nghe',
      'tranh biện',
    ],
    majors: 'Sư phạm Toán/Văn/Anh/Tin, Tâm lý học, Luật kinh tế, Luật dân sự – hình sự',
    universities:
      'ĐH Sư phạm Hà Nội, ĐH Sư phạm TP.HCM, ĐH Luật Hà Nội, ĐH Luật TP.HCM',
    reason:
      'Tư duy chặt chẽ, sự kiên nhẫn và mong muốn đóng góp giá trị bền vững cho cộng đồng rất hợp với Sư phạm hoặc Luật.',
    followUps: [
      'Bạn thấy mình hợp với vai trò truyền đạt kiến thức (Sư phạm) hay phân tích quy định, bảo vệ quyền lợi (Luật) hơn?',
      'Nếu chọn Sư phạm, bạn dự định dạy bậc THCS/THPT hay giáo dục tiểu học/mầm non?',
    ],
  },
];

export function generateAdvisorResponse(
  rawInput: string,
  profile: StudentProfile,
  askedQuestions: Set<string>,
  isFromForm = false
): string {
  const combinedText = [
    rawInput,
    profile.subjects,
    profile.interests,
    profile.skills,
    profile.wishes,
  ]
    .join(' ')
    .toLowerCase();

  const scored = CAREER_DOMAINS.map((domain) => {
    let score = 0;
    domain.keywords.forEach((kw) => {
      if (combinedText.includes(kw)) {
        score += kw.length > 3 ? 2 : 1;
      }
    });
    return { domain, score };
  })
    .filter((item) => item.score > 0)
    .sort((a, b) => b.score - a.score);

  const notes: string[] = [];
  if (
    combinedText.includes('học phí') ||
    combinedText.includes('vừa phải') ||
    combinedText.includes('công lập') ||
    combinedText.includes('tiết kiệm')
  ) {
    notes.push(
      'Với tiêu chí học phí hợp lý, bạn nên ưu tiên các trường đại học công lập tự chủ mức cơ bản hoặc các ngành được Nhà nước hỗ trợ học phí.'
    );
  }
  if (
    combinedText.includes('tp.hcm') ||
    combinedText.includes('hcm') ||
    combinedText.includes('sài gòn') ||
    combinedText.includes('miền nam')
  ) {
    notes.push(
      'Tại khu vực phía Nam, bạn có thể tham khảo thêm các trường thành viên ĐHQG-HCM hoặc các trường công lập trọng điểm tại TP.HCM.'
    );
  } else if (combinedText.includes('hà nội') || combinedText.includes('miền bắc')) {
    notes.push(
      'Tại khu vực Hà Nội, bạn có nhiều lựa chọn từ khối ĐHQGHN, Bách khoa, Kinh tế Quốc dân đến các học viện chuyên ngành.'
    );
  }
  if (
    combinedText.includes('chưa biết') ||
    combinedText.includes('mông lung') ||
    combinedText.includes('phân vân')
  ) {
    notes.push(
      'Việc chưa chốt được ngay ở lớp 12 là điều rất bình thường; chúng ta sẽ thu hẹp dần từ nhóm ngành rộng rồi mới chọn trường cụ thể.'
    );
  }

  if (scored.length === 0) {
    return [
      'Cảm ơn bạn đã chia sẻ. Hiện tại thông tin vẫn còn khá mở nên mình chưa muốn vội chốt một ngành cụ thể nào kẻo chưa sát với bạn.',
      'Để mình hiểu rõ hơn về bạn, bạn có thể cho mình biết:\n1. Trên lớp, bạn học đỡ vất vả và tự tin nhất ở môn nào (khối Tự nhiên hay Xã hội/Ngoại ngữ)?\n2. Bạn thích công việc làm việc nhiều với máy móc/số liệu hay giao tiếp với con người hơn?',
    ].join('\n\n');
  }

  const topMatches = scored.slice(0, 2);

  let opening = '';
  if (isFromForm) {
    const highlights: string[] = [];
    if (profile.subjects) highlights.push(`môn thế mạnh **${profile.subjects}**`);
    if (profile.interests) highlights.push(`sở thích **${profile.interests}**`);
    if (profile.skills) highlights.push(`kỹ năng **${profile.skills}**`);

    opening =
      highlights.length > 0
        ? `Mình đã xem qua thông tin của bạn. Từ ${highlights.join(', ')}, mình thấy bạn phù hợp với các hướng đi sau:`
        : 'Mình đã nắm được mong muốn ban đầu của bạn. Dựa trên chia sẻ đó, có một số hướng ngành bạn nên cân nhắc:';
  } else {
    opening =
      'Dựa trên những gì bạn vừa chia sẻ thêm, bức tranh định hướng của bạn đã rõ nét hơn một chút:';
  }

  const suggestions = topMatches
    .map((item, idx) => {
      const d = item.domain;
      return `**${idx + 1}. Nhóm ngành ${d.name}**\n- *Lý do phù hợp:* ${d.reason}\n- *Ngành tiêu biểu:* ${d.majors}.\n- *Trường tham khảo:* ${d.universities}.`;
    })
    .join('\n\n');

  const extraNoteText = notes.length > 0 ? notes.join(' ') + '\n\n' : '';

  const candidateQuestions: string[] = [];
  topMatches.forEach((item) => {
    item.domain.followUps.forEach((q) => {
      if (!askedQuestions.has(q) && candidateQuestions.length < 2) {
        candidateQuestions.push(q);
        askedQuestions.add(q);
      }
    });
  });

  if (candidateQuestions.length === 0) {
    candidateQuestions.push(
      'Trong các nhóm ngành gợi ý ở trên, bạn thấy hứng thú với hướng nào hơn và muốn tìm hiểu sâu về điểm chuẩn hay cơ hội việc làm?'
    );
  }

  const closingQuestions = `Để mình tư vấn sát hơn nữa, bạn chia sẻ thêm giúp mình nhé:\n${candidateQuestions
    .map((q) => `- ${q}`)
    .join('\n')}`;

  return `${opening}\n\n${suggestions}\n\n${extraNoteText}${closingQuestions}`;
}
