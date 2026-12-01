export const importedTopics = [
  {
    slug: "catching-up",
    name: "Gặp gỡ và hỏi thăm",
    description: "Gặp lại bạn cũ, hỏi thăm gia đình và kể chuyện chuyển nhà.",
    color: "green",
    icon: "book",
  },
  {
    slug: "cafes",
    name: "Quán cà phê và ăn uống",
    description: "Gọi đồ uống, hẹn gặp và hỏi về món trong thực đơn.",
    color: "peach",
    icon: "coffee",
  },
  {
    slug: "making-plans",
    name: "Lên kế hoạch",
    description: "Rủ bạn đi chơi, hẹn giờ khám và sắp xếp việc cá nhân.",
    color: "purple",
    icon: "book",
  },
  {
    slug: "transport-and-travel",
    name: "Đi lại và du lịch",
    description: "Hỏi đường, chọn phương tiện và xác nhận giờ khởi hành.",
    color: "blue",
    icon: "plane",
  },
  {
    slug: "shopping",
    name: "Mua sắm",
    description: "Hỏi giá, chọn quà và nhờ mua đồ.",
    color: "peach",
    icon: "bag",
  },
  {
    slug: "jobs",
    name: "Công việc",
    description: "Hỏi thăm công việc mới và nói về việc đổi nghề.",
    color: "purple",
    icon: "briefcase",
  },
  {
    slug: "phone-calls",
    name: "Gọi điện",
    description: "Nhờ gọi lại, để lại lời nhắn và hỏi về một cuộc hẹn.",
    color: "blue",
    icon: "phone",
  },
  {
    slug: "enquiries",
    name: "Hỏi thông tin",
    description: "Hỏi về thú cưng, người quen và bài thi vấn đáp.",
    color: "green",
    icon: "book",
  },
  {
    slug: "weather",
    name: "Thời tiết",
    description: "Nói về các mùa, nhiệt độ và dự báo tuyết.",
    color: "blue",
    icon: "sun",
  },
  {
    slug: "everyday-problems",
    name: "Tình huống cần xử lý",
    description: "Xử lý sự cố ở khách sạn, khi bị ốm và trong sinh hoạt.",
    color: "peach",
    icon: "book",
  },
  {
    slug: "sharing-news",
    name: "Báo tin",
    description:
      "Nghe cách báo tin về gia đình, sức khỏe và những thay đổi quan trọng.",
    color: "green",
    icon: "book",
  },
];

export const isImportedLesson = (id: string) => id.startsWith("ipa-");
