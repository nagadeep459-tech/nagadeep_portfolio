export const projects = [
  {
    id: '01',
    name: 'AI-Driven Point-of-Care Ultrasound Classification',
    shortName: 'Ultrasound Classification',
    desc: `Built a multi-class lung ultrasound (LUS) classifier capable of distinguishing COVID-19, Pneumonia, and Normal cases using state-of-the-art CNN architectures. The system leverages EfficientNetV2L, DenseNet201, and Xception with advanced augmentation strategies and Grad-CAM explainability for clinical interpretability. Achieved up to 97% classification accuracy evaluated via precision-recall curves and confusion matrices.`,
    tags: ['Python', 'TensorFlow/Keras', 'EfficientNetV2L', 'DenseNet201', 'Xception', 'Grad-CAM', 'Medical Imaging'],
    github: 'https://github.com/nagadeep459-tech',
  },
  {
    id: '02',
    name: 'Big Data Movie Review Sentiment Analysis',
    shortName: 'Sentiment Analysis',
    desc: `Designed and built an end-to-end big data sentiment pipeline using Hadoop HDFS and Apache Spark for large-scale movie review processing. Implemented text preprocessing and feature extraction using TF-IDF and Word2Vec, then trained sentiment classifiers with Spark MLlib. Delivered a REST-based backend and an interactive chatbot frontend for real-time sentiment prediction.`,
    tags: ['Hadoop HDFS', 'Apache Spark', 'MLlib', 'TF-IDF', 'Word2Vec', 'REST API', 'NLP'],
    github: 'https://github.com/nagadeep459-tech',
  },
  {
    id: '03',
    name: 'Eventora — Event Management Web Platform',
    shortName: 'Eventora',
    desc: `A fully responsive event management web application built with React, Styled-Components, and Framer Motion on the frontend, paired with a Node.js + PostgreSQL backend. Features smooth animated transitions, accessible UI components, and content-rich interactive sections. Emphasis on polished micro-interactions and performance.`,
    tags: ['React.js', 'Styled-Components', 'Framer Motion', 'Node.js', 'PostgreSQL', 'Full Stack'],
    github: 'https://github.com/nagadeep459-tech',
  },
  {
    id: '04',
    name: 'Speech Processing — Music Genre Classification',
    shortName: 'Music Genre Classifier',
    desc: `Developed a deep learning pipeline to classify music genres from raw audio using MFCC (Mel-Frequency Cepstral Coefficients) and Chroma features as inputs. Trained and benchmarked both CNN and Transformer-based architectures on real-world music datasets to push classification accuracy and generalisation.`,
    tags: ['Python', 'CNN', 'Transformer', 'MFCC', 'Chroma Features', 'Audio ML'],
    github: 'https://github.com/nagadeep459-tech',
  },
]

export const skills = [
  {
    group: 'Languages',
    items: ['Python', 'C++', 'Java', 'JavaScript'],
  },
  {
    group: 'AI / ML',
    items: ['TensorFlow / Keras', 'NumPy / Pandas', 'Scikit-learn', 'Spark MLlib'],
  },
  {
    group: 'Big Data',
    items: ['Apache Spark', 'Hadoop HDFS', 'Word2Vec / TF-IDF'],
  },
  {
    group: 'Web & Tools',
    items: ['React.js', 'Node.js / PostgreSQL', 'Git / GitHub', 'MATLAB / VS Code'],
  },
]

export const certs = [
  { issuer: 'NVIDIA DLI — 2025', name: 'Fundamentals of Deep Learning' },
  { issuer: 'AWS — 2025', name: 'Cloud Practitioner Essentials' },
  { issuer: 'DataCamp — 2025', name: 'NoSQL Databases' },
]

export const education = [
  {
    inst: 'Amrita Vishwa Vidyapeetham',
    degree: 'B.Tech — AI & Data Science · 2023–2027',
    score: 'CGPA: 8.11',
  },
  {
    inst: 'Aakash Institute, Vijayawada',
    degree: 'Higher Secondary Certificate · 2021–2023',
    score: '95.6%',
  },
  {
    inst: 'Tiny Tots High School, Narasaraopet',
    degree: 'Secondary School Certificate · 2021',
    score: '99% — 594/600',
  },
]
