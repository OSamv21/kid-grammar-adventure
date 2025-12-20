/* ================================
   Kid Grammar Adventure (No Libraries)
   - Levels page (index.html)
   - Question pages: auto-detect from filename levelX-Y.html
   - Result pages: auto-detect from filename levelX-result.html
   - LocalStorage per level

================================ */

/* ---------- STORIES (Content) ---------- */
const STORIES = {
  1: {
    title: "The Lost Teddy",
    emoji: "🧸",
    subtitle: "A tiny mystery at home — choose the right grammar!",
    questions: [
      {
        scene: "teddy-1",
        image: "images/teddy-1.png",
        caption: "Omar checks the sofa, the floor, and even the toy box — but Teddy is missing!",
        parts: ["Omar ", " looking for his teddy in every room."],
        options: ["are", "is", "be", "am"],
        answer: "is"
      },
      {
        scene: "teddy-2",
        image: "images/teddy-2.png",
        caption: "He hears a soft 'plop' sound… and looks near the bed with a flashlight.",
        parts: ["The teddy is ", " the bed, hiding in the shadows."],
        options: ["on", "to", "under", "at"],
        answer: "under"
      },
      {
        scene: "teddy-3",
        image: "images/teddy-3.png",
        caption: "Omar counts his toys to make sure nothing else is missing.",
        parts: ["He has ", " toys: a robot and a teddy."],
        options: ["one", "an", "two", "a"],
        answer: "two"
      },
      {
        scene: "teddy-4",
        image: "images/teddy-4.png",
        caption: "Omar smiles and gently lifts Teddy so it doesn’t fall again.",
        parts: ["He ", " the teddy up very carefully."],
        options: ["picked", "picks", "picking", "pick"],
        answer: "picks"
      },
      {
        scene: "teddy-5",
        image: "images/teddy-5.png",
        caption: "Teddy is safe, and Omar hugs it tight like a hero in a storybook.",
        parts: ["He is ", " now because Teddy is back!"],
        options: ["happily", "happiness", "happy", "happier"],
        answer: "happy"
      }
    ]
  },

  2: {
    title: "A Day at the Zoo",
    emoji: "🦁",
    subtitle: "Animals, tenses, and plurals — let’s explore!",
    questions: [
      {
        scene: "zoo-1",
        image: "images/zoo-1.png",
        caption: "At the zoo, you can see many animals in different places — some run, some sleep, some climb!",
        parts: ["Many animals ", " in the zoo."],
        options: ["lives", "live", "living", "lived"],
        answer: "live"
      },
      {
        scene: "zoo-2",
        image: "images/zoo-2.png",
        caption: "The big lion is tired. It closes its eyes and rests quietly.",
        parts: ["The lion ", " sleeping."],
        options: ["are", "am", "is", "be"],
        answer: "is"
      },
      {
        scene: "zoo-3",
        image: "images/zoo-3.png",
        caption: "Two playful monkeys jump from branch to branch like acrobats!",
        parts: ["Two monkeys ", " jumping."],
        options: ["is", "are", "am", "be"],
        answer: "are"
      },
      {
        scene: "zoo-4",
        image: "images/zoo-4.png",
        caption: "Yesterday, we visited the zoo and took photos of a huge elephant.",
        parts: ["We ", " an elephant yesterday."],
        options: ["see", "saw", "seeing", "sees"],
        answer: "saw"
      },
      {
        scene: "zoo-5",
        image: "images/zoo-5.png",
        caption: "A little bird lands high and sings a tiny song above everyone.",
        parts: ["The bird is ", " the tree."],
        options: ["under", "at", "on", "in"],
        answer: "on"
      }
    ]
  },

  3: {
    title: "The Magic Garden",
    emoji: "🌿",
    subtitle: "Articles + adjectives + simple future in a magical place!",
    questions: [
      {
        scene: "garden-1",
        image: "images/garden-1.png",
        caption: "In the garden, Maya finds a surprise: one small flower glowing softly.",
        parts: ["She found ", " flower that glows at night."],
        options: ["the", "a", "an", "no article"],
        answer: "a"
      },
      {
        scene: "garden-2",
        image: "images/garden-2.png",
        caption: "The garden feels special — it has bright colors and sweet smells everywhere.",
        parts: ["It is ", " beautiful garden."],
        options: ["the", "a", "no article", "an"],
        answer: "a"
      },
      {
        scene: "garden-3",
        image: "images/garden-3.png",
        caption: "A tiny cat follows Maya and meows like it wants to help.",
        parts: ["The cat is ", "."],
        options: ["smallest", "smaller", "small", "smallly"],
        answer: "small"
      },
      {
        scene: "garden-4",
        image: "images/garden-4.png",
        caption: "Tomorrow, Maya promises to take care of the plants so they grow strong.",
        parts: ["They ", " water the plants tomorrow."],
        options: ["was", "did", "will", "is"],
        answer: "will"
      },
      {
        scene: "garden-5",
        image: "images/garden-5.png",
        caption: "Maya helps so much that everyone claps for her in the garden.",
        parts: ["She is ", " best helper."],
        options: ["a", "the", "no article", "an"],
        answer: "the"
      }
    ]
  },

  4: {
    title: "The Space Trip",
    emoji: "🚀",
    subtitle: "Pronouns + prepositions + verbs — blast off!",
    questions: [
      {
        scene: "space-1",
        image: "images/space-1.png",
        caption: "Inside the rocket, one astronaut waves and says, “Ready to fly!”",
        parts: ["", " is in a rocket."],
        options: ["Her", "His", "He", "Him"],
        answer: "He"
      },
      {
        scene: "space-2",
        image: "images/space-2.png",
        caption: "The rocket zooms through the sky and heads toward the bright moon.",
        parts: ["The rocket goes ", " the moon."],
        options: ["on", "to", "at", "in"],
        answer: "to"
      },
      {
        scene: "space-3",
        image: "images/space-3.png",
        caption: "Astronauts wear helmets because space is cold and has no air.",
        parts: ["They ", " wearing helmets."],
        options: ["is", "are", "be", "am"],
        answer: "are"
      },
      {
        scene: "space-4",
        image: "images/space-4.png",
        caption: "Out the window, the stars sparkle like tiny lights.",
        parts: ["We can ", " stars."],
        options: ["seeing", "see", "sees", "saw"],
        answer: "see"
      },
      {
        scene: "space-5",
        image: "images/space-5.png",
        caption: "The astronaut feels brave and confident, even far from Earth.",
        parts: ["The astronaut is very ", "."],
        options: ["braver", "brave", "bravely", "braveness"],
        answer: "brave"
      }
    ]
  },

  5: {
    title: "The Beach Picnic",
    emoji: "🏝️",
    subtitle: "Prepositions + present simple by the sea!",
    questions: [
      {
        scene: "beach-1",
        image: "images/beach-1.png",
        caption: "The family spreads a blanket, opens the basket, and laughs near the waves.",
        parts: ["They are having a picnic ", " the beach."],
        options: ["on", "at", "to", "in"],
        answer: "at"
      },
      {
        scene: "beach-2",
        image: "images/beach-2.png",
        caption: "The sandwich is safe and clean because it sits on a plate.",
        parts: ["The sandwich is ", " the plate."],
        options: ["under", "on", "at", "in"],
        answer: "on"
      },
      {
        scene: "beach-3",
        image: "images/beach-3.png",
        caption: "She counts the fruit slowly so everyone gets some.",
        parts: ["She has ", " apples."],
        options: ["a", "three", "one", "an"],
        answer: "three"
      },
      {
        scene: "beach-4",
        image: "images/beach-4.png",
        caption: "After running, he feels thirsty and takes a big sip.",
        parts: ["He ", " water."],
        options: ["drank", "drink", "drinks", "drinking"],
        answer: "drinks"
      },
      {
        scene: "beach-5",
        image: "images/beach-5.png",
        caption: "They play, share food, and take photos together.",
        parts: ["They are ", " together."],
        options: ["happily", "happiness", "happy", "happier"],
        answer: "happy"
      }
    ]
  },

  6: {
    title: "School Surprise",
    emoji: "🏫",
    subtitle: "There is / There are + plurals in class!",
    questions: [
      {
        scene: "school-1",
        image: "images/school-1.png",
        caption: "The classroom is ready. One teacher stands near the board and smiles.",
        parts: ["There ", " a teacher in the classroom."],
        options: ["are", "is", "be", "am"],
        answer: "is"
      },
      {
        scene: "school-2",
        image: "images/school-2.png",
        caption: "On the big table, many books are stacked like a little tower.",
        parts: ["There ", " many books on the table."],
        options: ["is", "are", "am", "be"],
        answer: "are"
      },
      {
        scene: "school-3",
        image: "images/school-3.png",
        caption: "Two pencils disappear… then you find them inside the box!",
        parts: ["Two pencils are ", " the box."],
        options: ["at", "in", "on", "under"],
        answer: "in"
      },
      {
        scene: "school-4",
        image: "images/school-4.png",
        caption: "He holds the pencil correctly and writes neatly on the paper.",
        parts: ["He ", " his name."],
        options: ["writing", "writes", "write", "wrote"],
        answer: "writes"
      },
      {
        scene: "school-5",
        image: "images/school-5.png",
        caption: "When class ends, everyone hears the bell loud and clear.",
        parts: ["The bell ", "."],
        options: ["ringing", "rang", "rings", "ring"],
        answer: "rings"
      }
    ]
  },

  7: {
    title: "Mini Chef",
    emoji: "🍳",
    subtitle: "Commands (imperatives) + action verbs in the kitchen!",
    questions: [
      {
        scene: "chef-1",
        image: "images/chef-1.png",
        caption: "Chef says: “Let’s begin! First step — open the eggs carefully.”",
        parts: ["", " the eggs into the bowl!"],
        options: ["Cracked", "Crack", "Cracking", "Cracks"],
        answer: "Crack"
      },
      {
        scene: "chef-2",
        image: "images/chef-2.png",
        caption: "Now the chef says: “Use a spoon and blend everything together.”",
        parts: ["", " the ingredients!"],
        options: ["Mixing", "Mix", "Mixed", "Mixes"],
        answer: "Mix"
      },
      {
        scene: "chef-3",
        image: "images/chef-3.png",
        caption: "The recipe needs milk — pour it slowly so it doesn’t spill.",
        parts: ["", " the milk!"],
        options: ["Pouring", "Pours", "Pour", "Poured"],
        answer: "Pour"
      },
      {
        scene: "chef-4",
        image: "images/chef-4.png",
        caption: "Next, stir the bowl in circles like a tiny tornado!",
        parts: ["", " the bowl!"],
        options: ["Stirred", "Stirs", "Stir", "Stirring"],
        answer: "Stir"
      },
      {
        scene: "chef-5",
        image: "images/chef-5.png",
        caption: "The food smells amazing — it’s time to eat!",
        parts: ["The food is ", "."],
        options: ["readiness", "ready", "readier", "readily"],
        answer: "ready"
      }
    ]
  },

  8: {
    title: "Birthday Quest",
    emoji: "🎈",
    subtitle: "Past tense adventure — what happened yesterday?",
    questions: [
      {
        scene: "bday-1",
        image: "images/bday-1.png",
        caption: "Yesterday, the kids decorated the room and played games before the cake arrived.",
        parts: ["Yesterday we ", " a party."],
        options: ["have", "had", "having", "has"],
        answer: "had"
      },
      {
        scene: "bday-2",
        image: "images/bday-2.png",
        caption: "Everyone smiled when the gifts were opened — surprise after surprise!",
        parts: ["They ", " gifts."],
        options: ["opening", "opens", "opened", "open"],
        answer: "opened"
      },
      {
        scene: "bday-3",
        image: "images/bday-3.png",
        caption: "He was hungry and ate a big slice of cake with chocolate on top.",
        parts: ["He ", " cake."],
        options: ["eat", "ate", "eating", "eats"],
        answer: "ate"
      },
      {
        scene: "bday-4",
        image: "images/bday-4.png",
        caption: "They sang loudly and clapped at the end of the song.",
        parts: ["They ", " a song."],
        options: ["sings", "sing", "singing", "sang"],
        answer: "sang"
      },
      {
        scene: "bday-5",
        image: "images/bday-5.png",
        caption: "At the end, everyone agreed it was a wonderful day.",
        parts: ["It ", " fun."],
        options: ["were", "is", "was", "be"],
        answer: "was"
      }
    ]
  }
};


