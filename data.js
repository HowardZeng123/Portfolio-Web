/* ==========================================================
   NỘI DUNG PORTFOLIO — chỉ cần sửa file này là đủ.
   Tiêu đề các phần và menu nằm trong index.html.
   ========================================================== */
window.PORTFOLIO = {
  name: "Tăng Thoại Hào",
  shortName: "Thoại Hào",
  hanzi: "數據流",                       // chữ Hán trang trí: "dòng dữ liệu"
  greeting: "Xin chào, tôi là",
  roles: ["Data Engineer", "Backend Developer", "Streaming Pipelines", "Cloud & DevOps"],
  // Ấn triện dưới hero: 4 chữ Hán đọc từ cột phải sang trái, trên xuống dưới
  seals: [
    { han: "數據工程", en: "Data Engineer", vi: "Kỹ sư dữ liệu" },
    { han: "後端開發", en: "Backend Developer", vi: "Phát triển backend" },
    { han: "即時數流", en: "Streaming Pipelines", vi: "Dữ liệu thời gian thực" },
    { han: "雲端運維", en: "Cloud & DevOps", vi: "Hạ tầng đám mây" },
  ],
  intro:
    "Sinh viên Kỹ thuật Phần mềm tại Đại học Kinh tế TP.HCM (UEH), hiện là Data Engineer Trainee tại PMAX. Tôi xây dựng pipeline thu thập, xử lý và lưu trữ dữ liệu với Airflow, Kafka, Spark và ClickHouse.",
  motto: "Dữ liệu chỉ có giá trị khi chính xác, đúng hạn và sử dụng được.",
  lookingFor: "Tôi đang tìm kiếm cơ hội ở vị trí Data Engineer hoặc Backend Developer. Rất mong được trao đổi cùng Anh/Chị.",
  cvUrl: "assets/CV_Tăng_Thoại_Hào.pdf",
  email: "thoaihaotang@gmail.com",
  phone: "0938 154 226",
  location: "TP. Hồ Chí Minh, Việt Nam",
  linkedin: "https://www.linkedin.com/in/t%C4%83ng-tho%E1%BA%A1i-h%C3%A0o-ba2924264/",
  github: "https://github.com/HowardZeng123",

  stats: [
    { value: "3.63", unit: "/4", label: "GPA · UEH" },
    { value: "915", unit: "", label: "TOEIC" },
    { value: "4", unit: "", label: "Dự án kỹ thuật" },
  ],

  about: {
    origin:
      "Tôi theo học ngành Kỹ thuật Phần mềm tại Đại học Kinh tế TP.HCM từ năm 2023 và định hướng phát triển trong lĩnh vực Data Engineering. Tôi quan tâm đến toàn bộ vòng đời của dữ liệu: từ nguồn phát sinh, quá trình thu thập và xử lý, đến khi sẵn sàng phục vụ phân tích. Qua công việc và các dự án, tôi đã xử lý những bài toán thực tế như phân trang API, dữ liệu trùng lặp và bản ghi đến trễ.",
    traits: [
      { icon: "eye", title: "Chất lượng dữ liệu", text: "Viết test cho tap, DAG, crawler và migration để phát hiện lỗi sớm, trước khi ảnh hưởng đến người sử dụng dữ liệu." },
      { icon: "flow", title: "Xử lý thời gian thực", text: "Xây dựng pipeline streaming và CDC với Kafka, Debezium và Spark Structured Streaming." },
      { icon: "box", title: "Triển khai nhất quán", text: "Đóng gói dịch vụ bằng Docker, tự động kiểm tra với GitHub Actions và phân quyền IAM theo nguyên tắc tối thiểu." },
    ],
  },

  skills: [
    { name: "Điều phối pipeline", en: "Orchestration", tags: ["Airflow", "Meltano", "Singer"] },
    { name: "Dữ liệu thời gian thực", en: "Streaming", tags: ["Kafka", "Debezium", "CDC"] },
    { name: "Xử lý dữ liệu", en: "Processing", tags: ["Spark", "PySpark", "Pandas"] },
    { name: "Biến đổi & kiểm định", en: "Transformation", tags: ["dbt", "SQL", "dbt tests"] },
    { name: "Cơ sở dữ liệu", en: "Databases", tags: ["PostgreSQL", "ClickHouse", "MySQL", "MongoDB"] },
    { name: "Phát triển backend", en: "Backend", tags: ["Python", "FastAPI", "Celery", "Redis"] },
    { name: "Thu thập dữ liệu", en: "Data Collection", tags: ["Playwright", "Ads APIs"] },
    { name: "Cloud & container", en: "Cloud / DevOps", tags: ["Docker", "AWS", "GitHub Actions"] },
  ],

  // Kinh nghiệm làm việc (mới nhất ở trên)
  journey: [
    {
      title: "Data Engineer Trainee",
      org: "PMAX",
      type: "Trainee",
      time: "09/2026 — nay",
      current: true,
      summary: "Xây dựng pipeline dữ liệu quảng cáo và crawler phục vụ phân tích tuân thủ.",
      points: [
        "Xây dựng và kiểm thử pipeline thu thập dữ liệu quảng cáo với Airflow, Meltano, Singer và PostgreSQL; phát triển Singer tap và DAG riêng cho Meta/Facebook và TikTok Ads API (phân trang, lọc theo ngày, xử lý response lớn, đồng bộ theo tài khoản).",
        "Tham gia phát triển luồng thu thập dữ liệu web và mạng xã hội bằng Python và Playwright từ TikTok, Facebook, Facebook Ads Library, YouTube và Google.",
        "Tích hợp pipeline với các dịch vụ backend sử dụng FastAPI, Celery, Redis và PostgreSQL.",
        "Đóng gói pipeline và dịch vụ liên quan bằng Docker, Docker Compose; viết test cho tap, DAG, crawler, migration và tích hợp cơ sở dữ liệu.",
        "Tham gia phát triển nền tảng CMS full-stack (Next.js, Payload CMS, TypeScript, PostgreSQL): tích hợp API, migration, caching, cải thiện UI/UX và lưu trữ media với MinIO.",
      ],
      tags: ["Airflow", "Meltano", "Singer", "Playwright", "FastAPI", "Docker", "Next.js"],
    },
    {
      title: "Backend Engineer Intern",
      org: "FOIS ICT PRO",
      type: "Thực tập",
      time: "07/2026 — 09/2026",
      summary: "Phát triển và bảo trì dịch vụ backend.",
      points: [
        "Phát triển và bảo trì tính năng backend bằng FastAPI, bao gồm các thao tác với cơ sở dữ liệu.",
        "Debug dịch vụ backend, phối hợp với đội ngũ phát triển để xử lý lỗi kỹ thuật và lỗi tích hợp.",
        "Đóng gói và vận hành dịch vụ backend bằng Docker.",
      ],
      tags: ["FastAPI", "Python", "SQL", "Docker"],
    },
  ],

  // Dự án — flow: các bước của pipeline, hiển thị thành sơ đồ trên đầu thẻ
  projects: [
    {
      code: "Dự án 01",
      title: "End-to-End Crypto Data Pipeline",
      year: "05/2025",
      duration: "Cá nhân",
      flow: ["WebSocket", "Kafka", "Spark", "ClickHouse"],
      desc: "Pipeline streaming đầu-cuối cho dữ liệu tiền mã hóa theo thời gian thực: WebSocket producer gửi dữ liệu vào cụm Kafka, PySpark xử lý theo batch và Structured Streaming, cảnh báo qua Discord webhook.",
      metrics: [
        { v: "3", l: "Kafka broker" },
        { v: "2", l: "chế độ xử lý Spark" },
        { v: "Discord", l: "kênh cảnh báo" },
      ],
      tags: ["Kafka", "PySpark", "ClickHouse", "PostgreSQL", "Airflow"],
      link: "https://github.com/HowardZeng123/End-to-End-Crypto-Data-Pipeline",
      color: "red",
    },
    {
      code: "Dự án 02",
      title: "Real-Time CDC Data Pipeline",
      year: "08/2025",
      duration: "Cá nhân",
      flow: ["PostgreSQL", "Debezium", "Kafka", "Spark", "ClickHouse"],
      desc: "Ghi nhận thay đổi trong PostgreSQL bằng Debezium, truyền qua Kafka và Spark vào ClickHouse. Điều phối bằng Airflow; sử dụng ReplacingMergeTree để khử trùng lặp và xử lý bản ghi đến trễ.",
      metrics: [
        { v: "CDC", l: "thời gian thực" },
        { v: "Dedup", l: "ReplacingMergeTree" },
        { v: "Late data", l: "có xử lý" },
      ],
      tags: ["Debezium", "Kafka", "Spark", "Airflow", "ClickHouse"],
      link: "https://github.com/HowardZeng123/realtime-cdc-pipeline-docker",
      color: "jade",
    },
    {
      code: "Dự án 03",
      title: "Job Market Data Pipeline",
      year: "11/2025",
      duration: "Cá nhân",
      flow: ["Dữ liệu thô", "Staging", "Mart"],
      desc: "Pipeline phân tích thị trường việc làm bằng dbt: dữ liệu thô được biến đổi qua tầng staging và mart với các model có khả năng tái sử dụng; dbt test chạy tự động trên GitHub Actions.",
      metrics: [
        { v: "2", l: "tầng model" },
        { v: "CI/CD", l: "GitHub Actions" },
        { v: "dbt test", l: "kiểm định tự động" },
      ],
      tags: ["dbt", "SQL", "GitHub Actions"],
      link: "https://github.com/HowardZeng123/job-market-pipeline",
      color: "gold",
    },
    {
      code: "Dự án 04",
      title: "Three-Tier Web Application on AWS",
      year: "05/2026",
      duration: "Cloud",
      flow: ["Presentation", "Application", "Data"],
      desc: "Thiết kế và triển khai kiến trúc ba tầng trên AWS: EC2 trong VPC tùy chỉnh với subnet và Security Group, RDS, S3, IAM theo nguyên tắc quyền tối thiểu; dịch vụ được đóng gói bằng Docker.",
      metrics: [
        { v: "3", l: "tầng kiến trúc" },
        { v: "5", l: "dịch vụ AWS" },
        { v: "IAM", l: "least-privilege" },
      ],
      tags: ["AWS", "EC2", "RDS", "S3", "Docker"],
      link: "https://github.com/vietahnn/cloud",
      color: "jade",
    },
  ],

  // Học vấn & ngoại ngữ
  achievements: [
    { cat: "academic", catLabel: "Học vấn", title: "Cử nhân Kỹ thuật Phần mềm", org: "Đại học Kinh tế TP.HCM (UEH)", year: "2023 — nay", text: "Đang theo học · GPA 3.63/4.0." },
    { cat: "lang", catLabel: "Ngoại ngữ", title: "TOEIC 915", org: "Tiếng Anh", year: "", text: "Đọc tài liệu kỹ thuật, viết tài liệu và trao đổi công việc bằng tiếng Anh." },
    { cat: "lang", catLabel: "Ngoại ngữ", title: "Tiếng Quảng Đông", org: "Cantonese", year: "", text: "Có khả năng giao tiếp." },
  ],
};
