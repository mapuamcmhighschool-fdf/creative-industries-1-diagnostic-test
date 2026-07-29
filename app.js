const questions = [
  {
    topic: "Visual Art", glyph: "VA",
    question: "Which description best distinguishes visual art from other broad categories of art?",
    options: [
      "It is experienced mainly through visual perception and organized visual elements",
      "It must represent recognizable people, places, or objects",
      "It is created only with materials that can be displayed permanently",
      "It communicates meaning without using symbols or cultural references"
    ],
    answer: 0,
    explanation: "Visual art is primarily encountered through sight and uses elements such as line, shape, color, value, form, space, and texture."
  },
  {
    topic: "Literary Art", glyph: "LA",
    question: "What is the primary artistic medium of literary art?",
    options: [
      "Recorded movement arranged into scenes",
      "Language shaped for meaning, imagination, and effect",
      "Pigment arranged on a prepared surface",
      "Found objects assembled into symbolic forms"
    ],
    answer: 1,
    explanation: "Literary art uses spoken or written language as its central medium, shaping words through form, style, voice, and imagery."
  },
  {
    topic: "Media Art", glyph: "MA",
    question: "Which feature most clearly places an artwork within media art?",
    options: [
      "It repeats a design through a carved matrix",
      "It uses communication technologies or media systems as part of its form",
      "It follows a technique passed down without modification",
      "It is made from several physical materials on one surface"
    ],
    answer: 1,
    explanation: "Media art often uses or examines technologies and communication media such as video, sound, broadcasting, networks, and interactive systems."
  },
  {
    topic: "Traditional Art", glyph: "TA",
    question: "A community continues a weaving practice while allowing each generation to introduce small variations. Why may it still be considered traditional art?",
    options: [
      "Traditional art must remain visually identical across generations",
      "Its value depends on being made without any modern tools",
      "It remains rooted in shared practices and knowledge transmitted within the community",
      "Any handmade object automatically becomes traditional art"
    ],
    answer: 2,
    explanation: "Tradition involves cultural continuity and transmitted knowledge; it can remain living and adaptive rather than completely unchanged."
  },
  {
    topic: "Painting", glyph: "PA",
    question: "Which process is most central to painting as an art form?",
    options: [
      "Transferring ink from a prepared matrix to another surface",
      "Applying pigment in a binding medium to a surface",
      "Removing material from a solid block to reveal a form",
      "Joining separate objects so they occupy three-dimensional space"
    ],
    answer: 1,
    explanation: "Painting generally involves applying pigment, usually carried by a binder, to a support such as canvas, wood, paper, or a wall."
  },
  {
    topic: "Sculpture", glyph: "SC",
    question: "A work is designed to be viewed from several sides and changes as the viewer walks around it. Which quality is being emphasized?",
    options: [
      "The illusion of depth on a flat surface",
      "The repeatability of an image",
      "The physical occupation of three-dimensional space",
      "The sequencing of images over time"
    ],
    answer: 2,
    explanation: "Sculpture occupies or defines three-dimensional space, allowing volume, mass, and viewpoint to shape the experience."
  },
  {
    topic: "Printmaking", glyph: "PR",
    question: "What makes printmaking different from simply drawing directly on paper?",
    options: [
      "The image is transferred from a prepared matrix or surface",
      "The work always uses black ink and strong outlines",
      "The artist cannot revise the image once started",
      "Every print must be an exact mechanical copy"
    ],
    answer: 0,
    explanation: "In printmaking, an image is normally transferred from a matrix—such as a block, plate, screen, or stone—to another surface."
  },
  {
    topic: "Mixed Media Art", glyph: "MM",
    question: "Which artwork is the clearest example of mixed media?",
    options: [
      "A watercolor landscape using several shades of blue",
      "A charcoal portrait drawn with hard and soft charcoal",
      "A composition combining acrylic paint, printed fabric, and found metal",
      "A clay figure finished with different sculpting tools"
    ],
    answer: 2,
    explanation: "Mixed media art deliberately combines two or more distinct media or material types within one work."
  },
  {
    topic: "Poetry", glyph: "PO",
    question: "Which statement best describes how poetry often creates meaning?",
    options: [
      "It depends on a long plot with many connected chapters",
      "It condenses language through sound, rhythm, imagery, and line",
      "It avoids figurative language so every statement stays literal",
      "It must follow one fixed meter and rhyme pattern"
    ],
    answer: 1,
    explanation: "Poetry often intensifies language through choices in sound, rhythm, image, line, structure, and figurative meaning; it does not require one fixed form."
  },
  {
    topic: "Novels", glyph: "NO",
    question: "Which feature most commonly distinguishes a novel from shorter narrative forms?",
    options: [
      "It is an extended work of prose fiction with room for developed characters and events",
      "It presents only events that happened to real people",
      "It is written to be performed aloud by a chorus",
      "It communicates mainly through images arranged in sequence"
    ],
    answer: 0,
    explanation: "A novel is generally an extended prose narrative, usually fictional, that can develop characters, settings, themes, and plot in depth."
  },
  {
    topic: "Photography", glyph: "PH",
    question: "A photographer opens the camera aperture wider while keeping other settings comparable. What changes most directly?",
    options: [
      "Less light enters, and the field of focus becomes deeper",
      "More light enters, and the depth of field can become shallower",
      "Motion is frozen because the shutter automatically becomes faster",
      "The image gains more pixels because the lens opening is larger"
    ],
    answer: 1,
    explanation: "A wider aperture lets in more light and, depending on focal length and distance, can produce a shallower depth of field."
  },
  {
    topic: "Digital Art", glyph: "DA",
    question: "Which example is best classified as digital art based on how the artwork is produced?",
    options: [
      "A scanned pencil drawing stored as an image file without further changes",
      "A hand-cut stencil used to spray paint a wall",
      "An illustration created and substantially shaped using digital drawing software",
      "A printed photograph placed inside a handmade wooden frame"
    ],
    answer: 2,
    explanation: "Digital art uses digital tools as a meaningful part of creating or transforming the work, not merely for storing a reproduction."
  },
  {
    topic: "Film", glyph: "FI",
    question: "Which combination is most fundamental to film as an art form?",
    options: [
      "A single image, a fixed viewpoint, and a permanent surface",
      "Sequenced moving images organized through time, often with sound",
      "Live actors performing in the same space as the audience",
      "Written dialogue presented without visual composition"
    ],
    answer: 1,
    explanation: "Film constructs meaning through moving images arranged over time, using tools such as framing, editing, performance, lighting, and sound."
  },
  {
    topic: "Crafts", glyph: "CR",
    question: "Which description best reflects the relationship between function and artistic value in crafts?",
    options: [
      "A crafted object stops being artistic once it has a practical use",
      "Crafts are defined only by inexpensive, locally available materials",
      "Skill, design, material knowledge, and possible function can work together",
      "Crafts must be copied from an established pattern to be authentic"
    ],
    answer: 2,
    explanation: "Crafts often unite skilled making, material knowledge, design, cultural meaning, and practical function; usefulness does not remove artistic value."
  },
  {
    topic: "Ceramics", glyph: "CE",
    question: "Which description includes the broadest range of ceramic works?",
    options: [
      "Objects made mainly from clay or related nonmetallic materials and hardened by heat",
      "Only containers shaped by hand and used for food or water",
      "Any sculpture painted to resemble fired clay",
      "Objects formed from wet earth and dried only in open air"
    ],
    answer: 0,
    explanation: "Ceramics broadly includes objects made from clay and related nonmetallic materials that are permanently changed and hardened through firing."
  },
  {
    topic: "Pottery", glyph: "PT",
    question: "Which item is most specifically associated with pottery?",
    options: [
      "A clay vessel formed, dried, and fired for use or display",
      "A glass mosaic attached to a concrete wall",
      "A bronze figure made through lost-wax casting",
      "A plaster mold used to reproduce decorative tiles"
    ],
    answer: 0,
    explanation: "Pottery is a branch of ceramics especially associated with fired clay vessels and containers, whether functional or decorative."
  },
  {
    topic: "Epics and Oral Forms", glyph: "EO",
    question: "Which situation best shows an epic functioning as an oral form?",
    options: [
      "A short private diary entry is discovered and published unchanged",
      "A community performer recounts a long heroic narrative using remembered patterns and live variation",
      "A novelist silently revises a manuscript before commercial printing",
      "A museum displays an ancient text without anyone reading or performing it"
    ],
    answer: 1,
    explanation: "Oral epics are long heroic narratives transmitted and renewed through performance, memory, formulaic language, and community tradition."
  },
  {
    topic: "Philippine Creative Industries Act · RA 11904", glyph: "CI",
    question: "Which action most closely reflects the central direction of Republic Act No. 11904?",
    options: [
      "Restricting creative work to institutions registered as museums",
      "Replacing local creative practices with a single national art style",
      "Creating coordinated support and a long-term plan for Philippine creative industries",
      "Giving one agency ownership of all works produced by Filipino artists"
    ],
    answer: 2,
    explanation: "RA 11904 promotes and supports Philippine creative industries, including through a development council and a long-term development plan."
  },
  {
    topic: "Poor Man’s Copyright", glyph: "PC",
    question: "A student mails a sealed copy of an original artwork to themself, believing the postmark creates copyright. Which statement is most accurate in the Philippines?",
    options: [
      "The postmark creates copyright only if the envelope remains unopened",
      "The method automatically provides stronger rights than official records",
      "Copyright generally arises upon creation of an eligible original work; mailing it is not what creates the right",
      "The method transfers ownership of the work to the postal service until the envelope is opened"
    ],
    answer: 2,
    explanation: "Eligible original literary and artistic works are protected from the moment of creation. A self-mailed copy may be claimed as evidence of a date, but it does not create copyright or replace reliable documentation."
  },
  {
    topic: "Intellectual Property Rights · RA 8293", glyph: "IP",
    question: "Which group consists entirely of forms of intellectual property addressed by the Intellectual Property Code of the Philippines?",
    options: [
      "Copyright, patents, and trademarks",
      "Museum labels, school grades, and public-domain facts",
      "Building permits, land titles, and business taxes",
      "Art criticism, personal taste, and historical events"
    ],
    answer: 0,
    explanation: "RA 8293 covers major intellectual property areas including copyright and related rights, patents, trademarks, utility models, industrial designs, and other protected IP interests."
  }
];

