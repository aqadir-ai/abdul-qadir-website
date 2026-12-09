import { Gallery } from "@/components/Gallery";
import { StatsBar } from "@/components/StatsBar";
import { Typewriter } from "@/components/Typewriter";

const interests = [
  "Interpretable & Human-Centered Machine Learning",
  "Probabilistic & Statistical Modelling",
  "Data-Efficient Learning",
  "Spatio-Temporal Behavioural Modelling",
  "Computer Vision & Multi-Object Tracking",
  "Decision-Support Systems",
];

const jobs = [
  {
    role: "Marie Skłodowska-Curie PhD Fellow & Researcher",
    date: "Aug 2022 – Sep 2026",
    company: "IRTA (Centre de La Ràpita) & Universitat Rovira i Virgili, Spain",
    bullets: [
      "PhD in Computer Science and Mathematics Security. Thesis defended 21 September 2026, Sobresaliente Cum Laude, awarded unanimously.",
      "Marie Skłodowska-Curie Actions (MSCA) COFUND Martí i Franquès Fellow (GA No. 945413), within EU Horizon 2020 NewTechAqua (GA 862658).",
      "Developed statistical, probabilistic, and deep learning models (PyTorch, YOLOv8, DeepSORT, OpenCV) for multi-object tracking and spatio-temporal behavioural modelling.",
      "Trained data-efficient predictive models on finite experimental datasets and validated real-time inference in live production facilities at IRTA La Ràpita.",
      "Completed a 3-month visiting research secondment at the Institute of Marine Biology, Biotechnology and Aquaculture (HCMR), Crete, Greece.",
      "Authored EU Horizon 2020 technical deliverables, milestone reports, and peer-reviewed manuscripts in a multidisciplinary European consortium.",
    ],
  },
  {
    role: "Instructor & Workshop Facilitator — Artificial Intelligence & Robotics",
    date: "2025",
    company: "Zeytinburnu Gençlik Merkezi, Istanbul, Turkey",
    bullets: [
      "Designed and delivered four technical workshops on applied machine learning, computer vision, and robotics for engineering students.",
      "Led practical Python laboratory sessions covering neural network training, object detection, and sensor data integration.",
      "Mentored student project teams through model optimisation and end-to-end software–hardware integration.",
    ],
  },
  {
    role: "Senior Software & Mobile Engineer",
    date: "2015 – 2022",
    company: "Mobven & technology sector (finance, e-commerce, travel, and utility), Turkey",
    bullets: [
      "Designed and shipped production applications in Python, Kotlin, Java, and C++, using Clean Architecture, MVVM/MVI, and SOLID.",
      "Built scalable backend services, REST APIs, relational databases (MySQL, PHP), and CI/CD pipelines with GitHub Actions.",
      "Developed modular, reproducible data processing and real-time analytics pipelines.",
    ],
  },
];

const skillGroups = [
  {
    icon: "fas fa-brain",
    title: "Machine Learning & Data",
    tags: ["PyTorch", "TensorFlow", "Scikit-learn", "OpenCV", "YOLOv8", "DeepSORT", "Pandas", "NumPy", "SciPy", "Matplotlib", "Seaborn"],
  },
  {
    icon: "fas fa-code",
    title: "Programming Languages",
    tags: ["Python", "C++", "Kotlin", "Java", "SQL", "PHP"],
  },
  {
    icon: "fas fa-network-wired",
    title: "Systems & Research Tools",
    tags: ["Linux", "Git", "GitHub Actions", "Docker", "REST APIs", "MySQL", "LaTeX", "Jupyter", "SLURM / HPC", "Unity 3D"],
  },
  {
    icon: "fas fa-fish",
    title: "Research Focus",
    tags: ["Multi-Object Tracking", "Spatio-Temporal Behaviour", "Probabilistic Modelling", "Data-Efficient Learning", "Decision-Support Systems", "Aquaculture"],
  },
];

