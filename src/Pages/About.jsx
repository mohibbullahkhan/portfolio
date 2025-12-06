// import { useState } from "react";
// import { THEME_COLORS } from "../config/theme";
// import {
//   User,
//   Code,
//   BookOpen,
//   Terminal,
//   Mail,
//   ArrowRight,
//   Trophy,
//   Phone,
//   Linkedin,
//   Github,
//   X,
//   Instagram,
//   Facebook,
//   FileText,
// } from "lucide-react";

// const AboutSidebar = ({ activeFile, setActiveFile }) => {
//   const files = [
//     { name: "bio", icon: User, folder: "personal-info" },
//     { name: "interests", icon: Code, folder: "personal-info" },
//     { name: "skills", icon: Code, folder: "personal-info" },
//     // { name: "high-school", icon: BookOpen, folder: "education" },
//     { name: "diploma", icon: BookOpen, folder: "education" },
//     { name: "certifications", icon: Trophy, folder: "personal-info" },
//     {
//       name: "Email",
//       icon: Mail,
//       folder: "contacts",
//       externalLink: "mailto:mohibbullahkhan66@gmail.com",
//     },
//     {
//       name: "Phone",
//       icon: Phone,
//       folder: "contacts",
//       externalLink: "tel:+8801793748096",
//     },
//     {
//       name: "LinkedIn",
//       icon: Linkedin,
//       folder: "contacts",
//       externalLink: "https://www.linkedin.com/in/mohibbullahkhan66", // ← replace if different
//     },
//     {
//       name: "GitHub",
//       icon: Github,
//       folder: "contacts",
//       externalLink: "https://github.com/mohibbullahkhan66", // ← replace if different
//     },
//     {
//       name: "X (Twitter)",
//       icon: X,
//       folder: "contacts",
//       externalLink: "https://x.com/MohibbullahKh13", // add your handle or delete this object if no account
//     },
//     {
//       name: "Instagram",
//       icon: Instagram,
//       folder: "contacts",
//       externalLink: "https://www.instagram.com/mohibbullahkhan66/", // add or delete
//     },

//     {
//       name: "Resume.pdf",
//       icon: FileText,
//       folder: "contacts",
//       externalLink: "/MohibbullahKhan_Resume.pdf", // put your PDF in public folder → /public/MohibbullahKhan_Resume.pdf
//     },
//   ];

//   const folders = [
//     {
//       name: "personal-info",
//       icon: Terminal,
//       files: ["bio", "interests", "skills"],
//     },
//     { name: "education", icon: BookOpen, files: ["high-school", "diploma"] },
//     {
//       name: "achievements",
//       icon: BookOpen,
//       files: ["certifications"],
//     },
//     {
//       name: "contacts",
//       icon: Mail,
//       files: [
//         "Email",
//         "Phone",
//         "LinkedIn",
//         "GitHub",
//         "X (Twitter)",
//         "Instagram",

//         "Resume.pdf",
//       ],
//     },
//   ];

//   const [openFolders, setOpenFolders] = useState({
//     "personal-info": true,
//     education: true,
//     contacts: false,
//   });

//   const toggleFolder = (folderName) => {
//     setOpenFolders((prev) => ({ ...prev, [folderName]: !prev[folderName] }));
//   };

//   const FileIcon = ({ icon: Icon, color }) => (
//     <Icon size={16} className="mr-2" style={{ color: color }} />
//   );

//   return (
//     // Responsive: w-full on mobile, fixed width on desktop (lg:w-64)
//     <div
//       className="w-full lg:w-64 flex-shrink-0 p-4 overflow-y-auto lg:h-full"
//       style={{
//         backgroundColor: THEME_COLORS.sidebarBg,
//         borderRight: `1px solid ${THEME_COLORS.border}`,
//         borderBottom: `1px solid ${THEME_COLORS.border}`,
//       }}
//     >
//       {folders.map((folder) => (
//         <div key={folder.name} className="mb-2">
//           <div
//             className="flex items-center cursor-pointer py-1 text-sm font-semibold transition-colors hover:text-accent"
//             onClick={() => toggleFolder(folder.name)}
//             style={{ color: THEME_COLORS.text }}
//           >
//             <div
//               className={`transition-transform duration-200 mr-2 ${
//                 openFolders[folder.name] ? "rotate-90" : "rotate-0"
//               }`}
//               style={{ color: THEME_COLORS.comment }}
//             >
//               <ArrowRight size={14} />
//             </div>
//             {folder.name}
//           </div>
//           {openFolders[folder.name] && (
//             <div className="ml-4">
//               {folder.files.map((fileName) => {
//                 const file = files.find((f) => f.name === fileName);
//                 if (!file) return null;
//                 const isActive = activeFile === fileName;

