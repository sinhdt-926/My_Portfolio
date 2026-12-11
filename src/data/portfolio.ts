export interface ProjectItem {
  id: string;
  title: string;
  emoji: string;
  category: string;
  role: string;
  organization: string;
  period: string;
  status: string;
  shortDesc: string;
  image: string;
  imageFileName: string;
  imageAspectHint: string;
  tech: string[];
  features: string[];
  demoUrl?: string;
  repoUrl?: string;
}

export interface TechItem {
  name: string;
  level?: string;
  color: string;
  shortIcon: string;
}

export interface TechGroup {
  id: string;
  title: string;
  items: TechItem[];
}

export interface StatNote {
  value: string;
  label: string;
  sublabel: string;
  variant: 'yellow' | 'pink';
}

export const PORTFOLIO_DATA = {
  profile: {
    fullName: 'Đặng Trường Sinh',
    shortName: 'Trường Sinh',
    roleTitle: 'Game Developer',
    locationShort: 'TP. Hồ Chí Minh',
    locationFull: 'TP. Hồ Chí Minh, Việt Nam',
    email: 'dangsinh095@gmail.com',
    phoneDisplay: '(+84) 948 427 684',
    phoneHref: 'tel:+84948427684',
    githubDisplay: 'github.com/sinhdt-926',
    githubUrl: 'https://github.com/sinhdt-926',
    avatarImage: '/images/avatar.jpg',
    avatarFileName: 'avatar.jpg',
    polaroidCaption: 'Trường Sinh, 2026 — TP. HCM',
  },

  hero: {
    cutoutRow1: [
      { char: 'G', style: 'ink', rotate: -4 },
      { char: 'A', style: 'paper', rotate: 3 },
      { char: 'M', style: 'red-circle', rotate: -2 },
      { char: 'E', style: 'kraft', rotate: 2.5 },
    ],
    cutoutRow2: [
      { char: 'D', style: 'kraft', rotate: 2 },
      { char: 'E', style: 'ink', rotate: -3 },
      { char: 'V', style: 'paper', rotate: 4 },
    ],
    typingRoles: [
      'Sinh viên Kỹ thuật Phần mềm — UIT',
      'Lập trình viên Game với Godot 4 & GDScript',
      'Xây dựng hệ thống gameplay & trải nghiệm tương tác',
    ],
    bio: 'Sinh viên năm 3 ngành **Kỹ thuật Phần mềm** tại **Trường Đại học Công nghệ Thông tin - ĐHQG-HCM (UIT)**. Hiện tập trung phát triển game với **Godot 4** & **GDScript**, yêu thích việc xây dựng **hệ thống gameplay** mượt mà và trải nghiệm người chơi cuốn hút.',
    techPills: ['Godot 4', 'GDScript', 'Unity', 'C#', 'Git', 'GitHub'],
    stampTop: 'OPEN TO',
    stampMain: 'INTERN',
    stampBottom: '2026',
    scrawl: 'biến ý tưởng thành gameplay thật →',
    todos: [
      { text: 'hoàn thiện map The Witch Fade', done: true },
      { text: 'tinh chỉnh màn chơi Meoow', done: true },
      { text: 'tìm cơ hội thực tập Game Dev', done: false },
    ],
  },

  about: {
    kicker: 'Về mình',
    heading: 'Giới thiệu',
    greetingPrefix: 'Xin chào, mình là ',
    paragraphs: [
      'Mình là sinh viên năm 3 chuyên ngành **Kỹ thuật Phần mềm** tại **Trường Đại học Công nghệ Thông tin · ĐHQG-HCM (UIT)**. Trước khi tập trung vào phát triển game, mình đã có nền tảng kinh nghiệm với **phát triển ứng dụng web** và làm việc nhóm qua nhiều đồ án học thuật.',
      'Hiện tại, mình dành trọn tâm huyết cho **Game Development** — trực tiếp thiết kế và lập trình **hệ thống gameplay**, hành vi kẻ địch, cơ chế tương tác, UI và hiệu ứng hình ảnh trên **Godot 4** & **GDScript**, đồng thời tiếp tục mở rộng nền tảng với **Unity** và **C#**.',
    ],
    stats: [
      {
        value: '8.12/10',
        label: 'GPA tại UIT',
        sublabel: 'Kỹ thuật Phần mềm (2024 – 2028)',
        variant: 'yellow',
      },
      {
        value: '2',
        label: 'Dự án Game',
        sublabel: 'Godot 4, GDScript & gameplay tương tác',
        variant: 'pink',
      },
    ] as StatNote[],
  },

  projects: [
    {
      id: 'the-witch-fade',
      title: 'The Witch Fade',
      category: '2.5D Action RPG · UIT × VNG',
      role: 'Game Developer',
      organization: '**SE116** - Dự án game trong khóa học hợp tác giữa **UIT** và **VNG**',
      period: '09/2026 – Hiện tại',
      status: 'Đang phát triển',
      shortDesc:
        'Dự án game trong khóa học hợp tác giữa **UIT** và **VNG / ZingPlay Game Studios**. Bạn nhập vai vào một pháp sư từng phục vụ cho nhà vua. Tuy nhiên, bạn bị gài bẫy, mất hết sức mạnh. Buộc phải trốn chạy khỏi những kẻ truy đuổi và hành trình lấy lại những gì đã mất',
      image: '/images/the-witch-fade.jpg',
      imageFileName: 'the-witch-fade.jpg',
      imageAspectHint: '16:10 · Ảnh gameplay / bìa The Witch Fade',
      tech: ['Godot 4', 'GDScript', 'Shaders', 'VFX & UI'],
      features: [
        'Phát triển hành vi cho **boss và quái tinh anh**, bao gồm các **đòn tấn công đa giai đoạn** và **hiệu ứng chiến đấu**.',
        'Xây dựng **tiến trình nhiệm vụ (quest progression)**, **tương tác hội thoại với NPC** và **đoạn cắt cảnh (scripted cutscenes)** dẫn dắt cốt truyện.',
        'Triển khai các thành phần **UI tương tác**, **hiệu ứng hình ảnh (VFX)** và **shader** giúp tăng phản hồi gameplay và độ hoàn thiện thị giác.',
        'Thiết kế và lập trình **minigame** cùng các **vật thể tương tác** trong thế giới game.',
      ],
      repoUrl: 'https://github.com/thichcodedao2006/The-Witch-Fade',
    },
    {
      id: 'meoow',
      title: 'Meoow',
      category: '2D Puzzle-Platformer · Cá nhân',
      role: 'Game Developer & Game Designer',
      organization: '**Dự án cá nhân**',
      period: '10/2026 – Hiện tại',
      status: 'Đang phát triển',
      shortDesc:
        'Game **2D Puzzle-Platformer** xoay quanh cơ chế đặt và kích nổ **bom len (yarn bombs)** để phóng nhân vật vượt chướng ngại vật, kết hợp nhiều thành phần màn chơi tương tác với môi trường xung quanh để tìm ra lời giải cho những câu đố.',
      image: '/images/meoow.jpg',
      imageFileName: 'meoow.jpg',
      imageAspectHint: '16:10 · Ảnh gameplay / bìa Meoow',
      tech: ['Godot 4', 'GDScript', 'Tilemap', 'Level Design'],
      features: [
        'Thiết kế và phát triển game **2D puzzle-platformer** xoay quanh việc đặt và kích nổ **bom len (yarn bombs)** để tạo lực đẩy đưa nhân vật vượt chướng ngại vật.',
        'Xây dựng **cơ chế di chuyển cốt lõi**, **vật lý đẩy từ bom** và **hành vi tuần tra / lao tới của kẻ địch** hỗ trợ các tình huống giải đố.',
        'Tạo các thành phần màn chơi tương tác gồm **thùng phá hủy & tự hồi sinh**, **công tắc tường kích hoạt bởi kẻ địch**, **cửa sập hẹn giờ**, **checkpoint** và **chuyển camera theo phòng**.',
        'Thiết kế môi trường bằng **tilemap**, liên tục tinh chỉnh **nhịp độ màn chơi (level pacing)** và **phản hồi hình ảnh** để hoàn thiện bản chơi thử mạch lạc.',
      ],
      repoUrl: 'https://github.com/sinhdt-926/Meoow',
    },
  ] as ProjectItem[],

  techGroups: [
    {
      id: 'gamedev',
      title: 'Phát triển Game',
      items: [
        { name: 'Godot 4', color: '#478CBF', shortIcon: 'G4' },
        { name: 'GDScript', color: '#355570', shortIcon: 'GD' },
        { name: 'Unity', color: '#222222', shortIcon: 'UN' },
        { name: 'C#', color: '#68217A', shortIcon: 'C#' },
      ],
    },
    {
      id: 'tools',
      title: 'Công cụ Phát triển',
      items: [
        { name: 'Git', color: '#F05032', shortIcon: 'GT' },
        { name: 'GitHub', color: '#1b1a17', shortIcon: 'GH' },
      ],
    },
    {
      id: 'additional',
      title: 'Kỹ năng Bổ trợ',
      items: [
        { name: 'Phát triển Ứng dụng Web', color: '#0ea5e9', shortIcon: 'WB' },
      ],
    },
  ] as TechGroup[],
};
