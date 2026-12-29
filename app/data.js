// All site content lives here — edit this file to update the portfolio.

export const profile = {
  name: "Ahnaf Amer",
  role: "Undergraduate researcher · Computer Science and Engineering",
  org: "Ahsanullah University of Science and Technology, Dhaka",
  bio: "I apply deep learning to problems close to home: smarter irrigation for rice farming in Bangladesh, and language technology for Bangla, a widely spoken but low-resource language. I am interested in models that hold up on noisy, real-world data.",
  email: "ahnafamer15@gmail.com",
  phone: "+880 1340-266925",
  github: "https://github.com/Ahnaf152020",
  linkedin: "https://www.linkedin.com/in/ahnaf-amer-085211244/",
  location: "Dhaka, Bangladesh",
};

export const stats = [
  ["3.91", "CGPA / 4.00"],
  ["2", "ICCIT 2026 papers"],
  ["7×", "merit scholarships"],
  ["1st", "DesignVerse hackathon"],
];

export const news = [
  ["Dec 2026", "Two papers at ICCIT 2026, Cox's Bazar: rice growth-stage and irrigation prediction, and topic-generalized Bangla emotion detection."],
  ["Sep 2026", "Took part in Research Expo 2.0 at UAP with a research proposal poster on the DHARA irrigation project."],
  ["Fall 2025", "Received an AUST CSE merit scholarship for the 7th time."],
  ["Jul 2025", "Won 1st position at the DesignVerse CSS Hackathon, Hackathon Valley."],
  ["2024", "Ranked 332nd of 2,489 teams at the ICPC Dhaka Regional Online Preliminary."],
];

export const themes = [
  { icon: "plant", title: "AI and IoT for agriculture", text: "Rice growth-stage recognition from field images and sensor-driven irrigation scheduling." },
  { icon: "lang", title: "Low-resource NLP", text: "Emotion detection in noisy and code-mixed Bangla, and models that generalise beyond random splits." },
  { icon: "shield", title: "Trustworthy ML", text: "Explainable and uncertainty-aware models, applied to IoT intrusion detection and mental-health screening." },
];

export const thesis = {
  meta: "Undergraduate thesis · Department of CSE, AUST",
  title: "DHARA: IoT and Image Processing–Based Irrigation Scheduling for Water Savings Quantification Across Rice Growth Stages",
  supervisor: "Prof. Dr. Md. Shamim Akhter",
  supervisorTitle: "Professor, Department of CSE, AUST",
  supervisorUrl: "https://www.aust.edu/cse/faculty_member/prof_dr_md_shamim_akhter",
  summary: "A field study on BRRI rice across the Boro and Aman seasons that combines low-cost sensors, field photographs, and weather and satellite data to decide when a paddy needs water.",
  points: [
    "Growth-stage identification from field images with a CNN (MobileNet), checked against BBCH-style stages",
    "Irrigation water requirement from ESP32 sensor hardware, Open-Meteo weather and satellite data",
    "Schedules validated against measured standing-water depth in the fields to quantify water savings",
  ],
};

const ICCIT = "29th International Conference on Computer and Information Technology (ICCIT), Cox's Bazar, Bangladesh, 2026";
export const publications = [
  ["ICCIT 2026", "IoT and Image Processing-Based System for Growth Stage Identification and Irrigation Water Requirement Prediction for BRRI Rice", ICCIT],
  ["ICCIT 2026", "Beyond Random Splits: Learning Topic-Generalized Representations for Fine-Grained Emotion Detection in Noisy Bangla Text", ICCIT],
];

export const manuscripts = [
  ["Under review", "Student depression screening with machine learning on PHQ-9 survey data", "iConCISE 2027"],
  ["Resubmitting", "BECOMO-Net: Bangla–English code-mixed emotion detection", "Transactions on Machine Learning Research (TMLR)"],
  ["In prep.", "XU-IoT: Uncertainty-Aware and Explainable Intrusion Detection for Imbalanced IoT Traffic", "IEEE MIAC 2027"],
];