//                 return (
//                   <div
//                     key={fileName}
//                     className={`flex items-center py-1 pl-2 text-sm cursor-pointer transition-colors ${
//                       isActive ? "bg-border/50 font-bold" : "hover:bg-border/30"
//                     }`}
//                     onClick={() => setActiveFile(fileName)}
//                     style={{
//                       color: isActive ? THEME_COLORS.accent : THEME_COLORS.text,
//                     }}
//                   >
//                     <FileIcon
//                       icon={file.icon}
//                       color={
//                         isActive ? THEME_COLORS.accent : THEME_COLORS.comment
//                       }
//                     />
//                     {file.name}
//                   </div>
//                 );
//               })}
//             </div>
//           )}
//         </div>
//       ))}
//     </div>
//   );
// };

// const AboutContent = ({ activeFile }) => {
//   const contentMap = {
//     bio: [
//       "// About Me",
//       "I’m a Full Stack Developer passionate about building modern, scalable, and user-focused web applications.",
//       "With experience in React, Next.js, Node.js, and MongoDB, I specialize in crafting clean, maintainable, and high-performance solutions.",
//       "I’m also the National Skills Competition Winner in Computer Technology (2023), which strengthened my problem-solving mindset and real-world project experience.",
//       "I enjoy transforming ideas into production-ready applications, focusing on smooth UI/UX, secure backend architecture, and optimized workflows.",
//       "Currently, I’m looking for remote opportunities where I can contribute to impactful projects and continue growing as a developer.",
//     ],

//     interests: [
//       "// A few of my core professional interests:",
//       "const interests = [",
//       "  'Building high-quality Frontend experiences with React & Next.js',",
//       "  'Developing scalable MERN Stack applications',",
//       "  'Writing clean, maintainable, and modern JavaScript/TypeScript code',",
//       "  'Improving application performance and user experience',",
//       "  'Exploring backend architecture and API design',",
//       "  'Solving real-world problems through full-stack development',",
//       "  'Learning and adopting new web technologies'",
//       "];",
//       "// Outside of work, I enjoy designing UI concepts and improving my problem-solving skills.",
//     ],

//     skills: [
//       "// My technical skillset is listed below:",
//       "const skills = {",

//       "  frontend: [",
//       "    'React.js',",
//       "    'Next.js',",
//       "    'React Router',",
//       "    'Tailwind CSS',",
//       "    'DaisyUI'",
//       "  ],",

//       "",
//       "  backend: [",
//       "    'Node.js',",
//       "    'Express.js',",
//       "    'RESTful APIs',",
//       "    'MongoDB',",
//       "    'JWT Authentication'",
//       "  ],",

//       "",
//       "  tools_and_technologies: [",
//       "    'Git',",
//       "    'GitHub',",
//       "    'Axios',",
//       "    'TanStack Query',",
//       "    'Firebase',",
//       "    'Stripe',",
//       "    'Vercel',",
//       "    'Netlify',",
//       "    'WordPress'",
//       "  ]",

//       "};",
//       "// Continuously improving my full-stack development skills.",
//     ],

//     diploma: [
//       "// Diploma in Engineering",
//       "/*",
//       "  Institution: Barisal Polytechnic Institute",
//       "  Department: Computer Technology",
//       "  Degree: Diploma in Engineering",
//       "  Duration: 2020 – 2024",
//       "  CGPA: 3.84 out of 4.00",
//       "*/",
//     ],

//     certifications: [
//       "// Certifications & Awards",
//       "/*",
//       "  • National Winner – Skills Competition 2023 (Computer Technology)",
//       "  • Web Application Development – Bangladesh Hi-Tech Park Authority",
//       "*/",
//     ],
//   };