/* ---------- Helpers ---------- */
function qs(sel, root = document) { return root.querySelector(sel); }
function qsa(sel, root = document) { return [...root.querySelectorAll(sel)]; }

function escapeHTML(s) {
  return String(s)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function getCorrectIndex(question) {
  if (Number.isInteger(question.correct)) return question.correct;
  if (typeof question.answer === "string") {
    const idx = (question.options || []).indexOf(question.answer);
    if (idx !== -1) return idx;
    console.warn("[KidGrammar] answer not found in options:", question.answer, question);
    return 0;
  }
  return 0;
}

/* ---------- Auto-detect from filename ---------- */
function inferFromFilename() {
  const file = (location.pathname.split("/").pop() || "").toLowerCase();

  // level-.html
  let m = file.match(/^level(\d+)-(\d+)\.html$/);
  if (m) return { level: Number(m[1]), qIndex: Number(m[2]), isResult: false };

  // level-result.html
  m = file.match(/^level(\d+)-result\.html$/);
  if (m) return { level: Number(m[1]), qIndex: null, isResult: true };

  return null;
}


function preloadImage(src) {
  if (!src) return;
  const img = new Image();
  img.decoding = "async";
  img.src = src;
}




/* ---------- Storage ---------- */
function storageKey(level) { return `kid_grammar_level_${level}`; }

function resetLevel(level) {
  const total = STORIES[level]?.questions?.length ?? 0;
  localStorage.setItem(storageKey(level), JSON.stringify({
    answers: [],
    correct: 0,
    total,
    qOptions: [] // ✅ store shuffled options per question
  }));
}


function getState(level) {
  const raw = localStorage.getItem(storageKey(level));
  if (!raw) resetLevel(level);

  try {
    return JSON.parse(localStorage.getItem(storageKey(level)));
  } catch {
    resetLevel(level);
    return JSON.parse(localStorage.getItem(storageKey(level)));
  }
}

function setState(level, state) {
  localStorage.setItem(storageKey(level), JSON.stringify(state));
}

/* ---------- Friendly error box ---------- */
function showFatal(msg) {
  console.error("[KidGrammar]", msg);
  const panel = qs(".panel") || document.body;

  const div = document.createElement("div");
  div.style.cssText =
    "padding:14px;border:2px solid #fecaca;background:#fee2e2;border-radius:18px;font-weight:900;margin:12px;";
  div.innerHTML =
    `⚠️ ${escapeHTML(msg)}<div style="margin-top:8px;color:#6b7280;font-weight:700;">Open DevTools (F12) → Console for details.</div>`;

  panel.prepend(div);
}


/* ---------- Router ---------- */
document.addEventListener("DOMContentLoaded", () => {
  try {
    const body = document.body;

    // Levels page: nothing required
    if (body.dataset.page === "levels") return;

    const inferred = inferFromFilename();

    // Question page
    if (body.dataset.page === "question") {
      const level = inferred?.level ?? Number(body.dataset.level);
      const qIndex = inferred?.qIndex ?? Number(body.dataset.question);

      if (!STORIES[level]) return showFatal(`Level ${level} not found in STORIES.`);
      if (!Number.isFinite(qIndex) || qIndex < 1) {
        return showFatal(`Can't detect question number. Make sure filename is level${level}-X.html`);
      }

      const url = new URL(window.location.href);
      if (url.searchParams.get("reset") === "1") resetLevel(level);

      renderQuestion(level, qIndex);
      return;
    }

    // Result page
    if (body.dataset.page === "result") {
      const level = inferred?.level ?? Number(body.dataset.level);
      if (!STORIES[level]) return showFatal(`Level ${level} not found in STORIES.`);
      renderResult(level);
      return;
    }

  } catch (e) {
    console.error(e);
    showFatal("Unexpected error. Check console (F12).");
  }
});




function ensureStateShape(level) {
  const s = getState(level);
  if (!s.qOptions) {
    s.qOptions = []; // array of arrays: per question shuffled options
    setState(level, s);
  }
  return s;
}

function shuffleArray(arr) {
  // Fisher-Yates
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function getShuffledOptions(level, qIndex, question) {
  const state = ensureStateShape(level);
  const idx = qIndex - 1;

  // If already generated before, reuse it
  if (Array.isArray(state.qOptions[idx]) && state.qOptions[idx].length) {
    return state.qOptions[idx];
  }

  // Generate and store
  const opts = shuffleArray([...question.options]);

  // Safety: ensure answer exists
  if (!opts.includes(question.answer)) {
    // If somehow missing, fall back to original
    state.qOptions[idx] = [...question.options];
  } else {
    state.qOptions[idx] = opts;
  }

  setState(level, state);
  return state.qOptions[idx];
}




/* ---------- Question Page ---------- */



function renderQuestion(level, qIndex) {
  const story = STORIES[level];
  const total = story.questions.length;

  // If question out of range, jump to result
  if (qIndex > total) {
    window.location.href = `level${level}-result.html`;
    return;
  }

  const question = story.questions[qIndex - 1];
  const nextQuestion = story.questions[qIndex]; // next question (because current is qIndex-1)
  if (nextQuestion?.image) preloadImage(nextQuestion.image);

  // ✅ NEW: get stable shuffled options for this question
  const shownOptions = getShuffledOptions(level, qIndex, question);
  const correctIdx = shownOptions.indexOf(question.answer);

  // Safety check
  if (correctIdx === -1) {
    return showFatal(`Answer "${question.answer}" not found in options for level ${level} question ${qIndex}.`);
  }

  // Elements
  const levelTitle = qs("#levelTitle");
  const progressPill = qs("#progressPill");
  const sceneBox = qs("#sceneBox");
  const sentenceText = qs("#sentenceText");
  const optionsWrap = qs("#optionsWrap");
  const feedback = qs("#feedback");
  const nextBtn = qs("#nextBtn");

  if (!levelTitle || !progressPill || !sceneBox || !sentenceText || !optionsWrap || !feedback || !nextBtn) {
    return showFatal("Missing required HTML IDs on question page.");
  }

  levelTitle.textContent = `${story.emoji} ${story.title}`;
  progressPill.textContent = `Question ${qIndex} / ${total}`;


  // ======================
  // Scene (image + fallback)
  // ======================
  if (question.image) {
    sceneBox.innerHTML = `
      <div class="img-scene">
        <img
          alt="Story image"
          loading="lazy"
          decoding="async"
          draggable="false"
          width="800"
          height="600"
        />
      </div>
    `;

    const img = sceneBox.querySelector("img");
    img.src = question.image; // keep raw path; browser handles it

    // If the image fails, fall back to SVG
    img.addEventListener("error", () => {
      sceneBox.innerHTML = sceneSVG(question.scene);
    });
  } else {
    // No image provided => use SVG
    sceneBox.innerHTML = sceneSVG(question.scene);
  }

  // ======================
  // Sentence with blank
  // ======================
  sentenceText.innerHTML =
    `${escapeHTML(question.parts[0])}<span class="blank" id="blankWord">____</span>${escapeHTML(question.parts[1])}`;
  qs("#blankWord").textContent = "____";

  // Reset feedback/options
  optionsWrap.innerHTML = "";
  feedback.textContent = "";
  feedback.className = "feedback";

  // Disable next until answered (one attempt)
  nextBtn.disabled = true;

  // Auto-next URL
  const nextUrl = (qIndex < total)
    ? `level${level}-${qIndex + 1}.html`
    : `level${level}-result.html`;
  nextBtn.onclick = () => window.location.href = nextUrl;

  // State
  const state = getState(level);
  const prev = state.answers[qIndex - 1];

  // ✅ Build options from shuffled list
  shownOptions.forEach((opt, idx) => {
    const btn = document.createElement("button");
    btn.className = "option-btn";
    btn.type = "button";
    btn.textContent = opt;

    btn.addEventListener("click", () => {
      const stateNow = getState(level);
      if (stateNow.answers[qIndex - 1] != null) return;

      // lock after selection
      qsa(".option-btn").forEach(b => b.disabled = true);

      // fill blank
      qs("#blankWord").textContent = opt;

      const isCorrect = idx === correctIdx;

      // update UI
      btn.classList.add(isCorrect ? "correct" : "wrong");
      if (!isCorrect) {
        const correctBtn = qsa(".option-btn")[correctIdx];
        if (correctBtn) correctBtn.classList.add("correct");
      }

      feedback.textContent = isCorrect ? "✅ Great! (Correct)" : "❌ Oops! (Wrong)";
      feedback.classList.add(isCorrect ? "good" : "bad");

      // update storage (first attempt only)
      if (isCorrect) stateNow.correct += 1;
      stateNow.answers[qIndex - 1] = { choice: idx, correct: isCorrect };
      setState(level, stateNow);

      nextBtn.disabled = false;
    });

    optionsWrap.appendChild(btn);
  });


  // ✅ If answered before: show state (must use shownOptions!)
  if (prev) {
    const buttons = qsa(".option-btn");
    buttons.forEach(b => b.disabled = true);

    if (buttons[prev.choice]) {
      buttons[prev.choice].classList.add(prev.correct ? "correct" : "wrong");
    }

    if (!prev.correct && buttons[correctIdx]) {
      buttons[correctIdx].classList.add("correct");
      feedback.textContent = "❌ Previously answered (Wrong).";
      feedback.classList.add("bad");
    } else {
      feedback.textContent = "✅ Previously answered (Correct).";
      feedback.classList.add("good");
    }

    // Fill blank using shuffled options
    qs("#blankWord").textContent = shownOptions[prev.choice] ?? "____";
    nextBtn.disabled = false;
  }
}


/* ---------- Result Page ---------- */
function renderResult(level) {
  try {
    const story = STORIES[level];
    if (!story) return showFatal(`Level ${level} not found in STORIES.`);

    const resultTitle = qs("#resultTitle");
    const correctNum = qs("#correctNum");
    const wrongNum = qs("#wrongNum");
    const restartBtn = qs("#restartBtn");

    if (!correctNum || !wrongNum) {
      return showFatal("Missing required HTML IDs on result page (#correctNum, #wrongNum).");
    }

    // Get state
    const state = getState(level);
    const total = Number(state.total || story.questions.length || 0);
    const correct = Number(state.correct || 0);
    const wrong = Math.max(0, total - correct);

    // Update numbers
    correctNum.textContent = correct;
    wrongNum.textContent = wrong;

    // Dynamic message
    const ratio = total > 0 ? (correct / total) : 0;
    let msg = "Keep Going! 💪";
    if (total > 0 && correct === total) msg = "Perfect! 🌟";
    else if (ratio >= 0.8) msg = "Amazing! 🎉";
    else if (ratio >= 0.5) msg = "Good Job! 😊";
    else if (ratio > 0) msg = "Nice Try! 👍";
    else msg = "Let’s Practice! 📚";

    if (resultTitle) {
      resultTitle.textContent = `${story.emoji} ${story.title} — ${msg}`;
    }

    // Donut

    const donut = qs("#donutCanvas");
    if (donut) drawDonut("donutCanvas", correct, wrong);


    // ⭐ Stars coloring (5 stars)
    const stars = document.querySelectorAll(".stars .star");
    if (stars && stars.length) {
      const filled = Math.round((total > 0 ? (correct / total) : 0) * 5); // 0..5
      stars.forEach((s, i) => {
        const on = i < filled;
        s.style.opacity = on ? "1" : ".25";
        s.style.filter = on ? "drop-shadow(0 8px 18px rgba(255,215,0,.35))" : "none";
      });
    }



    // Restart
    if (restartBtn) {
      restartBtn.onclick = () => {
        resetLevel(level);
        window.location.href = `level${level}-1.html?reset=1`;
      };
    }

  } catch (e) {
    console.error(e);
    showFatal("Result page error. Check console (F12).");
  }
}

function drawDonut(canvasId, correct, wrong) {
  const canvas = qs(`#${canvasId}`);
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  const w = canvas.width;
  const h = canvas.height;
  const cx = w / 2, cy = h / 2;
  const r = Math.min(w, h) * 0.35;

  const total = Math.max(1, correct + wrong);
  const correctAngle = (correct / total) * Math.PI * 2;
  const ratio = correct / total;

  let title = "Keep Going! 💪";
  if (correct === total) title = "Perfect! 🌟";
  else if (ratio >= 0.8) title = "Amazing! 🎉";
  else if (ratio >= 0.5) title = "Good Job! 😊";
  else if (ratio > 0) title = "Nice Try! 👍";
  else title = "Let’s Practice! 📚";

  ctx.clearRect(0, 0, w, h);
  ctx.lineWidth = 26;
  ctx.lineCap = "round";

  // background ring
  ctx.beginPath();
  ctx.strokeStyle = "#e5e7eb";
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.stroke();

  // correct arc
  ctx.beginPath();
  ctx.strokeStyle = "#22c55e";
  ctx.arc(cx, cy, r, -Math.PI / 2, -Math.PI / 2 + correctAngle);
  ctx.stroke();

  // wrong arc
  ctx.beginPath();
  ctx.strokeStyle = "#ef4444";
  ctx.arc(cx, cy, r, -Math.PI / 2 + correctAngle, -Math.PI / 2 + Math.PI * 2);
  ctx.stroke();

  // center text
  ctx.fillStyle = "#111827";
  ctx.font = "900 24px ui-rounded, system-ui, Arial";
  ctx.textAlign = "center";
  ctx.fillText(title, cx, cy - 6);

  ctx.fillStyle = "#6b7280";
  ctx.font = "800 16px ui-rounded, system-ui, Arial";
  ctx.fillText(`${correct} correct • ${wrong} wrong`, cx, cy + 20);
}
