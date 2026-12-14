import './Marquee.css'

const items = [
  'PyTorch', 'YOLOv8', 'Multi-Agent RL', 'Deep Learning',
  'Computer Vision', 'Next.js & FastAPI', 'Apache Spark', 'Python',
  'Graph Neural Networks', 'NLP & LLMs', 'PostgreSQL', 'AWS Cloud',
]

export default function Marquee() {
  // Duplicate items for seamless loop
  const all = [...items, ...items]

  return (
    <div className="marquee-wrap">
      <div className="marquee-track">
        {all.map((item, i) => (
          <span className="marquee-item" key={i}>
            {item} <span className="marquee-dot">◆</span>
          </span>
        ))}
      </div>
    </div>
  )
}
