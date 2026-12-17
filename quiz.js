(() => {
  const root = document.querySelector("#quiz");
  if (!root) return;
  const bank = window.QUESTIONS || [];
  const subject = root.dataset.subject;
  const key = "cours-quiz-" + (root.dataset.scoreKey || subject);
  const el = (tag, text, cls) => {
    const node = document.createElement(tag);
    if (text !== undefined) node.textContent = text;
    if (cls) node.className = cls;
    return node;
  };
  const button = (text, fn, cls) => {
    const b = el("button", text, cls);
    b.type = "button";
    b.addEventListener("click", fn);
    return b;
  };
  const shuffled = arr => {
    const a = [...arr];
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  };
  let queue = [], i = 0, score = 0, answers = [], locked = false;
  let best = 0;
  try { best = Number(localStorage.getItem(key) || 0); } catch {}
  const clear = () => root.replaceChildren();

  function start() {
    clear();
    root.append(el("h2", "Choisis ton entraînement"), el("p", bank.length + " questions dans la banque", "muted"));
    if (bank.length < 120) {
      root.append(el("p", "QCM en préparation.", "notice"));
      return;
    }
    const bar = el("div", undefined, "toolbar"), chapter = el("select"), amount = el("select");
    const l1 = el("label", "Chapitre"), l2 = el("label", "Nombre de questions");
    const mode = el("select"), l3 = el("label", "Type de questions");
    const option = (select, text, value) => {
      const o = el("option", text);
      o.value = value;
      select.append(o);
    };
    option(chapter, "Tous les chapitres", "");
    [...new Set(bank.map(q => q.chapter))].forEach(ch => option(chapter, ch, ch));
    [[10, "10 questions"], [20, "20 questions"], [40, "40 questions"], [0, "Toutes les questions"]].forEach(([v, t]) => option(amount, t, v));
    l1.append(chapter); l2.append(amount); bar.append(l1, l2);
    option(mode, "Toutes les questions", "all");
    if (bank.some(q => q.image)) {
      option(mode, "Questions avec image (" + bank.filter(q => q.image).length + ")", "image");
      l3.append(mode); bar.append(l3);
    }
    const notice = el("p", "", "notice"); notice.hidden = true; notice.setAttribute("role", "status");
    root.append(bar, el("p", "Meilleur résultat sur cet appareil : " + best + " %", "muted"),
      button("Commencer", () => {
        const pool = bank.filter(q => (!chapter.value || q.chapter === chapter.value) && (mode.value !== "image" || q.image));
        if (!pool.length) { notice.textContent = "Aucune question avec image dans ce chapitre. Choisis un autre chapitre ou toutes les questions."; notice.hidden = false; return; }
        begin(shuffled(pool).slice(0, Number(amount.value) || pool.length));
      }), notice);
  }
  function begin(items) {
    queue = items; i = score = 0; answers = []; show(true);
  }
  function correction(q, selected) {
    const ok = selected === q.correct;
    const box = el("div", undefined, "correction " + (ok ? "correction-good" : "correction-bad"));
    const heading = el("h3", ok ? "✓ Bonne réponse" : "✕ Réponse incorrecte", "correction-title");
    box.append(heading);
    if (!ok) {
      const yours = el("p", undefined, "correction-selection");
      yours.append(el("strong", "Ta réponse : "), document.createTextNode(q.options[selected]));
      box.append(yours);
    }
    const right = el("div", undefined, "correction-answer");
    right.append(el("span", "Bonne réponse", "correction-label"), el("strong", q.options[q.correct]));
    box.append(right);
    const why = el("div", undefined, "correction-why");
    why.append(el("h4", "Pourquoi ?"), el("p", q.explanation));
    if (q.detail) why.append(el("h4", "À retenir"), el("p", q.detail, "correction-detail"));
    box.append(why);
    if (q.courseSection && /^ch\d+$/.test(q.courseSection)) {
      const link = el("a", "Revoir le chapitre : " + q.chapter, "correction-link");
      link.href = subject + "-cours.html#" + q.courseSection;
      link.target = "_blank";
      link.rel = "noopener";
      box.append(link);
    }
    return box;
  }
  function questionFigure(q) {
    const fig = el("figure", undefined, "quiz-figure");
    const link = el("a"); link.href = q.image; link.target = "_blank"; link.rel = "noopener";
    link.setAttribute("aria-label", "Ouvrir l’image en grand");
    const img = el("img"); img.src = q.image; img.alt = q.imageAlt || "Illustration de la question"; img.loading = "lazy"; img.decoding = "async";
    link.append(img); fig.append(link, el("figcaption", q.imageCaption || "Cliquer sur l’image pour l’agrandir.")); return fig;
  }
  function show(focus = false) {
    if (i >= queue.length) { result(); return; }
    clear(); locked = false;
    const q = queue[i], prog = el("progress");
    prog.max = queue.length; prog.value = i; prog.setAttribute("aria-label", "Questions répondues");
    const question = el("h2", q.question, "question");
    question.tabIndex = -1;
    root.append(el("p", q.chapter + " · Question " + (i + 1) + "/" + queue.length + " · Score " + score, "muted"), prog, question);
    if (q.image) root.append(questionFigure(q));
    const opts = el("div", undefined, "options");
    const feedback = el("div", undefined, "feedback");
    feedback.hidden = true;
    feedback.setAttribute("aria-live", "polite");
    feedback.tabIndex = -1;
    const next = button(i + 1 === queue.length ? "Voir le résultat" : "Question suivante →", () => { i++; show(true); }, "quiz-next");
    next.hidden = true;
    for (const c of shuffled(q.options.map((text, index) => ({ text, index })))) {
      const b = button(c.text, () => {
        if (locked) return;
        locked = true;
        const ok = c.index === q.correct;
        if (ok) score++;
        answers.push({ q, selected: c.index });
        for (const n of opts.children) {
          n.disabled = true;
          if (Number(n.dataset.index) === q.correct) {
            n.classList.add("correct");
            n.append(el("span", "✓ Bonne réponse", "option-status"));
          } else if (n === b) {
            n.classList.add("wrong");
            n.append(el("span", "✕ Ta réponse", "option-status"));
          }
        }
        prog.value = i + 1;
        feedback.append(correction(q, c.index));
        feedback.hidden = false;
        next.hidden = false;
        feedback.focus({ preventScroll: true });
        feedback.scrollIntoView({ block: "nearest", behavior: "auto" });
      }, "option");
      b.dataset.index = c.index;
      opts.append(b);
    }
    root.append(opts, feedback, next);
    if (focus) {
      question.focus({ preventScroll: true });
      question.scrollIntoView({ block: "nearest", behavior: "auto" });
    }
  }
  function result() {
    clear();
    const pct = Math.round(score / queue.length * 100);
    if (pct > best) { best = pct; try { localStorage.setItem(key, String(best)); } catch {} }
    const misses = answers.filter(a => a.selected !== a.q.correct);
    root.append(el("h2", "Résultat : " + score + "/" + queue.length + " (" + pct + " %)"),
      el("p", misses.length ? "Revois le raisonnement des questions manquées avant de recommencer." : "Toutes les réponses sont correctes !"));
    const actions = el("div", undefined, "actions");
    actions.append(button("Nouvelle session", start));
    if (misses.length) actions.append(button("Rejouer les erreurs", () => begin(shuffled(misses.map(a => a.q))), "secondary"));
    root.append(actions);
    const review = el("section", undefined, "quiz-review");
    review.append(el("h3", "Corrections de la session"));
    // Errors first; all answers stay available for revision.
    const ordered = [...misses, ...answers.filter(a => a.selected === a.q.correct)];
    for (const { q, selected } of ordered) {
      const item = el("details", undefined, "review-item");
      const ok = selected === q.correct;
      const summary = el("summary", (ok ? "✓ " : "✕ ") + q.question, ok ? "review-good" : "review-bad");
      item.append(summary);
      if (q.image) item.append(questionFigure(q));
      item.append(correction(q, selected));
      review.append(item);
    }
    root.append(review);
  }
  start();
})();
