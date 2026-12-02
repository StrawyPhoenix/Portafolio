document.addEventListener("DOMContentLoaded", async () => {
  initAmbientBackground();
  await Promise.all([renderNavbar("home"), renderFooter()]);

  const siteConfig = await SiteService.getSiteConfig();
  const heroTitle = document.getElementById("hero-title");
  const heroSubtitle = document.getElementById("hero-subtitle");
  const activeCategoryTitle = document.getElementById("active-category-title");

  if (heroTitle && siteConfig.hero) {
    heroTitle.textContent = siteConfig.hero.title;
    heroTitle.dataset.scramble = siteConfig.hero.title;
    scrambleText(heroTitle, siteConfig.hero.title, 450);
  }
  if (heroSubtitle && siteConfig.hero) {
    heroSubtitle.textContent = siteConfig.hero.subtitle;
  }

  const modal = new LightboxModal();
  const stage = document.getElementById("gallery-stage");
  const inlineContact = document.getElementById("inline-contact-section");
  const tabButtons = document.querySelectorAll(".tab-btn");

  async function renderCategoryTab(categoryName) {
    if (activeCategoryTitle) {
      activeCategoryTitle.textContent = categoryName;
    }

    const items = await ProjectsService.getProjectsByCategory(categoryName);
    stage.innerHTML = "";

    const rowsMap = new Map();
    items.forEach((item) => {
      const r = item.row || 1;
      if (!rowsMap.has(r)) rowsMap.set(r, []);
      rowsMap.get(r).push(item);
    });

    Array.from(rowsMap.keys())
      .sort((a, b) => a - b)
      .forEach((rowKey) => {
        const rowItems = rowsMap.get(rowKey);

        const featuredItem = rowItems.find((i) => i.layoutRole === "pixel-featured");
        const miniItems = rowItems.filter((i) => i.layoutRole === "pixel-mini");

        if (categoryName === "PIXEL ART" && featuredItem && miniItems.length > 0) {
          const compoundRow = document.createElement("div");
          compoundRow.className = "pixel-compound-row";

          compoundRow.appendChild(createProjectCard(featuredItem, (sel) => modal.open(sel)));

          const cluster = document.createElement("div");
          cluster.className = "pixel-3x3-cluster";
          miniItems.forEach((mini) => {
            cluster.appendChild(createProjectCard(mini, (sel) => modal.open(sel), "mini-tile"));
          });

          compoundRow.appendChild(cluster);
          stage.appendChild(compoundRow);
        } else {
          const rowEl = document.createElement("div");
          rowEl.className = "gallery-row";
          rowItems.forEach((project) => {
            rowEl.appendChild(createProjectCard(project, (sel) => modal.open(sel)));
          });
          stage.appendChild(rowEl);
        }
      });

    if (inlineContact) {
      inlineContact.style.display = "block";
    }
  }

  tabButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      tabButtons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      renderCategoryTab(btn.dataset.category);
    });
  });

  await renderCategoryTab("3D ART");

  const inlineForm = document.getElementById("inline-contact-form");
  const inlineFeedback = document.getElementById("inline-form-feedback");
  if (inlineForm) {
    inlineForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      const data = Object.fromEntries(new FormData(inlineForm).entries());
      if (!data.name.trim() || !data.email.trim() || !data.message.trim()) {
        inlineFeedback.textContent = "PLEASE COMPLETE ALL FIELDS.";
        return;
      }

      const submitBtn = inlineForm.querySelector('button[type="submit"]');
      if (submitBtn) submitBtn.disabled = true;
      inlineFeedback.textContent = "TRANSMITTING...";

      const accessKey = siteConfig.web3forms && siteConfig.web3forms.accessKey;
      const res = await Web3FormsService.submit(inlineForm, data, accessKey);

      inlineFeedback.textContent = res.message;
      if (res.ok) inlineForm.reset();
      if (submitBtn) submitBtn.disabled = false;
    });
  }

  bindScrambleTriggers();
});
