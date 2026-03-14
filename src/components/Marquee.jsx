import './Marquee.css'

const items = [
  'TensorFlow', 'Apache Spark', 'Deep Learning', 'Computer Vision',
  'Hadoop HDFS', 'React.js', 'Python', 'Medical Imaging',
  'NLP & MLlib', 'AWS Cloud',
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
