import { THEME_COLORS } from "../config/theme";
import { Code, Link, ArrowRight } from "lucide-react";

const PROJECTS = [
  {
    id: 1,
    name: "UtilityPay",
    status: "Production",
    tech: ["React.js", "Node.js", "Express.js", "MongoDB", "Firebase Auth"],
    description:
      "// Full-stack platform for secure utility bill tracking, payments, and reporting.",
    link: "https://utilitypaybymuhib.netlify.app/", // Replace with actual live link
    // clientLink: "https://github.com/mohibbullahkhan/utility-pay-client", // Replace with actual client repo
    // serverLink: "https://github.com/mohibbullahkhan/utility-pay-server", // Replace with actual server repo
  },
  {
    id: 2,
    name: "BloodConnect",
    status: "Production",
    tech: ["Next.js", "React", "Node.js", "Express.js", "MongoDB"],
    description:
      "// Real-time blood donation platform connecting donors with requests, featuring search and admin dashboard.",
    link: "https://bloodconnectbymuhibkhan.netlify.app/", // Replace with actual live link
    // clientLink: "https://github.com/mohibbullahkhan/BloodConnect", // Replace with actual client repo
    // serverLink: "https://github.com/mohibbullahkhan/Blood-Connect-Server", // Replace with actual server repo
  },
];

const ProjectCard = ({ project }) => {
  const lines = [
    `{`,
    `  "id": ${project.id},`,
    `  "name": "${project.name}",`,
    `  "status": "${project.status}",`,
    `  "tech": [${project.tech.map((t) => `"${t}"`).join(", ")}],`,
    `  ${project.description}`,
    `},`,
  ];

  return (
    <div className="w-full sm:w-1/2 lg:w-1/3 p-4">
      <div
        className="relative p-6 rounded-lg shadow-xl h-full transition-shadow hover:shadow-2xl hover:shadow-teal-500/20"
        style={{
          backgroundColor: THEME_COLORS.sidebarBg,
          border: `1px solid ${THEME_COLORS.border}`,
        }}
      >
        {/* External Link Icons */}
        <div
          className="absolute top-3 right-3 flex space-x-2 text-sm"
          style={{ color: THEME_COLORS.comment }}
        >
          <button
            title="View Source"
            className="hover:text-pink transition-colors"
          >
            <Code size={16} />
          </button>
          <a
            href={project.link}
            target="_blank"
            rel="noopener noreferrer"
            title="Live Preview"
            className="hover:text-accent transition-colors"
          >
            <Link size={16} />
          </a>
        </div>

        <div className="space-y-1">
          {lines.map((line, index) => {
            const highlightedLine = line
              .replace(
                /"(id|name|status|tech)":/g,
                `<span style="color: ${THEME_COLORS.teal};">"$&"</span><span style="color: ${THEME_COLORS.text}">:</span>`
              )
              .replace(
                /"(Finance Dashboard|AI Content Studio|3D Portfolio Scene)"/g,
                `<span style="color: ${THEME_COLORS.accent};">"$&"</span>`
              )
              .replace(
                /"(Production|Beta|Archive)"/g,
                `<span style="color: ${THEME_COLORS.green};">"$&"</span>`
              )
              .replace(
                /\/\/.*|\/\/.*$/g,
                `<span style="color: ${THEME_COLORS.comment};">$&&</span>`
              );

            return (
              <div key={index} className="flex font-mono text-sm leading-6">
                <span
                  className="w-5 text-right pr-2 flex-shrink-0"
                  style={{ color: THEME_COLORS.comment }}
                >
                  {/* Empty line index for JSON formatting */}
                </span>
                <span
                  dangerouslySetInnerHTML={{ __html: highlightedLine }}
                  style={{ color: THEME_COLORS.text }}
                />
              </div>
            );
          })}
        </div>

        {/* Simulated Link Button (for mobile clarity) */}
        <a
          href={project.link}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-4 inline-flex items-center text-sm font-semibold transition-colors hover:text-accent"
          style={{ color: THEME_COLORS.teal }}
        >
          Live Project <ArrowRight size={14} className="ml-2" />
        </a>
      </div>
    </div>
  );
};

const ProjectsPage = () => (
  <div className="p-4 sm:p-8 overflow-y-auto">
    <div
      className="text-sm font-mono mb-6"
      style={{ color: THEME_COLORS.comment }}
    >
      // array of recent works
    </div>

    {/* Responsive: Projects grid (columns change based on screen size) */}
    <div className="flex flex-wrap -m-4">
      {PROJECTS.map((project) => (
        <ProjectCard key={project.id} project={project} />
      ))}
    </div>

    <div
      className="mt-10 text-sm font-mono"
      style={{ color: THEME_COLORS.comment }}
    >
      // more projects on Github...
    </div>
  </div>
);

export default ProjectsPage;
