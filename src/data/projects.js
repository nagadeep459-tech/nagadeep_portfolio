export const projects = [
  {
    id: '01',
    name: 'EEG-Based Music Emotion Recognition',
    shortName: 'EEG Emotion Recognition',
    desc: `Completed during a Research Internship at the Amrita Mind Brain Center (Mar–Oct 2026). Conducted a controlled multi-architecture study of cross-subject music-based emotion recognition using EEG signals from the MUSIN-G dataset (OpenNeuro ds003774). Implemented and benchmarked four models — CNN-BiLSTM, FBCL-Net with supervised contrastive learning, Multimodal EEG-Audio Fusion with Wav2Vec2 and SHAP explainability, and MuSE-GAT, a graph attention network modeling electrode-level functional connectivity (54.8% subject-independent LOSO accuracy). Accepted for presentation at ICogSys 2026.`,
    tags: ['Python', 'PyTorch', 'PyTorch Geometric', 'EEG', 'Graph Attention Networks', 'Wav2Vec2', 'SHAP', 'ICogSys 2026'],
    github: 'https://github.com/nagadeep459-tech/eeg-music-emotion-recognition',
  },
  {
    id: '02',
    name: 'Thermal Vision-Based Multi-Agent Autonomous Search & Rescue',
    shortName: 'Thermal Vision SAR',
    desc: `Built a depth-aware multi-agent autonomous search and rescue system in Webots integrating a pole camera, ground robot (Pioneer 3-DX UGV), and drone (Mavic 2 Pro UAV) with simulated thermal vision. Combines YOLOv8s detection, BoT-SORT tracking, and depth estimation (depth U-Net + ground-plane projection) for real-time person localisation, fuses shared radio observations via Kalman filters, and coordinates agents with MAPPO and rule-based policies — achieving 96.7% mAP50 and 100% mission success across evaluated simulation scenarios, with a Streamlit monitoring dashboard.`,
    tags: ['Python', 'YOLOv8', 'BoT-SORT', 'MAPPO', 'Kalman Filter', 'Depth Estimation', 'Webots', 'Multi-Agent RL'],
    github: 'https://github.com/nagadeep459-tech/thermal-mas-v2',
  },
  {
    id: '03',
    name: 'SafeRepurpose — AI Drug Repurposing & Interaction Safety',
    shortName: 'SafeRepurpose',
    desc: `Built a multimodal AI pipeline for personalized drug repurposing using DrugBank, PrimeKG, and clinical pharmacovigilance data. Combines GraphSAGE over heterogeneous knowledge graphs, Morgan fingerprints, and molecular graph encoders for drug-disease link prediction, alongside an MLP with SMOTE and Focal Loss for DDI severity classification, ADR risk prediction, SHAP explainability, and safety-aware candidate ranking.`,
    tags: ['Python', 'PyTorch Geometric', 'GraphSAGE', 'RDKit', 'SHAP', 'DrugBank', 'PrimeKG', 'Biomedical AI'],
    github: 'https://github.com/nagadeep459-tech/SafeRepurpose',
  },
  {
    id: '04',
    name: 'Pulse ERP — Data-Driven Mill ERP Platform',
    shortName: 'Pulse ERP',
    desc: `Identified operational bottlenecks in a family-owned dal (pulses) processing mill and built a full-stack ERP platform using Next.js 15, TypeScript, Tailwind CSS, FastAPI, SQLAlchemy, and PostgreSQL. Digitizes raw grain procurement, weighbridge logs, moisture shrinkage, batch processing, IoT electricity load and machine runtime tracking, process loss audits, and GST-compliant invoicing, paired with an ML pricing assistant (DecisionTreeRegressor) trained on 1.1M+ historical Agmarknet India records.`,
    tags: ['Next.js', 'TypeScript', 'FastAPI', 'PostgreSQL', 'Scikit-learn', 'Tailwind CSS', 'Full Stack', 'ML'],
    github: 'https://github.com/nagadeep459-tech/Pulse-erp',
  },
  {
    id: '05',
    name: 'LightGNN — Lightweight Graph Neural Networks',
    shortName: 'LightGNN',
    desc: `Implemented and evaluated lightweight graph learning models for node classification and link prediction on citation networks. Compared pre-propagation, global attention, and node-wise attention variants against GCN, SGC, and SIGN baselines across Cora, Citeseer, and PubMed datasets with multi-run evaluation.`,
    tags: ['Python', 'PyTorch', 'PyTorch Geometric', 'GNN', 'Node Classification', 'Link Prediction'],
    github: 'https://github.com/nagadeep459-tech/LightGNN',
  },
  {
    id: '06',
    name: 'AI-Driven Point-of-Care Ultrasound Classification',
    shortName: 'Ultrasound Classification',
    desc: `Built a multi-class lung ultrasound (LUS) classifier capable of distinguishing COVID-19, Pneumonia, and Normal cases using state-of-the-art CNN architectures. The system leverages EfficientNetV2L, DenseNet201, and Xception with advanced augmentation strategies and Grad-CAM explainability for clinical interpretability. Achieved up to 97% classification accuracy evaluated via precision-recall curves and confusion matrices.`,
    tags: ['Python', 'TensorFlow/Keras', 'EfficientNetV2L', 'DenseNet201', 'Xception', 'Grad-CAM', 'Medical Imaging'],
    github: 'https://github.com/nagadeep459-tech/lung-ultrasound-disease-classification',
  },
  {
    id: '07',
    name: 'Big Data Movie Review Sentiment Analysis',
    shortName: 'Sentiment Analysis',
    desc: `Designed and built an end-to-end big data sentiment pipeline using Hadoop HDFS and Apache Spark for large-scale movie review processing. Implemented text preprocessing and feature extraction using TF-IDF and Word2Vec, then trained sentiment classifiers with Spark MLlib. Delivered a REST-based backend and an interactive chatbot frontend for real-time sentiment prediction.`,
    tags: ['Hadoop HDFS', 'Apache Spark', 'MLlib', 'TF-IDF', 'Word2Vec', 'REST API', 'NLP'],
    github: 'https://github.com/nagadeep459-tech/Sentiment_analysis',
  },
  {
    id: '08',
    name: 'Eventora — Event Management Web Platform',
    shortName: 'Eventora',
    desc: `A fully responsive event management web application built with React, Styled-Components, and Framer Motion on the frontend, paired with a Node.js + PostgreSQL backend. Features smooth animated transitions, accessible UI components, and content-rich interactive sections. Emphasis on polished micro-interactions and performance.`,
    tags: ['React.js', 'Styled-Components', 'Framer Motion', 'Node.js', 'PostgreSQL', 'Full Stack'],
    github: 'https://github.com/nagadeep459-tech/Eventora',
  },
  {
    id: '09',
    name: 'Speech Processing — Music Genre Classification',
    shortName: 'Music Genre Classifier',
    desc: `Developed a deep learning pipeline to classify music genres from raw audio using MFCC (Mel-Frequency Cepstral Coefficients) and Chroma features as inputs. Trained and benchmarked both CNN and Transformer-based architectures on real-world music datasets to push classification accuracy and generalisation.`,
    tags: ['Python', 'CNN', 'Transformer', 'MFCC', 'Chroma Features', 'Audio ML'],
    github: 'https://github.com/nagadeep459-tech',
  },
]

