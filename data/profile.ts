type NavItem = { label: string; href: string; description?: string };

// Page sections follow the order of the CV.
export const navGroups: { label: string; items: NavItem[] }[] = [
  {
    label: "About",
    items: [
      { label: "Personal information", href: "#personal", description: "Location, contact and profile links" },
      { label: "Education", href: "#education", description: "MSE, Universiti Malaya & BCS, IIUM" },
    ],
  },
  {
    label: "Experience",
    items: [
      { label: "Work experience", href: "#experience", description: "Teaching, data science and software roles" },
      { label: "Publications", href: "#publications", description: "Journal articles on AI systems" },
      { label: "Conferences & seminars", href: "#conferences", description: "IEEE conference papers" },
    ],
  },
  {
    label: "Projects",
    items: [{ label: "Projects", href: "#projects", description: "RAG, OCR, full-stack and data projects" }],
  },
  {
    label: "Skills",
    items: [
      { label: "Skills & expertise", href: "#expertise", description: "Research fields, languages, frameworks, tools" },
      { label: "Certifications", href: "#certifications", description: "Awards, DataCamp, Microsoft MTA" },
      { label: "Co-curricular", href: "#cocurricular", description: "Hult Prize, Shopee Code League, GEUA" },
    ],
  },
  {
    label: "Contact",
    items: [
      { label: "Recommendations", href: "#references", description: "Academic referees" },
      { label: "Get in touch", href: "#contact", description: "Email, phone and links" },
    ],
  },
];

export const navItems = navGroups.flatMap((group) => group.items);