//   const codeSnippet1 = [
//     "const mohib = {",
//     '  name: "Mohibbullah Khan",',
//     '  from: "Barishal, Bangladesh",',
//     '  role: "Full Stack Developer",',
//     '  passion: "Building real-world solutions that actually help people",',
//     '  currentFocus: ["Next.js 16", "React 19", "Node.js", "MongoDB"],',
//     '  achievement: "National Skills Competition Winner 2023 🏆",',
//     '  currentlyBuilding: "Production-grade full-stack apps people love to use",',
//     "};",
//   ];

//   const codeSnippet2 = [
//     "const whatIDo = () => {",
//     "  return (",
//     "    <section>",
//     "      <h1>I turn ideas into clean, scalable, secure web apps</h1>",
//     "      <p>From utility bill trackers to blood donation platforms that save lives,</p>",
//     "      <p>I write code that works, performs, and lasts.</p>",
//     "      <p>And yes — I deploy it to production on day one.</p>",
//     "    </section>",
//     "  );",
//     "};",
//     "",
//     "// Ready to build something together?",
//   ];

//   const lines = (contentMap[activeFile] || []).map((line, index) => {
//     // Basic syntax highlighting simulation
//     const highlightedLine = line
//       .replace(
//         /const|function|export|return/g,
//         `<span style="color: ${THEME_COLORS.pink};">$&&</span>`
//       )
//       .replace(
//         /"([^"]*)"/g,
//         `<span style="color: ${THEME_COLORS.accent};">"$&1"</span>`
//       )
//       .replace(
//         /\/\/.*/g,
//         `<span style="color: ${THEME_COLORS.comment};">$&&</span>`
//       )
//       .replace(
//         /\/\*[\s\S]*?\*\//g,
//         `<span style="color: ${THEME_COLORS.comment};">$&&</span>`
//       )
//       .replace(
//         /[A-Z]+:/g,
//         `<span style="color: ${THEME_COLORS.teal};">$&&</span>`
//       ); // Map key highlight

//     return (
//       <div key={index} className="flex font-mono text-sm leading-6">
//         <span
//           className="w-8 text-right pr-3 flex-shrink-0"
//           style={{ color: THEME_COLORS.comment }}
//         >
//           {index + 1}
//         </span>
//         <span
//           dangerouslySetInnerHTML={{ __html: highlightedLine }}
//           style={{ color: THEME_COLORS.text }}
//         />
//       </div>
//     );
//   });

//   const SnippetCard = ({
//     codeLines,
//     userName = "@Username",
//     details = "details",
//     stars = "5 stars",
//   }) => (
//     <div
//       className="p-4 rounded-lg mb-6 shadow-xl"
//       style={{
//         backgroundColor: THEME_COLORS.bg,
//         border: `1px solid ${THEME_COLORS.border}`,
//       }}
//     >
//       <div
//         className="flex justify-between items-center mb-3 text-xs"
//         style={{ color: THEME_COLORS.comment }}
//       >
//         <div className="flex items-center">
//           <User
//             size={14}
//             className="mr-2"
//             style={{ color: THEME_COLORS.teal }}
//           />
//           <span>{userName}</span>
//         </div>
//         <span>Created 5 months ago</span>
//         <div>
//           <span className="mr-3">{details}</span>
//           <span className="text-yellow-400">★</span> {stars}
//         </div>
//       </div>
//       <div
//         className="p-3 rounded-md overflow-x-auto"
//         style={{ backgroundColor: THEME_COLORS.sidebarBg }}
//       >
//         {codeLines.map((line, index) => (
//           <div key={index} className="flex font-mono text-sm leading-5">
//             <span
//               className="w-6 text-right pr-2 flex-shrink-0"
//               style={{ color: THEME_COLORS.comment }}
//             >
//               {index + 1}
//             </span>
//             <span
//               style={{
//                 whiteSpace: "pre",
//                 color: THEME_COLORS.text,
//               }}
//               dangerouslySetInnerHTML={{
//                 __html: line
//                   .replace(
//                     /const|function|export|return/g,
//                     `<span style="color: ${THEME_COLORS.pink};">$&&</span>`
//                   )
//                   .replace(
//                     /value|chunk|response|initializedChunk|status|INITIALIZED|parsedTuples/g,
//                     `<span style="color: ${THEME_COLORS.green};">$&&</span>`
//                   )
//                   .replace(
//                     /parseModel|initialize|parseModelTuple/g,
//                     `<span style="color: ${THEME_COLORS.teal};">$&&</span>`
//                   )
//                   .replace(
//                     /\/\/.*/g,
//                     `<span style="color: ${THEME_COLORS.comment};">$&&</span>`
//                   ),
//               }}
//             />
//           </div>
//         ))}
//       </div>
//     </div>
//   );