const STORAGE_KEY = "creativeGalleryDiagnostic.v1";
const letters = ["A", "B", "C", "D"];
let currentIndex = 0;
let answers = Array(questions.length).fill(null);
let visitor = { fullName: "", section: "" };
let soundEnabled = true;
let audioContext;

const $ = (selector) => document.querySelector(selector);
const screens = [...document.querySelectorAll(".screen")];

function showScreen(id) {
  screens.forEach(screen => screen.classList.toggle("active", screen.id === id));
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function cleanText(value) {
  return value.trim().replace(/\s+/g, " ");
}

function playTone(kind = "select") {
  if (!soundEnabled) return;
  try {
    audioContext ??= new (window.AudioContext || window.webkitAudioContext)();
    const now = audioContext.currentTime;
    const osc = audioContext.createOscillator();
    const gain = audioContext.createGain();
    const settings = {
      select: [440, .06, "sine"],
      next: [520, .1, "triangle"],
      complete: [660, .45, "sine"],
      download: [390, .18, "triangle"]
    }[kind];
    osc.type = settings[2];
    osc.frequency.setValueAtTime(settings[0], now);
    if (kind === "complete") osc.frequency.exponentialRampToValueAtTime(990, now + .4);
    gain.gain.setValueAtTime(.0001, now);
    gain.gain.exponentialRampToValueAtTime(.12, now + .015);
    gain.gain.exponentialRampToValueAtTime(.0001, now + settings[1]);
    osc.connect(gain).connect(audioContext.destination);
    osc.start(now);
    osc.stop(now + settings[1] + .02);
  } catch (_) {}
}

function toggleSound() {
  soundEnabled = !soundEnabled;
  $("#soundToggle").setAttribute("aria-pressed", String(soundEnabled));
  $("#soundToggle").setAttribute("aria-label", soundEnabled ? "Turn sound off" : "Turn sound on");
  $("#soundIcon").textContent = soundEnabled ? "♪" : "×";
  $("#soundLabel").textContent = soundEnabled ? "Sound on" : "Sound off";
  if (soundEnabled) playTone();
}

function renderQuestion() {
  const item = questions[currentIndex];
  $("#questionNumber").textContent = String(currentIndex + 1).padStart(2, "0");
  $("#progressBar").style.width = `${((currentIndex + 1) / questions.length) * 100}%`;
  $("#topicLabel").textContent = `Gallery stop ${String(currentIndex + 1).padStart(2, "0")} · ${item.topic}`;
  $("#questionText").textContent = item.question;
  $("#questionGlyph").textContent = item.glyph;
  $("#nextButton").disabled = answers[currentIndex] === null;
  $("#nextButton").innerHTML = currentIndex === questions.length - 1
    ? 'Submit my tour <span aria-hidden="true">→</span>'
    : 'Next gallery stop <span aria-hidden="true">→</span>';
  $("#selectionHint").textContent = answers[currentIndex] === null
    ? "Select the response that best answers the question."
    : "Response recorded. Continue when you are ready.";

  $("#optionsList").innerHTML = item.options.map((option, index) => `
    <button class="option-button ${answers[currentIndex] === index ? "selected" : ""}" type="button"
      role="radio" aria-checked="${answers[currentIndex] === index}" data-index="${index}">
      <span class="option-letter">${letters[index]}</span>
      <span>${option}</span>
    </button>
  `).join("");

  document.querySelectorAll(".option-button").forEach(button => {
    button.addEventListener("click", () => selectAnswer(Number(button.dataset.index)));
  });
}

function selectAnswer(index) {
  answers[currentIndex] = index;
  playTone("select");
  renderQuestion();
  document.querySelector(".option-button.selected")?.focus();
}

function scoreAssessment() {
  return answers.reduce((score, answer, index) => score + Number(answer === questions[index].answer), 0);
}

function resultDescriptor(score) {
  if (score >= 17) return "A strong foundation";
  if (score >= 13) return "A promising foundation";
  if (score >= 9) return "A developing foundation";
  return "A fresh canvas for learning";
}

function finishAssessment() {
  const score = scoreAssessment();
  const result = {
    ...visitor,
    answers,
    score,
    completedAt: new Date().toISOString()
  };
  localStorage.setItem(STORAGE_KEY, JSON.stringify(result));
  playTone("complete");
  showResults(result);
  releaseConfetti();
}

function showResults(result) {
  visitor = { fullName: result.fullName, section: result.section };
  answers = result.answers;
  $("#scoreValue").textContent = result.score;
  $("#resultMessage").textContent = `${resultDescriptor(result.score)}. ${result.fullName}, your result is ready for download. Review the gallery notes to see the correct answers and the areas you can build on.`;
  renderReview(result);
  showScreen("resultScreen");
}

function renderReview(result) {
  $("#reviewList").innerHTML = questions.map((item, index) => {
    const isCorrect = result.answers[index] === item.answer;
    const studentAnswer = item.options[result.answers[index]] ?? "No response";
    return `
      <article class="review-card ${isCorrect ? "right" : "wrong"}">
        <div class="review-card-top">
          <span class="object-label">${String(index + 1).padStart(2, "0")} · ${item.topic}</span>
          <span class="status">${isCorrect ? "Correct" : "Review"}</span>
        </div>
        <h3>${item.question}</h3>
        ${isCorrect ? "" : `<p class="answer-line">Your answer: ${studentAnswer}</p>`}
        <p class="answer-line"><strong>Correct answer:</strong> ${item.options[item.answer]}</p>
        <p class="explanation">${item.explanation}</p>
      </article>
    `;
  }).join("");
}

function showLocked(result) {
  $("#lockedMessage").textContent = `${result.fullName} of ${result.section} completed this assessment with a score of ${result.score} out of 20. This browser will not start another attempt.`;
  visitor = { fullName: result.fullName, section: result.section };
  answers = result.answers;
  showScreen("lockedScreen");
}

function loadSavedResult() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    if (!saved || !Array.isArray(saved.answers) || saved.answers.length !== questions.length) return null;
    return saved;
  } catch (_) {
    return null;
  }
}

