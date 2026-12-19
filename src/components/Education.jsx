import useReveal from '../useReveal.js'

const CERTS = [
  'Machine Learning Specialization — DeepLearning.AI, Stanford University',
  'Responsive Web Design — freeCodeCamp',
  'Cognizant Artificial Intelligence Job Simulation — Forage',
]

export default function Education() {
  const titleRef = useReveal()
  const ref = useReveal()

  return (
    <section id="education">
      <div className="wrap">
        <div className="sectionlabel">// stage: education</div>
        <h2 className="sectiontitle reveal" ref={titleRef}>Education</h2>
        <div className="job reveal" ref={ref}>
          <div className="job-head">
            <div className="job-role">B.Tech, Computer Science and Engineering</div>
            <div className="job-date">2021 — 2025</div>
          </div>
          <div className="job-org">Dr. Vishwanath Karad MIT World Peace University · Pune · CGPA 9.02</div>
          <p className="job-intro">Certifications</p>
          <ul>
            {CERTS.map((c) => <li key={c}>{c}</li>)}
          </ul>
        </div>
      </div>
    </section>
  )
}
