import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import ProjectCard from "./ProjectCards";
import Particle from "../Particle";
import leaf from "../../Assets/Projects/leaf.png";
import emotion from "../../Assets/Projects/emotion.png";
import editor from "../../Assets/Pink and Green Floral Watercolor Wedding Invitation Postcard.png";
import chatify from "../../Assets/Porshe.png";
import suicide from "../../Assets/Projects/suicide.png";
import bitsOfCode from "../../Assets/Screenshot 2024-08-27 at 22.12.13.png";

function Projects() {
  return (
    <Container fluid className="project-section">
      <Particle />
      <Container>
        <h1 className="project-heading">
          My Recent <strong className="purple">Works </strong>
        </h1>
        <p style={{ color: "white" }}>
          Here are a few projects I've worked on recently.
        </p>
        <Row style={{ justifyContent: "center", paddingBottom: "10px" }}>
          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={chatify}
              isBlog={false}
              title="Porsche-911"
              description="This project analyzes the performance, features, and market trends of the Porsche 911 using data analysis techniques. It provides insights into the car's specifications, sales patterns, and factors that contribute to its popularity in the luxury sports car segment."
              ghLink="https://github.com/AnandhuKrishnanAV/Porsche-911"
              demoLink="https://colab.research.google.com/drive/18AQbt6UQ-nM1-_-KapgvIvRo3djFvACI?usp=sharing"
            />
          </Col>

          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={bitsOfCode}
              isBlog={false}
              title="Super Market Sales Dashboard"
              description="An interactive dashboard for analyzing supermarket sales data. It includes real-time filtering, sales performance by category, and customer behavior insights to aid in data-driven decision-making."







            
              ghLink="https://github.com/AnandhuKrishnanAV/Sales-Interactive-DashBoard"
              demoLink="https://1drv.ms/x/c/1d3ed18e199c3744/ESnsyTKtyuJLgsBLuzRJ4bwBC5fpf8NpqTmO4T3DINFUvQ"
            />
          </Col>

          <Col md={4} className="Gold Data Analysis">
            <ProjectCard
              imgPath={editor}
              isBlog={false}
              title="Editor.io"
              description="An in-depth analysis of the impact of COVID-19 on gold trade dynamics, focusing on the export trends of Tanzania and South Africa to the US, EU, UK, and BRICS nations. This project examines the changing economic landscape and global trade patterns from 2017 to 2023, using data science techniques to uncover insights into market behavior and geopolitical influences."
              ghLink="https://github.com/AnandhuKrishnanAV/Gold-Data-Analysis.git"
              demoLink="https://github.com/AnandhuKrishnanAV/Gold-Data-Analysis.git"              
            />
          </Col>

          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={leaf}
              isBlog={false}
              title="Plant AI"
              description="Used the plant disease dataset from Kaggle and trained a image classifer model using 'PyTorch' framework using CNN and Transfer Learning with 38 classes of various plant leaves. The model was successfully able to detect diseased and healthy leaves of 14 unique plants. I was able to achieve an accuracy of 98% by using Resnet34 pretrained model."
              ghLink="https://github.comI"
              demoLink="https://plant49-ai.herokuapp.com/"
            />
          </Col>

          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={suicide}
              isBlog={false}
              title="Ai For Social Good"
              description="Using 'Natural Launguage Processing' for the detection of suicide-related posts and user's suicide ideation in cyberspace  and thus helping in sucide prevention."
              ghLink="https://github.com/"
              // demoLink="https://www.youtube.com/watch?v=dQw4w9WgXcQ&ab_channel=RickAstley" <--------Please include a demo link here
            />
          </Col>

          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={emotion}
              isBlog={false}
              title="Face Recognition and Emotion Detection"
              description="Trained a CNN classifier using 'FER-2013 dataset' with Keras and tensorflow backened. The classifier sucessfully predicted the various types of emotions of human. And the highest accuracy obtained with the model was 60.1%.
              Then used Open-CV to detect the face in an image and then pass the face to the classifer to predict the emotion of a person."
              ghLink="https:/"
              // demoLink="https://blogs.soumya-jit.tech/"      <--------Please include a demo link here 
            />
          </Col>
        </Row>
      </Container>
    </Container>
  );
}

export default Projects;