function releaseConfetti() {
  const colors = ["#b43a31", "#304f67", "#bd8a3b", "#63715f", "#201a17"];
  for (let i = 0; i < 42; i++) {
    const bit = document.createElement("span");
    bit.className = "confetti";
    bit.style.left = `${Math.random() * 100}vw`;
    bit.style.background = colors[i % colors.length];
    bit.style.setProperty("--drift", `${(Math.random() - .5) * 240}px`);
    bit.style.animationDelay = `${Math.random() * .55}s`;
    document.body.appendChild(bit);
    setTimeout(() => bit.remove(), 3200);
  }
}

function toast(message) {
  $("#toast").textContent = message;
  $("#toast").classList.add("show");
  setTimeout(() => $("#toast").classList.remove("show"), 2400);
}

function roundedRect(ctx, x, y, width, height, radius) {
  ctx.beginPath();
  ctx.roundRect(x, y, width, height, radius);
  ctx.fill();
}

function fitText(ctx, text, maxWidth, startSize, family) {
  let size = startSize;
  do {
    ctx.font = `700 ${size}px ${family}`;
    if (ctx.measureText(text).width <= maxWidth) break;
    size -= 2;
  } while (size > 28);
  return size;
}

function drawScoreSheet(result) {
  const canvas = $("#scoreCanvas");
  const ctx = canvas.getContext("2d");
  const W = canvas.width;
  const H = canvas.height;
  ctx.clearRect(0, 0, W, H);

  const bg = ctx.createLinearGradient(0, 0, W, H);
  bg.addColorStop(0, "#f5efe3");
  bg.addColorStop(1, "#ded1bc");
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);

  ctx.globalAlpha = .06;
  for (let i = 0; i < 5200; i++) {
    ctx.fillStyle = i % 2 ? "#201a17" : "#ffffff";
    ctx.fillRect(Math.random() * W, Math.random() * H, 1.5, 1.5);
  }
  ctx.globalAlpha = 1;

  ctx.fillStyle = "#201a17";
  ctx.fillRect(34, 34, W - 68, 6);
  ctx.fillRect(34, H - 40, W - 68, 6);
  ctx.strokeStyle = "#201a17";
  ctx.lineWidth = 2;
  ctx.strokeRect(58, 58, W - 116, H - 116);
  ctx.strokeStyle = "#bd8a3b";
  ctx.lineWidth = 7;
  ctx.strokeRect(78, 78, W - 156, H - 156);

  ctx.fillStyle = "#b43a31";
  ctx.fillRect(78, 78, 34, 210);
  ctx.fillStyle = "#304f67";
  ctx.beginPath();
  ctx.arc(W - 145, 155, 67, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = "#bd8a3b";
  ctx.lineWidth = 9;
  ctx.beginPath();
  ctx.arc(W - 145, 155, 86, 0, Math.PI * 2);
  ctx.stroke();

  ctx.textAlign = "left";
  ctx.fillStyle = "#7e261f";
  ctx.font = "700 23px 'DM Sans', sans-serif";
  ctx.fillText("THE CREATIVE GALLERY · DIAGNOSTIC EXHIBITION", 145, 160);

  ctx.fillStyle = "#201a17";
  ctx.font = "700 78px 'Playfair Display', Georgia, serif";
  ctx.fillText("Knowledge Portrait", 145, 255);
  ctx.font = "italic 600 42px 'Playfair Display', Georgia, serif";
  ctx.fillStyle = "#b43a31";
  ctx.fillText("a formative assessment record", 150, 315);

  ctx.strokeStyle = "rgba(32,26,23,.28)";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(145, 360);
  ctx.lineTo(W - 145, 360);
  ctx.stroke();

  ctx.fillStyle = "#6c6159";
  ctx.font = "700 20px 'DM Sans', sans-serif";
  ctx.fillText("THIS GALLERY RECORD BELONGS TO", 145, 430);

  const nameSize = fitText(ctx, result.fullName, 880, 68, "'Playfair Display', Georgia, serif");
  ctx.fillStyle = "#201a17";
  ctx.font = `700 ${nameSize}px 'Playfair Display', Georgia, serif`;
  ctx.fillText(result.fullName, 145, 505);
  ctx.fillStyle = "#6c6159";
  ctx.font = "500 26px 'DM Sans', sans-serif";
  ctx.fillText(result.section, 148, 553);

  ctx.fillStyle = "#201a17";
  roundedRect(ctx, 145, 620, 895, 200, 6);
  ctx.fillStyle = "#f3eee3";
  ctx.font = "700 22px 'DM Sans', sans-serif";
  ctx.fillText("CURATOR’S READING", 190, 678);
  ctx.font = "italic 600 48px 'Playfair Display', Georgia, serif";
  ctx.fillText(resultDescriptor(result.score), 190, 745);
  ctx.font = "400 20px 'DM Sans', sans-serif";
  ctx.fillStyle = "rgba(243,238,227,.72)";
  ctx.fillText("This score maps prior knowledge and guides what comes next.", 190, 790);

  ctx.fillStyle = "#b43a31";
  ctx.beginPath();
  ctx.arc(1270, 650, 180, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = "#bd8a3b";
  ctx.lineWidth = 13;
  ctx.beginPath();
  ctx.arc(1270, 650, 205, 0, Math.PI * 2);
  ctx.stroke();
  ctx.strokeStyle = "#201a17";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(1270, 650, 222, 0, Math.PI * 2);
  ctx.stroke();

  ctx.textAlign = "center";
  ctx.fillStyle = "#f3eee3";
  ctx.font = "700 145px 'Playfair Display', Georgia, serif";
  ctx.fillText(String(result.score), 1270, 678);
  ctx.font = "700 22px 'DM Sans', sans-serif";
  ctx.fillText("OUT OF 20", 1270, 730);

  ctx.textAlign = "left";
  ctx.fillStyle = "#6c6159";
  ctx.font = "500 18px 'DM Sans', sans-serif";
  const completed = new Date(result.completedAt);
  ctx.fillText(`Completed ${completed.toLocaleDateString("en-PH", { year: "numeric", month: "long", day: "numeric" })}`, 145, 895);
  ctx.textAlign = "right";
  ctx.fillText("Grade 11 · Formative Diagnostic Assessment", W - 145, 895);
  return canvas;
}

function downloadScoreSheet(result) {
  playTone("download");
  const canvas = drawScoreSheet(result);
  const link = document.createElement("a");
  const safeName = result.fullName.replace(/[^a-z0-9]+/gi, "-").replace(/^-|-$/g, "");
  link.download = `${safeName || "student"}-creative-gallery-score.png`;
  link.href = canvas.toDataURL("image/png");
  link.click();
  toast("Your score sheet has been downloaded.");
}

$("#soundToggle").addEventListener("click", toggleSound);

$("#entryForm").addEventListener("submit", event => {
  event.preventDefault();
  const saved = loadSavedResult();
  if (saved) {
    showLocked(saved);
    return;
  }
  const fullName = cleanText($("#fullName").value);
  const section = cleanText($("#section").value);
  if (fullName.length < 3 || section.length < 2) {
    $("#entryError").textContent = "Please enter your complete name and section.";
    return;
  }
  visitor = { fullName, section };
  $("#visitorBadge").textContent = `${fullName} · ${section}`;
  $("#entryError").textContent = "";
  playTone("next");
  renderQuestion();
  showScreen("quizScreen");
});

$("#nextButton").addEventListener("click", () => {
  if (answers[currentIndex] === null) return;
  playTone("next");
  if (currentIndex === questions.length - 1) {
    finishAssessment();
  } else {
    currentIndex += 1;
    renderQuestion();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
});

$("#reviewToggle").addEventListener("click", () => {
  const section = $("#reviewSection");
  const isHidden = section.hidden;
  section.hidden = !isHidden;
  $("#reviewToggle").textContent = isHidden ? "Hide answer gallery" : "View answer gallery";
  $("#reviewToggle").setAttribute("aria-expanded", String(isHidden));
  if (isHidden) setTimeout(() => section.scrollIntoView({ behavior: "smooth", block: "start" }), 50);
});

$("#downloadButton").addEventListener("click", () => {
  const result = loadSavedResult();
  if (result) downloadScoreSheet(result);
});

$("#lockedDownloadButton").addEventListener("click", () => {
  const result = loadSavedResult();
  if (result) downloadScoreSheet(result);
});

$("#lockedReviewButton").addEventListener("click", () => {
  const result = loadSavedResult();
  if (result) {
    showResults(result);
    $("#reviewSection").hidden = false;
    $("#reviewToggle").textContent = "Hide answer gallery";
    $("#reviewToggle").setAttribute("aria-expanded", "true");
  }
});

const existingResult = loadSavedResult();
if (existingResult) showLocked(existingResult);
