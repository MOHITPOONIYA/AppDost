import React from "react";

const Portfolio = () => {
  const projects = [
    {
      title: "AppDost Clone UI",
      description: "A redesigned interface inspired by AppDost.",
      link: "#",
    },
    {
      title: "Dashboard UI",
      description: "Responsive admin dashboard using React.",
      link: "#",
    },
  ];

  return (
    <div className="w-full min-h-screen bg-gray-100 px-6 py-20">
      <h1 className="text-4xl font-bold text-center mb-10">
        My Portfolio
      </h1>

      <div className="grid md:grid-cols-2 gap-6 max-w-6xl mx-auto">
        {projects.map((project, idx) => (
          <div
            key={idx}
            className="bg-white shadow-lg p-6 rounded-xl hover:scale-105 transition-transform"
          >
            <h2 className="text-2xl font-semibold mb-2">
              {project.title}
            </h2>
            <p className="text-gray-600 mb-4">
              {project.description}
            </p>
            <a
              href={project.link}
              className="text-blue-600 font-medium hover:underline"
            >
              View Project →
            </a>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Portfolio;
