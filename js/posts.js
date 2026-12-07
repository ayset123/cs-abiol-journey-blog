/**
 * Journey Blog - Post Data Store (posts.js)
 * Contains 8 chronological posts:
 * - 1st Year to 3rd Year (3 posts)
 * - 3rd Year Summer OJT Experience (3 posts)
 * - 4th Year Capstone Thesis (1 post)
 * - Final Reflection (1 post)
 */

const BLOG_POSTS = [
  {
    id: "1st-year",
    order: 1,
    category: "year",
    badge: "1st Year",
    title: "First Year: Writing My First 'Hello, World!' and Surviving Logic",
    date: "Year 1 • Foundations",
    excerpt: "Learning how to think like a programmer through C/Python basics, discrete math, and my first console-based final project.",
    tags: ["C / Python", "Discrete Math", "Logic Formulation", "CLI Project"],
    content: `
      <h3>Key Subjects</h3>
      <p>Freshman year introduced me to the building blocks of Computer Science: Introduction to Computing, Computer Programming 1 &amp; 2, Discrete Mathematics, and Basic Web Design. Moving from simply using software to understanding how loops, conditionals, and memory actually work felt like learning a new language from scratch.</p>

      <h3>Notable Projects</h3>
      <ul>
        <li><strong>Console Student Grade Calculator:</strong> Built a menu-driven CLI application using arrays, functions, and file handling to compute weighted GPAs and export summary reports.</li>
        <li><strong>Personal Portfolio v1:</strong> Created a static multi-page HTML and CSS site without any frameworks to practice semantic tags and box-model layouts.</li>
      </ul>

      <h3>Challenges Faced</h3>
      <p>My biggest hurdle was debugging syntax and logic errors without getting frustrated. A single missing semicolon or an off-by-one loop condition could eat up an entire evening. Transitioning from memorizing code snippets to tracing variables step-by-step on paper took patience.</p>

      <h3>Lessons Learned</h3>
      <p>I learned that writing code is only 30% typing, and the other 70% is reading error messages carefully, breaking problems into smaller functions, and testing edge cases early. Asking questions during lab hours saved me hours of guesswork.</p>
    `
  },
  {
    id: "2nd-year",
    order: 2,
    category: "year",
    badge: "2nd Year",
    title: "Second Year: Data Structures, OOP, and Relational Databases",
    date: "Year 2 • Core CS",
    excerpt: "Moving beyond basic scripts into Object-Oriented Programming, linked lists, trees, and designing normalized SQL databases.",
    tags: ["Java / OOP", "Data Structures", "SQL", "Algorithms"],
    content: `
      <h3>Key Subjects</h3>
      <p>Sophomore year raised the bar significantly with Object-Oriented Programming (OOP), Data Structures and Algorithms, Information Management (DBMS), and Computer Organization. Suddenly, "working code" wasn't enough; it had to be clean, modular, and efficient.</p>

      <h3>Notable Projects</h3>
      <ul>
        <li><strong>Library Inventory System:</strong> Developed a desktop CRUD application applying encapsulation, inheritance, and a normalized MySQL database with foreign key constraints.</li>
        <li><strong>Pathfinding &amp; Sorting Visualizer:</strong> Implemented Bubble Sort, Merge Sort, and Breadth-First Search to compare time complexity (O(n<sup>2</sup>) vs. O(n log n)) in practice.</li>
      </ul>

      <h3>Challenges Faced</h3>
      <p>Pointers, recursion, and database joins initially felt abstract. Designing an Entity-Relationship Diagram (ERD) that didn't break when requirements changed taught me why planning before coding matters so much.</p>

      <h3>Lessons Learned</h3>
      <p>Choosing the right data structure solves half the problem before you even write a loop. I also realized the value of clean naming conventions and separating database logic from the user interface.</p>
    `
  },
  {
    id: "3rd-year",
    order: 3,
    category: "year",
    badge: "3rd Year",
    title: "Third Year: Software Engineering, Full-Stack Web, and Team Git",
    date: "Year 3 • Systems &amp; Teams",
    excerpt: "Collaborating with teammates using Git branches, building REST APIs, and preparing for my 3rd-year summer OJT.",
    tags: ["Software Engineering", "Git & GitHub", "Web Dev", "System Design"],
    content: `
      <h3>Key Subjects</h3>
      <p>Junior year shifted the focus from solo coding to real-world engineering: Software Engineering, Web Systems and Technologies, Operating Systems, and Computer Networks. We spent as much time writing requirements, user stories, and UML diagrams as we did writing code.</p>

      <h3>Notable Projects</h3>
      <ul>
        <li><strong>Campus Event &amp; Attendance Tracker:</strong> Worked in a four-person Agile team to build a responsive web app with role-based access, RESTful endpoints, and automated form validation.</li>
        <li><strong>SE101 Journey Blog:</strong> Designed and coded this responsive blog from scratch using semantic HTML, custom CSS variables, and modular vanilla JavaScript, deployed via GitHub and Vercel/Netlify.</li>
      </ul>

      <h3>Challenges Faced</h3>
      <p>Merge conflicts in Git and inconsistent coding styles across teammates caused late-night headaches before sprint demos. Balancing backend deadlines with responsive mobile layouts required constant communication.</p>

      <h3>Lessons Learned</h3>
      <p>Software engineering is a team sport. Meaningful commit messages, pull request reviews, and clear documentation save everyone's time, which are skills I carried straight into my 3rd-year summer OJT.</p>
    `
  },
  {
    id: "ojt-1",
    order: 4,
    category: "ojt",
    badge: "OJT Post 1",
    title: "OJT Weeks 1–3: Orientation, Networking & Diskless System Setup",
    date: "Aug 3–20, 2026 • OJT Part 1",
    excerpt: "Starting my OJT at VioTech I.T. Solutions with hardware assessments, network topology, IP/MAC configuration, and building a diskless server setup.",
    tags: ["OJT", "Diskless System", "Networking", "Hardware"],
    content: `
      <h3>Week 1: Orientation &amp; Hardware Assessment (40 hrs)</h3>
      <p>During my first week at <strong>VioTech I.T. Solutions</strong> (August 3–7, 2026), we were oriented on the company's departments, policies, and workplace professionalism. We were also given a hands-on hardware task to test our technical skills and apply classroom knowledge in a real workplace setting.</p>

      <h3>Weeks 2–3: Network Topology &amp; Diskless System Setup (90 hrs)</h3>
      <ul>
        <li><strong>Networking &amp; IP/MAC Mapping:</strong> Learned the company's network topology, assigned IP addresses, and gathered MAC addresses of client PCs.</li>
        <li><strong>Diskless Server &amp; Client Configuration:</strong> Configured a diskless system so multiple client PCs boot and operate from a single central server, troubleshooting setup errors until every workstation ran smoothly.</li>
        <li><strong>Application Deployment:</strong> Installed required applications across the client PCs and resolved installation issues.</li>
      </ul>

      <figure class="article-figure">
        <img src="assets/ojt-hardware.jpg" alt="Troubleshooting desktop PC hardware during OJT">
        <figcaption>Hands-on desktop hardware troubleshooting and setup during OJT at VioTech I.T. Solutions.</figcaption>
      </figure>

      <h3>Takeaway</h3>
      <p>Setting up a diskless environment taught me how hardware, IP addressing, and server configuration all depend on each other, and patience and systematic troubleshooting made the difference.</p>
    `
  },
  {
    id: "ojt-2",
    order: 5,
    category: "ojt",
    badge: "OJT Post 2",
    title: "OJT Weeks 4–7: ASPX/C# Software Class, Technical Reports & Agile Sprints",
    date: "Aug 24–Sep 18, 2026 • OJT Part 2",
    excerpt: "Transitioning into web application architecture with ASPX, C#, and Visual Studio 2022, writing technical reports, and building UI in a 5-member Agile team.",
    tags: ["OJT", "C# / ASPX", "Agile Sprints", "UI Design"],
    content: `
      <h3>Weeks 4–5: Software Class &amp; Technical Documentation (90 hrs)</h3>
      <p>In Week 4, we entered Software Class and learned how front-end, back-end, and databases connect in a web application using <strong>ASPX, C#, Visual Studio 2022, Solution Explorer, HTML, server-side controls, Web.config, and connection strings</strong>. In Week 5, we compiled a formal technical report documenting everything from Weeks 1 to 4.</p>

      <h3>Weeks 6–7: Agile Team Development: Sprints 1 &amp; 2 (100 hrs)</h3>
      <ul>
        <li><strong>UI Role in a 5-Member Team:</strong> Joined a 5-person Agile group building a system across four sprints, where I was assigned to design and build the user interface.</li>
        <li><strong>Managing Backlogs:</strong> Sprint 1 brought unexpected errors and unfinished tasks, so in Week 7 we cleared our Sprint 1 backlogs before planning, building, and presenting Sprint 2 features.</li>
      </ul>

      <figure class="article-figure">
        <img src="assets/ojt-workstation.jpg" alt="Working at the VioTech I.T. Solutions workstation">
        <figcaption>Coding and testing system interfaces at my VioTech I.T. Solutions workstation.</figcaption>
      </figure>

      <h3>Takeaway</h3>
      <p>Working in Agile sprints showed me why clear task breakdown, honest progress reviews, and clean file organization keep a team moving forward even when bugs cause delays.</p>
    `
  },
  {
    id: "ojt-3",
    order: 6,
    category: "ojt",
    badge: "OJT Post 3",
    title: "OJT Weeks 8–11: SQL Server, QA Testing, Structured Cabling & Exit Interview",
    date: "Sep 21–Oct 14, 2026 • OJT Part 3",
    excerpt: "Learning Microsoft SQL Server, resolving client PC issues, running QA tests, setting up structured cabling and a networking homelab, and wrapping up 500 OJT hours.",
    tags: ["OJT", "MS SQL Server", "QA Testing", "Structured Cabling"],
    content: `
      <h3>Week 8: Microsoft SQL Server &amp; System Features (50 hrs)</h3>
      <p>While finishing Sprint 2 features, we were introduced to <strong>Microsoft SQL Server</strong>, creating databases, tables, and database functions to see how web applications store, organize, and manage data reliably.</p>

      <h3>Weeks 9–10: Real Client Troubleshooting &amp; QA Testing (100 hrs)</h3>
      <ul>
        <li><strong>Live Client Computer Support:</strong> Diagnosed and troubleshot actual client computers for both hardware and software problems using proper support procedures.</li>
        <li><strong>Quality Assurance (QA):</strong> Tested client systems and our own team application function-by-function to catch errors before deployment.</li>
      </ul>

      <h3>Week 11: Structured Cabling, Homelab &amp; Exit Interview (30 hrs)</h3>
      <ul>
        <li><strong>Structured Cabling &amp; Homelab:</strong> Learned proper data structured cabling in the office and configured a networking homelab for cable management and basic infrastructure practice.</li>
        <li><strong>Exit Interview &amp; Completion:</strong> Wrapped up October 14, 2026 with an exit interview reflecting on our overall growth and thanking the VioTech I.T. Solutions team.</li>
      </ul>

      <h3>Takeaway</h3>
      <p>Completing 500 hours across 11 weeks at VioTech I.T. Solutions bridged classroom theory with real industry work by combining IT support, networking, database management, Agile UI development, and QA testing right before my 4th-year thesis.</p>
    `
  },
  {
    id: "4th-year",
    order: 7,
    category: "year",
    badge: "4th Year",
    title: "Fourth Year: Capstone Thesis, Polish, and Preparing for Industry",
    date: "Year 4 • Capstone Thesis",
    excerpt: "Applying my 3rd-year summer OJT discipline to turn months of research, weighted ranking logic, and defense revisions into a complete thesis.",
    tags: ["Capstone Thesis", "Testing", "Deployment", "Technical Writing"],
    content: `
      <h3>Key Subjects</h3>
      <p>Senior year revolved around Capstone Project / Thesis 1 &amp; 2, Information Assurance and Security, and Emerging Technologies. Coming back from my 3rd-year summer OJT, everything we learned from 1st to 3rd year had to work together under real user testing and panel scrutiny.</p>

      <h3>Notable Projects</h3>
      <ul>
        <li><strong>Senior Capstone System (Development of Skill-Based Service Booking Application Using Weighted Priority Ranking for Skilled Workers Matching Around Dasmariñas):</strong> Engineered an end-to-end application complete with user authentication, input validation, weighted worker-matching logic, and documented test cases for our thesis defense.</li>
        <li><strong>Security &amp; Usability Audit:</strong> Conducted User Acceptance Testing (UAT) and fixed edge-case bugs, broken states, and mobile overflow issues before final deployment.</li>
      </ul>

      <h3>Challenges Faced</h3>
      <p>Scope creep was our biggest enemy. Every panelist suggestion sounded exciting, but we had to prioritize core stability, accurate weighted ranking calculations, and defense documentation over flashy unfinished features.</p>

      <h3>Lessons Learned</h3>
      <p>A finished, reliable system beats an ambitious half-working prototype every time. Applying the workplace discipline and documentation habits I picked up during my 3rd-year summer OJT at VioTech I.T. Solutions helped our team deliver a cleaner system and defend our architectural choices with confidence.</p>
    `
  },
  {
    id: "final-reflection",
    order: 8,
    category: "reflection",
    badge: "Final Reflection",
    title: "Final Reflection: From First-Year Beginner to Ready Engineer",
    date: "Capstone • Reflection",
    excerpt: "Looking back at four years of Computer Science, 3rd-year summer OJT, thesis defense, and what comes next.",
    tags: ["Reflection", "CS Journey", "Career Goals", "Gratitude"],
    content: `
      <h3>Looking Back at the Journey</h3>
      <p>Four years ago, I was struggling to understand why a loop wouldn't stop running. Today, I can design a responsive web application, manage version control with Git, troubleshoot real IT systems from my OJT, and deliver a full capstone thesis.</p>

      <h3>What Changed the Most</h3>
      <ul>
        <li><strong>Problem-Solving Mindset:</strong> I no longer panic when something breaks; I isolate the variable, check the logs, and read the documentation.</li>
        <li><strong>Empathy for Users &amp; Teammates:</strong> Clean code, accessible contrast, and mobile responsiveness aren't optional polish; they respect the people using and maintaining the software.</li>
      </ul>

      <h3>Looking Ahead</h3>
      <p>Graduation isn't the finish line, it's the starting point. Whether I'm building front-end interfaces, supporting IT infrastructure, or learning a new framework on the job, the fundamentals from these four years and my OJT experience gave me a foundation I can keep building on.</p>
    `
  }
];