export const experience = [
  {
    role: 'Research Intern',
    org: 'Amrita Mind Brain Center',
    period: 'March 2026 – October 2026',
    paperTitle:
      'EEG Feature Representation and Multimodal Fusion Design in Cross-Subject Music-Based Emotion Recognition: A Controlled Comparison of Four ML Architectures',
    highlights: [
      'Conducted cross-subject EEG music emotion recognition research on the MUSIN-G dataset covering signal preprocessing, feature extraction, and subject-independent evaluation.',
      'Implemented and benchmarked CNN-BiLSTM, FBCL-Net, Multimodal EEG-Audio Fusion, and MuSE-GAT using Leave-One-Subject-Out cross-validation.',
      'Co-authored and published the resulting research paper at ICogSys 2026; awarded Internship Completion Certificate signed by Prof. Shyam Diwakar, Ph.D. (Director).',
    ],
  },
]

export const skills = [
  {
    group: 'Languages',
    items: ['Python', 'C++', 'Java', 'JavaScript / TypeScript'],
  },
  {
    group: 'AI / ML & CV',
    items: ['PyTorch / TensorFlow', 'Scikit-learn / YOLOv8', 'NLP, LLMs & RAG', 'NumPy / Pandas / Matplotlib'],
  },
  {
    group: 'Big Data & Core CS',
    items: ['Apache Spark / MLlib', 'Hadoop HDFS', 'DSA, OOP & DBMS', 'PostgreSQL'],
  },
  {
    group: 'Web & Tools',
    items: ['React.js / Next.js', 'FastAPI / Node.js', 'Git / GitHub', 'VS Code / Google Colab'],
  },
]

export const certs = [
  {
    issuer: 'Amrita Mind Brain Center — Mar–Oct 2026',
    name: 'Research Internship Completion Certificate (EEG & Multimodal AI)',
  },
  { issuer: 'NVIDIA DLI — 2025', name: 'Fundamentals of Deep Learning' },
  { issuer: 'AWS — 2025', name: 'Cloud Practitioner Essentials' },
  { issuer: 'DataCamp — 2025', name: 'NoSQL Databases' },
]

export const education = [
  {
    inst: 'Amrita Vishwa Vidyapeetham, Amritapuri',
    degree: 'B.Tech — AI & Data Science · 2023–2027',
    score: 'CGPA: 8.16',
  },
  {
    inst: 'Aakash Institute, Vijayawada',
    degree: 'Higher Secondary Certificate · 2021–2023',
    score: '94.5%',
  },
  {
    inst: 'Tiny Tots High School, Narasaraopet',
    degree: 'Secondary School Certificate · 2021',
    score: '99% — 594/600',
  },
]
