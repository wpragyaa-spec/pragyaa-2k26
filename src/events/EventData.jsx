// PRAGYAA 2027 events: the single source for the Events page (events.html) and the
// event lists on the homepage (sphere cards and the Events dropdown).
// Edit events here. Fields: id (unique), title, tagline, description, venue, icon
// ("Users" | "Trophy" | "Star"), prizePool, entryFee, members (team size),
// coordinators [{ name, phone }], faculty, registerLink ("/home" = use the site's
// registration page; see src/events/eventUtils.js).
const eventData = {
  Departmental: {
    name: "Departmental Events",
    events: [
      {
        id: "InstruBeats",
        title: "InstruBeats",
        tagline: "Musical Chairs meets Instrumentation",
        description:
          "IESA InstruBeats is an innovative and engaging activity designed to combine entertainment with technical learning. Participants compete in a musical chairs format integrated with instrumentation engineering questions covering sensors, transducers, process control, measurement systems, electronics and industrial automation. The activity aims to improve students' technical awareness, quick thinking, alertness and problem-solving abilities while encouraging healthy competition and active participation. Objectives: promote technical knowledge through interactive learning; develop quick decision-making and problem-solving skills; encourage student participation and teamwork; make instrumentation concepts enjoyable and engaging.",
        venue: "Instrumentation Engineering Department",
        icon: "Users",
        prizePool: 5000,
        entryFee: 49,
        members: "Individual",
        coordinators: [],
        registerLink: "/home"
      },
      {
        id: "Sense & Solve",
        title: "Sense & Solve",
        tagline: "Identify. Explain. Solve.",
        description:
          "A technical quiz designed to evaluate students' knowledge of various instruments, sensors and transducers used in Instrumentation Engineering. Participants will be presented with images or names of different instruments and sensors and will be required to identify them, explain their working principles and specify their respective outputs along with units. Evaluation: Name (1 mark), Working (1 mark), Output & Unit (1 mark). Objective: strengthen fundamental understanding, practical identification skills and technical knowledge through an interactive quiz. Participation: individual or team-based.",
        venue: "Instrumentation Engineering Department",
        icon: "Users",
        prizePool: 5000,
        entryFee: "₹49 individual / ₹149 group (up to 4)",
        members: "Individual or Team (up to 4 members)",
        coordinators: [],
        registerLink: "/home"
      },
      {
        id: "Syntaxia",
        title: "Syntaxia",
        tagline: "Arrange the Blocks, Build the Program",
        description:
          "An interactive, gamified coding challenge where participants solve programming puzzles by arranging pre-defined code blocks to build working programs.",
        venue: "Information Technology Department",
        icon: "Users",
        prizePool: 5000,
        members: "Individual",
        entryFee: "Free",
        coordinators: [],
        faculty: "Dr. A. D. Sawarkar",
        registerLink: "/home"
      },
      {
        id: "Blockbyte",
        title: "Blockbyte",
        tagline: "Logic Games for Coders",
        description:
          "Fun, mini logic-based games that help students connect real-world situations with programming concepts.",
        venue: "Information Technology Department",
        icon: "Users",
        prizePool: 5000,
        members: "Individual",
        entryFee: "Free",
        coordinators: [],
        faculty: "Dr. A. D. Sawarkar",
        registerLink: "/home"
      },
      {
        id: "ITSA",
        title: "DSA Showdown",
        tagline: "DSA Knockout",
        description:
          "Timed coding contest testing DSA and problem-solving skills.",
        venue: "Computer Science & Engineering Department",
        icon: "Users",
        prizePool: 7000,
        entryFee: 99,
        members: 1,
        coordinators: [],
        faculty: "",
        registerLink: "/home"
      },
      {
        id: "Invention Lab 26",
        title: "INVENTION LAB ’26",
        tagline: "Think it. Create it. Demonstrate it.",
        description:
          "An open innovation challenge organised by Team ELITE from 29–31 December 2026 during PRAGYAA 2026. Students build and demonstrate original electronics-based inventions across three categories: Out of the Box, Solve the Unsolved, and Tech Meets Art. Creativity and understanding count more than cost or complexity. Projects are judged on originality, working demo and technical understanding. Participation certificates for all teams. Motto: Think it. Create it. Demonstrate it. Source form has a team-size discrepancy: description says teams of 1–4; entry-fee line says team of 1–5.",
        venue: "Electronics & Telecommunication Department",
        icon: "Users",
        prizePool: 15000,
        entryFee: "₹249 per team",
        members: "upto 5 members",
        coordinators: [],
        registerLink: "/home"
      },
      {
        id: "TESA Style Your Partner",
        title: "STYLE YOUR PARTNER",
        tagline: "Style your partner",
        description:
          "A fun and creative textile-based activity encouraging creativity, fashion sense, teamwork and understanding of textile and apparel styling. Partners receive a theme or styling challenge, coordinate clothing, colours, accessories and appearance, then present and explain their styling concept, materials, colours and design elements. Objectives include creativity, colour coordination, teamwork, communication and practical styling/presentation.",
        venue: "Textile Engineering Department",
        icon: "Users",
        prizePool: 15000,
        entryFee: 199,
        members: "Team of 2 (partners)",
        coordinators: [],
        faculty: "Prof. Devashish Patil",
        registerLink: "/home"
      },
      {
        id: "TESA Tex Quiz",
        title: "TESA-Tex Quiz",
        tagline: "TexQuiz",
        description:
          "Technical and interactive quiz testing textile engineering knowledge. Topics include fibres and yarns, spinning, weaving, knitting, wet processing, textile testing, technical textiles, textile machinery and recent industry developments. Questions may include MCQs, visual identification, technical terms, machinery identification and application-based questions. Aims to strengthen technical knowledge, quick thinking and problem solving.",
        venue: "Textile Engineering Department",
        icon: "Users",
        prizePool: 5000,
        entryFee: "₹99 per person",
        members: "Individual",
        coordinators: [],
        faculty: "Prof. Devashish Patil",
        registerLink: "/home"
      },
      {
        id: "TESA Tex Pitch",
        title: "TESA-Tex Pitch",
        tagline: "Pitch your textile idea",
        description:
          "An interactive pitch event for innovative ideas, solutions, products or concepts related to textile and apparel. Participants present to judges within a time limit, covering technical textiles, sustainable/smart textiles, manufacturing, waste reduction, automation or emerging technologies. They explain the problem, solution, uniqueness, feasibility and applications. Encourages innovation, entrepreneurship, technical communication and problem-solving.",
        venue: "Textile Engineering Department",
        icon: "Users",
        prizePool: 7000,
        members: "Up to 3 members",
        entryFee: 199,
        coordinators: [],
        faculty: "Prof. Devashish Patil",
        registerLink: "/home"
      },
      {
        id: "TESA Draw Your Design",
        title: "TESA – Draw Your Design",
        tagline: "Draw your design",
        description:
          "Creative textile design competition where participants receive an on-the-spot textile theme and drawing sheet and complete a design within the time limit. Participants may use colours, pencils, sketching materials, markers and stationery. Objectives: creativity, drawing/design skills, colour combination, aesthetic sense, innovative ideas and interest in textile/apparel design.",
        venue: "Textile Engineering Department",
        icon: "Users",
        prizePool: 5000,
        entryFee: "₹99 per person",
        members: "Individual",
        coordinators: [],
        faculty: "Prof. Devashish Patil",
        registerLink: "/home"
      },
      {
        id: "MESA Contraption Cascade",
        title: "CONTRAPTION CASCADE",
        tagline: "Chain Reaction Challenge",
        description:
          "Participants design and construct a creative mechanical contraption that performs a sequence of actions through a chain reaction. The objective is to complete a given task using innovative mechanisms and coordinated movements.",
        venue: "Mechanical Engineering Department",
        icon: "Users",
        prizePool: "₹10,000",
        entryFee: "149",
        members: "upto 5 members",
        coordinators: [],
        faculty: "Prof. M. D. Sukre",
        registerLink: "/home"
      },
      {
        id: "MESA CAD Wars",
        title: "CAD WARS",
        tagline: "Design. Innovate. Dominate.",
        description:
          "A computer-aided design competition in which participants demonstrate 3D modelling, drafting and design skills by creating a specified mechanical component or assembly within a given time limit.",
        venue: "Mechanical Engineering Department",
        icon: "Users",
        prizePool: 7000,
        entryFee: "49",
        members: "Individual",
        coordinators: [],
        faculty: "Prof. M. D. Sukre",
        registerLink: "/home"
      },
      {
        id: "MESA Aerocraft Challenge",
        title: "AEROCRAFT CHALLENGE",
        tagline: "Glider-making Competition",
        description:
          "A glider-making competition where participants design and build lightweight gliders using specified materials. Gliders are evaluated based on flight performance, stability, distance and design creativity.",
        venue: "Mechanical Engineering Department",
        icon: "Users",
        prizePool: 5000,
        entryFee: "99",
        members: "Up to 3 members",
        coordinators: [],
        faculty: "Prof. M. D. Sukre",
        registerLink: "/home"
      },
      {
        id: "MESA Gearshift",
        title: "GEARSHIFT – THE GEAR TRAIN CHALLENGE",
        tagline: "The Gear Train Challenge",
        description:
          "A technical puzzle competition based on gear trains. Participants solve problems involving gear ratios, speed, direction of rotation and input-output relationships to determine output speed and motion of different gear arrangements.",
        venue: "Mechanical Engineering Department",
        icon: "Users",
        prizePool: 5000,
        entryFee: "To be decided",
        members: 2,
        coordinators: [],
        faculty: "Prof. M. D. Sukre",
        registerLink: "/home"
      },
      {
        id: "MESA Mechmind",
        title: "MECHMIND – THE MECHANICAL ENGINEERING QUIZ",
        tagline: "The Mechanical Engineering Quiz",
        description:
          "An interactive technical quiz testing mechanical engineering fundamentals, including thermodynamics, fluid mechanics, manufacturing, mechanics, machine design and engineering applications. Multiple rounds include conceptual and problem-solving questions.",
        venue: "Mechanical Engineering Department",
        icon: "Users",
        prizePool: 5000,
        entryFee: "To be decided",
        coordinators: [],
        faculty: "Prof. M. D. Sukre",
        registerLink: "/home"
      },
      {
        id: "EESA Voltage Voyage",
        title: "Voltage Voyage",
        tagline: "Technical Quiz on Core Electrical Concepts",
        description:
          "Competitive quiz on core Electrical Engineering subjects, from fundamentals to advanced topics, testing conceptual clarity, analytical thinking, quick decision-making, technical knowledge, teamwork and time management. Rounds: Basic/Rapid Fire (20 seconds), Medium (30 seconds), Advanced (30 seconds). Individual or teams of up to 4; unique group codes; questions drawn randomly; unanswered questions pass to next team; tie-breaker if needed. Rules prohibit phones, smart watches, calculators unless permitted, reference material and communication between teams; participants must arrive 10 minutes early, maintain discipline, and judges’ decisions are final.",
        venue: "Electrical Engineering Department",
        icon: "Users",
        prizePool: 5000,
        entryFee: 49,
        members: "Individual or Team (up to 4 members)",
        coordinators: [],
        faculty: "Dr. P. S. Jamwal",
        registerLink: "/home"
      },
      {
        id: "EESA Breadboard Buildoff",
        title: "Breadboard Buildoff",
        tagline: "Breadboard Circuit Building",
        description:
          "Hands-on circuit challenge. Participants assemble a provided circuit diagram on a breadboard within a time limit; components supplied by organisers. Individual participation. Evaluation: connection accuracy, component placement and completion time; errors/messy wiring may lose marks. No functional testing. Personal components, pre-assembled circuits, phones and reference materials prohibited; equipment must be handled properly. Judges’ decisions final.",
        venue: "Electrical Engineering Department",
        icon: "Users",
        prizePool: 5000,
        entryFee: 49,
        members: "Individual",
        coordinators: [],
        faculty: "Dr. P. S. Jamwal",
        registerLink: "/home"
      },
      {
        id: "EESA Wire with Spring",
        title: "Wire with Spring",
        tagline: "The Ultimate Test of Precision & Control",
        description:
          "Wire with Spring: The Ultimate Test of Precision & Control. Participants maneuver a handheld loop through a coiled metallic track without completing the circuit. Tests hand-eye coordination, patience and control under pressure. Individual-only participation; time limit set by coordinators. Phones, electronic devices, written notes and external assistance prohibited; misconduct or unfair practice leads to disqualification; judges’ decisions final.",
        venue: "Electrical Engineering Department",
        icon: "Users",
        prizePool: 5000,
        entryFee: 49,
        members: "Individual",
        coordinators: [],
        faculty: "Dr. P. S. Jamwal",
        registerLink: "/home"
      },
      {
        id: "CESA Bridge Building",
        title: "Bridge Building",
        tagline: "Bridge Building",
        description:
          "Classic engineering challenge—design and construct a strong bridge using ice-cream sticks. Show structural skills and compete for maximum load capacity.",
        venue: "Civil Engineering Department",
        icon: "Users",
        prizePool: 7000,
        entryFee: 99,
        members: "Up to 4 members",
        coordinators: [],
        faculty: "Dr. T. P. Bhatkar",
        registerLink: "/home"
      },
      {
        id: "CESA Float a Boat",
        title: "Float a boat",
        tagline: "Float a boat",
        description:
          "Build a boat with provided materials, then test it by applying weights. Find how much load the boat can carry before sinking.",
        venue: "Civil Engineering Department",
        icon: "Users",
        prizePool: 7000,
        entryFee: 99,
        members: 	"Up to 4 members",
        coordinators: [],
        faculty: "Dr. T. P. Bhatkar",
        registerLink: "/home"
      },
      {
        id: "CESA Build Blind",
        title: "Build Blind",
        tagline: "Trust. Guide. Build.",
        description:
          "Two members per team: one blindfolded builder and one guide. Build bridges with ice-cream sticks and Fevicol; test coordination and trust.",
        venue: "Civil Engineering Department",
        icon: "Users",
        prizePool: 5000,
        entryFee: 99,
        members: "Team of 2 members",
        coordinators: [],
        faculty: "Dr. T. P. Bhatkar",
        registerLink: "/home"
      },
      {
        id: "CESA CAD War",
        title: "CAD - WAR",
        tagline: "CAD - WAR",
        description:
          "Convert a single-line plan into a professional double-line plan using CAD tools. Speed, accuracy and drafting skills decide the winner.",
        venue: "Civil Engineering Department",
        icon: "Users",
        prizePool: 5000,
        entryFee: 49,
        members: 1,
        coordinators: [],
        faculty: "Dr. T. P. Bhatkar",
        registerLink: "/home"
      },
      {
        id: "PESA Shark Tank",
        title: "SHARK TANK",
        tagline: "Pitch to the Panel",
        description:
          "A business idea pitching competition where participants present innovative startup ideas related to manufacturing, production engineering, automation, Industry 4.0, and industrial problem-solving. Participants will explain their ideas, business models, feasibility, and potential impact before a panel of judges.",
        venue: "Production Engineering Department",
        icon: "Users",
        prizePool: "₹10,000",
        entryFee: 99,
        members: "Up to 4 members",
        coordinators: [],
        registerLink: "/home"
      },
      {
        id: "PESA Design-a-thon",
        title: "DESIGN-A-THON",
        tagline: "Design Real-World Solutions",
        description:
          "A design-based competition where participants identify real-world engineering problems and develop innovative product or component designs. Participants will demonstrate their creativity, technical knowledge, design thinking, and problem-solving skills through their proposed solutions.",
        venue: "Production Engineering Department",
        icon: "Users",
        prizePool: 10000,
        entryFee: 99,
        members: "Up to 4 members",
        coordinators: [],
        registerLink: "/home"
      },
      {
        id: "PESA Paper Presentation",
        title: "PAPER PRESENTATION",
        tagline: "Technical Paper Presentation",
        description:
          "A technical paper presentation competition where participants present research, innovative ideas, and emerging technologies related to Production Engineering. Topics may include advanced manufacturing, additive manufacturing, lean manufacturing, Industry 4.0, automation, robotics, quality control, and sustainable production. Participants will be evaluated on technical knowledge, innovation, presentation skills, and practical applications.",
        venue: "Production Engineering Department",
        icon: "Users",
        prizePool: 5000,
        entryFee: "49",
        members: "Up to 4 members",
        coordinators: [],
        registerLink: "/home"
      },
      {
        id: "PESA Production Equipment Quiz",
        title: "PRODUCTION EQUIPMENT QUIZ",
        tagline: "Machines, Tools & Technology",
        description:
          "An interactive technical quiz testing participants' knowledge of production equipment, manufacturing machines, industrial tools, and modern production technologies. Questions will cover CNC machines, lathe and milling operations, welding, casting, machining processes, automation, material handling, and industrial applications through multiple rounds.",
        venue: "Production Engineering Department",
        icon: "Users",
        prizePool: 5000,
        entryFee: "49",
        members: "Individual",
        coordinators: [],
        registerLink: "/home"
      },
      {
        id: "ChemTrek",
        title: "CHEMTREK",
        tagline: "Quiztillation",
        description:
          "ChemTrek is the institute-level quiz of Pragyaa, organized by the Chemical Engineering Department. Open to students of all branches and years; teams of 2 to 3 take a trek through science, technology, current affairs, business, history and pop culture, with a light touch of chemical engineering. Tagline: “Quiztillation”. Format: Prelims (written) → Visual and rapid fire → Buzzer round → Final. Key points: Open to all departments; teams of up to 3 members; college ID card mandatory; no mobile phones during rounds.",
        venue: "Chemical Engineering Department",
        icon: "Users",
        prizePool: 5000,
        entryFee: 49,
        members: "Up to 3 members",
        coordinators: [],
        faculty: "Dr. A. P. Chavan",
        registerLink: "/home"
      },
      {
        id: "Solvex 2026",
        title: "SOLVEX-2026",
        tagline: "Solve the Unknown",
        description:
          "Solve X is a problem-solving event of Pragyaa, organized by the Chemical Engineering Department. Teams receive real, unsolved industrial problems, design a solution, prepare a PPT and defend it before a panel of judges. The “X” stands for the unknown that every engineer is trained to solve. Format: Problem statement → Solution development → PPT presentation (7 min) → Judges’ Q&A (3 min). Key points: Open to students of all branches; teams of 2 to 4 members; problem statements provided in advance; original content only (plagiarism leads to disqualification); judged on innovation, feasibility, impact and presentation.",
        venue: "Chemical Engineering Department",
        icon: "Users",
        prizePool: 10000,
        entryFee: 149,
        members: "Team of 2 to 4 members",
        coordinators: [],
        faculty: "Dr. A. P. Chavan",
        registerLink: "/home"
      },
    ],
  },

  creative: {
    name: "Creative Events",
    events: [
      {
        id: "Inno Verse",
        title: "TechDoom Expo",
        tagline: "Multidisciplinary Project Exhibition",
        description:
          "A multidisciplinary project exhibition where students present working models, research projects, prototypes and design solutions. Participants demonstrate how technology and creative engineering can address practical industrial and societal challenges. Projects may cover artificial intelligence, cybersecurity, intelligent automation, renewable energy, mobility, aerospace and affordable agricultural technologies.",
        venue: "Admin First Floor and Top Floor",
        icon: "Trophy",
        prizePool: 15000,
        entryFee: "₹199 per team",
        members: "Up to 5 members",
        coordinators: [],
        registerLink: "/home"
      },
      {
        id: "Vision Edge",
        title: "Apocalypse Vision:Poster protocol",
        tagline: "National Level Poster Presentation",
        description:
          "A national-level poster presentation platform that invites students to communicate innovative ideas, research work and project outcomes. Participants present their concepts through well-structured technical posters, highlighting the problem, proposed approach, key findings and potential impact. The event encourages research aptitude, clear technical communication and solutions for a sustainable and intelligent future.",
        venue: "Admin First Floor",
        icon: "Trophy",
        prizePool: 10000,
        entryFee: "₹199 per team",
        members: "Up to 4 members",
        coordinators: [],
        registerLink: "/home"
      },
      {
        id: "Young Survivors",
        title: "Young survivors: Junior Scientist",
        tagline: "Science Activity for School Students (up to Class 10)",
        description:
          "A science and innovation activity designed for school students of Class 6 to 10. It encourages young learners to explore scientific ideas through experiments, models and hands-on activities. The event aims to build curiosity, problem-solving ability and an early interest in science, technology and innovation.",
        venue: "Admin First and top floor",
        icon: "Star",
        prizePool: "₹20,000",
        members: "Up to 5 members",
        entryFee: "Free",
        coordinators: [],
        registerLink: "/home"
      },
      {
        id: "E-Venture- Startup Expo",
        title: "Startup Expo",
        tagline: "Startup Expo for innovative ventures",
        description:
          "A platform where emerging and active startups showcase their innovative ideas, products, and business solutions. It provides an opportunity for students and visitors to explore startups, interact with entrepreneurs, and understand real-world innovations.",
        venue: "PMC - EMC / Road",
        icon: "Trophy",
        entryFee: 99,
        members: 4,
        coordinators: [],
        registerLink: "https://docs.google.com/forms/d/e/1FAIpQLSecTvhCGS_LQi6Ve6UbWtW7vktkchXH2ON4sh3jomdswLTNew/viewform"
      },
      {
        id: "E-Venture",
        title: "Lightning Pitch",
        tagline: "Lightning pitch competition for startups",
        description:
          "A startup pitching competition where participants present their innovative business ideas in a limited time before a panel of judges. The event aims to encourage entrepreneurship, creativity, and business innovation while providing participants with an opportunity to win exciting prizes.",
        venue: "",
        icon: "Trophy",
        prizePool: "₹35,000",
        members: "Up to 5 members",
        entryFee: 199,
        coordinators: [],
        registerLink: "https://docs.google.com/forms/d/e/1FAIpQLSdQZTh6BkTzeKKF5ZiH9bpUafWRgDeAYq9pPB3FsVetnk4SyA/viewform"
      },
      {
        id: "E-Venture- IPL Auction",
        title: "IPL AUCTION",
        tagline: "Business strategy competition modeled on IPL auction",
        description:
          "An exciting IPL-themed auction competition where participants form teams and bid for cricket players within a given budget to build their strongest possible IPL team. The event tests participants' strategic thinking, decision-making, auction skills, and knowledge of cricket.",
        venue: "Auditorium",
        icon: "Trophy",
        prizePool: 10000,
        entryFee: 299,
        members: "Up to 6 members",
        coordinators: [],
        registerLink: "https://docs.google.com/forms/d/e/1FAIpQLSdwDsIvzLbtEAF1omUdj9abG15dOlCc4e5pltUWCD6T3MzAQA/viewform"
      },
      {
        id: "E-Venture Podcast",
        title: "Entrepreneurial Podcast",
        tagline: "Conversations with successful entrepreneurs",
        description:
          "An interactive podcast session featuring successful entrepreneurs who share their startup journey, experiences, challenges, failures, and achievements. The session aims to inspire students and provide valuable insights into entrepreneurship and the startup ecosystem.",
        venue: "",
        icon: "Star",
        entryFee: "Free",
        coordinators: [],
        registerLink: "/home"
      },
      {
        id: "PRAGYAA Movie Night",
        title: "Zero Hour movie night",
        tagline: "A Journey Through Time & Shadows",
        description:
          "A themed movie-screening event featuring stories that explore science fiction, space, time, heroism and the conflict between justice and chaos. Participants can enjoy a shared cinematic experience through selected films such as Interstellar and The Dark Knight. The event offers an engaging break from technical activities and creates an opportunity for students to connect and unwind.",
        venue: "Auditorium",
        icon: "Star",
        entryFee: "Free",
        coordinators: [],
        registerLink: "/home"
      },
      {
        id: "Combat Arena BGMI",
        title: "BGMI",
        tagline: "Esports Tournament",
        description:
          "A competitive esports event based on BGMI, where players or teams compete in structured matches. Participants use game knowledge, tactical planning, coordination and quick decision-making to outperform their opponents. The competition promotes sportsmanship, teamwork and strategic gaming, with the aim of identifying the strongest performers.",
        venue: "CCF/ Language Lab EXTC Dept",
        icon: "Users",
        prizePool: 5000,
        entryFee: "₹199 per team",
        members: "Individual or Team",
        coordinators: [],
        registerLink: "/home"
      },
      {
        id: "Combat Arena Free Fire",
        title: "Free Fire",
        tagline: "Esports Tournament",
        description:
          "A competitive esports event based on Free Fire, where players or teams compete in exciting battle royale matches. Participants use game knowledge, tactical planning, teamwork and quick decision-making to survive and outperform their opponents. The competition promotes sportsmanship, coordination and strategic gaming, with the aim of identifying the strongest performers.",
        venue: "CCF/ Language Lab EXTC Dept",
        icon: "Users",
        prizePool: 5000,
        entryFee: "₹199 per team",
        members: "Individual or Team",
        coordinators: [],
        registerLink: "/home"
      },
      {
        id: "Combat Arena Valorant",
        title: "Valorant",
        tagline: "Esports Tournament",
        description:
          "A competitive esports event based on Valorant, where players or teams compete in structured tactical matches. Participants use strategic planning, shooting skills, teamwork and effective communication to defeat their opponents. The competition promotes sportsmanship, coordination and tactical thinking, with the aim of identifying the most skilled performers.",
        venue: "CCF/ Language Lab EXTC Dept",
        icon: "Users",
        prizePool: 5000,
        entryFee: "₹199 per team",
        members: "Individual or Team",
        coordinators: [],
        registerLink: "/home"
      },
      {
        id: "Combat Arena COD",
        title: "COD",
        tagline: "Esports Tournament",
        description:
          "Compete for the championship title in our upcoming Call of Duty PC Tournament. Open to players and teams ready to test their skills, this event features organized bracket matches, competitive play, and exciting prizes for the top finishers.",
        venue: "CCF/ Language Lab EXTC Dept",
        icon: "Users",
        prizePool: 5000,
        entryFee: "₹199 per team",
        members: "Individual or Team",
        coordinators: [],
        registerLink: "/home"
      },
      {
        id: "The Final Snap Hunt",
        title: "The Final snap Hunt",
        tagline: "Campus-wide Treasure Hunt",
        description:
          "An interactive campus-wide treasure hunt in which teams follow a sequence of clues, solve puzzles and complete challenges to reach the final objective. Participants must observe carefully, think logically, communicate effectively and manage their time while exploring the campus. The event combines adventure, teamwork and problem-solving in a race against the clock.",
        venue: "Entire Campus",
        icon: "Star",
        prizePool: "₹15,000",
        entryFee: "₹249 per team",
        members: "Up to 5 members",
        coordinators: [],
        registerLink: "/home"
      },
      {
        id: "Chess Chaos",
        title: "Chess Chaos/ Kings fall",
        tagline: "Chess Tournament",
        description:
          "A solo and team chess competition that challenges participants to plan ahead, anticipate opponents’ moves and make sound decisions under pressure. Players compete through strategic gameplay that tests concentration, logical reasoning, patience and foresight. The event provides a platform for chess enthusiasts to demonstrate their skill and sportsmanship.",
        venue: "Gymnasium",
        icon: "Star",
        prizePool: 20000,
        entryFee: "Solo ₹99 / Team ₹249",
        members: "Solo or team of 3 to 4",
        coordinators: [],
        registerLink: "/home"
      },
      {
        id: "Marvel Wisdom",
        title: "Marvel Wisdom",
        tagline: "The Avengers Quiz",
        description:
          "A team-based quiz centred on the Avengers film series and its connected characters, stories and cinematic universe. Teams of two to three participants answer questions that test their memory, observation and knowledge of key events, characters and details from the films. The event combines entertainment with friendly competition and teamwork.",
        venue: "Auditorium",
        icon: "Star",
        entryFee: "₹100 per team",
        members: "Team of 2 to 3 members",
        coordinators: [],
        registerLink: "/home"
      },
      {
        id: "Car Show Down",
        title: "Car show down",
        tagline: "Stunts, Drifts & Precision",
        description:
          "An exciting automotive showdown where skilled drivers showcase their driving skills through thrilling car stunts, drifts, spins, and other spectacular manoeuvres. Participants will compete to demonstrate their vehicle control, precision, creativity, and overall performance. A panel of judges will evaluate each performance based on skill, execution, creativity, and safety, and the best performer will be declared the winner.",
        venue: "PMC - Cooperative Road",
        icon: "Trophy",
        coordinators: [],
        registerLink: "/home"
      },
      {
        id: "Mathlock",
        title: "Mathlock",
        tagline: "Crack the Code",
        description:
          "MATHLOCK is a three-round mathematical challenge organized under PRAGYAA, designed to test participants’ mathematical knowledge, logical reasoning, problemsolving skills, and speed. Participants must solve five questions in each round—Easy, Moderate, and Hard—to uncover secret numerical codes. Successfully cracking each code unlocks the next round, leading to the final challenge. The event promotes teamwork, critical thinking, accuracy, and healthy competition through an exciting, interactive mathematical experience.",
        venue: "",
        icon: "Users",
        prizePool: 7000,
        entryFee: 99,
        members: "Individual or Team of 2 to 3 members",
        coordinators: [],
        registerLink: "/home"
      },
      {
        id: "Math-E-Magic",
        title: "Math-e magic",
        tagline: "Where Numbers Meet Magic",
        description:
          "MATHEMAGIC – Where Numbers Meet Magic Step into the world of MATHEMAGIC, a three-stage mathematical contest presented under PRAGYAA that puts your aptitude, reasoning, and speed to the test. The journey starts with an MCQ round to check your concepts, advances to a written answer round where your method matters as much as your result, and closes with a thrilling rapid fire showdown where quick thinking wins. Open to solo participants and teams alike, the event encourages collaboration, sharp logic, precision, and friendly competition, making mathematics a fun and engaging adventure.",
        venue: "AB6",
        icon: "Users",
        prizePool: 7000,
        entryFee: 99,
        members:"Up to 3 members",
        coordinators: [],
        registerLink: "/home"
      },
      {
        id: "Drone Race",
        title: "Drone Race",
        tagline: "High-Speed Drone Racing",
        description:
          "An exciting high-speed competition where participants pilot their drones through a challenging racecourse filled with obstacles, turns, and checkpoints. Pilots will compete against each other to showcase their flying skills, speed, precision, and control while navigating the course in the shortest possible time. The participant who completes the race fastest with maximum accuracy and successfully clears all obstacles will be declared the winner.",
        venue: "",
        icon: "Trophy",
        prizePool: 20000,
          entryFee: "249",
          members: "Up to 3 members",
        coordinators: [],
        registerLink: "/home"
      },
      {
        id: "HackIT CodeClash",
        title: "CodeClash 3.0",
        tagline: "HackIT Club",
        description:
          "A competitive coding contest where participants solve algorithmic and problem-solving challenges within a fixed time limit.",
        venue: "",
        icon: "Trophy",
        prizePool: 10000,
        entryFee: 99,
        members: "Up to 3 members",
        coordinators: [],
        registerLink: "/home"
      },
      {
        id: "HackIT Patch Wars",
        title: "Patch Wars",
        tagline: "HackIT Club",
        description:
          "A bug-fixing and vulnerability-patching challenge where participants find and fix flaws in provided code under time pressure.",
        venue: "",
        icon: "Trophy",
        prizePool: 10000,
        entryFee: 99,
      	members: "Up to 3 members",
        coordinators: [],
        registerLink: "/home"
      },
    ],
  },
};

export default eventData;
