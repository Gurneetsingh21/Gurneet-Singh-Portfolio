const projectContainer = document.querySelector("#project-container");
const contactForm = document.querySelector("#contact-form");
const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

function displayProjects() {
  projectContainer.innerHTML = projects.map(project => {
    let projectButtons = "";

    if (project.live) {
      projectButtons += `
        <a href="${project.live}" target="_blank" rel="noopener noreferrer">
          View Project
        </a>
      `;
    }

    if (project.caseStudy) {
      projectButtons += `
        <a href="${project.caseStudy}">
          View Case Study
        </a>
      `;
    }

    return `
      <article class="project-card">

        <a
          href="${project.image}"
          target="_blank"
          rel="noopener noreferrer"
          class="project-image-link"
          aria-label="View full image of ${project.title}"
        >
          <img src="${project.image}" alt="${project.alt}">
        </a>

        <div class="project-content">
          <p class="project-category">${project.category}</p>

          <h3>${project.title}</h3>

          <p>${project.description}</p>

          <ul>
            ${project.technologies.map(technology => `
              <li>${technology}</li>
            `).join("")}
          </ul>

          ${projectButtons ? `
            <div class="project-links">
              ${projectButtons}
            </div>
          ` : ""}
        </div>
      </article>
    `;
  }).join("");
}

menuToggle.addEventListener("click", () => {
  navLinks.classList.toggle("show");

  const isOpen = navLinks.classList.contains("show");
  menuToggle.setAttribute("aria-expanded", isOpen);
});

navLinks.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("show");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

contactForm.addEventListener("submit", event => {
  event.preventDefault();

  const name = document.querySelector("#name");
  const email = document.querySelector("#email");
  const message = document.querySelector("#message");

  const nameError = document.querySelector("#name-error");
  const emailError = document.querySelector("#email-error");
  const messageError = document.querySelector("#message-error");

  nameError.textContent = "";
  emailError.textContent = "";
  messageError.textContent = "";

  let valid = true;

  if (name.value.trim().length < 2) {
    nameError.textContent = "Please enter your name.";
    valid = false;
  }

  if (!email.value.includes("@") || !email.value.includes(".")) {
    emailError.textContent = "Please enter a valid email address.";
    valid = false;
  }

  if (message.value.trim().length < 10) {
    messageError.textContent = "Please enter a message of at least 10 characters.";
    valid = false;
  }

  if (valid) {
    contactForm.submit();
  }
});

displayProjects();