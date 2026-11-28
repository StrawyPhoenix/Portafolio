document.addEventListener("DOMContentLoaded", async () => {
  initAmbientBackground();
  await Promise.all([renderNavbar("about"), renderFooter()]);

  const config = await SiteService.getSiteConfig();
  const about = config.about;
  const container = document.getElementById("about-dossier");

  const contactList = about.contactQuick.map((c) => `<li>${c}</li>`).join("");
  const eduList = about.education.map((e) => `<li>&gt; ${e}</li>`).join("");
  const skillsList = about.skills.map((s) => `<li>&gt; ${s}</li>`).join("");
  const softwareHtml = about.software.map((sw) => `<span class="software-badge">${sw}</span>`).join("");
  const achievementsHtml = about.achievements
    .map((a) => `<div class="achievement-box"><strong>${a.title}</strong><span>${a.detail}</span></div>`)
    .join("");
  const expHtml = about.experience
    .map(
      (ex) => `
      <div class="timeline-item">
        <div class="timeline-role">${ex.role}</div>
        <div class="timeline-period">${ex.period}</div>
        <p class="timeline-desc">${ex.summary}</p>
      </div>
    `
    )
    .join("");

  container.innerHTML = `
    <div class="dossier-left">
      <div>
        <h1 class="dossier-main-title" data-scramble="${about.heading}">${about.heading}</h1>
        <p class="dossier-bio">${about.bio}</p>
      </div>

      <div>
        <h2 class="dossier-section-title">LET'S CONNECT</h2>
        <ul class="dossier-list">${contactList}</ul>
      </div>

      <div>
        <h2 class="dossier-section-title">EDUCATION</h2>
        <ul class="dossier-list">${eduList}</ul>
      </div>

      <div>
        <h2 class="dossier-section-title">SKILLS</h2>
        <ul class="dossier-list">${skillsList}</ul>
      </div>

      <div>
        <h2 class="dossier-section-title">SOFTWARE</h2>
        <div class="software-badges">${softwareHtml}</div>
      </div>

      <div>
        <h2 class="dossier-section-title">ACHIEVEMENT</h2>
        <div class="achievements-row">${achievementsHtml}</div>
      </div>
    </div>

    <div class="dossier-right">
      <div class="portrait-frame">
        <img src="${about.avatarUrl}" alt="${config.brand.name}" class="portrait-img" />
      </div>

      <div>
        <h2 class="dossier-section-title">EXPERIENCE</h2>
        <div class="timeline-list">${expHtml}</div>
      </div>
    </div>
  `;

  bindScrambleTriggers();
});
