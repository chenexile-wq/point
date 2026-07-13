(function () {
  const body = document.body;
  const homeView = document.querySelector("[data-home-view]");
  const testView = document.querySelector("[data-test-view]");
  const startTestButton = document.querySelector("[data-start-test]");
  const returnHomeButton = document.querySelector("[data-return-home]");
  const enterExploreButton = document.querySelector("[data-enter-explore]");
  const exitExploreButton = document.querySelector(".exit-explore");
  const hotspotLayer = document.querySelector("[data-hotspot-layer]");
  const mapFrame = document.querySelector("[data-map-frame]");
  const placeCard = document.querySelector("[data-place-card]");
  const identityCard = document.querySelector("[data-identity-card]");
  const finishModal = document.querySelector("[data-finish-modal]");

  const placeFields = {
    tag: document.querySelector("[data-place-tag]"),
    name: document.querySelector("[data-place-name]"),
    description: document.querySelector("[data-place-description]"),
    tip: document.querySelector("[data-place-tip]")
  };

  const testFields = {
    progressLabel: document.querySelector("[data-progress-label]"),
    progressFill: document.querySelector("[data-progress-fill]"),
    routeSteps: document.querySelector("[data-route-steps]"),
    tag: document.querySelector("[data-question-tag]"),
    title: document.querySelector("[data-question-title]"),
    scene: document.querySelector("[data-question-scene]"),
    optionList: document.querySelector("[data-option-list]"),
    hint: document.querySelector("[data-selection-hint]"),
    prev: document.querySelector("[data-prev-question]"),
    next: document.querySelector("[data-next-question]")
  };

  const profileFields = {
    previewName: document.querySelector("[data-preview-name]"),
    previewMeme: document.querySelector("[data-preview-meme]"),
    previewTags: document.querySelector("[data-preview-tags]"),
    previewHiddenTitle: document.querySelector("[data-preview-hidden-title]"),
    finishIdentity: document.querySelector("[data-finish-identity]"),
    finishHiddenTitle: document.querySelector("[data-finish-hidden-title]"),
    sharePlaceholder: document.querySelector("[data-share-placeholder]")
  };

  const questions = window.QUESTION_DATA || [];
  const answers = new Array(questions.length).fill(null);
  let activeHotspot = null;
  let currentQuestionIndex = 0;

  function setExploreMode(open) {
    body.classList.toggle("is-exploring", open);
    exitExploreButton.setAttribute("aria-hidden", String(!open));
    if (open) {
      showAllHotspots();
      exitExploreButton.focus();
    } else {
      closePlaceCard();
      enterExploreButton.focus();
    }
  }

  function showAllHotspots() {
    document.querySelectorAll(".hotspot").forEach((hotspot, index) => {
      hotspot.style.transitionDelay = `${index * 70}ms`;
      hotspot.classList.add("is-revealed");
    });
  }

  function closePlaceCard() {
    placeCard.hidden = true;
    if (activeHotspot) activeHotspot.classList.remove("is-active");
    activeHotspot = null;
  }

  function openPlaceCard(data, hotspot) {
    if (activeHotspot) activeHotspot.classList.remove("is-active");
    activeHotspot = hotspot;
    activeHotspot.classList.add("is-active");

    placeFields.tag.textContent = data.tag;
    placeFields.name.textContent = data.name;
    placeFields.description.textContent = data.description;
    placeFields.tip.textContent = data.tip;
    placeCard.hidden = false;

    const left = data.x > 62 ? "auto" : `calc(${data.x}% + 18px)`;
    const right = data.x > 62 ? `calc(${100 - data.x}% + 18px)` : "auto";
    const top = data.y > 58 ? "auto" : `calc(${data.y}% + 18px)`;
    const bottom = data.y > 58 ? `calc(${100 - data.y}% + 18px)` : "auto";
    Object.assign(placeCard.style, { left, right, top, bottom });
  }

  function createHotspot(data, index) {
    const button = document.createElement("button");
    button.className = `hotspot${data.core ? " is-core" : ""}`;
    button.type = "button";
    button.style.left = `${data.x}%`;
    button.style.top = `${data.y}%`;
    button.style.setProperty("--delay", `${index * 0.18}s`);
    button.setAttribute("aria-label", `${data.name}，${data.tag}`);

    button.innerHTML = `
      <span class="hotspot-dot" aria-hidden="true"></span>
      <span class="hotspot-label">${data.name}</span>
      <span class="hotspot-bubble" role="tooltip">
        <strong>${data.name}</strong>
        <em>${data.description}</em>
      </span>
    `;

    button.addEventListener("click", (event) => {
      event.stopPropagation();
      openPlaceCard(data, button);
    });

    button.addEventListener("keydown", (event) => {
      if (event.key === "Escape") closePlaceCard();
    });

    return button;
  }

  function renderHotspots() {
    (window.HOTSPOT_DATA || []).forEach((data, index) => {
      hotspotLayer.appendChild(createHotspot(data, index));
    });
  }

  function enterTest() {
    closePlaceCard();
    body.classList.remove("is-exploring");
    homeView.hidden = true;
    testView.hidden = false;
    body.classList.add("is-testing");
    renderQuestion(currentQuestionIndex);
    testFields.optionList.focus();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function returnHome({ confirmLeave = true } = {}) {
    if (confirmLeave && !window.confirm("当前测试进度将保留，确认返回首页吗？")) return;
    testView.hidden = true;
    homeView.hidden = false;
    body.classList.remove("is-testing");
    finishModal.hidden = true;
    startTestButton.focus();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function renderRouteSteps() {
    testFields.routeSteps.innerHTML = questions.map((question, index) => {
      const state = index === currentQuestionIndex ? "is-current" : answers[index] ? "is-done" : "";
      return `<li class="${state}"><span>${index + 1}</span><strong>${question.place}</strong><em>${question.tag}</em></li>`;
    }).join("");
  }

  function renderQuestion(index) {
    const question = questions[index];
    if (!question) return;

    const progress = ((index + 1) / questions.length) * 100;
    testFields.progressLabel.textContent = `第 ${index + 1} / ${questions.length} 题`;
    testFields.progressFill.style.width = `${progress}%`;
    testFields.tag.textContent = `${question.place} · ${question.tag}`;
    testFields.title.textContent = question.title;
    testFields.scene.textContent = question.scene;
    testFields.hint.hidden = true;
    testFields.prev.disabled = index === 0;
    testFields.next.textContent = index === questions.length - 1 ? "生成我的开局身份" : "下一题";

    testFields.optionList.innerHTML = "";
    question.options.forEach((option, optionIndex) => {
      const selected = answers[index] && answers[index].optionIndex === optionIndex;
      const button = document.createElement("button");
      button.type = "button";
      button.className = `option-card${selected ? " is-selected" : ""}`;
      button.setAttribute("aria-pressed", String(selected));
      button.innerHTML = `<span>${String.fromCharCode(65 + optionIndex)}</span><strong>${option.text}</strong>`;
      button.addEventListener("click", () => selectOption(optionIndex));
      testFields.optionList.appendChild(button);
    });

    renderRouteSteps();
  }

  // 只记录选择；正式五维评分和六身份公式若在后续接入，会优先覆盖这里的兜底结果。
  function selectOption(optionIndex) {
    const question = questions[currentQuestionIndex];
    const option = question.options[optionIndex];
    answers[currentQuestionIndex] = {
      questionId: question.id,
      optionIndex,
      text: option.text,
      trait: option.trait,
      score: option.score
    };
    testFields.hint.hidden = true;
    renderQuestion(currentQuestionIndex);
  }

  function goPreviousQuestion() {
    if (currentQuestionIndex === 0) return;
    currentQuestionIndex -= 1;
    renderQuestion(currentQuestionIndex);
  }

  function countTraits() {
    return answers.reduce((acc, answer) => {
      if (!answer) return acc;
      acc[answer.trait] = (acc[answer.trait] || 0) + answer.score;
      return acc;
    }, {});
  }

  function buildFallbackScores(traits) {
    const score = (keys) => Math.min(100, 38 + keys.reduce((sum, key) => sum + (traits[key] || 0), 0) * 8);
    return {
      spaceExploration: score(["explore", "observe", "energy"]),
      socialStarter: score(["social"]),
      goalPlanning: score(["plan", "efficiency"]),
      budgetControl: score(["stability", "efficiency"]),
      independentAdaptation: score(["independent", "energy", "explore"])
    };
  }

  function pickFallbackIdentity(traits) {
    const ranking = [
      ["socialConnector", traits.social || 0],
      ["goalDriver", (traits.plan || 0) + (traits.efficiency || 0)],
      ["steadyBuilder", traits.stability || 0],
      ["quietObserver", traits.observe || 0],
      ["improvChallenger", (traits.energy || 0) + (traits.independent || 0)],
      ["nightExplorer", traits.explore || 0]
    ];
    ranking.sort((a, b) => b[1] - a[1]);
    return ranking[0][1] > 0 ? ranking[0][0] : "nightExplorer";
  }

  function createOpeningProfile() {
    if (typeof window.buildOpeningProfile === "function") {
      return window.enrichOpeningProfile(window.buildOpeningProfile(answers.slice()));
    }

    const traits = countTraits();
    return window.enrichOpeningProfile({
      identityId: pickFallbackIdentity(traits),
      dimensionScores: buildFallbackScores(traits),
      answers: answers.slice()
    });
  }

  function saveOpeningProfile(profile) {
    window.openingProfile = profile;
    window.OPENING_ARCHIVE_ANSWERS = answers.slice();
    localStorage.setItem("openingProfile", JSON.stringify(profile));
  }

  function readSavedOpeningProfile() {
    try {
      const saved = JSON.parse(localStorage.getItem("openingProfile"));
      return saved ? window.enrichOpeningProfile(saved) : null;
    } catch (error) {
      return null;
    }
  }

  function updateProfileDisplay(profile) {
    if (!profile) return;
    if (profileFields.previewName) profileFields.previewName.textContent = profile.displayName;
    if (profileFields.previewMeme) profileFields.previewMeme.textContent = profile.memeLine;
    if (profileFields.previewHiddenTitle) profileFields.previewHiddenTitle.textContent = `隐藏称号：${profile.hiddenTitle}`;
    if (profileFields.previewTags) {
      profileFields.previewTags.innerHTML = profile.tags.map((tag) => `<span>${tag}</span>`).join("");
    }
    if (profileFields.finishIdentity) profileFields.finishIdentity.textContent = profile.displayName;
    if (profileFields.finishHiddenTitle) profileFields.finishHiddenTitle.textContent = `隐藏称号：${profile.hiddenTitle}`;
  }

  function goNextQuestion() {
    if (!answers[currentQuestionIndex]) {
      testFields.hint.hidden = false;
      return;
    }

    if (currentQuestionIndex === questions.length - 1) {
      const profile = createOpeningProfile();
      saveOpeningProfile(profile);
      updateProfileDisplay(profile);
      finishModal.hidden = false;
      finishModal.querySelector("[data-finish-home]").focus();
      return;
    }

    currentQuestionIndex += 1;
    renderQuestion(currentQuestionIndex);
  }

  function closeFinishModal() {
    finishModal.hidden = true;
    testFields.next.focus();
  }

  function showSharePlaceholder() {
    const profile = window.openingProfile || readSavedOpeningProfile() || window.enrichOpeningProfile({
      identityId: "nightExplorer",
      dimensionScores: { spaceExploration: 62, socialStarter: 48, goalPlanning: 50, budgetControl: 46, independentAdaptation: 58 }
    });
    alert(`分享卡占位\n身份：${profile.displayName}\n隐藏称号：${profile.hiddenTitle}\n${profile.shareQuote}`);
  }

  startTestButton.addEventListener("click", enterTest);
  returnHomeButton.addEventListener("click", () => returnHome({ confirmLeave: true }));
  testFields.prev.addEventListener("click", goPreviousQuestion);
  testFields.next.addEventListener("click", goNextQuestion);
  if (profileFields.sharePlaceholder) profileFields.sharePlaceholder.addEventListener("click", showSharePlaceholder);

  finishModal.addEventListener("click", (event) => {
    if (event.target === finishModal || event.target.closest("[data-finish-close]")) closeFinishModal();
    if (event.target.closest("[data-finish-home]")) returnHome({ confirmLeave: false });
  });

  enterExploreButton.addEventListener("click", () => setExploreMode(true));
  exitExploreButton.addEventListener("click", () => setExploreMode(false));

  mapFrame.addEventListener("click", (event) => {
    if (!event.target.closest(".hotspot") && !event.target.closest(".place-card")) {
      closePlaceCard();
    }
  });

  document.querySelector(".place-close").addEventListener("click", (event) => {
    event.stopPropagation();
    closePlaceCard();
  });

  identityCard.addEventListener("click", () => {
    const expanded = identityCard.classList.toggle("is-expanded");
    identityCard.setAttribute("aria-expanded", String(expanded));
  });

  identityCard.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      identityCard.click();
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      if (!finishModal.hidden) closeFinishModal();
      if (body.classList.contains("is-exploring")) setExploreMode(false);
      closePlaceCard();
    }
  });

  renderHotspots();
  renderRouteSteps();
  updateProfileDisplay(readSavedOpeningProfile() || window.enrichOpeningProfile({
    identityId: "nightExplorer",
    dimensionScores: { spaceExploration: 62, socialStarter: 48, goalPlanning: 50, budgetControl: 46, independentAdaptation: 58 }
  }));
})();
