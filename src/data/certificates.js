import { publicAsset } from '../utils/publicAsset';

export const certificates = [
  {
    id: "phitron-cse-fundamentals-2024",
    title: "CSE Fundamentals With Phitron",
    credentialName: "Certificate of Achievement",
    issuer: "Phitron.io (Programming Hero)",
    recipient: "Shamima Akther (Shamima Shammi)",
    period: "Fall 2024 Semester",
    grade: "CGPA 3.67",
    validationNumber: "PHBATCH67881101066",
    verificationUrl: "https://phitron.io/verification",
    image: publicAsset("assets/certificate-phitron-cse.png"),
    status: "Verified Credential",
    statusColor: "bg-emerald-500/10 text-emerald-400 border-emerald-500/30",
    signatories: [
      { name: "Jhankar Mahbub", role: "CEO, Programming Hero" },
      { name: "MD. Emdadul Hoque", role: "Manager, Phitron" }
    ],
    skillsLearned: [
      "C & C++ Programming Fundamentals",
      "Object-Oriented Programming (OOP)",
      "Data Structures (Linked Lists, Stacks, Queues, Trees, Heaps)",
      "Algorithms (Divide & Conquer, Sorting, BFS, DFS, Dijkstra)",
      "Algorithmic Problem Solving & Complexity Analysis"
    ],
    description: "Successfully completed intensive computer science coursework covering procedural and object-oriented programming, fundamental data structures, graph theory, and algorithmic problem-solving with a distinguished 3.67 CGPA."
  }
];
