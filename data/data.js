const projectData = {
  "alder-form": {
    "title": "Alder & Form",
    "subtitle": "A premier mobile bar service delivering high-end cocktail experiences, bespoke drink menus, and professional bartending for private events and luxury gatherings.",
    "metrics": "Pure HTML5/CSS3/JS · Zero External Libraries",
    "problem": "Interior and spatial design sites often suffer from bloated builders, heavy photography, and scripts that stall load times past ten seconds. This concept piece set out to prove a visual, gallery-led studio showcase can load fast without losing aesthetic polish or making visitors wait on hero images.",
    "solution": "Built from scratch in HTML, CSS, and Vanilla JavaScript with lean assets and zero render-blocking bloat, Alder & Form prioritises critical rendering paths. The result is a 100 Lighthouse Performance score Best Practices—delivering near-instant loads while keeping editorial visual hierarchy intact",
    "hero": "assets/tipsy.webp"
  }
};


document.addEventListener('DOMContentLoaded', async () => {
    const params = new URLSearchParams(window.location.search);
    const projectId = params.get('project');

    if (!projectId) {
        console.warn('No project specified in URL parameters.');
        return;
    }

    const project = projectData[projectId];
    if (project) {
    document.title = `${project.title} | Ryley Challis`;

    const titleEl = document.getElementById('project-title');
    const subtitleEl = document.getElementById('project-subtitle');
    const metricsEl = document.getElementById('project-metrics');
    const problemEl = document.getElementById('project-problem');
    const solutionEl = document.getElementById('project-solution');
    const heroImgEl = document.getElementById('project-hero-img');

    if (titleEl) titleEl.textContent = project.title;
    if (subtitleEl) subtitleEl.textContent = project.subtitle;
    if (metricsEl) metricsEl.textContent = project.metrics;
    if (problemEl) problemEl.textContent = project.problem;
    if (solutionEl) solutionEl.textContent = project.solution;
    if (heroImgEl && (project.images?.hero || project.hero)) {
        heroImgEl.src = project.images?.hero || project.hero;
        heroImgEl.alt = project.title || 'Project Case Study';
    } else {
    console.error(`Project with ID '${projectId}' not found in data.`);
    }

    if (titleEl) titleEl.textContent = project.title;
    if (subtitleEl) subtitleEl.textContent = project.subtitle;
    if (metricsEl) metricsEl.textContent = project.metrics;
    if (problemEl) problemEl.textContent = project.problem;
    if (solutionEl) solutionEl.textContent = project.solution;
    if (heroImgEl && (project.images?.hero || project.hero)) {
      heroImgEl.src = project.images?.hero || project.hero;
      heroImgEl.alt = project.title || 'Project Case Study';
    }
  } else {
    console.error(`Project with ID '${projectId}' not found in data.`);
  }
});