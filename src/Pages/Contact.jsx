// import { THEME_COLORS } from "../config/theme";
// import { ArrowRight, Mail, Phone, Code, MailIcon } from "lucide-react";
// import { Github, Linkedin, Twitter, Instagram, Globe } from "lucide-react";
// const ContactSidebar = () => (
//   <div
//     className="w-full lg:w-64 flex-shrink-0 p-4 overflow-y-auto lg:h-full"
//     style={{
//       backgroundColor: THEME_COLORS.sidebarBg,
//       borderRight: `1px solid ${THEME_COLORS.border}`,
//       borderBottom: `1px solid ${THEME_COLORS.border}`,
//     }}
//   >
//     <div
//       className="text-sm font-semibold mb-3"
//       style={{ color: THEME_COLORS.text }}
//     >
//       <div className="flex items-center py-1">
//         <ArrowRight
//           size={14}
//           className="mr-2 rotate-90"
//           style={{ color: THEME_COLORS.comment }}
//         />
//         contacts
//       </div>
//     </div>

//     <div className="pl-4 space-y-3">
//       <div
//         className="flex items-center text-sm"
//         style={{ color: THEME_COLORS.text }}
//       >
//         <MailIcon
//           size={16}
//           className="mr-2"
//           style={{ color: THEME_COLORS.teal }}
//         />
//         mohibbullahkhan66@gmail.com
//       </div>
//       <div
//         className="flex items-center text-sm"
//         style={{ color: THEME_COLORS.text }}
//       >
//         <Phone
//           size={16}
//           className="mr-2"
//           style={{ color: THEME_COLORS.green }}
//         />
//         +8801793748096
//       </div>
//     </div>

//     <div
//       className="text-sm font-semibold mt-6 mb-3"
//       style={{ color: THEME_COLORS.text }}
//     >
//       <div className="flex items-center py-1">
//         <ArrowRight
//           size={14}
//           className="mr-2"
//           style={{ color: THEME_COLORS.comment }}
//         />
//         find-me-also-in
//       </div>
//     </div>

//     {/* <div className="pl-4 space-y-2 text-sm">
//       {["YouTube", "dev.to", "Instagram", "Twitch"].map((item) => (
//         <a
//           key={item}
//           href="#"
//           target="_blank"
//           className="flex items-center transition-colors hover:text-accent"
//           style={{ color: THEME_COLORS.text }}
//         >
//           <Code
//             size={16}
//             className="mr-2"
//             style={{ color: THEME_COLORS.pink }}
//           />
//           {item}
//         </a>
//       ))}
//     </div> */}
//     <div className="pl-4 space-y-4 text-sm">
//       {[
//         {
//           name: "GitHub",
//           url: "https://github.com/mohibbullahkhan66",
//           icon: <Github size={18} />,
//           color: "hover:text-pink-400",
//         },
//         {
//           name: "LinkedIn",
//           url: "https://www.linkedin.com/in/mohibbullahkhan66", // Update if different
//           icon: <Linkedin size={18} />,
//           color: "hover:text-blue-500",
//         },
//         {
//           name: "Twitter / X",
//           url: "https://x.com/MohibbullahKh13", // Add your handle or remove if not active
//           icon: <Twitter size={18} />,
//           color: "hover:text-sky-400",
//         },
//         {
//           name: "Email",
//           url: "mailto:mohibbullahkhan66@gmail.com",
//           icon: <Mail size={18} />,
//           color: "hover:text-red-400",
//         },
//         {
//           name: "Portfolio",
//           url: "https://mohibbullahkhan.netlify.app", // Your live portfolio link
//           icon: <Globe size={18} />,
//           color: "hover:text-teal-400",
//         },
//         //Add Instagram only if professional
//         {
//           name: "Instagram",
//           url: "https://www.instagram.com/mohibbullahkhan66/",
//           icon: <Instagram size={18} />,
//           color: "hover:text-pink-500",
//         },
//       ].map((link) => (
//         <a
//           key={link.name}
//           href={link.url}
//           target="_blank"
//           rel="noopener noreferrer"
//           className={`flex items-center group transition-all duration-300 ${link.color}`}
//           style={{ color: THEME_COLORS.text }}
//         >
//           <span className="mr-3 transition-transform group-hover:scale-110">
//             {link.icon}
//           </span>
//           <span className="group-hover:underline underline-offset-4">
//             {link.name}
//           </span>
//         </a>
//       ))}
//     </div>
//   </div>
// );

// const ContactContent = () => {
//   const contactCode = [
//     `const button = document.querySelector('#sendBtn');`,
//     ``,
//     `const message = {`,
//     `  name: "Jonathan Davis",`,
//     `  email: "",`,
//     `  message: "",`,
//     `  date: "Thu 21 Apr"`,
//     `}`,
//     ``,
//     `button.addEventListener('click', () => {`,
//     `  form.send(message);`,
//     `})`,
//   ];

