import type { InfographicData } from "./types";

export const INFOGRAPHIC_DATA: InfographicData = {
  title: "Cuộc kháng chiến chống Mỹ, cứu nước",
  dateRange: "1954 – 1975",
  context: {
    worldContext: [
      "Chiến tranh lạnh diễn ra gay gắt, hai phe Xô – Mỹ đối đầu căng thẳng.",
      "Liên Xô trở thành chỗ dựa vững chắc của phe xã hội chủ nghĩa (XHCN).",
    ],
    northRole:
      "Tiến lên xây dựng CNXH, chi viện sức người, sức của cho miền Nam. Là hậu phương lớn.",
    southRole:
      "Mỹ dựng nên chính quyền tay sai Ngô Đình Diệm. Âm mưu biến miền Nam Việt Nam thành thuộc địa kiểu mới và căn cứ quân sự của Mỹ nhằm ngăn chặn sự phát triển của CNXH. Là tiền tuyến lớn.",
    sharedMission: "Giải phóng miền Nam, thống nhất đất nước.",
  },
  phases: [
    {
      id: "phase-1954-1960",
      title: "Giai đoạn 1954 – 1960",
      dateRange: "1954 – 1960",
      startYear: 1954,
      endYear: 1960,
      northActivities: [
        {
          description: "Khôi phục kinh tế, hàn gắn vết thương chiến tranh.",
          region: "north",
        },
        { description: "Cải cách ruộng đất.", region: "north" },
        { description: "Tiến lên xây dựng CNXH.", region: "north" },
        { description: "Là hậu phương lớn cho miền Nam.", region: "north" },
      ],
      southActivities: [
        {
          description: "Mỹ – Diệm thực hiện chiến tranh đơn phương.",
          region: "south",
        },
        {
          description: "Nhân dân miền Nam đấu tranh chính trị hòa bình.",
          region: "south",
        },
        {
          description:
            "Tháng 1/1959: Hội nghị Trung ương Đảng cho phép sử dụng bạo lực cách mạng ở miền Nam.",
          region: "south",
        },
        { description: "Bùng nổ phong trào Đồng khởi.", region: "south" },
      ],
      keyEvents: [
        {
          id: "dong-khoi",
          name: "Phong trào Đồng Khởi",
          year: 1960,
          description:
            "Phong trào nổi dậy của nhân dân miền Nam, bùng nổ mạnh mẽ sau khi Hội nghị Trung ương Đảng cho phép sử dụng bạo lực cách mạng.",
          significance:
            "Làm lung lay tận gốc chính quyền Ngô Đình Diệm. Giáng đòn nặng nề vào chính sách thực dân mới của Mỹ. Chuyển phong trào cách mạng miền Nam từ thế giữ gìn lực lượng sang thế tiến công.",
          isTurningPoint: true,
          turningPointLabel: "Bước ngoặt quan trọng đầu tiên",
          illustrationKey: "DongKhoi",
        },
      ],
      usStrategy: {
        name: "Chiến tranh đơn phương",
        englishName: "One-sided War",
        description:
          "Mỹ – Diệm thực hiện chiến tranh đơn phương chống lại nhân dân miền Nam.",
        method: "Đàn áp phong trào cách mạng miền Nam bằng bộ máy chính quyền tay sai.",
        defeatDescription:
          "Phong trào Đồng Khởi làm lung lay tận gốc chính quyền Ngô Đình Diệm.",
      },
    },
    {
      id: "phase-1960-1965",
      title: "Giai đoạn 1960 – 1965",
      dateRange: "1960 – 1965",
      startYear: 1960,
      endYear: 1965,
      northActivities: [
        {
          description: "Thực hiện kế hoạch 5 năm xây dựng CNXH.",
          region: "north",
        },
        {
          description: "Tiếp tục là hậu phương lớn chi viện cho miền Nam.",
          region: "north",
        },
      ],
      southActivities: [
        {
          description: "Chống chiến lược Chiến tranh đặc biệt của Mỹ.",
          region: "south",
        },
        {
          description:
            "Phong trào Phật giáo năm 1963 – nguyên nhân trực tiếp làm sụp đổ chính quyền Ngô Đình Diệm.",
          region: "south",
        },
        {
          description:
            'Phong trào chống và phá ấp chiến lược: "một tấc không đi, một li không rời".',
          region: "south",
        },
      ],
      keyEvents: [
        {
          id: "dai-hoi-iii",
          name: "Đại hội III của Đảng (9/1960)",
          year: 1960,
          description:
            "Xác định nhiệm vụ: Miền Bắc giữ vai trò quyết định nhất, miền Nam giữ vai trò trực tiếp.",
          significance:
            "Định hướng chiến lược cho cả hai miền trong cuộc kháng chiến.",
          isTurningPoint: false,
          turningPointLabel: null,
          illustrationKey: "",
        },
        {
          id: "ap-bac",
          name: "Trận Ấp Bắc",
          year: 1963,
          description:
            "Chiến thắng quân sự quan trọng của quân giải phóng miền Nam.",
          significance:
            "Chứng minh khả năng đánh bại chiến lược Chiến tranh đặc biệt.",
          isTurningPoint: false,
          turningPointLabel: null,
          illustrationKey: "ApBac",
        },
        {
          id: "binh-gia",
          name: "Trận Bình Giã",
          year: 1964,
          description:
            "Chiến thắng quyết định trong giai đoạn chống Chiến tranh đặc biệt.",
          significance: "Phá sản về cơ bản chiến lược Chiến tranh đặc biệt.",
          isTurningPoint: false,
          turningPointLabel: null,
          illustrationKey: "",
        },
        {
          id: "an-lao-ba-gia-dong-xoai",
          name: "An Lão, Ba Gia, Đồng Xoài",
          year: 1965,
          description:
            "Chuỗi chiến thắng quân sự liên tiếp của quân giải phóng.",
          significance:
            "Làm phá sản hoàn toàn chiến lược Chiến tranh đặc biệt.",
          isTurningPoint: false,
          turningPointLabel: null,
          illustrationKey: "",
        },
      ],
      usStrategy: {
        name: "Chiến tranh đặc biệt",
        englishName: "Special War",
        description:
          "Hình thức xâm lược thực dân kiểu mới của Mỹ. Dùng quân đội Sài Gòn là chủ yếu, có cố vấn và viện trợ Mỹ.",
        method: '"Dùng người Việt đánh người Việt".',
        defeatDescription:
          "Ấp Bắc chứng minh khả năng đánh bại. Bình Giã phá sản về cơ bản. An Lão, Ba Gia, Đồng Xoài phá sản hoàn toàn.",
      },
    },
    {
      id: "phase-1965-1968",
      title: "Giai đoạn 1965 – 1968",
      dateRange: "1965 – 1968",
      startYear: 1965,
      endYear: 1968,
      northActivities: [
        {
          description:
            "Chiến đấu chống chiến tranh phá hoại lần thứ nhất của Mỹ.",
          region: "north",
        },
        {
          description:
            'Tiếp tục thực hiện tốt vai trò của hậu phương lớn, duy trì hoạt động sản xuất và chi viện cho tiền tuyến lớn miền Nam với tinh thần "Thóc không thiếu một cân, quân không thiếu một người".',
          region: "north",
        },
      ],
      southActivities: [
        {
          description: "Chống chiến lược Chiến tranh cục bộ.",
          region: "south",
        },
        {
          description:
            'Quân dân miền Nam quyết chiến đánh bại Mỹ qua các hành quân "tìm diệt" và "bình định".',
          region: "south",
        },
      ],
      keyEvents: [
        {
          id: "van-tuong",
          name: "Trận Vạn Tường",
          year: 1965,
          description:
            "Trận đánh lớn đầu tiên giữa quân giải phóng và quân viễn chinh Mỹ.",
          significance:
            'Chứng minh ta có khả năng đánh bại "Chiến tranh cục bộ".',
          isTurningPoint: false,
          turningPointLabel: null,
          illustrationKey: "",
        },
        {
          id: "mua-kho",
          name: "Hai mùa khô 1965–1966 và 1966–1967",
          year: 1966,
          description:
            "Đánh bại hai cuộc phản công chiến lược mùa khô của Mỹ.",
          significance:
            'Làm phá sản "Chiến tranh cục bộ" về cơ bản.',
          isTurningPoint: false,
          turningPointLabel: null,
          illustrationKey: "",
        },
        {
          id: "mau-than-1968",
          name: "Tổng tiến công và nổi dậy Tết Mậu Thân 1968",
          year: 1968,
          description:
            "Cuộc tổng tiến công và nổi dậy đồng loạt trên toàn miền Nam vào dịp Tết Mậu Thân.",
          significance:
            'Làm phá sản hoàn toàn "Chiến tranh cục bộ". Buộc Mỹ phải "phi Mỹ hóa" chiến tranh, thừa nhận thất bại, chấp nhận đàm phán tại Paris, chấm dứt ném bom phá hoại miền Bắc.',
          isTurningPoint: true,
          turningPointLabel: "Bước ngoặt thứ hai",
          illustrationKey: "TetOffensive",
        },
      ],
      usStrategy: {
        name: "Chiến tranh cục bộ",
        englishName: "Local War",
        description:
          "Hình thức xâm lược thực dân kiểu mới của Mỹ. Được tiến hành bằng quân Mỹ, quân đồng minh và quân đội Sài Gòn.",
        method: 'Hành quân "tìm diệt" và "bình định" vùng thánh Việt Cộng.',
        defeatDescription:
          "Vạn Tường chứng minh khả năng đánh bại. Hai mùa khô phá sản về cơ bản. Mậu Thân 1968 phá sản hoàn toàn.",
      },
    },
    {
      id: "phase-1969-1973",
      title: "Giai đoạn 1969 – 1973",
      dateRange: "1969 – 1973",
      startYear: 1969,
      endYear: 1973,
      northActivities: [
        {
          description: "Chiến đấu chống chiến tranh phá hoại lần thứ hai của Mỹ.",
          region: "north",
        },
        {
          description:
            'Chiến thắng "Điện Biên Phủ trên không" năm 1972, buộc Mỹ ký Hiệp định Paris.',
          region: "north",
        },
      ],
      southActivities: [
        {
          description: "Chống chiến lược Việt Nam hóa chiến tranh.",
          region: "south",
        },
        {
          description:
            "Thành lập Chính phủ Cách mạng lâm thời Cộng hòa miền Nam Việt Nam (1969).",
          region: "south",
        },
        {
          description: "Hoạt động ngoại giao tại Hội nghị Paris.",
          region: "south",
        },
        {
          description:
            "Chiến thắng Đường 9 – Nam Lào và đập tan cuộc hành quân xâm lược Campuchia.",
          region: "south",
        },
      ],
      keyEvents: [
        {
          id: "duong-9-nam-lao",
          name: "Chiến thắng Đường 9 – Nam Lào",
          year: 1971,
          description:
            "Đập tan cuộc hành quân của địch sang Lào và Campuchia.",
          significance:
            "Chứng minh sức mạnh phối hợp chiến đấu của ba nước Đông Dương.",
          isTurningPoint: false,
          turningPointLabel: null,
          illustrationKey: "",
        },
        {
          id: "tien-cong-1972",
          name: "Cuộc tiến công chiến lược năm 1972",
          year: 1972,
          description:
            "Cuộc tiến công chiến lược quy mô lớn trên toàn miền Nam.",
          significance:
            'Làm phá sản hoàn toàn "Việt Nam hóa chiến tranh".',
          isTurningPoint: false,
          turningPointLabel: null,
          illustrationKey: "",
        },
        {
          id: "dien-bien-phu-tren-khong",
          name: '"Điện Biên Phủ trên không" 1972',
          year: 1972,
          description:
            "Chiến thắng trận ném bom chiến lược bằng B-52 của Mỹ vào Hà Nội và Hải Phòng.",
          significance:
            "Buộc Mỹ ký Hiệp định Paris, chấm dứt chiến tranh, lập lại hòa bình ở Việt Nam.",
          isTurningPoint: false,
          turningPointLabel: null,
          illustrationKey: "DienBienPhuSky",
        },
      ],
      usStrategy: {
        name: "Việt Nam hóa chiến tranh",
        englishName: "Vietnamization",
        description:
          "Hình thức xâm lược thực dân kiểu mới của Mỹ. Tiến hành bằng quân đội Sài Gòn là chủ yếu, có sự hỗ trợ hỏa lực, không quân, hậu cần của Mỹ.",
        method: "Mở rộng chiến tranh ra toàn Đông Dương.",
        defeatDescription:
          "Cuộc tiến công chiến lược 1972 phá sản hoàn toàn. Điện Biên Phủ trên không buộc Mỹ ký Hiệp định Paris.",
      },
    },
    {
      id: "phase-1973-1975",
      title: "Giai đoạn 1973 – 1975",
      dateRange: "1973 – 1975",
      startYear: 1973,
      endYear: 1975,
      northActivities: [
        {
          description: "Khắc phục hậu quả chiến tranh.",
          region: "north",
        },
        {
          description: "Khôi phục và phát triển kinh tế – xã hội.",
          region: "north",
        },
      ],
      southActivities: [
        {
          description:
            'Mỹ rút quân nhưng giữ lại hơn 2 vạn "cố vấn" quân sự, tiếp tục viện trợ cho chính quyền Sài Gòn.',
          region: "south",
        },
        {
          description:
            "Chính quyền Sài Gòn ngang nhiên phá hoại Hiệp định Paris.",
          region: "south",
        },
        {
          description:
            "Tháng 3/1975: Mở cuộc Tổng tiến công và nổi dậy Xuân 1975.",
          region: "south",
        },
      ],
      keyEvents: [
        {
          id: "tay-nguyen",
          name: "Chiến dịch Tây Nguyên",
          year: 1975,
          description:
            "Chiến dịch mở màn Tổng tiến công Xuân 1975 (10/3 – 24/3).",
          significance: "Mở đầu cuộc tổng tiến công giải phóng miền Nam.",
          isTurningPoint: false,
          turningPointLabel: null,
          illustrationKey: "SpringOffensive",
        },
        {
          id: "hue-da-nang",
          name: "Chiến dịch Huế – Đà Nẵng",
          year: 1975,
          description:
            "Chiến dịch thứ hai trong Tổng tiến công Xuân 1975 (26/3 – 29/3).",
          significance: "Giải phóng toàn bộ miền Trung.",
          isTurningPoint: false,
          turningPointLabel: null,
          illustrationKey: "",
        },
        {
          id: "giai-phong-sai-gon",
          name: "Chiến dịch Hồ Chí Minh – Giải phóng Sài Gòn",
          year: 1975,
          description:
            "Chiến dịch cuối cùng, giải phóng Sài Gòn - Gia Định ngày 30/4/1975.",
          significance:
            "Giải phóng hoàn toàn miền Nam, thống nhất đất nước.",
          isTurningPoint: false,
          turningPointLabel: null,
          illustrationKey: "SpringOffensive",
        },
      ],
      usStrategy: null,
    },
  ],
  conclusion: {
    subjectiveCauses: [
      "Sự lãnh đạo với đường lối đúng đắn, sáng tạo của Đảng Lao động Việt Nam, đứng đầu là Chủ tịch Hồ Chí Minh.",
      "Truyền thống yêu nước, đoàn kết của nhân dân Việt Nam ở cả hai miền Nam, Bắc.",
      "Vai trò của hậu phương miền Bắc, đáp ứng kịp thời các yêu cầu của cuộc chiến đấu ở hai miền.",
    ],
    objectiveCauses: [
      "Tinh thần đoàn kết, sự phối hợp chiến đấu, giúp đỡ lẫn nhau của ba nước Đông Dương.",
      "Sự ủng hộ, giúp đỡ to lớn của các lực lượng tiến bộ, hoà bình, dân chủ và các nước xã hội chủ nghĩa, đặc biệt là Trung Quốc, Liên Xô.",
    ],
    domesticSignificance: [
      "Kết thúc 21 năm chiến đấu chống Mỹ, 30 năm chiến tranh giải phóng dân tộc và bảo vệ Tổ quốc từ sau Cách mạng tháng Tám năm 1945.",
      "Chấm dứt hoàn toàn ách thống trị của chủ nghĩa thực dân - đế quốc ở Việt Nam, trên cơ sở đó hoàn thành cuộc cách mạng dân tộc dân chủ nhân dân, thống nhất đất nước.",
      "Mở ra kỉ nguyên mới của Việt Nam: kỉ nguyên đất nước độc lập, thống nhất, đi lên chủ nghĩa xã hội.",
    ],
    internationalSignificance: [
      "Tác động mạnh mẽ đến tình hình nước Mỹ và thế giới.",
      "Cổ vũ to lớn đối với phong trào cách mạng thế giới nửa sau thế kỉ XX, đặc biệt là phong trào giải phóng dân tộc.",
    ],
  },
};
