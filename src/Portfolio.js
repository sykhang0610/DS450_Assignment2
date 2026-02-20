import { Component } from "react";
import "./Portfolio.css";
import project1 from "./assets/project1.png";
import project2 from "./assets/project2.png";

class Portfolio extends Component {
  constructor(props) {
    super(props);
    this.state = {
      projects: [
        {
          project_image: project1,
          title: "API Weather App",
          description: "A weather app that fetches live data from an API.",
          technologies: ["React", "Node.js", "MongoDB", "CSS3"],
          liveDemo: "#",
          viewCode: "https://github.com/sykhang0610/Weather-API",
        },
        {
          project_image: project2,
          title: "Netflix Clone",
          description: "A Netflix-style UI clone with browsing experience.",
          technologies: ["React", "Socket.io", "Express", "PostgreSQL"],
          liveDemo: "#",
          viewCode: "https://github.com/sykhang0610/Netfilx-Clone",
        },
      ],
    };
  }

  render() {
    const { projects } = this.state;

    return (
      <section className="portfolio-section">
        <h3 className="portfolio-title">My Portfolio</h3>

        <div className="projects-grid">
          {projects.map((project, index) => (
            <div className="project-card" key={index}>
              <div className="project-image">
                {project.project_image ? (
                  <img src={project.project_image} alt={project.title} />
                ) : (
                  <div className="project-image-placeholder">Project Image</div>
                )}
              </div>

              <div className="project-body">
                <h4 className="project-title">{project.title}</h4>
                <p className="project-desc">{project.description}</p>

                <div className="tech-list">
                  {project.technologies.map((tech, i) => (
                    <span className="tech-pill" key={i}>
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="project-buttons">
                  <a
                    className="btn btn-primary"
                    href={project.liveDemo}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Live Demo
                  </a>
                  <a
                    className="btn btn-secondary"
                    href={project.viewCode}
                    target="_blank"
                    rel="noreferrer"
                  >
                    View Code
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    );
  }
}

export default Portfolio;