//   return (
//     <div className="flex-grow p-6 overflow-y-auto">
//       {/* File Tab Header (Simulated) */}
//       <div
//         className="flex"
//         style={{ borderBottom: `1px solid ${THEME_COLORS.border}` }}
//       >
//         <div
//           className="flex items-center px-4 py-2 text-sm"
//           style={{
//             backgroundColor: THEME_COLORS.sidebarBg,
//             borderRight: `1px solid ${THEME_COLORS.border}`,
//             borderTop: `2px solid ${THEME_COLORS.accent}`,
//             color: THEME_COLORS.text,
//           }}
//         >
//           {activeFile}.md
//           <span className="ml-3 text-xs opacity-50 cursor-pointer hover:opacity-100">
//             &times;
//           </span>
//         </div>
//         <div className="flex-grow" />
//       </div>

//       {/* Main Content Area */}
//       {/* Responsive: Stack columns vertically on small screens (md:flex-row) */}
//       <div className="flex flex-col md:flex-row h-full">
//         {/* Left Column: Editor Content - Takes full width on mobile, 3/5 on desktop */}
//         <div className="w-full md:w-3/5 p-4 order-2 md:order-1">
//           <div
//             className="text-xl font-bold mb-4"
//             style={{ color: THEME_COLORS.text }}
//           >
//             About me
//           </div>
//           <div className="space-y-1">{lines}</div>
//         </div>

//         {/* Right Column: Code Snippet Showcase - Takes full width on mobile, 2/5 on desktop. Add top border for mobile separation. */}
//         <div
//           className="w-full md:w-2/5 p-4 md:border-l border-t md:border-t-0"
//           style={{ borderColor: THEME_COLORS.border, order: "1" }}
//         >
//           <p
//             className="text-sm font-bold mb-4"
//             style={{ color: THEME_COLORS.comment }}
//           >
//             // Code snippet showcase:
//           </p>
//           <SnippetCard codeLines={codeSnippet1} />
//           <SnippetCard codeLines={codeSnippet2} />
//         </div>
//       </div>
//     </div>
//   );
// };

// const AboutPage = () => {
//   const [activeFile, setActiveFile] = useState("bio");
//   return (
//     // Responsive: Stack sidebar on top on small screens (flex-col lg:flex-row)
//     <div className="flex flex-col lg:flex-row flex-grow min-h-0">
//       <AboutSidebar activeFile={activeFile} setActiveFile={setActiveFile} />
//       <AboutContent activeFile={activeFile} />
//     </div>
//   );
// };

// export default AboutPage;

import { useState } from "react";
import { THEME_COLORS } from "../config/theme";
import {
  User,
  Code,
  BookOpen,
  Terminal,
  Mail,
  ArrowRight,
  Trophy,
  Phone,
  Linkedin,
  Github,
  X,
  Instagram,
  FileText,
  MessageCircle,
} from "lucide-react";

