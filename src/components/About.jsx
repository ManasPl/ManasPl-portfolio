import useReveal from '../useReveal.js'

export default function About() {
  const titleRef = useReveal()

  return (
    <section id="about">
      <div className="wrap">
        <div className="sectionlabel">// stage: about</div>
        <h2 className="sectiontitle reveal" ref={titleRef}>About</h2>

        <p className="about-text">
          I'm a Software Engineer who cares more about a system staying correct under
          load than about it looking clever on a whiteboard. Most of my work sits in
          that unglamorous but critical space — caching layers, data pipelines,
          monitoring — the plumbing that has to hold up when things get busy.
        </p>
        <p className="about-text">
          I spent about 2 years 3 months at Osmos by OnlineSales.ai — starting as a
          Technical Intern and converting to a full-time Software Engineer — on an
          ad-tech platform handling hundreds of millions of requests at P95 latency of
          100–150 ms. I worked on ETL pipelines, a Redshift-to-BigQuery migration,
          budget pacing, Redis tuning and production monitoring.
        </p>
        <p className="about-text">
          I also build side projects where I try to get the hard backend parts right,
          and measure them. I am open to backend and data engineering roles and
          available immediately.
        </p>
        <p className="about-text" style={{ marginBottom: 0 }}>
          Outside of work, I'm usually at the gym, on a trek, or losing badly at
          badminton. I also read a fair bit of history — turns out debugging legacy
          systems and untangling historical events require a similar kind of
          patience.
        </p>
      </div>
    </section>
  )
}
