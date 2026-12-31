import { publicAsset } from '../utils/publicAsset';

export const personalInfo = {
  name: "Shamima Akter Shammi",
  brand: "SHAMMI",
  role: "Full-Stack Web Developer",
  headline: "Thoughtful web experiences, from interface to API.",
  supportingText: "I build responsive web applications and practical backend services. My work spans React interfaces, REST APIs, and data-driven applications, backed by a curious, continuous-learning mindset.",
  tagline: "Building useful digital products with care and curiosity.",
  introductionVideo: publicAsset("videos/personal-introduction.mp4"),
  about: {
    lead: "My path began with Accounting, where I learned to follow information carefully from a source to a clear result.",
    paragraphs: [
      "I studied BBA in Accounting at Habibullah Bahar University. That background trained me to value accuracy, organized records, and the reason behind every data point. Later, CSE coursework with Phitron gave me a programming foundation in C, C++, data structures, algorithms, and problem solving.",
      "The turning point was moving from separate exercises to complete projects with Programming Hero. Building interfaces with React and connecting them to Django or Express APIs made software feel purposeful: a real flow could begin with a user's action and end with stored, useful data.",
      "Today I build responsive React applications and practical backend services using REST APIs and databases. I am looking for a junior developer role where I can contribute carefully, learn from a team, and grow into an engineer who makes complex systems easier to use."
    ],
    academicEducation: {
      degree: "Bachelor of Business Administration (BBA)",
      major: "Accounting",
      institution: "Habibullah Bahar University",
      description: "My studies in accounting gave me an academic foundation in business and structured information."
    },
    careerObjective: "Contribute to a collaborative team, build useful software, and continue developing my full-stack skills."
  },
  education: [
    {
      title: "BBA in Accounting",
      institution: "Habibullah Bahar University",
      type: "Academic education"
    },
    {
      title: "CSE program",
      institution: "Phitron",
      type: "Completed program"
    },
    {
      title: "Full-Stack Web Development",
      institution: "Programming Hero",
      type: "Professional training"
    },
    {
      title: "Social Media Marketing",
      institution: "Leading Light",
      type: "Professional training"
    }
  ],
  socials: {
    github: "https://github.com/ShakiraMorium",
    linkedin: "https://www.linkedin.com/in/shamima-shammi-59279322a/",
    email: "shamimashammi7@gmail.com",
    location: "Bangladesh",
    availability: "Open to junior developer roles and collaborative opportunities"
  }
};