//   const ContactCodeBlock = ({ codeLines }) => (
//     <div
//       className="p-4 rounded-lg shadow-xl h-full"
//       style={{
//         backgroundColor: THEME_COLORS.bg,
//         border: `1px solid ${THEME_COLORS.border}`,
//       }}
//     >
//       <div
//         className="p-3 rounded-md h-full overflow-y-auto"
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
//                     /const|document\.querySelector|addEventListener/g,
//                     `<span style="color: ${THEME_COLORS.pink};">$&&</span>`
//                   )
//                   .replace(
//                     /button|message|form/g,
//                     `<span style="color: ${THEME_COLORS.green};">$&&</span>`
//                   )
//                   .replace(
//                     /"([^"]*)"/g,
//                     `<span style="color: ${THEME_COLORS.accent};">"$&1"</span>`
//                   )
//                   .replace(
//                     /:/g,
//                     `<span style="color: ${THEME_COLORS.teal};">$&</span>`
//                   ),
//               }}
//             />
//           </div>
//         ))}
//       </div>
//     </div>
//   );

//   const FormField = ({ label, placeholder, type = "text" }) => (
//     <div className="mb-4">
//       <label
//         className="block text-sm mb-2"
//         style={{ color: THEME_COLORS.text }}
//       >
//         _{label}:
//       </label>
//       {type === "textarea" ? (
//         <textarea
//           placeholder={placeholder}
//           rows="5"
//           className="w-full p-3 rounded-md focus:outline-none focus:ring-2"
//           style={{
//             backgroundColor: THEME_COLORS.sidebarBg,
//             color: THEME_COLORS.text,
//             border: `1px solid ${THEME_COLORS.border}`,
//             borderColor: THEME_COLORS.border,
//             focusRingColor: THEME_COLORS.teal,
//           }}
//         ></textarea>
//       ) : (
//         <input
//           type={type}
//           placeholder={placeholder}
//           className="w-full p-3 rounded-md focus:outline-none focus:ring-2"
//           style={{
//             backgroundColor: THEME_COLORS.sidebarBg,
//             color: THEME_COLORS.text,
//             border: `1px solid ${THEME_COLORS.border}`,
//             borderColor: THEME_COLORS.border,
//             focusRingColor: THEME_COLORS.teal,
//           }}
//         />
//       )}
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
//           contacts.js
//           <span className="ml-3 text-xs opacity-50 cursor-pointer hover:opacity-100">
//             &times;
//           </span>
//         </div>
//         <div className="flex-grow" />
//       </div>

//       {/* Main Content Area */}
//       {/* Responsive: Stack columns vertically on small screens (lg:flex-row) */}
//       <div className="flex flex-col lg:flex-row h-full">
//         {/* Left Column: Contact Form - Takes full width on mobile, 3/5 on desktop */}
//         <div className="w-full lg:w-3/5 p-4 pt-10 order-2 lg:order-1">
//           <form className="max-w-md">
//             <FormField label="name" placeholder="Mohibbullah Khan" />
//             <FormField label="email" placeholder="" type="email" />
//             <FormField
//               label="message"
//               placeholder="Your message here..."
//               type="textarea"
//             />

//             <button
//               type="submit"
//               className="mt-4 px-6 py-2 rounded-md font-bold text-sm transition-colors hover:shadow-lg"
//               style={{
//                 backgroundColor: THEME_COLORS.sidebarBg,
//                 color: THEME_COLORS.text,
//                 border: `1px solid ${THEME_COLORS.teal}`,
//                 boxShadow: `0 0 10px ${THEME_COLORS.teal}40`,
//               }}
//             >
//               submit-message
//             </button>
//           </form>
//         </div>

//         {/* Right Column: Code Snippet - Takes full width on mobile, 2/5 on desktop. Add top border for mobile separation. */}
//         <div
//           className="w-full lg:w-2/5 p-4 pt-10 lg:border-l border-t lg:border-t-0 order-1 lg:order-2"
//           style={{ borderColor: THEME_COLORS.border }}
//         >
//           <ContactCodeBlock codeLines={contactCode} />
//         </div>
//       </div>
//     </div>
//   );
// };

// const ContactPage = () => (
//   // Responsive: Stack sidebar on top on small screens (flex-col lg:flex-row)
//   <div className="flex flex-col lg:flex-row flex-grow min-h-0">
//     <ContactSidebar />
//     <ContactContent />
//   </div>
// );

// export default ContactPage;

