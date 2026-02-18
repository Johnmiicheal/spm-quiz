import { Section } from "./types";

export const sections: Section[] = [
  // ===== SECTION 1: Introduction to SPM (Lecture 1) =====
  {
    id: "intro-to-spm",
    title: "Introduction to SPM",
    subtitle: "Lecture 1 — Projects, constraints, knowledge areas & the PM role",
    icon: "BookOpen",
    color: "#58CC02",
    questions: [
      // --- TRUE/FALSE (10) ---
      {
        id: "l1-tf-1",
        type: "true-false",
        question:
          "A project is a temporary endeavour undertaken to create a unique product, service, or result within a limited time scale and budget.",
        answer: true,
        explanation:
          "This is the standard definition of a project. All key attributes are present: temporary, unique, limited time and budget.",
        difficulty: "easy",
      },
      {
        id: "l1-tf-2",
        type: "true-false",
        question:
          "Progressive elaboration means that all specific details of a project must be fully defined before the project can begin.",
        answer: false,
        explanation:
          "Progressive elaboration means projects are defined broadly when they begin and details become clearer over time. Projects are developed in increments.",
        difficulty: "easy",
      },
      {
        id: "l1-tf-3",
        type: "true-false",
        question:
          "The triple constraint of project management refers to managing scope, quality, and cost.",
        answer: false,
        explanation:
          "The triple constraint is scope, time, and cost. Quality is the fourth element in the quadruple constraint.",
        difficulty: "medium",
      },
      {
        id: "l1-tf-4",
        type: "true-false",
        question:
          "In a 'Fog-type' project, participants have a high degree of certainty about what is to be achieved and how to achieve it.",
        answer: false,
        explanation:
          "A Fog-type project is the opposite — participants are uncertain about both what and how. That description fits the 'Painting by Numbers' type.",
        difficulty: "medium",
      },
      {
        id: "l1-tf-5",
        type: "true-false",
        question:
          "A 'Quest-type' project is one where stakeholders know what should be done but are not sure how to achieve it.",
        answer: true,
        explanation:
          "Quest-type projects have high certainty of the 'what' but low certainty of the 'how'. They require considerable research in initiation and definition phases.",
        difficulty: "easy",
      },
      {
        id: "l1-tf-6",
        type: "true-false",
        question:
          "The project sponsor usually provides direction and funding for the project.",
        answer: true,
        explanation:
          "The project sponsor provides direction and funding, and executive support from the sponsor is crucial to a project's success.",
        difficulty: "easy",
      },
      {
        id: "l1-tf-7",
        type: "true-false",
        question:
          "Project Risk Management is classified as a core knowledge area alongside Scope, Time, and Cost Management.",
        answer: false,
        explanation:
          "Risk Management is a facilitating function, not a core knowledge area. The four core knowledge areas are Scope, Time, Cost, and Quality.",
        difficulty: "medium",
      },
      {
        id: "l1-tf-8",
        type: "true-false",
        question:
          "Project managers should be experts in all functional areas of the project so that they can resolve technical problems in those areas.",
        answer: false,
        explanation:
          "Project managers do not need to be experts in every functional area. They need to be technically competent and aware, but their role is coordination, leadership, and integration.",
        difficulty: "easy",
      },
      {
        id: "l1-tf-9",
        type: "true-false",
        question:
          "Many projects cross departmental boundaries to achieve their unique purpose.",
        answer: true,
        explanation:
          "Projects often require resources and people from multiple departments (IT, marketing, sales, etc.) to collaborate toward a common goal.",
        difficulty: "easy",
      },
      {
        id: "l1-tf-10",
        type: "true-false",
        question:
          "A 'Movie-type' project is one where processes and tools are well understood but the delivered outcome is uncertain.",
        answer: true,
        explanation:
          "In Movie-type projects, there is high certainty of how the project is carried out, but not what will be delivered. Examples include film production and prototype development.",
        difficulty: "medium",
      },
      // --- MULTIPLE CHOICE (10) ---
      {
        id: "l1-mc-1",
        type: "multiple-choice",
        question:
          "According to Obeng, which project type is described as 'walking in thick but uneven fog' where one is not sure what is to be achieved or how?",
        options: [
          "Movie-type",
          "Quest-type",
          "Fog-type",
          "Painting by Numbers-type",
        ],
        correctIndex: 2,
        explanation:
          "The Fog-type project has uncertainty in both what and how. All options are open and one must proceed with caution, one step at a time.",
        difficulty: "easy",
      },
      {
        id: "l1-mc-2",
        type: "multiple-choice",
        question: "Project management is best defined as:",
        options: [
          "The management of resources within an organisation's departments",
          "The application of knowledge, skills, tools, and techniques to project activities to meet project requirements",
          "The process of managing people and technology across business units",
          "The allocation of budgets to functional departments",
        ],
        correctIndex: 1,
        explanation:
          "This is the standard PMBOK definition of project management.",
        difficulty: "easy",
      },
      {
        id: "l1-mc-3",
        type: "multiple-choice",
        question:
          "Which of the following is NOT a core knowledge area in project management?",
        options: [
          "Project Scope Management",
          "Project Risk Management",
          "Project Time Management",
          "Project Cost Management",
        ],
        correctIndex: 1,
        explanation:
          "Risk Management is a facilitating function. The four core knowledge areas are Scope, Time, Cost, and Quality.",
        difficulty: "medium",
      },
      {
        id: "l1-mc-4",
        type: "multiple-choice",
        question:
          "The quadruple constraint of project management includes scope, time, cost, and:",
        options: ["Resources", "Risk", "Quality", "Communication"],
        correctIndex: 2,
        explanation:
          "Quality is the fourth element. Some quarters refer to the quadruple constraint as scope, time, cost, and quality.",
        difficulty: "easy",
      },
      {
        id: "l1-mc-5",
        type: "multiple-choice",
        question:
          "Which project type would be most appropriate for a construction project based on similar successful past projects?",
        options: [
          "Fog-type",
          "Movie-type",
          "Quest-type",
          "Painting by Numbers-type",
        ],
        correctIndex: 3,
        explanation:
          "Painting by Numbers projects have high certainty in both what and how. They are based on similar successful past projects, common in construction and engineering.",
        difficulty: "easy",
      },
      {
        id: "l1-mc-6",
        type: "multiple-choice",
        question:
          "In Obeng's classification, a 'Movie-type' project would most likely be found in:",
        options: [
          "Pure research and change initiatives",
          "Construction and engineering",
          "Film production, systems development, and prototype development",
          "Business improvement and product development",
        ],
        correctIndex: 2,
        explanation:
          "Movie-type projects are semi-open: the processes are well understood but the outcome is uncertain. Film production and prototype development are typical examples.",
        difficulty: "medium",
      },
      {
        id: "l1-mc-7",
        type: "multiple-choice",
        question:
          "Which of the following is NOT a described role of the project manager?",
        options: [
          "A communicator handling person-to-person communications",
          "The sole decision maker on all technical matters",
          "An innovator facing unique problems requiring creative solutions",
          "A leader who persuades the team and stakeholders to share objectives",
        ],
        correctIndex: 1,
        explanation:
          "The PM is not the sole technical decision maker. Their role includes communicator, manager, innovator, administrator, leader, and being technically competent — but not expert in every functional area.",
        difficulty: "medium",
      },
      {
        id: "l1-mc-8",
        type: "multiple-choice",
        question:
          "The project management framework includes all of the following key elements EXCEPT:",
        options: [
          "Project stakeholders",
          "Project management knowledge areas",
          "Project management tools and techniques",
          "Project team salary structures",
        ],
        correctIndex: 3,
        explanation:
          "The framework includes stakeholders, knowledge areas, tools and techniques, and contribution to enterprise success — not salary structures.",
        difficulty: "easy",
      },
      {
        id: "l1-mc-9",
        type: "multiple-choice",
        question: "Project Procurement Management involves:",
        options: [
          "Making effective use of the people involved with the project",
          "Generating, collecting, and disseminating project information",
          "Acquiring or procuring goods and services from outside the performing organisation",
          "Identifying, analysing, and responding to risks related to the project",
        ],
        correctIndex: 2,
        explanation:
          "Procurement Management specifically deals with acquiring goods and services from external sources. The other options describe HR, Communications, and Risk management respectively.",
        difficulty: "easy",
      },
      {
        id: "l1-mc-10",
        type: "multiple-choice",
        question:
          "A project attribute that means projects are developed in increments with details becoming clearer over time is called:",
        options: [
          "Temporary constraint",
          "Progressive elaboration",
          "Scope verification",
          "Iterative planning",
        ],
        correctIndex: 1,
        explanation:
          "Progressive elaboration is the characteristic where projects are defined broadly at the start and details become clearer as work progresses.",
        difficulty: "easy",
      },
    ],
  },

  // ===== SECTION 2: Systems View & Organizations (Lecture 2) =====
  {
    id: "systems-view",
    title: "Systems View & Organizations",
    subtitle: "Lecture 2 — Systems thinking, org structures, Scrum & Agile",
    icon: "Building2",
    color: "#1CB0F6",
    questions: [
      // --- TRUE/FALSE (10) ---
      {
        id: "l2-tf-1",
        type: "true-false",
        question:
          "A systems approach describes a holistic and analytical approach to solving complex problems.",
        answer: true,
        explanation:
          "The systems approach includes systems philosophy (holistic model), systems analysis (problem-solving), and systems management (addressing business, tech, and org issues).",
        difficulty: "easy",
      },
      {
        id: "l2-tf-2",
        type: "true-false",
        question:
          "The political frame of organisations focuses on symbols and meanings.",
        answer: false,
        explanation:
          "The symbolic frame focuses on symbols and meanings. The political frame addresses organisational and personal politics, competition for power, resources, and leadership.",
        difficulty: "medium",
      },
      {
        id: "l2-tf-3",
        type: "true-false",
        question:
          "In a projectized organisation, the project manager has full authority over project resources and controls the budget.",
        answer: true,
        explanation:
          "In projectized organisations, project managers have full authority, control resources and budgets, and have full-time team members under their control.",
        difficulty: "easy",
      },
      {
        id: "l2-tf-4",
        type: "true-false",
        question:
          "In a weak matrix organization, the project manager has a full-time role and controls the project budget.",
        answer: false,
        explanation:
          "In a weak matrix, the PM role is part-time, authority is limited, and the functional manager controls the budget. The PM acts more like a coordinator or expediter.",
        difficulty: "medium",
      },
      {
        id: "l2-tf-5",
        type: "true-false",
        question:
          "The Agile Manifesto values comprehensive documentation over working software.",
        answer: false,
        explanation:
          "The Agile Manifesto values working software OVER comprehensive documentation, not the other way around.",
        difficulty: "easy",
      },
      {
        id: "l2-tf-6",
        type: "true-false",
        question:
          "In a balanced matrix organization, both the project manager and functional manager share authority and control the budget.",
        answer: true,
        explanation:
          "In a balanced matrix, authority is shared, the PM has a full-time role, and both managers control the budget. The project team is part-time.",
        difficulty: "easy",
      },
      {
        id: "l2-tf-7",
        type: "true-false",
        question:
          "The structural frame of organisations focuses on ensuring harmony between the needs of the organisation and the needs of the people.",
        answer: false,
        explanation:
          "That describes the Human Resources frame. The structural frame focuses on roles, responsibilities, and how the organisation is structured to meet goals set by top management.",
        difficulty: "medium",
      },
      {
        id: "l2-tf-8",
        type: "true-false",
        question:
          "In the Scrum framework, the Product Owner creates and prioritises the product backlog.",
        answer: true,
        explanation:
          "The Product Owner is responsible for creating and prioritising the wish list called the product backlog.",
        difficulty: "easy",
      },
      {
        id: "l2-tf-9",
        type: "true-false",
        question:
          "A project life cycle typically consists of concept, development, implementation, and close-out phases.",
        answer: true,
        explanation:
          "These are the four phases of the traditional project life cycle. Each phase has specific deliverables and activities.",
        difficulty: "easy",
      },
      {
        id: "l2-tf-10",
        type: "true-false",
        question:
          "Agile processes promote that sponsors, developers, and users should work in intense short bursts followed by extended rest periods.",
        answer: false,
        explanation:
          "Agile Principle 8 states they should be able to maintain a constant pace indefinitely, not work in intense bursts.",
        difficulty: "medium",
      },
      // --- MULTIPLE CHOICE (10) ---
      {
        id: "l2-mc-1",
        type: "multiple-choice",
        question:
          "In which organisational structure does the project manager have the LEAST authority?",
        options: [
          "Strong matrix",
          "Projectized",
          "Weak matrix",
          "Balanced matrix",
        ],
        correctIndex: 2,
        explanation:
          "In a weak matrix, the PM has limited authority, a part-time role, no admin staff, and the functional manager controls the budget.",
        difficulty: "easy",
      },
      {
        id: "l2-mc-2",
        type: "multiple-choice",
        question:
          "According to the 12 Agile Principles, the most efficient and effective method of conveying information to and within a development team is:",
        options: [
          "Email documentation",
          "Written status reports",
          "Face-to-face conversation",
          "Video conferencing",
        ],
        correctIndex: 2,
        explanation:
          "Agile Principle 6 explicitly states that face-to-face conversation is the most efficient and effective method.",
        difficulty: "easy",
      },
      {
        id: "l2-mc-3",
        type: "multiple-choice",
        question:
          "Which organisational frame addresses competition among groups for power, resources, and leadership?",
        options: ["Structural", "Human Resources", "Political", "Symbolic"],
        correctIndex: 2,
        explanation:
          "The political frame emphasises that organisations are coalitions of varied individuals and interest groups competing for scarce resources.",
        difficulty: "easy",
      },
      {
        id: "l2-mc-4",
        type: "multiple-choice",
        question:
          "In the Scrum framework, who ensures the team remains focused during a sprint?",
        options: [
          "Product Owner",
          "Scrum Master",
          "Project Sponsor",
          "Development Team Lead",
        ],
        correctIndex: 1,
        explanation:
          "Progress during the sprint is monitored by the Scrum Master, whose role is to ensure the team remains focused on its goals.",
        difficulty: "easy",
      },
      {
        id: "l2-mc-5",
        type: "multiple-choice",
        question:
          "The Agile Manifesto values all of the following EXCEPT:",
        options: [
          "Individuals and interactions over processes and tools",
          "Comprehensive documentation over working software",
          "Customer collaboration over contract negotiation",
          "Responding to change over following a plan",
        ],
        correctIndex: 1,
        explanation:
          "The Manifesto values working software OVER comprehensive documentation. Option b reverses this value.",
        difficulty: "medium",
      },
      {
        id: "l2-mc-6",
        type: "multiple-choice",
        question:
          "A functional organisational structure is characterised by all of the following EXCEPT:",
        options: [
          "Departmental specialisation",
          "Clear hierarchy",
          "Full cross-functional collaboration",
          "Limited cross-collaboration",
        ],
        correctIndex: 2,
        explanation:
          "Functional structures have departmental specialisation, clear hierarchy, and LIMITED cross-collaboration. Employees work in silos focused on their own work.",
        difficulty: "medium",
      },
      {
        id: "l2-mc-7",
        type: "multiple-choice",
        question:
          "During the close-out phase of a project life cycle, which of the following is produced?",
        options: [
          "A final project report and lessons learnt",
          "A definitive, accurate budget",
          "A detailed work breakdown structure",
          "A project management plan",
        ],
        correctIndex: 0,
        explanation:
          "The close-out phase produces the final project report, a project audit report, documented lessons learnt, and achieves customer acceptance.",
        difficulty: "easy",
      },
      {
        id: "l2-mc-8",
        type: "multiple-choice",
        question:
          "Systems management addresses which of the following before making changes to systems?",
        options: [
          "Only technological issues",
          "Business, technological, and organisational issues",
          "Financial and legal issues only",
          "Stakeholder satisfaction metrics",
        ],
        correctIndex: 1,
        explanation:
          "Systems management specifically addresses business, technological, and organisational issues before making changes to systems.",
        difficulty: "medium",
      },
      {
        id: "l2-mc-9",
        type: "multiple-choice",
        question:
          "Which type of matrix organisational structure shares characteristics with a projectized organisation?",
        options: [
          "Weak matrix",
          "Balanced matrix",
          "Strong matrix",
          "Functional matrix",
        ],
        correctIndex: 2,
        explanation:
          "In a strong matrix, the PM has full authority and a full-time role, controls the budget, and has a full-time team — characteristics shared with projectized organisations.",
        difficulty: "medium",
      },
      {
        id: "l2-mc-10",
        type: "multiple-choice",
        question:
          "The concept phase of a project life cycle includes all of the following EXCEPT:",
        options: [
          "A high-level summary management plan",
          "A preliminary cost estimate",
          "A definitive, accurate budget",
          "A work breakdown structure developed to two levels",
        ],
        correctIndex: 2,
        explanation:
          "A definitive, accurate budget is created during the implementation phase. The concept phase only has a preliminary cost estimate.",
        difficulty: "medium",
      },
    ],
  },

  // ===== SECTION 3: Development Life Cycles (Lecture 3) =====
  {
    id: "dev-life-cycles",
    title: "Development Life Cycles",
    subtitle: "Lecture 3 — SDLC, Waterfall, Agile, Spiral, RAD & more",
    icon: "RefreshCw",
    color: "#CE82FF",
    questions: [
      // --- TRUE/FALSE (10) ---
      {
        id: "l3-tf-1",
        type: "true-false",
        question:
          "A systems development life cycle (SDLC) is a framework for describing the phases of developing information systems.",
        answer: true,
        explanation:
          "The SDLC is a conceptual model and framework describing the stages involved in information system development, from feasibility to maintenance.",
        difficulty: "easy",
      },
      {
        id: "l3-tf-2",
        type: "true-false",
        question:
          "In the waterfall model, developers can go back to a previous phase if issues are discovered.",
        answer: false,
        explanation:
          "The waterfall model is linear and sequential — once a phase is completed, you move to the next but cannot go back to the previous phase.",
        difficulty: "easy",
      },
      {
        id: "l3-tf-3",
        type: "true-false",
        question:
          "The spiral model is primarily used for small, simple projects with well-defined requirements.",
        answer: false,
        explanation:
          "The spiral model is used for projects that are large and complex. Its special feature is risk handling through prototyping at each iteration.",
        difficulty: "easy",
      },
      {
        id: "l3-tf-4",
        type: "true-false",
        question:
          "In the incremental project life cycle, the deliverable is complete after the first iteration.",
        answer: false,
        explanation:
          "In the incremental life cycle, the deliverable is NOT complete until after the final iteration. Functionality is added through a series of iterations within a set time frame.",
        difficulty: "medium",
      },
      {
        id: "l3-tf-5",
        type: "true-false",
        question:
          "A hybrid project life cycle combines elements of both predictive (waterfall) and Agile methodologies.",
        answer: true,
        explanation:
          "A hybrid approach uses waterfall for high-level planning (deadlines, milestones, contracts) and Agile for execution (backlogs, sprints, iterations).",
        difficulty: "easy",
      },
      {
        id: "l3-tf-6",
        type: "true-false",
        question:
          "The most notable feature of the spiral model is risk handling, where risks are identified and resolved through prototyping in each phase.",
        answer: true,
        explanation:
          "Risk handling is the spiral model's most special feature. Risks are identified in each phase and resolved through prototyping.",
        difficulty: "medium",
      },
      {
        id: "l3-tf-7",
        type: "true-false",
        question:
          "In a predictive (waterfall) life cycle, changes to scope are freely encouraged after the requirements have been defined and baselined.",
        answer: false,
        explanation:
          "In the predictive model, changes to scope are carefully managed and restricted after requirements are defined. Risk is tightly controlled.",
        difficulty: "easy",
      },
      {
        id: "l3-tf-8",
        type: "true-false",
        question:
          "The Rapid Application Development (RAD) methodology emphasises comprehensive documentation over quick prototyping.",
        answer: false,
        explanation:
          "RAD emphasises quick prototyping and iterative development. Its primary goal is to reduce development time and costs through rapid delivery of working prototypes.",
        difficulty: "easy",
      },
      {
        id: "l3-tf-9",
        type: "true-false",
        question:
          "System design bridges the gap between requirements analysis and system development in the SDLC.",
        answer: true,
        explanation:
          "System design transforms user needs and functional specifications into a detailed technical plan that guides the development team.",
        difficulty: "medium",
      },
      {
        id: "l3-tf-10",
        type: "true-false",
        question:
          "In the adaptive (Agile) project life cycle, a useable product is produced at the end of each iteration.",
        answer: true,
        explanation:
          "In adaptive/Agile life cycles, stakeholders approve scope before each iteration, and a useable product is produced at the end of each one.",
        difficulty: "easy",
      },
      // --- MULTIPLE CHOICE (10) ---
      {
        id: "l3-mc-1",
        type: "multiple-choice",
        question:
          "The SDLC consists of several stages. Which of the following is the correct order of the first four stages?",
        options: [
          "Planning, Analysis, Development, Design",
          "Analysis, Planning, Design, Development",
          "Design, Analysis, Planning, Development",
          "Planning, Design, Analysis, Development",
        ],
        correctIndex: 1,
        explanation:
          "The correct order is: Analysis, Planning, Design, Development, Testing, Implementation, Maintenance, Evaluation, Disposal.",
        difficulty: "medium",
      },
      {
        id: "l3-mc-2",
        type: "multiple-choice",
        question:
          "Which development model has characteristics of both iterative and waterfall models and is used for large, complex projects?",
        options: [
          "Prototype model",
          "RAD model",
          "Spiral model",
          "Incremental model",
        ],
        correctIndex: 2,
        explanation:
          "The spiral model combines characteristics of both iterative and waterfall models and is specifically used for large, complex projects with risk handling.",
        difficulty: "easy",
      },
      {
        id: "l3-mc-3",
        type: "multiple-choice",
        question:
          "Prototyping in software development is primarily used for:",
        options: [
          "Writing final production code",
          "Clarifying user requirements for operational software",
          "Replacing the need for a testing phase",
          "Automating the deployment process",
        ],
        correctIndex: 1,
        explanation:
          "Prototyping is used for developing software prototypes to clarify user requirements. It involves feedback, testing, and continuous improvement of requirements.",
        difficulty: "easy",
      },
      {
        id: "l3-mc-4",
        type: "multiple-choice",
        question: "The disposal stage of the SDLC involves:",
        options: [
          "Monitoring the system for bugs and performance issues",
          "Evaluating whether the system meets initial requirements",
          "Plans to discard system information, hardware, and software and transition to a new system",
          "Training end users on the deployed system",
        ],
        correctIndex: 2,
        explanation:
          "Disposal is when plans are initiated to discard system information, hardware, and software in transition to a new system. Information must be disposed of securely.",
        difficulty: "easy",
      },
      {
        id: "l3-mc-5",
        type: "multiple-choice",
        question:
          "RAD tools include all of the following EXCEPT:",
        options: [
          "CASE (Computer-Aided Software Engineering)",
          "JRP (Joint Requirements Planning)",
          "JAD (Joint Application Design)",
          "PERT (Program Evaluation and Review Technique)",
        ],
        correctIndex: 3,
        explanation:
          "PERT is a scheduling technique, not a RAD tool. RAD uses CASE, JRP, and JAD to facilitate rapid prototyping and code generation.",
        difficulty: "medium",
      },
      {
        id: "l3-mc-6",
        type: "multiple-choice",
        question:
          "In an adaptive (Agile) project life cycle, which statement is TRUE?",
        options: [
          "The full scope is defined and locked at the start of the project",
          "A useable product is produced at the end of each iteration",
          "Changes to scope are restricted after the first iteration",
          "The final product is delivered only at the end of the project",
        ],
        correctIndex: 1,
        explanation:
          "In adaptive/Agile life cycles, stakeholders approve scope before each iteration, a useable product is produced at the end of each, and the final iteration is accepted by the stakeholder.",
        difficulty: "easy",
      },
      {
        id: "l3-mc-7",
        type: "multiple-choice",
        question:
          "The key difference between iterative and incremental project life cycles is:",
        options: [
          "Iterative projects never produce working software; incremental projects do",
          "Iterative projects refine through repeated cycles; incremental projects deliver functional pieces over time",
          "There is no difference — the terms are interchangeable",
          "Incremental projects use sprints; iterative projects use phases",
        ],
        correctIndex: 1,
        explanation:
          "Iterative projects refine the product through repeated cycles to add functionality. Incremental projects deliver functional increments over time, with the full deliverable complete only after the final iteration.",
        difficulty: "medium",
      },
      {
        id: "l3-mc-8",
        type: "multiple-choice",
        question:
          "Which of the following is NOT a stated purpose of the prototype model?",
        options: [
          "Testing ideas before the final product is created",
          "Obtaining feedback from users and stakeholders",
          "Producing final production-ready code for deployment",
          "Reducing time and development costs by identifying problems early",
        ],
        correctIndex: 2,
        explanation:
          "Prototyping is for idea testing, gathering feedback, reducing costs, improving communication, and convincing stakeholders — not producing production-ready code.",
        difficulty: "medium",
      },
      {
        id: "l3-mc-9",
        type: "multiple-choice",
        question:
          "In the hybrid project life cycle, the waterfall approach is used specifically for:",
        options: [
          "Day-to-day task execution within sprints",
          "High-level deadlines, deliverables, and contracts with customers",
          "Writing and testing source code",
          "Managing the product backlog",
        ],
        correctIndex: 1,
        explanation:
          "In a hybrid approach, waterfall is used ONLY for high-level deadlines, deliverables, milestones, and contracts. Agile is then applied for execution through sprints and backlogs.",
        difficulty: "medium",
      },
      {
        id: "l3-mc-10",
        type: "multiple-choice",
        question:
          "One major problem with the prototype model is that:",
        options: [
          "It does not allow for user feedback",
          "If end users are not satisfied, a new prototype must be created, consuming additional time and money",
          "It cannot be used for software applications",
          "It eliminates the need for requirements gathering",
        ],
        correctIndex: 1,
        explanation:
          "If end users are not satisfied with the prototype, a new one must be created. This cycle can consume considerable time and money.",
        difficulty: "medium",
      },
    ],
  },

  // ===== SECTION 4: Integration Management (Lecture 4) =====
  {
    id: "integration-management",
    title: "Integration Management",
    subtitle: "Lecture 4 — Charter, PM plan, change control & closing",
    icon: "Layers",
    color: "#FF9600",
    questions: [
      // --- TRUE/FALSE (10) ---
      {
        id: "l4-tf-1",
        type: "true-false",
        question:
          "Project integration management involves coordinating all of the other project management knowledge areas throughout the project life cycle.",
        answer: true,
        explanation:
          "Integration management ensures all elements of a project come together at the right time. It coordinates across all other knowledge areas.",
        difficulty: "easy",
      },
      {
        id: "l4-tf-2",
        type: "true-false",
        question:
          "A project charter is a document that informally suggests the potential existence of a project.",
        answer: false,
        explanation:
          "A project charter formally recognises the existence of a project and provides direction on the project's objectives and management.",
        difficulty: "easy",
      },
      {
        id: "l4-tf-3",
        type: "true-false",
        question:
          "The project management plan should be static and resistant to change once it has been approved.",
        answer: false,
        explanation:
          "Project management plans should be dynamic, flexible, and subject to change when the environment or project changes.",
        difficulty: "easy",
      },
      {
        id: "l4-tf-4",
        type: "true-false",
        question:
          "Tacit knowledge is easy to express and communicate using words, numbers, or pictures.",
        answer: false,
        explanation:
          "That describes explicit knowledge. Tacit knowledge is difficult to express, personal, and deals with experience, competence, thinking, and observation.",
        difficulty: "medium",
      },
      {
        id: "l4-tf-5",
        type: "true-false",
        question:
          "A baseline is the starting point, a measurement, or an observation that is documented so that it can be used for future comparison.",
        answer: true,
        explanation:
          "The project management plan provides the baseline for identifying and controlling project changes.",
        difficulty: "easy",
      },
      {
        id: "l4-tf-6",
        type: "true-false",
        question:
          "The majority of time and budget on a project is usually spent on the execution phase.",
        answer: true,
        explanation:
          "Execution is where the bulk of project resources are consumed. The PM needs to focus on leading the team and managing stakeholder relationships during this phase.",
        difficulty: "easy",
      },
      {
        id: "l4-tf-7",
        type: "true-false",
        question:
          "Enterprise environmental factors include relevant industry or government standards, the organisation's infrastructure, and marketplace conditions.",
        answer: true,
        explanation:
          "These are the key enterprise environmental factors that senior management and managers must review when developing a project charter.",
        difficulty: "medium",
      },
      {
        id: "l4-tf-8",
        type: "true-false",
        question:
          "The three main objectives of integrated change control are: influencing factors that create changes, determining that change has occurred, and managing actual changes as they occur.",
        answer: true,
        explanation:
          "These are the three objectives. The first ensures changes are beneficial, the second requires knowing project status, and the third involves managing changes with discipline.",
        difficulty: "medium",
      },
      {
        id: "l4-tf-9",
        type: "true-false",
        question:
          "The closing phase of a project requires the project manager to finalise all activities and transfer documentation to the project library.",
        answer: true,
        explanation:
          "The final integration management process requires finalising all activities, transferring completed or cancelled work to stakeholders, and submitting documentation to the project library.",
        difficulty: "easy",
      },
      {
        id: "l4-tf-10",
        type: "true-false",
        question:
          "Organisational process assets include only the formal plans and policies of an organisation.",
        answer: false,
        explanation:
          "Organisational process assets include both formal AND informal plans, policies, procedures, guidelines, information systems, and historical information.",
        difficulty: "medium",
      },
      // --- MULTIPLE CHOICE (10) ---
      {
        id: "l4-mc-1",
        type: "multiple-choice",
        question:
          "How many main processes enable the completion of the project integration management phase?",
        options: ["Five", "Six", "Seven", "Eight"],
        correctIndex: 2,
        explanation:
          "There are seven: develop charter, develop PM plan, direct and manage work, manage knowledge, monitor and control, perform integrated change control, and close the project.",
        difficulty: "easy",
      },
      {
        id: "l4-mc-2",
        type: "multiple-choice",
        question:
          "Which of the following is NOT an input to developing a project charter?",
        options: [
          "A business case",
          "Agreements or contracts",
          "A detailed work breakdown structure",
          "Enterprise environmental factors",
        ],
        correctIndex: 2,
        explanation:
          "A detailed WBS is developed later during scope management. Charter inputs include the business case, benefits management plan, agreements, environmental factors, and process assets.",
        difficulty: "medium",
      },
      {
        id: "l4-mc-3",
        type: "multiple-choice",
        question: "The benefits management plan describes:",
        options: [
          "The project team's compensation and rewards structure",
          "How and when the projected benefits of the project will be delivered and managed",
          "The cost-benefit analysis of the project versus alternatives",
          "The expected return on investment for shareholders",
        ],
        correctIndex: 1,
        explanation:
          "The benefits management plan covers target benefits, strategic alignment, timeframe for realising benefits, benefits owner, metrics, assumptions, and risk.",
        difficulty: "easy",
      },
      {
        id: "l4-mc-4",
        type: "multiple-choice",
        question:
          "Explicit knowledge differs from tacit knowledge in that explicit knowledge is:",
        options: [
          "Based on personal experience and observation",
          "Difficult to express and share",
          "Easily communicated using words, numbers, or pictures",
          "Only acquired through years of practice",
        ],
        correctIndex: 2,
        explanation:
          "Explicit knowledge is visible and easy to communicate, store, and distribute. Tacit knowledge is invisible, personal, and based on experience.",
        difficulty: "easy",
      },
      {
        id: "l4-mc-5",
        type: "multiple-choice",
        question:
          "Which integration management process involves identifying, evaluating, and managing changes throughout the project life cycle?",
        options: [
          "Monitoring and controlling project work",
          "Directing and managing project work",
          "Performing integrated change control",
          "Closing the project or phase",
        ],
        correctIndex: 2,
        explanation:
          "Integrated change control specifically focuses on identifying, evaluating, and managing changes. Monitoring and controlling is about overseeing performance objectives.",
        difficulty: "easy",
      },
      {
        id: "l4-mc-6",
        type: "multiple-choice",
        question:
          "The final project report includes all of the following topics EXCEPT:",
        options: [
          "Summary level description of the project",
          "Cost objectives and verification of delivery within budget",
          "Detailed technical specifications for future maintenance",
          "Summary of risks and mitigation actions encountered",
        ],
        correctIndex: 2,
        explanation:
          "The final report includes summary description, scope/quality/cost objectives, benefits achieved, and risk summary — not detailed technical specifications.",
        difficulty: "medium",
      },
      {
        id: "l4-mc-7",
        type: "multiple-choice",
        question:
          "A project charter should include at minimum all of the following EXCEPT:",
        options: [
          "The project title and date of authorisation",
          "A summary schedule including start and end dates",
          "Detailed user acceptance test cases",
          "A roles and responsibilities matrix",
        ],
        correctIndex: 2,
        explanation:
          "The charter includes title, dates, PM details, summary schedule, budget, success criteria, approach summary, roles matrix, and stakeholder signatures — not detailed test cases.",
        difficulty: "medium",
      },
      {
        id: "l4-mc-8",
        type: "multiple-choice",
        question:
          "Managing project knowledge uses existing knowledge and creates new knowledge primarily to:",
        options: [
          "Build a comprehensive project documentation library",
          "Achieve project objectives and contribute to organisational learning",
          "Satisfy audit and compliance requirements",
          "Train new team members on project tools",
        ],
        correctIndex: 1,
        explanation:
          "The purpose of managing project knowledge is to achieve the project's objectives and contribute to organisational learning.",
        difficulty: "medium",
      },
      {
        id: "l4-mc-9",
        type: "multiple-choice",
        question:
          "On large projects, project managers often say that 90% of the job is:",
        options: [
          "Technical problem-solving and debugging",
          "Communicating and managing changes",
          "Budget analysis and cost reporting",
          "Writing project documentation",
        ],
        correctIndex: 1,
        explanation:
          "On large projects, many PMs say 90% of the job is communicating and managing changes. Changes are inevitable, so a process to monitor and control them is essential.",
        difficulty: "easy",
      },
      {
        id: "l4-mc-10",
        type: "multiple-choice",
        question:
          "In an agile/adaptive environment, the project manager's expectations:",
        options: [
          "Change significantly as Agile eliminates the need for a PM",
          "Do not change, but control of detailed product planning and delivery is delegated to the team",
          "Are limited to budget management only",
          "Expand to include writing all user stories",
        ],
        correctIndex: 1,
        explanation:
          "PM expectations remain the same in adaptive environments, but detailed planning and delivery control is delegated to the team. The PM focuses on collaborative decision-making.",
        difficulty: "medium",
      },
    ],
  },

  // ===== SECTION 5: Scope Management (Lecture 5) =====
  {
    id: "scope-management",
    title: "Scope Management",
    subtitle: "Lecture 5 — Requirements, WBS, validation & failure causes",
    icon: "Target",
    color: "#FF4B4B",
    questions: [
      // --- TRUE/FALSE (10) ---
      {
        id: "l5-tf-1",
        type: "true-false",
        question:
          "Scope refers to all the work involved in creating the products of a project and the processes used to create them.",
        answer: true,
        explanation:
          "This is the definition of project scope — encompassing all work and processes required to complete the project successfully.",
        difficulty: "easy",
      },
      {
        id: "l5-tf-2",
        type: "true-false",
        question:
          "A work breakdown structure (WBS) is a deliverable-oriented grouping of work that defines the total scope of the project.",
        answer: true,
        explanation:
          "The WBS is a foundation document that provides the basis for planning and managing project schedules, costs, resources, and changes.",
        difficulty: "easy",
      },
      {
        id: "l5-tf-3",
        type: "true-false",
        question:
          "Work not included in the WBS should still be performed if the project team deems it necessary for quality.",
        answer: false,
        explanation:
          "Work should NOT be done on a project if it is not included in the WBS. The WBS defines the total scope of the project.",
        difficulty: "medium",
      },
      {
        id: "l5-tf-4",
        type: "true-false",
        question:
          "Scope validation involves formal acceptance of the completed project deliverables.",
        answer: true,
        explanation:
          "Scope validation ensures deliverables meet stakeholder expectations and fulfil specified requirements through formal acceptance.",
        difficulty: "easy",
      },
      {
        id: "l5-tf-5",
        type: "true-false",
        question:
          "Scope creep occurs when additional features are requested beyond the initial agreement, expanding the project scope.",
        answer: true,
        explanation:
          "Scope creep causes confusion, schedule and budget overruns, and extra work. Small changes gradually expand beyond the initial agreement.",
        difficulty: "easy",
      },
      {
        id: "l5-tf-6",
        type: "true-false",
        question:
          "The requirements management plan documents how project requirements will be analysed, documented, and managed.",
        answer: true,
        explanation:
          "The requirements management plan includes how to plan, track, report requirements activities, perform configuration management, prioritise requirements, and use metrics.",
        difficulty: "easy",
      },
      {
        id: "l5-tf-7",
        type: "true-false",
        question:
          "Poor scope definition primarily causes schedule delays but has no significant impact on project costs.",
        answer: false,
        explanation:
          "Poor scope definition causes higher project costs, rework, schedule delays, and material failure. It affects multiple project dimensions.",
        difficulty: "medium",
      },
      {
        id: "l5-tf-8",
        type: "true-false",
        question:
          "Studies indicate that approximately 31% of projects are cancelled before product launch.",
        answer: true,
        explanation:
          "Despite significant advancements in development tools and methodologies, the failure rate remains alarmingly high at 31% cancellation before launch.",
        difficulty: "medium",
      },
      {
        id: "l5-tf-9",
        type: "true-false",
        question:
          "Controlling scope involves controlling changes to the project scope only during the closing phase of the project.",
        answer: false,
        explanation:
          "Controlling scope involves controlling changes throughout the entire project life cycle, not just the closing phase.",
        difficulty: "easy",
      },
      {
        id: "l5-tf-10",
        type: "true-false",
        question:
          "One of the benefits of using a WBS is improved risk management, as it helps identify areas where risks are more likely to occur.",
        answer: true,
        explanation:
          "By breaking the project into tasks and activities, the WBS helps identify risk-prone areas and develop strategies to mitigate them before they become major issues.",
        difficulty: "medium",
      },
      // --- MULTIPLE CHOICE (10) ---
      {
        id: "l5-mc-1",
        type: "multiple-choice",
        question:
          "How many main processes are involved in project scope management?",
        options: ["Four", "Five", "Six", "Seven"],
        correctIndex: 2,
        explanation:
          "The six processes are: planning scope management, collecting requirements, defining scope, creating WBS, validating scope, and controlling scope.",
        difficulty: "easy",
      },
      {
        id: "l5-mc-2",
        type: "multiple-choice",
        question:
          "Which of the following is NOT one of the causes of project failure discussed in the lectures?",
        options: [
          "Unclear project requirements",
          "Scope creep",
          "Excessive stakeholder involvement",
          "Lack of end-user participation",
        ],
        correctIndex: 2,
        explanation:
          "The 10 causes listed include unclear requirements, wrong tech stack, lack of communication, underestimated schedule, scope creep, skill gaps, poor PM, unrealistic expectations, lack of end-user participation, and lack of testing — not excessive stakeholder involvement.",
        difficulty: "medium",
      },
      {
        id: "l5-mc-3",
        type: "multiple-choice",
        question:
          "The WBS provides the basis for all of the following EXCEPT:",
        options: [
          "Planning and managing project schedules",
          "Managing project costs and resources",
          "Defining the organisation's strategic objectives",
          "Managing change requests",
        ],
        correctIndex: 2,
        explanation:
          "The WBS provides the basis for schedules, costs, resources, and change requests. Strategic objectives are defined at the organisational level, not by the WBS.",
        difficulty: "medium",
      },
      {
        id: "l5-mc-4",
        type: "multiple-choice",
        question:
          "A requirement in project management is defined as:",
        options: [
          "A task assigned to a team member with a fixed deadline",
          "A condition or capability necessary to be present in a product, service, or result to satisfy a business need",
          "A deliverable that must be approved by the project sponsor",
          "A constraint imposed by the project budget",
        ],
        correctIndex: 1,
        explanation:
          "Requirements include the quantified and documented needs and expectations of the sponsor, customer, and other stakeholders.",
        difficulty: "easy",
      },
      {
        id: "l5-mc-5",
        type: "multiple-choice",
        question:
          "Scope validation in project management helps to achieve all of the following EXCEPT:",
        options: [
          "Ensure deliverables meet stakeholder expectations",
          "Reduce scope creep and resulting risks",
          "Guarantee the project will finish under budget",
          "Build stakeholder trust",
        ],
        correctIndex: 2,
        explanation:
          "Scope validation helps with stakeholder satisfaction, requirements fulfilment, scope creep reduction, documentation accuracy, and trust — but cannot guarantee a project finishes under budget.",
        difficulty: "medium",
      },
      {
        id: "l5-mc-6",
        type: "multiple-choice",
        question:
          "Which cause of project failure is described as additional features being requested that gradually expand beyond the initial agreement?",
        options: [
          "Unclear project requirements",
          "Underestimated schedule",
          "Scope creep",
          "Poor project management",
        ],
        correctIndex: 2,
        explanation:
          "Scope creep is the gradual expansion of project scope through small, seemingly minor feature requests that accumulate beyond the original agreement.",
        difficulty: "easy",
      },
      {
        id: "l5-mc-7",
        type: "multiple-choice",
        question:
          "The purpose of the Work Breakdown Structure includes all of the following EXCEPT:",
        options: [
          "Describing all the work to be done on the project",
          "Defining manageable tasks that can be performed independently",
          "Automatically generating the project budget",
          "Defining reporting relationships within the project",
        ],
        correctIndex: 2,
        explanation:
          "The WBS describes work, defines tasks, assigns responsibilities, defines reporting relationships, and provides a basis for scheduling — but does not automatically generate the budget.",
        difficulty: "easy",
      },
      {
        id: "l5-mc-8",
        type: "multiple-choice",
        question:
          "The scope management plan includes information about all of the following EXCEPT:",
        options: [
          "Preparation of a detailed project scope statement",
          "Creation of a work breakdown structure",
          "The project team's individual performance reviews",
          "Control of requests for changes to the project scope",
        ],
        correctIndex: 2,
        explanation:
          "The scope management plan covers scope statement preparation, WBS creation, WBS approval, formal acceptance of deliverables, and scope change control — not performance reviews.",
        difficulty: "medium",
      },
      {
        id: "l5-mc-9",
        type: "multiple-choice",
        question:
          "Which of the following is the correct sequence of project scope management processes?",
        options: [
          "Define scope, plan scope, collect requirements, create WBS, validate scope, control scope",
          "Plan scope, collect requirements, define scope, create WBS, validate scope, control scope",
          "Collect requirements, plan scope, create WBS, define scope, control scope, validate scope",
          "Plan scope, define scope, collect requirements, validate scope, create WBS, control scope",
        ],
        correctIndex: 1,
        explanation:
          "The correct order is: Plan scope management, Collect requirements, Define scope, Create WBS, Validate scope, Control scope.",
        difficulty: "medium",
      },
      {
        id: "l5-mc-10",
        type: "multiple-choice",
        question:
          "Which benefit of the WBS relates to sharing project information with team members and stakeholders in a clear, structured format?",
        options: [
          "Improved project planning",
          "Better resource allocation",
          "Enhanced communication",
          "Greater project control",
        ],
        correctIndex: 2,
        explanation:
          "Enhanced communication is the WBS benefit that helps share project information clearly, letting people understand both their own role and what others are working on.",
        difficulty: "easy",
      },
    ],
  },

  // ===== SECTION 6: Schedule Management (Lecture 6) =====
  {
    id: "schedule-management",
    title: "Schedule Management",
    subtitle: "Lecture 6 — Dependencies, network diagrams, PERT & Gantt charts",
    icon: "Clock",
    color: "#2BCEAA",
    questions: [
      // --- TRUE/FALSE (10) ---
      {
        id: "l6-tf-1",
        type: "true-false",
        question:
          "A milestone on a project is a significant event that has no duration.",
        answer: true,
        explanation:
          "Milestones are markers with no duration. They take several activities and a lot of work to complete and are useful for setting schedule goals.",
        difficulty: "easy",
      },
      {
        id: "l6-tf-2",
        type: "true-false",
        question:
          "Mandatory dependencies are sometimes referred to as soft logic.",
        answer: false,
        explanation:
          "Mandatory dependencies are referred to as hard logic — they are inherent in the nature of the work. Discretionary dependencies are soft logic.",
        difficulty: "easy",
      },
      {
        id: "l6-tf-3",
        type: "true-false",
        question:
          "External dependencies involve relationships between project activities that are inside the project team's control.",
        answer: false,
        explanation:
          "That describes internal dependencies. External dependencies involve relationships between project and NON-project activities, such as delivery from an external supplier.",
        difficulty: "medium",
      },
      {
        id: "l6-tf-4",
        type: "true-false",
        question:
          "Duration includes the actual amount of time worked on an activity plus elapsed time.",
        answer: true,
        explanation:
          "Duration encompasses both the actual work time and elapsed time. It should not be confused with effort, which is work periods required.",
        difficulty: "easy",
      },
      {
        id: "l6-tf-5",
        type: "true-false",
        question:
          "In the Arrow Diagramming Method (ADM), activities are represented by arrows and nodes are the starting and ending points of activities.",
        answer: true,
        explanation:
          "In ADM, arrows represent activities with durations written alongside, and nodes (circles) represent start/end points. ADM only depicts finish-to-start dependencies.",
        difficulty: "easy",
      },
      {
        id: "l6-tf-6",
        type: "true-false",
        question:
          "A dummy activity in an Activity-on-Arrow network diagram has duration and resource assignments.",
        answer: false,
        explanation:
          "A dummy activity has NO duration and NO resource assignment. They are occasionally needed to show logical relationships between activities.",
        difficulty: "easy",
      },
      {
        id: "l6-tf-7",
        type: "true-false",
        question:
          "The PERT estimate is calculated as (O + 4M + P) / 6, where O is optimistic, M is most likely, and P is pessimistic.",
        answer: true,
        explanation:
          "This is the PERT formula. It weights the most likely estimate (M) four times more than the optimistic and pessimistic estimates.",
        difficulty: "medium",
      },
      {
        id: "l6-tf-8",
        type: "true-false",
        question:
          "Effort and duration mean the same thing in project schedule management.",
        answer: false,
        explanation:
          "Effort is the number of work periods (workdays or hours) required. Duration includes actual time worked PLUS elapsed time. They are distinct concepts.",
        difficulty: "medium",
      },
      {
        id: "l6-tf-9",
        type: "true-false",
        question:
          "Discretionary dependencies should be used with care since they may limit later scheduling options.",
        answer: true,
        explanation:
          "Discretionary (soft logic) dependencies are defined by the project team and should be used carefully as they can restrict future scheduling flexibility.",
        difficulty: "medium",
      },
      {
        id: "l6-tf-10",
        type: "true-false",
        question:
          "In the Precedence Diagramming Method (PDM), activities are placed inside boxes which represent the nodes.",
        answer: true,
        explanation:
          "In PDM, nodes (boxes) contain the activity details including early/late start and finish dates, duration, task number, and cost information.",
        difficulty: "easy",
      },
      // --- MULTIPLE CHOICE (10) ---
      {
        id: "l6-mc-1",
        type: "multiple-choice",
        question:
          "Project schedule management has how many main processes?",
        options: ["Four", "Five", "Six", "Seven"],
        correctIndex: 2,
        explanation:
          "The six processes are: planning schedule management, defining activities, sequencing activities, estimating activity durations, developing the schedule, and controlling the schedule.",
        difficulty: "easy",
      },
      {
        id: "l6-mc-2",
        type: "multiple-choice",
        question:
          "Which type of dependency is described as inherent in the nature of the work being performed, sometimes referred to as hard logic?",
        options: [
          "Discretionary",
          "External",
          "Mandatory",
          "Internal",
        ],
        correctIndex: 2,
        explanation:
          "Mandatory dependencies are hard logic — they are inherent in the nature of the work. For example, you cannot test code until after it is written.",
        difficulty: "easy",
      },
      {
        id: "l6-mc-3",
        type: "multiple-choice",
        question: "A finish-to-start dependency means:",
        options: [
          "The successor must start before the predecessor can finish",
          "Both activities must start at the same time",
          "The predecessor must finish before the successor can start",
          "Both activities must finish at the same time",
        ],
        correctIndex: 2,
        explanation:
          "In a finish-to-start (FS) relationship, the predecessor ('from' activity) must finish before the successor ('to' activity) can start.",
        difficulty: "easy",
      },
      {
        id: "l6-mc-4",
        type: "multiple-choice",
        question:
          "The triangular distribution formula for three-point estimating is:",
        options: [
          "E = (O + 4M + P) / 6",
          "E = (O + M + P) / 3",
          "E = (O + P) / 2",
          "E = (P - O) / 6",
        ],
        correctIndex: 1,
        explanation:
          "The triangular estimate uses a simple average: E = (O + M + P) / 3. The PERT formula (O + 4M + P) / 6 gives more weight to the most likely estimate.",
        difficulty: "easy",
      },
      {
        id: "l6-mc-5",
        type: "multiple-choice",
        question:
          "In the Arrow Diagramming Method (ADM), when two or more activities follow a single node, this is called:",
        options: ["A merge", "A burst", "A dummy", "A float"],
        correctIndex: 1,
        explanation:
          "A burst occurs when two or more activities follow a single node. A merge occurs when two or more nodes precede a single node.",
        difficulty: "medium",
      },
      {
        id: "l6-mc-6",
        type: "multiple-choice",
        question:
          "Which of the following is NOT one of the four types of task dependencies?",
        options: [
          "Mandatory",
          "Discretionary",
          "Parallel",
          "External",
        ],
        correctIndex: 2,
        explanation:
          "The four types are mandatory, discretionary, external, and internal. 'Parallel' is not a dependency type.",
        difficulty: "easy",
      },
      {
        id: "l6-mc-7",
        type: "multiple-choice",
        question: "PERT is primarily used when:",
        options: [
          "The project has a fixed and certain timeline",
          "Activity durations cannot be estimated with certainty",
          "The project uses only mandatory dependencies",
          "Resources are unlimited and freely available",
        ],
        correctIndex: 1,
        explanation:
          "PERT is a statistical tool used when you cannot accurately predict activity durations. It uses three-point estimation to account for uncertainty.",
        difficulty: "medium",
      },
      {
        id: "l6-mc-8",
        type: "multiple-choice",
        question:
          "The standard deviation in PERT is calculated as:",
        options: [
          "SD = (O + P) / 6",
          "SD = (P - O) / 6",
          "SD = (P + 4M + O) / 6",
          "SD = (P - O) / 3",
        ],
        correctIndex: 1,
        explanation:
          "The PERT standard deviation formula is SD = (P - O) / 6, where P is pessimistic and O is optimistic.",
        difficulty: "medium",
      },
      {
        id: "l6-mc-9",
        type: "multiple-choice",
        question:
          "Activity attributes provide schedule-related information including all of the following EXCEPT:",
        options: [
          "Predecessors and successors",
          "Resource requirements",
          "The project's total budget allocation",
          "Constraints, imposed dates, and assumptions",
        ],
        correctIndex: 2,
        explanation:
          "Activity attributes include predecessors, successors, logical relationships, leads/lags, resource requirements, constraints, dates, and assumptions — not total budget allocation.",
        difficulty: "medium",
      },
      {
        id: "l6-mc-10",
        type: "multiple-choice",
        question:
          "Which dependency relationship requires the 'from' activity to start before the 'to' activity can be finished?",
        options: [
          "Finish-to-start",
          "Start-to-start",
          "Finish-to-finish",
          "Start-to-finish",
        ],
        correctIndex: 3,
        explanation:
          "In a start-to-finish (SF) relationship, the 'from' activity must START before the 'to' activity can be FINISHED.",
        difficulty: "medium",
      },
    ],
  },

  // ===== SECTION 7: Practical Application (Scenario) =====
  {
    id: "practical-application",
    title: "Practical Application",
    subtitle: "Scenario — Apply all you've learned to a real project",
    icon: "BriefcaseBusiness",
    color: "#FFC800",
    scenarioText: `DigitalBridge Solutions is a medium-sized technology company that has been contracted to develop a cloud-based Learning Management System (LMS) for a university consortium. The project has a total budget of £500,000 and must be completed within 6 months.

The LMS must handle student registrations, course materials delivery, online assessments, video lecture hosting, and grade management. The university consortium's existing student records system runs on legacy infrastructure that the new LMS must integrate with.

The CEO has appointed Sarah, a senior developer, as the project lead. The team includes:
• Tom, a junior developer known for excellent code, designated as ScrumMaster
• Priya, a UX/UI designer
• Marcus, a database specialist
• Li, the quality assurance manager
• James, from the finance department

The company has decided to use Agile/Scrum. Sprints will be every two weeks, with a Minimum Viable Product (MVP) to be delivered in the first 8 weeks (4 sprints). The MVP budget is £180,000.

Management has expressed concern about the tight deadline and frequently requests progress updates. Some stakeholders have already begun requesting additional features not in the original specification. The university consortium has also insisted on compatibility with their legacy student records database.

The project team has estimated the following for developing the online assessment module:
• Optimistic estimate: 12 working days
• Most likely estimate: 18 working days
• Pessimistic estimate: 30 working days

After one month of work, the accountants provide the following Earned Value Management data:
• PV (Planned Value): £100,000
• EV (Earned Value): £90,000
• AC (Actual Cost): £110,000`,
    questions: [
      {
        id: "sc-1",
        type: "scenario",
        scenario: "",
        question:
          "Based on the scenario, which of Obeng's project types best describes the DigitalBridge LMS project?",
        options: [
          "Painting by Numbers — both what and how are well understood",
          "Movie-type — processes are clear but the outcome is uncertain",
          "Quest-type — what is needed is clear but how to achieve it involves uncertainty",
          "Fog-type — neither what nor how is understood",
        ],
        correctIndex: 2,
        explanation:
          "The consortium knows what it wants (an LMS with specific features), but the how involves uncertainty — legacy integration challenges, new technology decisions, and an untested Agile approach at the company.",
        difficulty: "medium",
      },
      {
        id: "sc-2",
        type: "scenario",
        scenario: "",
        question:
          "Which organisational structure would be MOST appropriate for DigitalBridge to run this project effectively?",
        options: [
          "Functional — each department handles its own piece",
          "Weak matrix — a coordinator oversees loosely",
          "Strong matrix or projectized — the PM has full authority and dedicated resources",
          "No formal structure is needed for Agile projects",
        ],
        correctIndex: 2,
        explanation:
          "Given the tight deadline, dedicated budget, and cross-functional team, a strong matrix or projectized structure gives Sarah the authority and resource control needed.",
        difficulty: "medium",
      },
      {
        id: "sc-3",
        type: "scenario",
        scenario: "",
        question:
          "The company chose Agile/Scrum for this project. Which of the following is the most appropriate justification?",
        options: [
          "The requirements are fully defined and will not change",
          "Agile is the cheapest methodology to implement",
          "Requirements may evolve and the client needs a working version quickly through iterative delivery",
          "Agile eliminates the need for project planning",
        ],
        correctIndex: 2,
        explanation:
          "Agile/Scrum is appropriate when requirements may change and stakeholders need working software delivered iteratively. The MVP approach aligns with this.",
        difficulty: "easy",
      },
      {
        id: "sc-4",
        type: "scenario",
        scenario: "",
        question:
          "In the context of Scrum, Sarah's role as the project lead corresponds to which Scrum role?",
        options: [
          "Scrum Master",
          "Product Owner",
          "Sprint Manager",
          "Technical Lead",
        ],
        correctIndex: 1,
        explanation:
          "Sarah, as the project lead who manages stakeholder expectations and prioritises work, fills the Product Owner role. Tom was separately designated as ScrumMaster.",
        difficulty: "easy",
      },
      {
        id: "sc-5",
        type: "scenario",
        scenario: "",
        question:
          "Which process of project integration management should be completed FIRST before any project work begins?",
        options: [
          "Develop the project management plan",
          "Perform integrated change control",
          "Develop the project charter",
          "Close the project or phase",
        ],
        correctIndex: 2,
        explanation:
          "The project charter is the first process — it formally authorises the project and provides direction on objectives and management before any other planning or execution begins.",
        difficulty: "easy",
      },
      {
        id: "sc-6",
        type: "scenario",
        scenario: "",
        question:
          "The stakeholders requesting additional features not in the original specification is an example of:",
        options: [
          "Progressive elaboration",
          "Scope validation",
          "Scope creep",
          "Requirements gathering",
        ],
        correctIndex: 2,
        explanation:
          "Scope creep occurs when additional features beyond the initial agreement gradually expand the project scope, causing potential budget overruns and delays.",
        difficulty: "easy",
      },
      {
        id: "sc-7",
        type: "scenario",
        scenario: "",
        question:
          "To organise and define the total scope of the LMS project, the team should develop a:",
        options: [
          "Gantt chart",
          "Risk register",
          "Work Breakdown Structure (WBS)",
          "Communications management plan",
        ],
        correctIndex: 2,
        explanation:
          "The WBS is the foundation document that defines the total scope of the project, providing the basis for planning schedules, costs, resources, and change control.",
        difficulty: "easy",
      },
      {
        id: "sc-8",
        type: "scenario",
        scenario: "",
        question:
          "Using the PERT formula, what is the expected duration for developing the online assessment module?",
        options: [
          "18 days",
          "19 days",
          "20 days",
          "24 days",
        ],
        correctIndex: 1,
        explanation:
          "PERT = (O + 4M + P) / 6 = (12 + 4×18 + 30) / 6 = (12 + 72 + 30) / 6 = 114 / 6 = 19 days.",
        difficulty: "medium",
      },
      {
        id: "sc-9",
        type: "scenario",
        scenario: "",
        question:
          "The requirement that the LMS must integrate with the university's legacy student records database represents which type of dependency?",
        options: [
          "Mandatory dependency",
          "Discretionary dependency",
          "External dependency",
          "Internal dependency",
        ],
        correctIndex: 2,
        explanation:
          "External dependencies involve relationships between project and non-project activities. The legacy database is outside the project team's control.",
        difficulty: "medium",
      },
      {
        id: "sc-10",
        type: "scenario",
        scenario: "",
        question:
          "Based on the EVM data, what is the Cost Variance (CV) for the project?",
        options: [
          "+£20,000",
          "-£10,000",
          "-£20,000",
          "+£10,000",
        ],
        correctIndex: 2,
        explanation:
          "CV = EV - AC = £90,000 - £110,000 = -£20,000. A negative CV indicates the project is over budget.",
        difficulty: "medium",
      },
      {
        id: "sc-11",
        type: "scenario",
        scenario: "",
        question:
          "Based on the EVM data, the project is currently:",
        options: [
          "Under budget and ahead of schedule",
          "Over budget and ahead of schedule",
          "Under budget and behind schedule",
          "Over budget and behind schedule",
        ],
        correctIndex: 3,
        explanation:
          "CV = EV - AC = -£20,000 (over budget). SV = EV - PV = £90,000 - £100,000 = -£10,000 (behind schedule). Both variances are negative.",
        difficulty: "hard",
      },
      {
        id: "sc-12",
        type: "scenario",
        scenario: "",
        question:
          "Using the CPI to calculate the Estimate at Completion (EAC), approximately what is the projected total cost of this project?",
        options: [
          "£500,000",
          "£550,000",
          "£611,111",
          "£450,000",
        ],
        correctIndex: 2,
        explanation:
          "CPI = EV / AC = £90,000 / £110,000 = 0.818. EAC = BAC / CPI = £500,000 / 0.818 ≈ £611,111. The project is projected to exceed its budget significantly.",
        difficulty: "hard",
      },
    ],
  },
];
