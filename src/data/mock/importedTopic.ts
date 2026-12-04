export const importedTopics = [
  {
    slug: "catching-up",
    name: "Gặp gỡ và hỏi thăm",
    description: "Gặp lại bạn cũ, hỏi thăm gia đình và kể chuyện chuyển nhà.",
    nameEn: "Catching up",
    descriptionEn:
      "Reconnect with old friends, check in on family and talk about moving.",
    color: "green",
    icon: "book",
  },
  {
    slug: "cafes",
    name: "Quán cà phê và ăn uống",
    description: "Gọi đồ uống, hẹn gặp và hỏi về món trong thực đơn.",
    nameEn: "Cafés and dining",
    descriptionEn: "Order drinks, make plans and ask about the menu.",
    color: "peach",
    icon: "coffee",
  },
  {
    slug: "making-plans",
    name: "Lên kế hoạch",
    description: "Rủ bạn đi chơi, hẹn giờ khám và sắp xếp việc cá nhân.",
    nameEn: "Making plans",
    descriptionEn:
      "Make plans with friends, book appointments and run errands.",
    color: "purple",
    icon: "book",
  },
  {
    slug: "transport-and-travel",
    name: "Đi lại và du lịch",
    description: "Hỏi đường, chọn phương tiện và xác nhận giờ khởi hành.",
    nameEn: "Transport and travel",
    descriptionEn:
      "Ask for directions, choose transport and confirm departure times.",
    color: "blue",
    icon: "plane",
  },
  {
    slug: "shopping",
    name: "Mua sắm",
    description: "Hỏi giá, chọn quà và nhờ mua đồ.",
    nameEn: "Shopping",
    descriptionEn:
      "Ask about prices, choose gifts and ask someone to pick things up.",
    color: "peach",
    icon: "bag",
  },
  {
    slug: "jobs",
    name: "Công việc",
    description: "Hỏi thăm công việc mới và nói về việc đổi nghề.",
    nameEn: "Jobs",
    descriptionEn: "Ask about a new job and talk about changing careers.",
    color: "purple",
    icon: "briefcase",
  },
  {
    slug: "phone-calls",
    name: "Gọi điện",
    description: "Nhờ gọi lại, để lại lời nhắn và hỏi về một cuộc hẹn.",
    nameEn: "Phone calls",
    descriptionEn:
      "Ask for a callback, leave a message and follow up on plans.",
    color: "blue",
    icon: "phone",
  },
  {
    slug: "enquiries",
    name: "Hỏi thông tin",
    description: "Hỏi về thú cưng, người quen và bài thi vấn đáp.",
    nameEn: "Asking questions",
    descriptionEn: "Ask about pets, acquaintances and oral exams.",
    color: "green",
    icon: "book",
  },
  {
    slug: "weather",
    name: "Thời tiết",
    description: "Nói về các mùa, nhiệt độ và dự báo tuyết.",
    nameEn: "Weather",
    descriptionEn:
      "Talk about the seasons, temperatures and the snow forecast.",
    color: "blue",
    icon: "sun",
  },
  {
    slug: "everyday-problems",
    name: "Tình huống cần xử lý",
    description: "Xử lý sự cố ở khách sạn, khi bị ốm và trong sinh hoạt.",
    nameEn: "Everyday problems",
    descriptionEn:
      "Handle hotel issues, minor illnesses and everyday setbacks.",
    color: "peach",
    icon: "book",
  },
  {
    slug: "sharing-news",
    name: "Báo tin",
    description:
      "Nghe cách báo tin về gia đình, sức khỏe và những thay đổi quan trọng.",
    nameEn: "Sharing news",
    descriptionEn:
      "Hear how people share news about family, health and major changes.",
    color: "green",
    icon: "book",
  },
];

export const isImportedLesson = (id: string) => id.startsWith("ipa-");