import { THEME_COLORS } from "../config/theme";
import { ArrowRight, Mail, Phone, Code, MailIcon } from "lucide-react";
import { Github, Linkedin, Twitter, Instagram, Globe } from "lucide-react";
const ContactSidebar = () => (
  <div
    className="w-full lg:w-64 flex-shrink-0 p-4 overflow-y-auto lg:h-full"
    style={{
      backgroundColor: THEME_COLORS.sidebarBg,
      borderRight: `1px solid ${THEME_COLORS.border}`,
      borderBottom: `1px solid ${THEME_COLORS.border}`,
    }}
  >
    <div
      className="text-sm font-semibold mb-3"
      style={{ color: THEME_COLORS.text }}
    >
      <div className="flex items-center py-1">
        <ArrowRight
          size={14}
          className="mr-2 rotate-90"
          style={{ color: THEME_COLORS.comment }}
        />
        contacts
      </div>
    </div>

    <div className="pl-4 space-y-3">
      <div
        className="flex items-center text-sm"
        style={{ color: THEME_COLORS.text }}
      >
        <MailIcon
          size={16}
          className="mr-2"
          style={{ color: THEME_COLORS.teal }}
        />
        mohibbullahkhan66@gmail.com
      </div>
      <div
        className="flex items-center text-sm"
        style={{ color: THEME_COLORS.text }}
      >
        <Phone
          size={16}
          className="mr-2"
          style={{ color: THEME_COLORS.green }}
        />
        +8801793748096
      </div>
    </div>

    <div
      className="text-sm font-semibold mt-6 mb-3"
      style={{ color: THEME_COLORS.text }}
    >
      <div className="flex items-center py-1">
        <ArrowRight
          size={14}
          className="mr-2"
          style={{ color: THEME_COLORS.comment }}
        />
        find-me-also-in
      </div>
    </div>

    {/* <div className="pl-4 space-y-2 text-sm">
      {["YouTube", "dev.to", "Instagram", "Twitch"].map((item) => (
        <a
          key={item}
          href="#"
          target="_blank"
          className="flex items-center transition-colors hover:text-accent"
          style={{ color: THEME_COLORS.text }}
        >
          <Code
            size={16}
            className="mr-2"
            style={{ color: THEME_COLORS.pink }}
          />
          {item}
        </a>
      ))}
    </div> */}
    <div className="pl-4 space-y-4 text-sm">
      {[
        {
          name: "GitHub",
          url: "https://github.com/mohibbullahkhan66",
          icon: <Github size={18} />,
          color: "hover:text-pink-400",
        },
        {
          name: "LinkedIn",
          url: "https://www.linkedin.com/in/mohibbullahkhan66", // Update if different
          icon: <Linkedin size={18} />,
          color: "hover:text-blue-500",
        },
        {
          name: "Twitter / X",
          url: "https://x.com/MohibbullahKh13", // Add your handle or remove if not active
          icon: <Twitter size={18} />,
          color: "hover:text-sky-400",
        },
        {
          name: "Email",
          url: "mailto:mohibbullahkhan66@gmail.com",
          icon: <Mail size={18} />,
          color: "hover:text-red-400",
        },
        {
          name: "Portfolio",
          url: "https://mohibbullahkhan.netlify.app", // Your live portfolio link
          icon: <Globe size={18} />,
          color: "hover:text-teal-400",
        },
        //Add Instagram only if professional
        {
          name: "Instagram",
          url: "https://www.instagram.com/mohibbullahkhan66/",
          icon: <Instagram size={18} />,
          color: "hover:text-pink-500",
        },
      ].map((link) => (
        <a
          key={link.name}
          href={link.url}
          target="_blank"
          rel="noopener noreferrer"
          className={`flex items-center group transition-all duration-300 ${link.color}`}
          style={{ color: THEME_COLORS.text }}
        >
          <span className="mr-3 transition-transform group-hover:scale-110">
            {link.icon}
          </span>
          <span className="group-hover:underline underline-offset-4">
            {link.name}
          </span>
        </a>
      ))}
    </div>
  </div>
);