// [kind, title, description, tech (| separated), link]
export const projects = [
  ["Research", "XU-IoT: explainable intrusion detection", "Uncertainty-aware detection for heavily imbalanced IoT traffic, with SHAP explanations and LLM-written reports.", "PySpark|Deep learning|SHAP|LLM", ""],
  ["Research", "BECOMO-Net: code-mixed emotion detection", "Emotion classification for Banglish text, with a new hand-annotated YouTube comment test set.", "PyTorch|Transformers|NLP", ""],
  ["Web", "AustRC-Website", "The AUST Robotics Club's first full-stack web application, built under my lead as team director.", "Full stack|Team project", "https://github.com/webdevaustrc-2025/AustRC-Website"],
  ["Live site", "AUST Robotics Club website", "The club's public website, built with the web team.", "Web development", "https://www.austrc.com/home"],
  ["Live site", "AUST Rover Challenge 2.0 website", "Event website for the AUST Rover Challenge 2.0.", "Web development", "https://arc.austrc.com/"],
  ["Web", "Book Heaven", "Library management web application.", "MongoDB|Express|React|Node", "https://github.com/Ahnaf152020/Book_Heaven"],
  ["Mobile", "Pharma Connect", "Cross-platform mobile app with a Firebase backend.", "Flutter|Firebase", "https://github.com/Ahnaf152020/PharmaConnect"],
  ["Web", "TourBuddy", "Web app for browsing and hiring tour guides.", "Laravel|MySQL", "https://github.com/Ahnaf152020/TourBuddy"],
  ["Game", "Gluttonous-Foodie", "Retro arcade game inspired by Pac-Man.", "C++|iGraphics", "https://github.com/Ahnaf152020/gluttonous-foodie"],
  ["Web", "To-do List Manager", "Task manager web app for adding, tracking and finishing to-dos.", "JavaScript|HTML|CSS", "https://github.com/Ahnaf152020/to-do_task_Manager_WebApp"],
  ["Web", "Turbo Food", "Employee canteen management web application.", "ASP.NET Core MVC", ""],
];

export const kindColor = { Research: "#7c3aed", Web: "#2563eb", "Live site": "#0d9488", Mobile: "#16a34a", Game: "#ea580c" };

export const leadership = [
  ["Joint Secretary", "Spring 2025", "AUST Robotics Club"],
  ["Director, Website & App Development Team", "Fall 2024", "AUST Robotics Club · Led the club's first full-stack web application and supervised later full-stack projects"],
  ["Assistant Director, Website", "Spring 2024", "Built the Robotics Club and AUST Rover Challenge 2.0 websites with the web team"],
  ["Sub-Executive, Research & Development", "Fall 2023", "AUST Robotics Club"],
  ["Junior Sub-Executive, Research & Development", "Fall 2022", "AUST Robotics Club"],
];

export const education = [
  ["B.Sc. in Computer Science and Engineering", "2022 – 2026", "Ahsanullah University of Science and Technology · CGPA 3.91 / 4.00 · 7 merit scholarships"],
  ["Higher Secondary Certificate, Science", "2019 – 2021", "Engineering University School and College · GPA 5.00 / 5.00"],
  ["Secondary School Certificate, Science", "2017 – 2019", "Engineering University School and College · GPA 5.00 / 5.00"],
];

export const awards = [
  ["Hackathons and awards", ["1st position, DesignVerse CSS Hackathon, Hackathon Valley (2025)", "Champion among 20 teams, SCPC 1.0 programming contest", "1st runner-up, MIST Innovation Club video editing course", "3rd prize, Zenith General Knowledge Quiz"]],
  ["Competitive programming", ["332nd of 2,489 teams, ICPC Dhaka Regional Online Preliminary 2024", "926th of 2,100 teams, ICPC Dhaka Regional Online Preliminary 2023", "9th of 48 teams, Cefalo AUST CSE Programming Contest 2023", "Participant: IUT Agentic AI Hackathon 2026, SRBD Code Contest 2023, DRMC Tech Carnival 2024"]],
  ["Academic", ["Merit scholarships (50% and 100%) from AUST CSE, 7 times, Fall 2022 – Fall 2025", "Best Reader 2017 and two more prizes, British Council Dhaka reading competitions", "Participant, Research Expo 2.0, UAP Research Club (2026)"]],
];

export const skills = [
  ["Languages", "Python, C, C++, Java, C#, Dart, JavaScript, SQL"],
  ["ML, DL and NLP", "PyTorch, TensorFlow, Hugging Face Transformers, Scikit-learn, PySpark, NumPy, Pandas, Matplotlib, Seaborn"],
  ["Web and mobile", "React.js, Node.js, Express.js, Laravel, ASP.NET Core MVC, Flutter, HTML, CSS, WordPress"],
  ["Databases", "MongoDB, MySQL, Firebase"],
  ["Tools and hardware", "Git, GitHub, LaTeX, Kaggle, Google Colab, ESP32, Arduino, Proteus, Cisco Packet Tracer"],
  ["Design", "Figma, Adobe Premiere Pro, After Effects, Animate"],
];

// Hero highlight bullets: [badge text, line]
export const highlights = [
  ["AUST", "Undergraduate thesis DHARA, on IoT and image-based rice irrigation, supervised by Prof. Dr. Md. Shamim Akhter"],
  ["ICCIT", "Two papers at ICCIT 2026 on rice growth-stage prediction and Bangla emotion detection"],
  ["ARC", "Joint Secretary (Spring 2025) and Director of Website & App Development (Fall 2024), AUST Robotics Club"],
  ["CSE", "Merit scholarship from AUST CSE seven times, Fall 2022 – Fall 2025"],
];

export const heroStats = [
  ["3.91", "CGPA out of 4.00"],
  ["5", "papers and manuscripts"],
  ["11", "projects built"],
];

export const orgBadge = {
  Leadership: { text: "ARC", color: "#0d9488" },
  Education: { text: "AUST", color: "#1e40af" },
};
