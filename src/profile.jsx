import { Mark } from './navigation.jsx'

export function InfoPanel({ content: { name, profile, education } }) {
  return (
    <div className="lf3-profile vs-info vs-info-complete">
      <section data-lf-row="Profile" aria-label="Profile">
        <div className="vs-info-label">
          <Mark active />
          <span>01 / Profile</span>
        </div>
        <div>
          <h3>{name}</h3>
          <div className="vs-info-profile">
            {profile.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>
      </section>
      <section data-lf-row="Education" aria-label="Education">
        <div className="vs-info-label">
          <Mark />
          <span>02 / Education</span>
        </div>
        <div className="vs-info-records">
          {education.map(({ title, detail, date }) => (
            <div key={title} className="vs-info-record">
              <div>
                <h5>{title}</h5>
                <p>{detail}</p>
              </div>
              <time>{date}</time>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