export const profile = {
  name: "Syed Mashkur Billah",
  title: "Software Engineering Researcher · AI Systems · RAG · Data Science",
  tagline: "AI Systems & Software Architecture",
  location: "Dhaka, Bangladesh",
  email: "mashkurbillah@gmail.com",
  altEmail: "mashkurbillah@outlook.com",
  phone: "+60182740422",
  phoneDisplay: "+60 18-274 0422 (WhatsApp)",
  altPhone: "+8801347200285",
  altPhoneDisplay: "+880 1347-200285",
  linkedin: "https://www.linkedin.com/in/syed-mashkur-billah-7b22441aa/",
  github: "https://github.com/M4ash",
  scholar: "https://scholar.google.com/citations?hl=en&user=AEvz5A8AAAAJ",
  researchgate: "https://www.researchgate.net/profile/Syed-Mashkur-Syed-Mashkur",
  nationality: "Bangladeshi",
  cv: "/cv/Syed-Mashkur-Billah-CV.pdf",
  photo: "/images/syed-mashkur-billah.png",
  currentRole: "AP Instructor · American Straight A Academy",
  openTo: "Open to PhD & research collaborations",
  summary: [
    "Software engineering researcher and **Universiti Malaya graduate** specialising in **Artificial Intelligence, Retrieval-Augmented Generation (RAG) architectures** and data-driven systems.",
    "My work centres on the **performance, scalability and reliability** of high-stakes AI applications, backed by **published research, IEEE conference presentations** and strong academic results (**CGPA 3.81** at master's level, **3.90** at bachelor's).",
    "I am looking to contribute to **cutting-edge doctoral research** and collaborative projects in **AI systems and software architecture**.",
  ],
  links: [
    { label: "GitHub", href: "https://github.com/M4ash" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/syed-mashkur-billah-7b22441aa/" },
    { label: "Google Scholar", href: "https://scholar.google.com/citations?hl=en&user=AEvz5A8AAAAJ" },
    { label: "Email", href: "mailto:mashkurbillah@gmail.com" },
  ],
};

export const highlights = [
  { value: "3.81", label: "Master's CGPA", detail: "Software Engineering, Universiti Malaya" },
  { value: "3.90", label: "Bachelor's CGPA", detail: "Computer Science, IIUM" },
  { value: "4", label: "Research outputs", detail: "2 journal papers, 2 IEEE conference papers" },
  { value: "5", label: "Roles held", detail: "Teaching, data science and software" },
  { value: "9", label: "Projects", detail: "RAG, OCR, full-stack, big data and ML" },
];

export const education = [
  {
    degree: "Master of Software Engineering (Software Technology)",
    institution: "University of Malaya",
    url: "https://www.um.edu.my/",
    period: "Oct 2023 - Feb 2026",
    location: "Kuala Lumpur, Malaysia",
    result: "CGPA 3.81/4.00 · EQF level 7",
    details: [
      {
        label: "Thesis",
        text: "A Performance and Scalability Comparison of Cloud-Based Retrieval-Augmented Generation Architectures for Textual Chatbots",
      },
      "Thesis research **accepted in the Journal of Intelligent Decision Making and Information Science** (Q1, Scopus indexed, Nexora Academic Press).",
      "Designed, implemented and empirically evaluated **monolithic and microservices** deployments of a RAG chatbot answering questions from domain-based texts.",
      "Found that monolithic systems give **lower latency under light load**, while microservices give **superior scalability, fault tolerance and reliability** under concurrent user stress, making them the recommended choice for production-grade, AI-driven knowledge systems.",
    ],
  },
  {
    degree: "Bachelor of Computer Science",
    institution: "International Islamic University Malaysia",
    url: "https://www.iium.edu.my/",
    period: "Feb 2018 - May 2022",
    location: "Kuala Lumpur, Malaysia",
    result: "CGPA 3.90/4.00 · EQF level 6",
    details: [
      { label: "Thesis", text: "Early Detection on Autistic Children by Using EEG Signals" },
      "Analysed **EEG brain signals** to detect early signs of learning disabilities such as autism and compare emotion levels against a control group.",
      "Used **MFCC for feature extraction** and a **Multilayer Perceptron (MLP)** for classification, with **Russell's model** as the theoretical basis for affective states.",
      "Won the **Bronze Award** at the KICT Final Year Project Online Showcase, Semester 1 2021/2022.",
    ],
  },
];

export const experience = [
  {
    role: "Advanced Placement (AP) Instructor",
    organization: "American Straight A Academy (E-Learning Platform)",
    period: "Nov 2026 - Present",
    location: "Texas, United States",
    details: [
      "Teach **AP-level Computer Science** courses.",
      "Teach **AP Statistics** with a focus on data analytics.",
      "Coach candidates and applicants for admission to **strong-fit colleges and universities in the United States**.",
    ],
  },
  {
    role: "Data Analyst",
    organization: "Asian Lift Bangladesh",
    period: "Oct 2023 - Oct 2024",
    location: "Chittagong, Bangladesh",
    details: [
      "Monitored and analysed data from the company's application through **customer segmentation, visual analytics and key-fault detection**.",
      "Turned insights into decisions that **helped grow sales** and improve product performance and design around user needs.",
      "The company is a specialised elevator and utilities provider covering design, installation and transformation.",
    ],
  },
  {
    role: "Software Developer",
    organization: "CoolRIOTS",
    period: "Jan 2023 - Aug 2023",
    location: "Singapore",
    details: [
      "Developed **front-end systems** using JavaScript, CSS and the **Tadabase** framework.",
      "Used **server-side JavaScript** to implement security, verification and integrity of the software system.",
    ],
  },
  {
    role: "Data Scientist (Intern)",
    organization: "edotco Group (Axiata)",
    period: "Mar 2022 - Sep 2022",
    location: "Kuala Lumpur, Malaysia",
    details: [
      "Developed and maintained a **machine-learning OCR system** in Python using the **Google Vision API and Pytesseract**.",
      "Extracted data from **electricity and fuel bills** supplied by vendors such as Petronas and TNB to track **GHG emissions**.",
      "Analysed tenancy agreements and price books with OCR, storing results in Excel automatically, and built a **prediction system for SOF and RFAI data**.",
    ],
  },
  {
    role: "University Teaching Assistant",
    organization: "International Islamic University Malaysia",
    url: "https://www.iium.edu.my/",
    period: "Sep 2021 - Dec 2021",
    location: "Kuala Lumpur, Malaysia",
    details: [
      "Ran classes and lab sessions, and handled **assessments for the whole semester** for assigned sections.",
      "Conducted lab sessions for **Database Systems and Oracle PL/SQL**.",
      "Covered replacement and extra sessions in the absence of lecturers.",
    ],
  },
];

export const publications = [
  {
    degree: "A Performance and Scalability Comparison of Cloud-Based Retrieval Augmented Generation Architectures for Textual Chatbots",
    institution: "The Journal of Intelligent Decision Making and Information Science",
    url: "https://jidmis.org/index.php/jidmis/article/view/2541",
    period: "2026",
    result: "Accepted",
    details: [
      { label: "Authors", text: "Billah, S. M., Raja Yusof, R. J. B., Zygiaris, S., & Zubair, K. M." },
      "Designs and implements a **cloud-based RAG chatbot** over authoritative Islamic texts, with answers grounded only in trusted, cited sources to guard against hallucination.",
      "Compares a **traditional monolithic** architecture with **microservices**: microservices offer better fault isolation and scalability for RAG workloads, but performance drops sharply when infrastructure resources are the limiting factor.",
      "Emphasises **ethical AI and source transparency** with strict validation layers.",
    ],
  },
  {
    degree: "Early Detection on Autistic Children by Using EEG Signals",
    institution: "International Journal on Perceptive and Cognitive Computing, 8(1), 59-64",
    url: "https://journals.iium.edu.my/kict/index.php/IJPCC/article/view/279",
    period: "2022",
    result: "Published",
    details: [
      { label: "Authors", text: "KM Zubair, Billah, NM Nor" },
      "Used a **19-channel EEG machine** on children aged 4 to 5 to detect autism early through affective computing.",
      "Pipeline: raw EEG collection, noise filtering, **MFCC feature extraction**, **MLP classification** and results; found a **significant difference in emotion** between typical and autistic subjects.",
    ],
  },
];

export type DatedItem = { date: string; text: string };

export const conferences: DatedItem[] = [
  {
    date: "24 - 25 Sep 2026 · Indonesia",
    text: "**A Trustworthy Artificial Intelligence Decision Framework for Cross Organizational Digital Ecosystems.** A five-layer conceptual framework that formally separates the **learning plane** (training, tuning, evaluation) from the **control plane** (deployment authorisation, policy, risk thresholds, escalation), evaluated on a four-party telehealth scenario. [IEEE Xplore](https://ieeexplore.ieee.org/document/11749258)",
  },
  {
    date: "25 - 26 Nov 2025 · Malaysia",
    text: "**Exploring the Role of RAG in Cloud-Based Monolithic Chatbots: A Systematic Review.** A PRISMA-based review of 17 peer-reviewed studies (2015-2025) from Scopus and Web of Science, proposing a **three-layer reference framework** and a decision flow for choosing between cloud-only, hybrid and on-premises monolithic deployments. [IEEE Xplore](https://ieeexplore.ieee.org/document/11399064)",
  },
];

export type Project = {
  name: string;
  description: string;
  points: string[];
  stack: string[];
  href?: string;
  hrefLabel?: string;
};

export const projects: Project[] = [
  {
    name: "Quranic DataHub (industry collaboration)",
    description:
      "Master's industry project sponsored by SmartCore Digital Sdn. Bhd.: a digital interface for exploring and studying the Quran, including a trustworthy RAG chatbot.",
    points: [
      "Built both back end and front end of the application.",
      "Implemented the RAG-powered LLM that answers questions with citations from authentic scholarly books only; it later informed the thesis findings.",
      "Services: Surah Navigator, Juz/Division Navigator, Media Navigator and an LLM powered by the Waqfeya Library.",
    ],
    stack: ["FastAPI", "Python", "JavaScript", "Vector database", "RAG"],
    href: "https://quranichub.fsktm.um.edu.my",
    hrefLabel: "Visit live site",
  },
  {
    name: "RAG-based LLM for Religious Textual Guidance",
    description:
      "A trustworthy-AI RAG system that searches a curated corpus of Islamic jurisprudence and history books and answers in English, with every answer linked to the source book, author and paragraph.",
    points: [
      "Open-source LLM stack with DeepSeek for generation and Ollama for embeddings.",
      "Qdrant for vector search, LangChain for orchestration, FastAPI backend and Gradio chat UI.",
    ],
    stack: ["DeepSeek", "Ollama", "Qdrant", "LangChain", "FastAPI", "Gradio", "Hugging Face"],
    href: "https://github.com/M4ash/RAG-LLM-based-Islamic-textual-guidance-powered-by-huggingface.git",
  },
  {
    name: "Optical Character Recognition (OCR) System",
    description:
      "A Python system that recognises characters and extracts useful data from non-searchable documents such as PDFs and scanned images, built during my internship at edotco.",
    points: ["Combines the PyTesseract engine, Google Vision API and OpenCV.", "Implemented end to end in Python."],
    stack: ["Python", "PyTesseract", "Google Vision API", "OpenCV"],
    href: "https://github.com/M4ash/OCR-system-using-Python",
  },
  {
    name: "Next.js Full-Stack Food Ordering Application",
    description:
      "A modern decoupled food-ordering platform with secure JWT authentication, customer order routing and an admin dashboard, prepared for a full-stack developer application.",
    points: [
      "Resolved OS-level driver conflicts between SQLAlchemy and a hosted Neon PostgreSQL database through asynchronous database management.",
      "Architected Role-Based Access Control with custom FastAPI dependencies to protect admin routes.",
      "Configured strict CORS middleware for secure communication between the Next.js frontend and the Python backend.",
    ],
    stack: ["Next.js", "FastAPI", "SQLAlchemy", "Neon PostgreSQL", "JWT", "RBAC"],
    href: "https://github.com/M4ash/nextandfastapi",
  },
  {
    name: "E-commerce Sales Prediction",
    description:
      "A sales prediction system built on large historical sales data from a Pakistani e-commerce website, with visualisations to help the company track upcoming sales and decide better.",
    points: ["Handled big sales datasets using Spark.", "Visual analysis with Plotly and Seaborn."],
    stack: ["Spark", "Plotly", "Seaborn", "Python"],
    href: "https://github.com/M4ash/flipkart-sales-bigdata",
  },
  {
    name: "Early Detection of Learning Disability in Kids Using EEG",
    description:
      "My final year project: detecting early signs of learning disabilities such as autism from EEG signals. It won the Bronze Award at the KICT FYP Showcase and led to a journal publication.",
    points: ["MFCC for feature extraction and MLP for classification.", "Russell's model for the theoretical and empirical view of affective disorders."],
    stack: ["EEG", "MFCC", "MLP", "Affective computing"],
    href: "https://github.com/M4ash/Research-Paper-on-Early-Detection-on-Children-Autism",
  },
  {
    name: "Spam Detection Using Natural Language Processing",
    description:
      "A research project that builds a spam filter able to classify incoming SMS or email as spam or ham with maximum accuracy on a large dataset.",
    points: ["Random Forest and XGBoost models implemented in R."],
    stack: ["R", "Random Forest", "XGBoost", "NLP"],
    href: "https://github.com/M4ash/Spam-Filter-Using-ML----R-language",
  },
  {
    name: "Yummy Food Ordering App",
    description:
      "A Django web application for a restaurant chain with multiple branches, built as a course project at Universiti Malaya.",
    points: ["PostgreSQL with the Psycopg driver.", "Served with Gunicorn and deployed on Heroku."],
    stack: ["Python 3", "Django", "PostgreSQL", "Gunicorn", "Heroku"],
    href: "https://github.com/mmafrar/yummy",
  },
  {
    name: "Cats Pharmacy System",
    description:
      "A specialised pharmacy application for cats, intended to help both pharmacy staff and sick cats get proper medication supply.",
    points: ["Designed entirely in JavaFX with no specialised packages.", "A hands-on object-oriented Java project using classes and methods."],
    stack: ["Java", "JavaFX", "OOP"],
    href: "https://github.com/M4ash/Cats-Pharmacy-System-java",
  },
];

export const certifications: DatedItem[] = [
  {
    date: "04 Jun 2026",
    text: "**DataCamp: Data Analyst (Full Career Track).** Statement of Accomplishment co-created with Microsoft, focused on Power BI and preparing learners for the PL-300 Microsoft Data Analyst certification. Project based. [Statement](https://www.datacamp.com/completed/statement-of-accomplishment/track/bfde921db32589b489edb48bf48aa3a231365ab7)",
  },
  {
    date: "14 May 2026",
    text: "**Universiti Malaya: Certificate of Appreciation, Lecturer.** Recognises a guest lecture to master's students, \"Designing Intelligent Chatbots with LLMs\", linking RAG architecture with user-centred design. [Certificate](https://drive.google.com/file/d/1343ftG-hZ2SoIJKLtfPmCYaOnQ5LBe78/view?usp=sharing)",
  },
  {
    date: "21 Apr 2026",
    text: "**DataCamp: Associate AI Engineer for Developers (Full Career Track).** A structured track on designing, implementing and optimising AI-powered applications for production. Online. [Statement](https://www.datacamp.com/completed/statement-of-accomplishment/track/4a3aee4036db25b9b7413a4b5a7f87eabd7c2520)",
  },
  {
    date: "01 Jul 2023",
    text: "**Udemy: Microsoft MTA 98-361 Software Development Fundamentals.** 82 lectures (7.5 hours) covering programming, data structures and application development. Online. [Certificate](https://drive.google.com/file/d/1btzRJx1M6EyOnXKtIsfyK3JeKKPLF8lb/view?usp=sharing)",
  },
  {
    date: "07 Feb 2022",
    text: "**International Islamic University Malaysia: Certificate of Excellence, Bronze Award.** Won with Zubair KM at the KICT Final Year Project Online Showcase (Semester 1 2021/2022) for \"Early Detection of Emotion for Autistic Children by using Neurophysiological Signals\", supervised by Dr. Norzaliza Md Nor. [Certificate](https://github.com/M4ash/Research-Paper-on-Early-Detection-on-Children-Autism)",
  },
];

export const cocurricular: DatedItem[] = [
  {
    date: "Jun 2024",
    text: "**Global Educational University Alliance (GEUA).** Participated in the GEUA programme.",
  },
  {
    date: "Jun - Aug 2020",
    text: "**Shopee Code League 2020.** Participated and competed in the annual coding competition held by Shopee Malaysia. [Certificate](https://drive.google.com/file/d/1D15ZngY9hHeRkd_DRo2G835buE3uXxen/view?usp=sharing)",
  },
  {
    date: "Jan - Jun 2019",
    text: "**Hult Prize Malaysia.** Competed in the Hult Prize event hosted by IIUM. [Certificate](https://drive.google.com/file/d/1fwnSAZ842ukdLe1h3SMFU0rXha8EnUq6/view?usp=sharing)",
  },
];

export const skillGroups = [
  {
    label: "Research fields",
    skills: [
      "Large Language Models",
      "Retrieval-Augmented Generation",
      "Artificial Intelligence & ML",
      "Deep learning",
      "Human-Centered AI",
      "Human-computer interaction",
      "Optical character recognition",
    ],
  },
  {
    label: "Programming languages",
    skills: ["Python", "C / C++ / C#", "Java", "SQL", "JavaScript ES6+", "R"],
  },
  {
    label: "Frameworks & libraries",
    skills: [
      "React (Redux, Hooks, Context, Router, Thunk)",
      "Next.js",
      "jQuery",
      "FastAPI",
      "Django",
      "TensorFlow",
      "Keras",
      "OpenCV",
      "Streamlit",
    ],
  },
  {
    label: "Data processing & visualisation",
    skills: ["Pandas", "NumPy", "Matplotlib", "Seaborn", "Plotly", "Power BI", "Tableau (advanced)", "Spark"],
  },
  {
    label: "LLM application stack",
    skills: ["LangChain", "Qdrant", "Ollama", "DeepSeek", "Hugging Face", "Gradio"],
  },
  {
    label: "Tools",
    skills: ["Git / GitHub", "GitLab", "Docker", "Jupyter Notebook", "Visual Studio", "VS Code", "Microsoft Office"],
  },
];

export const references = [
  {
    name: "Dr. Raja Jamilah Binti Raja Yusof",
    title: "Supervisor · Associate Professor",
    organization: "Department of Software Engineering, Universiti Malaya, Malaysia",
    email: "rjry@um.edu.my",
    link: "https://umexpert.um.edu.my/rjry",
    linkLabel: "umexpert.um.edu.my/rjry",
  },
  {
    name: "Dr. Syed Mabruk Billah",
    title: "Associate Professor",
    organization: "Department of Accounting & Finance, Prince Mohammad Bin Fahd University, KSA",
    email: "sbillah@pmu.edu.sa",
    link: "https://faculty.pmu.edu.sa/PMUFaculties/Details/sbillah",
    linkLabel: "faculty.pmu.edu.sa",
  },
];
