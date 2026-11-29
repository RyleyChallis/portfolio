const projectData = {
  "tipsy": {
    "title": "Tipsy Kisses | Luxury Mobile Bar",
    "subtitle": "A premier mobile bar service delivering high-end cocktail experiences, bespoke drink menus, and professional bartending for private events and luxury gatherings.",
    "metrics": "Pure HTML5/CSS3/JS · Zero External Libraries",
    "problem": "Traditional hospitality sites rely on heavy page builders and bloated WordPress themes. Slow load times and clunky layouts cause high-value clients to bounce before submitting an inquiry.",
    "solution": "Zero external frameworks or runtime bloat ensure instantaneous page loads, optimised WebP asset delivery, and frictionless lead capture.",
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