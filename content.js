// =====================================================================
//  THIS IS THE ONLY FILE YOU NEED TO EDIT.
//  Rules: keep text inside "double quotes", and keep the comma after each
//  item. To add something, copy a whole { ... }, block and change its text.
//  To hide a link, leave it empty: "".
//  To update your resume, replace resume.pdf with a new file of the same name.
// =====================================================================

const SITE = {

  name: "Anik Mitra",
  role: "PhD researcher, Centre for Systems and Control, IIT Bombay",
  intro: "I work on how several robots can carry one object together, safely, when the space is crowded, the network is unreliable and every decision has to arrive on time.",
  photo: "",                       // for example "images/me.jpg"

  links: {
    resume:   "resume.pdf",
    email:    "anik.mitra.56@iitb.ac.in",
    linkedin: "https://www.linkedin.com/in/anik-mitra-8569a2175",
    orcid:    "https://orcid.org/0009-0007-7853-9558",
    scholar:  "",
    github:   "https://github.com/Cramer54",
    quora:    "https://www.quora.com/profile/Anik-Mitra-7"
  },

  // Newest first.
  news: [
    { date: "October 2026",   text: "Submitted our paper on robust dynamic barrier functions to the European Journal of Control." },
    { date: "September 2026", text: "Submitted FOLBP, on task planning with language models, to IEEE ICRA." }
  ],

  research: [
    {
      title: "Central plan, local execution",
      text: "One planner proposes a motion for four robots holding a rigid payload. Each robot checks that it can follow the plan, and the plan starts only when all four accept. If messages are lost, the robots finish the last agreed plan and stop safely. Safety is proved for bounded packet loss and delay.",
      image: "", caption: "",
      numbers: [                   // leave the list empty, [], to show none
        { value: "33 of 36", label: "simulated layouts completed, the same as centralized execution" },
        { value: "0",        label: "collisions after the first agreed plan, among 11 moving, cooperative agents" },
        { value: "200 ms",   label: "deadline for every new plan" }
      ],
      link: ""
    },
    {
      title: "Safe motion for large payloads",
      text: "A predictive controller moves the mobile bases and arms together while control barrier functions keep the whole payload, not just its centre, clear of static and moving obstacles.",
      image: "images/warehouse-top-view.png",
      caption: "Top view of a simulated warehouse run: four robots carry a five-sided payload to the star.",
      numbers: [],
      link: ""
    },
    {
      title: "Checking plans written by language models",
      text: "With D. Gupta and A. Sinha. Language models can propose task plans for mixed robot teams, but the plans can conflict. FOLBP certifies a plan and repairs only the parts that fail. It was tested on real robots.",
      image: "", caption: "",
      numbers: [],
      link: ""
    }
  ],

  // Code that people can open. Leave the list empty, [], to hide the section.
  software: [
    {
      title: "Formation flying with three drones",
      text: "Three simulated PX4 quadrotors hold a triangle while following a moving leader, or fly as a flock around obstacles. Two known methods, consensus and Olfati-Saber flocking, written in Python with ROS 2 and Gazebo. Runs in Docker, with no NVIDIA graphics card needed.",
      link: "https://github.com/Cramer54/px4-ros2-consensus-demo"
    }
  ],

  // Your own name is made bold automatically. Newest first.
  // status: "Under review", "Accepted", "Published" ... ; link: the DOI or arXiv address.
  publications: [
    {
      title: "Robust Dynamic Barrier Functions for Multi-Robot Transport of Extended Payloads in Constrained Environments",
      authors: "A. Mitra, A. Sinha",
      venue: "European Journal of Control",
      year: "submitted 2026", status: "Under review", link: ""
    },
    {
      title: "FOLBP: First-Order Certification and Conflict-Directed Plan Repair for LLM-Based Task Planning in Heterogeneous Multi-Robot Systems",
      authors: "D. Gupta, A. Mitra, A. Sinha",
      venue: "IEEE International Conference on Robotics and Automation (ICRA)",
      year: "submitted 2026", status: "Under review", link: ""
    }
  ],
  myNameInPapers: "A. Mitra",

  experience: [
    { when: "2023 to present", what: "PhD, Centre for Systems and Control",          where: "Indian Institute of Technology Bombay", note: "Advisor: Prof. Arpita Sinha" },
    { when: "2022 to 2023",    what: "Automotive safety engineer (intern)",          where: "FEV India, Pune", note: "Fault tree analysis and hardware safety analysis for an electric-vehicle battery management system" },
    { when: "2021 to 2023",    what: "M.Tech, Instrumentation and Control Systems",  where: "National Institute of Technology Calicut", note: "Thesis: deep-learning fault detection for induction machines, on TI C2000 hardware" },
    { when: "2016 to 2020",    what: "B.Tech, Electrical Engineering",               where: "St. Thomas College of Engineering and Technology, Kolkata", note: "" }
  ],

  skills: [
    { area: "Optimization and control", items: "acados, CasADi, IPOPT, nonlinear MPC, control barrier functions, ADMM" },
    { area: "Programming",              items: "Python, C/C++, MATLAB, Git, Linux" },
    { area: "Machine learning",         items: "PyTorch, TensorFlow, scikit-learn, graph neural networks" },
    { area: "Simulation and systems",   items: "NVIDIA Isaac Sim, UDP/TCP networking, real-time scheduling" }
  ],

  achievements: [
    "All India Rank 1 in an NPTEL mathematics course (IIT Roorkee)",
    "GATE qualified in Electrical and in Instrumentation, 2021"
  ],

  updated: "December 2026"
};
