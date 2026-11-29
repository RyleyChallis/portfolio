document.addEventListener('DOMContentLoaded', () => {
    const sidebar = document.getElementById('sidebar');
    const openBtn = document.getElementById('open-btn');
    const closeBtn = document.getElementById('close-btn');
    const sidebarLinks = document.querySelectorAll('#sidebar .sidebar-links a');
    const overlay = document.getElementById('sidebar-overlay');

    if (!sidebar) return;

    const openSidebar = () => {
        sidebar.classList.add('active');
        document.body.classList.add('active');
        if (overlay) overlay.setAttribute("aria-hidden", "false");
    };

    const closeSidebar = () => {
        sidebar.classList.remove('active');
        document.body.classList.remove('active');
        if (overlay) overlay.setAttribute("aria-hidden", "true");
    };

    if (openBtn) {
        openBtn.addEventListener('click', openSidebar);
    }

    if (closeBtn) {
        closeBtn.addEventListener('click', closeSidebar);
    }

    if (overlay) {
        overlay.addEventListener("click", closeSidebar);
    }

    sidebarLinks.forEach((link) => {
        link.addEventListener('click', closeSidebar);
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === "Escape" && sidebar.classList.contains('active')) {
            closeSidebar();
        }
    });
});

document.addEventListener("DOMContentLoaded", async () => {
    const params = new URLSearchParams(window.location.search);
    const projectId = params.get("id") || "highgate-woodland-house";

    try {
        const response = await fetch("data/projects.json");
        if (!response.ok) throw new Error("Failed to load project data.");

        const projects = await response.json();
        const project = projects[projectId];

        if (!project) {
            document.getElementById("project-title").textContent = "Project Not Found";
            document.getElementById("project-description").textContent =
                "The requested residence could not be located.";
            return;
        }

        document.title = `${project.title} — Alder & Form`;

        const textMap = {
            "project-title": project.title,
            "project-description": project.description,
            "project-location": project.location,
            "project-scope": project.scope,
            "project-year": project.year,
            "project-materials": project.materials,
            "project-brief": project.brief,
            "project-execution": project.execution
        };

        Object.entries(textMap).forEach(([id, value]) => {
            const el = document.getElementById(id);
            if (el) el.textContent = value;
        });

        const heroImg = document.getElementById("project-hero-img");
        if (heroImg) {
            heroImg.src = project.heroImage;
            heroImg.alt = project.heroAlt;
        }

        const galleryContainer = document.getElementById("project-gallery");
        if (galleryContainer && Array.isArray(project.gallery)) {
            galleryContainer.innerHTML = "";
            project.gallery.forEach((item) => {
                const img = document.createElement("img");
                img.src = item.src;
                img.alt = item.alt;
                img.loading = "lazy";
                galleryContainer.appendChild(img);
            });
        }

        const nextLink = document.getElementById("next-project-link");
        if (nextLink && project.nextProjectId) {
            nextLink.href = `project.html?id=${project.nextProjectId}`;
            nextLink.textContent = `Next Residence: ${project.nextProjectTitle} →`;
        }
    } catch (error) {
        console.error("Error loading project:", error);
    }
});