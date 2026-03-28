const skillGrid = document.getElementById("skillGrid");

// Fetch skills dynamically from JSON
async function fetchSkills() {
    try {
        const response = await fetch("../data/skills.json");
        const skills = await response.json();
        renderSkills(skills);
    } catch (error) {
        skillGrid.innerHTML = "<p>Failed to load skills. Please try again later.</p>";
        console.error("Error loading skills:", error);
    }
}

// Render skills dynamically
function renderSkills(skills) {
    skillGrid.innerHTML = "";
    skills.forEach(skill => {
        const card = document.createElement("div");
        card.classList.add("skill-card");
        card.innerHTML = `
            <img src="${skill.image}" alt="${skill.name}">
            <h3>${skill.name}</h3>
            <p>${skill.description}</p>
            <p>
                <span class="level"><strong>Level:</strong> ${skill.level}</span>
                <span class="duration"><strong>Duration:</strong> ${skill.duration}</span>
            </p>
            ${skill.video ? `<iframe width="100%" height="150" src="${skill.video}" frameborder="0" allowfullscreen></iframe>` : ""}
            <button class="enroll-btn" onclick="enrollSkill(${skill.id})">Enroll</button>
            <button class="whatsapp-btn" onclick="contactMentor('${skill.mentor}', '${skill.name}')">Connect via WhatsApp</button>
            <div class="success-msg" id="msg-${skill.id}"></div>
        `;
        skillGrid.appendChild(card);
    });
}

// Enroll Skill (localStorage)
function enrollSkill(id) {
    const skillCard = document.getElementById(`msg-${id}`);
    fetch("../data/skills.json")
        .then(res => res.json())
        .then(skills => {
            const skill = skills.find(s => s.id === id);
            let enrolledSkills = JSON.parse(localStorage.getItem("enrolledSkills")) || [];
            if(!enrolledSkills.some(s => s.id === id)) {
                enrolledSkills.push(skill);
                localStorage.setItem("enrolledSkills", JSON.stringify(enrolledSkills));
                skillCard.innerText = "Enrolled successfully!";
            } else {
                skillCard.innerText = "Already enrolled!";
            }
            setTimeout(()=>{ skillCard.innerText = ""; }, 2000);
        });
}

// Contact Mentor via WhatsApp
function contactMentor(number, skillName) {
    const message = encodeURIComponent(`Hello! I am interested in your skill/workshop: ${skillName}`);
    window.open(`https://wa.me/${number}?text=${message}`, "_blank");
}

fetchSkills();