export default function HomePage() {
  return (
    <>
      <section className="hero" id="home">
        <div className="hero-container">
          <div className="hero-content">
            <div className="hero-badge">
              <span className="dot" />
              PhD · Computer Science and Mathematics Security
            </div>
            <h1>
              Abdul
              <br />
              <span className="gradient-text">Qadir</span>
            </h1>
            <p className="hero-subtitle">
              I <Typewriter />
            </p>
            <div className="hero-affiliation">
              <span>
                <i className="fas fa-university" /> Universitat Rovira i Virgili (URV)
              </span>
              <span>
                <i className="fas fa-flask" /> Marie Skłodowska-Curie Fellow, IRTA La Ràpita
              </span>
              <span>
                <i className="fas fa-map-marker-alt" /> Tarragona, Catalonia, Spain
              </span>
            </div>
            <div className="hero-mini-stats">
              <div className="hero-mini-stat">
                <i className="fas fa-award" />
                <div>
                  <strong>Cum Laude</strong>
                  <span>Sobresaliente</span>
                </div>
              </div>
              <div className="hero-mini-stat">
                <i className="fas fa-microscope" />
                <div>
                  <strong>MSCA</strong>
                  <span>COFUND Fellow</span>
                </div>
              </div>
              <div className="hero-mini-stat">
                <i className="fas fa-code" />
                <div>
                  <strong>6+ Years</strong>
                  <span>Software Engineering</span>
                </div>
              </div>
            </div>
            <div className="hero-actions">
              <a href="#publications" className="btn btn-primary">
                <i className="fas fa-book" /> Publications
              </a>
              <a href="#research" className="btn btn-outline">
                <i className="fas fa-flask" /> Research
              </a>
              <a href="/docs/Abdul_Qadir_Academic_CV.pdf" target="_blank" className="btn btn-outline" rel="noreferrer">
                <i className="fas fa-file-pdf" /> Academic CV
              </a>
            </div>
          </div>
          <div className="hero-photo-wrapper">
            <div className="hero-photo">
              <img src="/images/profile.jpeg" alt="Abdul Qadir" />
            </div>
            <div className="floating-badge badge-kotlin">
              <i className="fas fa-code" /> Python
            </div>
            <div className="floating-badge badge-python">
              <i className="fas fa-brain" /> PyTorch
            </div>
            <div className="floating-badge badge-compose">
              <i className="fas fa-eye" /> Vision
            </div>
            <div className="floating-badge badge-vision">
              <i className="fas fa-diagram-project" /> Tracking
            </div>
          </div>
        </div>
      </section>

      <div className="featured-strip">
        <div className="featured-strip-container">
          <div className="featured-strip-label">
            <i className="fas fa-flask" /> Research highlights
          </div>
          <div className="featured-projects-row">
            <a
              href="https://doi.org/10.1016/j.atech.2025.101668"
              target="_blank"
              rel="noreferrer"
              className="featured-project-card"
            >
              <div className="fp-icon banking-icon">
                <i className="fas fa-book-open" />
              </div>
              <div className="fp-info">
                <h4>Smart Agricultural Technology</h4>
                <p>Journal article · 2025</p>
              </div>
            </a>
            <a href="#experience" className="featured-project-card">
              <div className="fp-icon lifestyle-icon">
                <i className="fas fa-award" />
              </div>
              <div className="fp-info">
                <h4>MSCA COFUND</h4>
                <p>Martí i Franquès Fellow</p>
              </div>
            </a>
            <a href="#experience" className="featured-project-card">
              <div className="fp-icon energy-icon">
                <i className="fas fa-water" />
              </div>
              <div className="fp-info">
                <h4>NewTechAqua</h4>
                <p>Horizon 2020 · IRTA</p>
              </div>
            </a>
          </div>
        </div>
      </div>

      <StatsBar />

      <section className="about-section" id="about">
        <div className="section-container">
          <div className="section-header">
            <div className="section-label">
              <i className="fas fa-user" /> About Me
            </div>
            <h2 className="section-title">Computer Science, Machine Learning & Computer Vision</h2>
          </div>
          <div className="about-grid">
            <div className="about-text fade-in">
              <p>
                Computer scientist and machine learning researcher with a <strong>PhD in Computer Science and Mathematics Security</strong>{" "}
                (Sobresaliente Cum Laude, Universitat Rovira i Virgili) and four years of doctoral research as a{" "}
                <strong>Marie Skłodowska-Curie (MSCA) COFUND Fellow at IRTA</strong>.
              </p>
              <p>
                The thesis, defended on 21 September 2026, covers machine learning and computer vision for multi-object
                tracking, spatio-temporal behaviour analysis, and predictive modelling in aquaculture. The work was
                conducted at IRTA, Centre de La Ràpita, with a three-month visiting secondment at HCMR in Crete.
              </p>
              <p>
                This research sits alongside <strong>6+ years of software engineering</strong> (2015–2022), building
                production systems in Python, Kotlin, Java, and C++ across finance, e-commerce, travel, and utility
                products.
              </p>
              <div id="research">
                <h3 className="research-heading">
                  <i className="fas fa-microscope" /> Research Interests
                </h3>
                <div className="research-interests">
                  {interests.map((item) => (
                    <span className="research-tag" key={item}>
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </div>
            <div className="info-cards fade-in fade-in-delay-2">
              <div className="info-card">
                <div className="info-card-icon">
                  <i className="fas fa-graduation-cap" />
                </div>
                <div>
                  <h4>Doctorate</h4>
                  <p>
                    PhD, Computer Science and Mathematics Security
                    <br />
                    URV · Aug 2022 – Sep 2026 · Sobresaliente Cum Laude
                  </p>
                </div>
              </div>
              <div className="info-card">
                <div className="info-card-icon">
                  <i className="fas fa-flask" />
                </div>
                <div>
                  <h4>Fellowship</h4>
                  <p>MSCA COFUND Martí i Franquès Fellow (GA 945413). Research hosted at IRTA La Ràpita under NewTechAqua (GA 862658).</p>
                </div>
              </div>
              <div className="info-card">
                <div className="info-card-icon">
                  <i className="fas fa-brain" />
                </div>
                <div>
                  <h4>Thesis</h4>
                  <p>
                    Machine learning and computer vision for multi-object tracking, spatio-temporal behaviour analysis,
                    and predictive modelling in aquaculture.
                  </p>
                </div>
              </div>
              <div className="info-card">
                <div className="info-card-icon">
                  <i className="fas fa-globe" />
                </div>
                <div>
                  <h4>Languages</h4>
                  <p>English (Full professional) · Turkish (Fluent) · Urdu (Native) · Pashto (Native)</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="publications-section" id="publications">
        <div className="section-container">
          <div className="section-header">
            <div className="section-label">
              <i className="fas fa-book-open" /> Publications
            </div>
            <h2 className="section-title">Journal Articles & Preprints</h2>
            <p className="section-subtitle">Machine learning and computer vision for flatfish behaviour and organic aquaculture</p>
          </div>
          <article className="pub-card fade-in">
            <div className="pub-type">
              <i className="fas fa-file-alt" /> Journal article · 2025
            </div>
            <h3 className="pub-title">Automated Prediction of Spawning Nights Using Machine Learning Analysis of Flatfish Behaviour</h3>
            <p className="pub-authors">
              <strong>Abdul Qadir</strong> et al.
            </p>
            <p className="pub-venue">Smart Agricultural Technology. DOI: 10.1016/j.atech.2025.101668</p>
            <div className="pub-links">
              <a href="https://doi.org/10.1016/j.atech.2025.101668" target="_blank" rel="noreferrer" className="pub-link">
                <i className="fas fa-external-link-alt" /> DOI
              </a>
            </div>
          </article>
          <article className="pub-card fade-in fade-in-delay-1">
            <div className="pub-type">
              <i className="fas fa-file-alt" /> Journal · resubmitted after peer review · 2026
            </div>
            <h3 className="pub-title">
              In vitro fertilisation procedure assisted with computer vision models for organic Senegalese sole (
              <em>Solea senegalensis</em>) culture
            </h3>
            <p className="pub-authors">
              <strong>Abdul Qadir</strong> et al.
            </p>
            <p className="pub-venue">
              General and Comparative Endocrinology (resubmitted after peer review) / bioRxiv. DOI:
              10.64898/2026.02.26.707220
            </p>
            <div className="pub-links">
              <a href="https://doi.org/10.64898/2026.02.26.707220" target="_blank" rel="noreferrer" className="pub-link">
                <i className="fas fa-external-link-alt" /> DOI
              </a>
            </div>
          </article>
        </div>
      </section>

      <section className="experience-section" id="experience">
        <div className="section-container">
          <div className="section-header">
            <div className="section-label">
              <i className="fas fa-briefcase" /> Experience
            </div>
            <h2 className="section-title">Research, Teaching & Engineering</h2>
          </div>
          <div className="timeline">
            {jobs.map((job) => (
              <div className="timeline-item fade-in" key={job.role}>
                <div className="timeline-header">
                  <span className="timeline-role">{job.role}</span>
                  <span className="timeline-date">{job.date}</span>
                </div>
                <div className="timeline-company">
                  <i className="fas fa-university" /> {job.company}
                </div>
                <ul className="timeline-bullets">
                  {job.bullets.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="education-section" id="education">
        <div className="section-container">
          <div className="section-header">
            <div className="section-label">
              <i className="fas fa-graduation-cap" /> Education
            </div>
            <h2 className="section-title">Academic Background</h2>
          </div>
          <div className="edu-grid">
            <div className="edu-card current fade-in">
              <span className="current-badge">Cum Laude</span>
              <div className="edu-icon">
                <i className="fas fa-microscope" />
              </div>
              <div className="edu-degree">PhD in Computer Science and Mathematics Security</div>
              <div className="edu-school">Universitat Rovira i Virgili (URV)</div>
              <div className="edu-details">Tarragona, Spain · Aug 2022 – Sep 2026 · Conducted at IRTA</div>
              <div className="edu-focus">
                Thesis defended 21 September 2026. Sobresaliente Cum Laude, awarded unanimously. MSCA COFUND Martí i
                Franquès Fellow.
              </div>
            </div>
            <div className="edu-card fade-in fade-in-delay-1">
              <div className="edu-icon">
                <i className="fas fa-server" />
              </div>
              <div className="edu-degree">MSc in Information Technology</div>
              <div className="edu-school">Altınbaş University</div>
              <div className="edu-details">Istanbul, Turkey · 2017 – 2020</div>
              <div className="edu-focus">Erasmus+ exchange year at Heidelberg University, Germany.</div>
            </div>
            <div className="edu-card fade-in fade-in-delay-2">
              <div className="edu-icon">
                <i className="fas fa-graduation-cap" />
              </div>
              <div className="edu-degree">BSc in Computer Science</div>
              <div className="edu-school">Iqra University</div>
              <div className="edu-details">Pakistan · 2010 – 2014</div>
            </div>
          </div>
        </div>
      </section>

      <section className="conferences-section" id="conferences">
        <div className="section-container">
          <div className="section-header">
            <div className="section-label">
              <i className="fas fa-chalkboard-teacher" /> Conferences
            </div>
            <h2 className="section-title">Conference Presentations</h2>
          </div>
          <div className="conf-grid">
            <article className="conf-card fade-in">
              <div className="conf-year">
                <i className="fas fa-calendar-alt" /> 2026
              </div>
              <h3 className="conf-name">International Symposium on Reproductive Physiology of Fish (ISRPF)</h3>
              <div className="conf-location">
                <i className="fas fa-map-marker-alt" /> Australia
              </div>
            </article>
            <article className="conf-card fade-in fade-in-delay-1">
              <div className="conf-year">
                <i className="fas fa-calendar-alt" /> 2025
              </div>
              <h3 className="conf-name">European Aquaculture Society Conference (EAS)</h3>
              <div className="conf-location">
                <i className="fas fa-map-marker-alt" /> Valencia, Spain
              </div>
            </article>
            <article className="conf-card fade-in fade-in-delay-2">
              <div className="conf-year">
                <i className="fas fa-calendar-alt" /> 2024
              </div>
              <h3 className="conf-name">International Symposium on Reproductive Physiology of Fish (ISRPF)</h3>
              <div className="conf-location">
                <i className="fas fa-map-marker-alt" /> Crete, Greece
              </div>
            </article>
            <article className="conf-card fade-in fade-in-delay-3">
              <div className="conf-year">
                <i className="fas fa-calendar-alt" /> 2023
              </div>
              <h3 className="conf-name">European Aquaculture Society Conference (EAS)</h3>
              <div className="conf-location">
                <i className="fas fa-map-marker-alt" /> Rimini, Italy
              </div>
            </article>
          </div>
        </div>
      </section>

      <section className="projects-section" id="skills">
        <div className="section-container">
          <div className="section-header">
            <div className="section-label">
              <i className="fas fa-tools" /> Technical Skills
            </div>
            <h2 className="section-title">Research Interests & Tools</h2>
          </div>
          <div className="skills-grid">
            {skillGroups.map((group) => (
              <div className="skill-category fade-in" key={group.title}>
                <div className="skill-cat-header">
                  <div className="skill-cat-icon">
                    <i className={group.icon} />
                  </div>
                  <span className="skill-cat-title">{group.title}</span>
                </div>
                <div className="skill-tags">
                  {group.tags.map((tag) => (
                    <span className="skill-tag" key={tag}>
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="gallery-section" id="gallery">
        <div className="section-container">
          <div className="section-header">
            <div className="section-label">
              <i className="fas fa-camera" /> Gallery
            </div>
            <h2 className="section-title">PhD Defense, IRTA & Conferences</h2>
            <p className="section-subtitle">Thesis defense at URV in September 2026, work at IRTA La Ràpita, and conference photographs</p>
          </div>
          <Gallery />
        </div>
      </section>

      <section className="contact-section" id="contact">
        <div className="section-container">
          <div className="section-header">
            <div className="section-label">
              <i className="fas fa-paper-plane" /> Get in Touch
            </div>
            <h2 className="section-title">Contact</h2>
            <p className="section-subtitle">
              Computer science, machine learning, and computer vision. Open to research collaborations and postdoctoral opportunities.
            </p>
          </div>
          <div className="contact-grid">
            <a href="mailto:qadirabdul20@yahoo.com" className="contact-card fade-in">
              <i className="fas fa-envelope" />
              <h4>Email</h4>
              <p>qadirabdul20@yahoo.com</p>
            </a>
            <a href="tel:+34624568203" className="contact-card fade-in fade-in-delay-1">
              <i className="fas fa-phone" />
              <h4>Phone</h4>
              <p>+34 624 568 203</p>
            </a>
            <a href="https://github.com/abdulqadirtr" target="_blank" rel="noreferrer" className="contact-card fade-in fade-in-delay-2">
              <i className="fab fa-github" />
              <h4>GitHub</h4>
              <p>github.com/abdulqadirtr</p>
            </a>
            <a
              href="https://www.linkedin.com/in/abdul-qadir-009607bb"
              target="_blank"
              rel="noreferrer"
              className="contact-card fade-in fade-in-delay-3"
            >
              <i className="fab fa-linkedin" />
              <h4>LinkedIn</h4>
              <p>Connect with me</p>
            </a>
            <a href="/docs/Abdul_Qadir_Academic_CV.pdf" target="_blank" rel="noreferrer" className="contact-card fade-in fade-in-delay-4">
              <i className="fas fa-file-pdf" />
              <h4>Academic CV</h4>
              <p>Download PDF</p>
            </a>
            <div className="contact-card fade-in fade-in-delay-4">
              <i className="fas fa-map-marker-alt" />
              <h4>Based in</h4>
              <p>Tarragona, Catalonia, Spain</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
