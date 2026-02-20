import { Component } from 'react';
import './About.css';
import profilePic from './assets/Picture.jpg';

class About extends Component {
  skills = ["React", "JavaScript", "CSS3", "HTML5", "Node.js", "Git"];

  render() {
    return (
      <section className="about-section">
        <h3 className="about-title">About Me</h3>

        <div className="about-content">
          <div className="about-photo">
            <img
              src={profilePic}
              alt="Profile"
              className="photo-placeholder"
            />          </div>

          <div className="about-text">
            <p>
              Hello! I'm a passionate developer with a love for creating
              innovative solutions and beautiful user experiences. I enjoy
              working with modern technologies and constantly learning new skills.
            </p>

            <p>
              With a background in computer science and a keen eye for design,
              I strive to bridge the gap between functionality and aesthetics
              in every project I work on.
            </p>

            <h4 className="skills-title">Skills & Technologies</h4>

            <div className="skills-list">
              {this.skills.map((skill, index) => (
                <span key={index}>{skill}</span>
              ))}
            </div>
          </div>
        </div>
      </section>
    );
  }
}

export default About;
