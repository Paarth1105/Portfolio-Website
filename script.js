fetch('data.json')
  .then(response => response.json())
  .then(data => {
    document.getElementById("name").textContent = data.name;
    document.getElementById("tagline").textContent = data.tagline;

    const projectList = document.getElementById("project-list");
    data.projects.forEach(project => {
      const card = document.createElement("div");
      card.className = "bg-white p-4 shadow-md rounded-lg";
      card.innerHTML = `
        <h3 class="text-xl font-bold">${project.title}</h3>
        <p>${project.description}</p>
        <a href="${project.link}" class="text-blue-500 underline">View More</a>
      `;
      projectList.appendChild(card);
    });
  });
