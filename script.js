document.addEventListener("DOMContentLoaded", () => {
  const viewProjectsBtn = document.getElementById("view-projects-btn");
  const projectsSection = document.getElementById("projects");
  const yearSpan = document.getElementById("year");

  if (yearSpan) {
    yearSpan.textContent = new Date().getFullYear().toString();
  }

  if (viewProjectsBtn && projectsSection) {
    viewProjectsBtn.addEventListener("click", () => {
      projectsSection.scrollIntoView({ behavior: "smooth", block: "start" });

      projectsSection.classList.add("highlight");
      window.setTimeout(() => {
        projectsSection.classList.remove("highlight");
      }, 1600);
    });
  }
});