const ContactContent = () => {
  const contactCode = [
    `const contact = {`,
    `  name: "Mohibbullah Khan",`,
    `  role: "Full-Stack Developer",`,
    `  email: "mohibbullahkhan66@gmail.com",`,
    `  location: "Barishal, Bangladesh",`,
    `  available: true,`,
    `  message: "Let's build something amazing together!",`,
    `};`,
    ``,
    `// Open to remote MERN / Full-Stack roles`,
    `// Always excited to solve real-world problems`,
    ``,
    `contact.sayHello();`,
  ];

  const ContactCodeBlock = ({ codeLines }) => (
    <div
      className="p-4 rounded-lg shadow-xl h-full"
      style={{
        backgroundColor: THEME_COLORS.bg,
        border: `1px solid ${THEME_COLORS.border}`,
      }}
    >
      <div
        className="p-3 rounded-md h-full overflow-y-auto"
        style={{ backgroundColor: THEME_COLORS.sidebarBg }}
      >
        {codeLines.map((line, index) => (
          <div key={index} className="flex font-mono text-sm leading-5">
            <span
              className="w-6 text-right pr-2 flex-shrink-0"
              style={{ color: THEME_COLORS.comment }}
            >
              {index + 1}
            </span>
            <span
              style={{
                whiteSpace: "pre",
                color: THEME_COLORS.text,
              }}
              dangerouslySetInnerHTML={{
                __html: line
                  .replace(
                    /const|contact|sayHello/g,
                    `<span style="color: ${THEME_COLORS.pink};">$&</span>`
                  )
                  .replace(
                    /true/g,
                    `<span style="color: ${THEME_COLORS.green};">$&</span>`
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
                    /(name|role|email|location|available|message):/g,
                    `<span style="color: ${THEME_COLORS.teal};">$1</span><span style="color: ${THEME_COLORS.text}">:</span>`
                  ),
              }}
            />
          </div>
        ))}
      </div>
    </div>
  );

  const FormField = ({ label, placeholder, type = "text" }) => (
    <div className="mb-4">
      <label
        className="block text-sm mb-2"
        style={{ color: THEME_COLORS.text }}
      >
        _{label}:
      </label>
      {type === "textarea" ? (
        <textarea
          placeholder={placeholder}
          rows="5"
          className="w-full p-3 rounded-md focus:outline-none focus:ring-2"
          style={{
            backgroundColor: THEME_COLORS.sidebarBg,
            color: THEME_COLORS.text,
            border: `1px solid ${THEME_COLORS.border}`,
            borderColor: THEME_COLORS.border,
            focusRingColor: THEME_COLORS.teal,
          }}
        ></textarea>
      ) : (
        <input
          type={type}
          placeholder={placeholder}
          className="w-full p-3 rounded-md focus:outline-none focus:ring-2"
          style={{
            backgroundColor: THEME_COLORS.sidebarBg,
            color: THEME_COLORS.text,
            border: `1px solid ${THEME_COLORS.border}`,
            borderColor: THEME_COLORS.border,
            focusRingColor: THEME_COLORS.teal,
          }}
        />
      )}
    </div>
  );

  return (
    <div className="flex-grow p-6 overflow-y-auto">
      {/* File Tab Header (Simulated) */}
      <div
        className="flex"
        style={{ borderBottom: `1px solid ${THEME_COLORS.border}` }}
      >
        <div
          className="flex items-center px-4 py-2 text-sm"
          style={{
            backgroundColor: THEME_COLORS.sidebarBg,
            borderRight: `1px solid ${THEME_COLORS.border}`,
            borderTop: `2px solid ${THEME_COLORS.accent}`,
            color: THEME_COLORS.text,
          }}
        >
          contacts.js
          <span className="ml-3 text-xs opacity-50 cursor-pointer hover:opacity-100">
            &times;
          </span>
        </div>
        <div className="flex-grow" />
      </div>

      {/* Main Content Area */}
      {/* Responsive: Stack columns vertically on small screens (lg:flex-row) */}
      <div className="flex flex-col lg:flex-row h-full">
        {/* Left Column: Contact Form - Takes full width on mobile, 3/5 on desktop */}
        <div className="w-full lg:w-3/5 p-4 pt-10 order-2 lg:order-1">
          <form className="max-w-md">
            <FormField label="name" placeholder="Mohibbullah Khan" />
            <FormField label="email" placeholder="" type="email" />
            <FormField
              label="message"
              placeholder="Your message here..."
              type="textarea"
            />

            <button
              type="submit"
              className="mt-4 px-6 py-2 rounded-md font-bold text-sm transition-colors hover:shadow-lg"
              style={{
                backgroundColor: THEME_COLORS.sidebarBg,
                color: THEME_COLORS.text,
                border: `1px solid ${THEME_COLORS.teal}`,
                boxShadow: `0 0 10px ${THEME_COLORS.teal}40`,
              }}
            >
              submit-message
            </button>
          </form>
        </div>

        {/* Right Column: Code Snippet - Takes full width on mobile, 2/5 on desktop. Add top border for mobile separation. */}
        <div
          className="w-full lg:w-2/5 p-4 pt-10 lg:border-l border-t lg:border-t-0 order-1 lg:order-2"
          style={{ borderColor: THEME_COLORS.border }}
        >
          <ContactCodeBlock codeLines={contactCode} />
        </div>
      </div>
    </div>
  );
};

const ContactPage = () => (
  // Responsive: Stack sidebar on top on small screens (flex-col lg:flex-row)
  <div className="flex flex-col lg:flex-row flex-grow min-h-0">
    <ContactSidebar />
    <ContactContent />
  </div>
);

export default ContactPage;