const AboutSidebar = ({ activeFile, setActiveFile }) => {
  const files = [
    { name: "bio", icon: User, folder: "personal-info" },
    { name: "interests", icon: Code, folder: "personal-info" },
    { name: "skills", icon: Code, folder: "personal-info" },
    { name: "diploma", icon: BookOpen, folder: "education" },
    { name: "certifications", icon: Trophy, folder: "achievements" },

    // Contacts - Click = Open in new tab
    {
      name: "Email",
      icon: Mail,
      folder: "contacts",
      link: "mailto:mohibbullahkhan66@gmail.com",
    },
    {
      name: "WhatsApp",
      icon: MessageCircle,
      folder: "contacts",
      link: "https://wa.me/8801793748096",
    },
    {
      name: "LinkedIn",
      icon: Linkedin,
      folder: "contacts",
      link: "https://www.linkedin.com/in/mohibbullahkhan66",
    },
    {
      name: "GitHub",
      icon: Github,
      folder: "contacts",
      link: "https://github.com/mohibbullahkhan66",
    },
    {
      name: "X (Twitter)",
      icon: X,
      folder: "contacts",
      link: "https://x.com/MohibbullahKh13",
    },
    {
      name: "Instagram",
      icon: Instagram,
      folder: "contacts",
      link: "https://www.instagram.com/mohibbullahkhan66/",
    },
    {
      name: "Resume.pdf",
      icon: FileText,
      folder: "contacts",
      link: "/MohibbullahKhan_Resume.pdf",
      download: true,
    },
  ];

  const folders = [
    {
      name: "personal-info",
      icon: Terminal,
      files: ["bio", "interests", "skills"],
    },
    { name: "education", icon: BookOpen, files: ["diploma"] },
    { name: "achievements", icon: Trophy, files: ["certifications"] },
    {
      name: "contacts",
      icon: Mail,
      files: [
        "Email",
        "WhatsApp",
        "LinkedIn",
        "GitHub",
        "X (Twitter)",
        "Instagram",
        "Resume.pdf",
      ],
    },
  ];

  const [openFolders, setOpenFolders] = useState({
    "personal-info": true,
    education: true,
    achievements: true,
    contacts: true,
  });

  const toggleFolder = (folderName) => {
    setOpenFolders((prev) => ({ ...prev, [folderName]: !prev[folderName] }));
  };

  const FileIcon = ({ icon: Icon, color }) => (
    <Icon size={16} className="mr-2" style={{ color }} />
  );

  return (
    <div
      className="w-full lg:w-64 flex-shrink-0 p-4 overflow-y-auto lg:h-full border-b lg:border-b-0 lg:border-r"
      style={{
        backgroundColor: THEME_COLORS.sidebarBg,
        borderColor: THEME_COLORS.border,
      }}
    >
      {folders.map((folder) => (
        <div key={folder.name} className="mb-4">
          <div
            className="flex items-center cursor-pointer py-2 text-sm font-semibold hover:text-accent transition-colors"
            onClick={() => toggleFolder(folder.name)}
            style={{ color: THEME_COLORS.text }}
          >
            <ArrowRight
              size={14}
              className={`mr-2 transition-transform ${
                openFolders[folder.name] ? "rotate-90" : ""
              }`}
              style={{ color: THEME_COLORS.comment }}
            />
            {folder.name === "personal-info" ? "personal info" : folder.name}
          </div>

          {openFolders[folder.name] && (
            <div className="ml-6 space-y-1">
              {folder.files.map((fileName) => {
                const file = files.find((f) => f.name === fileName);
                if (!file) return null;

                const isActive = activeFile === fileName;

                // External links (contacts)
                if (file.link) {
                  return (
                    <a
                      key={fileName}
                      href={file.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      download={
                        file.download ? "MohibbullahKhan_Resume.pdf" : undefined
                      }
                      className="flex items-center py-2 pl-2 text-sm rounded hover:bg-white/10 transition-all group"
                      style={{ color: THEME_COLORS.text }}
                    >
                      <FileIcon icon={file.icon} color={THEME_COLORS.accent} />
                      <span>{file.name}</span>
                      <span className="ml-auto opacity-0 group-hover:opacity-60 text-xs">
                        ↗
                      </span>
                    </a>
                  );
                }

                // Normal files
                return (
                  <div
                    key={fileName}
                    onClick={() => setActiveFile(fileName)}
                    className={`flex items-center py-2 pl-2 text-sm rounded cursor-pointer transition-all ${
                      isActive ? "bg-accent/20 font-medium" : "hover:bg-white/5"
                    }`}
                    style={{
                      color: isActive ? THEME_COLORS.accent : THEME_COLORS.text,
                    }}
                  >
                    <FileIcon
                      icon={file.icon}
                      color={
                        isActive ? THEME_COLORS.accent : THEME_COLORS.comment
                      }
                    />
                    {file.name}
                  </div>
                );
              })}
            </div>
          )}
        </div>
      ))}
    </div>
  );
};

const AboutContent = ({ activeFile }) => {
  const contentMap = {
    bio: [
      "// About Me",
      "I’m a Full Stack Developer passionate about building modern, scalable, and user-focused web applications.",
      "With experience in React, Next.js, Node.js, and MongoDB, I specialize in crafting clean, maintainable, and high-performance solutions.",
      "I’m also the National Skills Competition Winner in Computer Technology (2023), which strengthened my problem-solving mindset and real-world project experience.",
      "I enjoy transforming ideas into production-ready applications, focusing on smooth UI/UX, secure backend architecture, and optimized workflows.",
      "Currently, I’m looking for remote opportunities where I can contribute to impactful projects and continue growing as a developer.",
    ],

    interests: [
      "// A few of my core professional interests:",
      "const interests = [",
      "  'Building high-quality Frontend experiences with React & Next.js',",
      "  'Developing scalable MERN Stack applications',",
      "  'Writing clean, maintainable, and modern JavaScript/TypeScript code',",
      "  'Improving application performance and user experience',",
      "  'Exploring backend architecture and API design',",
      "  'Solving real-world problems through full-stack development',",
      "  'Learning and adopting new web technologies'",
      "];",
      "// Outside of work, I enjoy designing UI concepts and improving my problem-solving skills.",
    ],

    skills: [
      "// My technical skillset is listed below:",
      "const skills = {",
      "  frontend: ['React.js', 'Next.js', 'React Router', 'Tailwind CSS', 'DaisyUI'],",
      "  backend: ['Node.js', 'Express.js', 'RESTful APIs', 'MongoDB', 'JWT Authentication'],",
      "  tools_and_technologies: ['Git', 'GitHub', 'Axios', 'TanStack Query', 'Firebase', 'Stripe', 'Vercel', 'Netlify', 'WordPress']",
      "};",
      "// Continuously improving my full-stack development skills.",
    ],

    diploma: [
      "// Diploma in Engineering",
      "/*",
      "  Institution: Barisal Polytechnic Institute",
      "  Department: Computer Technology",
      "  Degree: Diploma in Engineering",
      "  Duration: 2020 – 2024",
      "  CGPA: 3.84 out of 4.00",
      "*/",
    ],

    certifications: [
      "// Certifications & Awards",
      "/*",
      "  • National Winner – Skills Competition 2023 (Computer Technology)",
      "  • Web Application Development – Bangladesh Hi-Tech Park Authority",
      "*/",
    ],
  };

  const codeSnippet1 = [
    "const mohib = {",
    '  name: "Mohibbullah Khan",',
    '  from: "Barishal, Bangladesh",',
    '  role: "Full Stack Developer",',
    '  passion: "Building real-world solutions that actually help people",',
    '  currentFocus: ["Next.js 16", "React 19", "Node.js", "MongoDB"],',
    '  achievement: "National Skills Competition Winner 2023 🏆",',
    '  currentlyBuilding: "Production-grade full-stack apps people love to use",',
    "};",
  ];

  const codeSnippet2 = [
    "const whatIDo = () => {",
    "  return (",
    "    <section>",
    "      <h1>I turn ideas into clean, scalable, secure web apps</h1>",
    "      <p>From utility bill trackers to blood donation platforms that save lives,</p>",
    "      <p>I write code that works, performs, and lasts.</p>",
    "      <p>And yes — I deploy it to production on day one.</p>",
    "    </section>",
    "  );",
    "};",
    "",
    "// Ready to build something together?",
  ];

  const lines = (contentMap[activeFile] || []).map((line, index) => {
    const highlightedLine = line
      .replace(
        /const|function|return|export/g,
        `<span style="color: ${THEME_COLORS.pink};">$&</span>`
      )
      .replace(
        /"([^"]*)"/g,
        `<span style="color: ${THEME_COLORS.accent};">"$1"</span>`
      )
      .replace(
        /\/\/.*/g,
        `<span style="color: ${THEME_COLORS.comment};">$&</span>`
      )
      .replace(
        /\/\*[\s\S]*?\*\//g,
        `<span style="color: ${THEME_COLORS.comment};">$&</span>`
      )
      .replace(
        /(frontend|backend|tools_and_technologies):/g,
        `<span style="color: ${THEME_COLORS.teal};">$1:</span>`
      );

    return (
      <div key={index} className="flex font-mono text-sm leading-6">
        <span
          className="w-10 text-right pr-4 select-none opacity-60"
          style={{ color: THEME_COLORS.comment }}
        >
          {index + 1}
        </span>
        <span
          dangerouslySetInnerHTML={{ __html: highlightedLine }}
          style={{ color: THEME_COLORS.text }}
        />
      </div>
    );
  });

  const SnippetCard = ({ codeLines }) => (
    <div
      className="p-5 rounded-xl border mb-8"
      style={{
        backgroundColor: THEME_COLORS.bg,
        borderColor: THEME_COLORS.border,
      }}
    >
      <div className="font-mono text-sm space-y-3">
        {codeLines.map((line, i) => (
          <div key={i} className="flex">
            <span
              className="w-8 text-right pr-3 select-none opacity-40"
              style={{ color: THEME_COLORS.comment }}
            >
              {i + 1}
            </span>
            <span
              style={{ color: THEME_COLORS.text }}
              dangerouslySetInnerHTML={{
                __html: line
                  .replace(
                    /(mohib|whatIDo)/g,
                    `<span style="color:${THEME_COLORS.teal}">$&</span>`
                  )
                  .replace(
                    /".*?"/g,
                    `<span style="color:${THEME_COLORS.accent}">$&</span>`
                  ),
              }}
            />
          </div>
        ))}
      </div>
    </div>
  );

  return (
    <div className="flex-grow overflow-y-auto">
      {/* Tab */}
      <div
        className="flex border-b"
        style={{ borderColor: THEME_COLORS.border }}
      >
        <div
          className="px-6 py-3 text-sm font-medium border-r border-t-2 flex items-center gap-3"
          style={{
            backgroundColor: THEME_COLORS.sidebarBg,
            borderTopColor: THEME_COLORS.accent,
            borderColor: THEME_COLORS.border,
            color: THEME_COLORS.text,
          }}
        >
          {activeFile}.js
          <span className="text-xs opacity-50">✕</span>
        </div>
      </div>

      {/* Content + Snippets (Mobile: snippets below, Desktop: side by side) */}
      <div className="flex flex-col lg:flex-row min-h-0 flex-1">
        {/* Left: Text Content */}
        <div className="flex-1 p-8 lg:p-12 order-1 lg:order-1 overflow-y-auto">
          <h1
            className="text-2xl font-bold mb-8"
            style={{ color: THEME_COLORS.accent }}
          >
            /{activeFile}
          </h1>
          <div className="max-w-4xl space-y-2 font-mono text-sm">{lines}</div>
        </div>

        {/* Right: Code Snippets (on mobile shows below content) */}
        <div
          className="flex-1 p-8 lg:p-12 lg:border-l order-2 lg:order-2 border-t lg:border-t-0 overflow-y-auto"
          style={{
            borderColor: THEME_COLORS.border,
            backgroundColor: THEME_COLORS.bg + "cc",
          }}
        >
          <p
            className="text-sm font-bold mb-8 opacity-70"
            style={{ color: THEME_COLORS.comment }}
          >
            // Code snippet showcase
          </p>
          <div className=" space-y-10">
            <SnippetCard codeLines={codeSnippet1} />
            <SnippetCard codeLines={codeSnippet2} />
          </div>
        </div>
      </div>
    </div>
  );
};

const AboutPage = () => {
  const [activeFile, setActiveFile] = useState("bio");

  return (
    <div className="flex flex-col lg:flex-row h-full min-h-0 flex-1">
      <AboutSidebar activeFile={activeFile} setActiveFile={setActiveFile} />
      <AboutContent activeFile={activeFile} />
    </div>
  );
};

export default AboutPage;
