const RESUME_URL = `${import.meta.env.BASE_URL}Manas_Pal_Resume.pdf`

export default function Nav() {
  return (
    <nav>
      <div className="wrap">
        <a className="logo" href="#top" aria-label="Manas Pal — back to top">
          <img src={`${import.meta.env.BASE_URL}favicon.svg`} alt="" width="26" height="26" />
          <span className="logo-text">manas<span>.pal</span></span>
        </a>
        <div className="navlinks">
          <a href="#about">About</a>
          <a href="#experience">Experience</a>
          <a href="#projects">Projects</a>
          <a href="#skills">Skills</a>
          <a href="#education">Education</a>
          <a href="#contact">Contact</a>
          <a className="nav-resume" href={RESUME_URL} target="_blank" rel="noopener noreferrer">Resume ↓</a>
        </div>
      </div>
    </nav>
  )
}
