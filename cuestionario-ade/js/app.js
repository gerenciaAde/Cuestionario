const inputClass = "field-input";
const answers = {};
let step = 0;
let invalidIds = new Set();

function el(tag, attrs = {}, children = []) {
  const node = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) {
    if (k === "className") node.className = v;
    else if (k === "text") node.textContent = v;
    else if (k === "html") node.innerHTML = v;
    else if (k.startsWith("on")) node.addEventListener(k.slice(2).toLowerCase(), v);
    else node.setAttribute(k, v);
  }
  for (const child of [].concat(children)) {
    if (child == null) continue;
    node.appendChild(typeof child === "string" ? document.createTextNode(child) : child);
  }
  return node;
}

function helpTip(text) {
  const box = el("div", { className: "help-tip" });
  const btn = el("button", {
    type: "button",
    className: "help-tip-btn",
    text: "¿Qué significa esto?",
  });
  const panel = el("div", { className: "help-tip-panel", text });
  panel.hidden = true;
  btn.addEventListener("click", () => {
    const open = panel.hidden;
    panel.hidden = !open;
    btn.textContent = open ? "Ocultar explicación" : "¿Qué significa esto?";
  });
  box.append(btn, panel);
  return box;
}

function isEmpty(val) {
  return val === undefined || val === "" || (Array.isArray(val) && val.length === 0);
}

function clearFieldError(id) {
  if (invalidIds.has(id)) {
    invalidIds.delete(id);
    const node = document.querySelector(`[data-question-id="${id}"]`);
    if (node) node.classList.remove("question-error");
  }
}

function renderQuestion(question) {
  const wrap = el("div", {
    className: `question${invalidIds.has(question.id) ? " question-error" : ""}`,
    "data-question-id": question.id,
  });
  const id = question.id;
  const value = answers[id];
  const hasError = invalidIds.has(id);

  if (question.type === "yesno") {
    wrap.appendChild(fieldLabel(question, hasError));
    const opts = el("div", { className: `yesno-row${hasError ? " field-group-error" : ""}` });
    for (const opt of [
      { val: "si", label: "Sí" },
      { val: "no", label: "No" },
    ]) {
      const btn = el("label", {
        className: `pill ${value === opt.val ? "pill-active" : ""}`,
      });
      const input = el("input", { type: "radio", name: id, value: opt.val });
      input.checked = value === opt.val;
      input.addEventListener("change", () => {
        answers[id] = opt.val;
        clearFieldError(id);
        render();
      });
      btn.append(input, el("span", { text: opt.label }));
      opts.appendChild(btn);
    }
    wrap.appendChild(opts);
    if (hasError) wrap.appendChild(el("p", { className: "field-error-msg", text: "Seleccione una opción" }));
    return wrap;
  }

  if (question.type === "radio" && question.options) {
    wrap.appendChild(fieldLabel(question, hasError));
    const group = el("div", { className: `option-list${hasError ? " field-group-error" : ""}` });
    for (const opt of question.options) {
      const lbl = el("label", {
        className: `option-card ${value === opt.value ? "option-active" : ""}`,
      });
      const input = el("input", { type: "radio", name: id, value: opt.value });
      input.checked = value === opt.value;
      input.addEventListener("change", () => {
        answers[id] = opt.value;
        clearFieldError(id);
        render();
      });
      lbl.append(input, el("span", { text: opt.label }));
      group.appendChild(lbl);
    }
    wrap.appendChild(group);
    if (hasError) wrap.appendChild(el("p", { className: "field-error-msg", text: "Seleccione una opción" }));
    return wrap;
  }

  if (question.type === "checkbox" && question.options) {
    wrap.appendChild(fieldLabel(question, hasError));
    const selected = Array.isArray(value) ? value : [];
    const group = el("div", { className: `checkbox-grid${hasError ? " field-group-error" : ""}` });
    for (const opt of question.options) {
      const checked = selected.includes(opt.value);
      const lbl = el("label", {
        className: `option-card ${checked ? "option-active" : ""}`,
      });
      const input = el("input", { type: "checkbox" });
      input.checked = checked;
      input.addEventListener("change", () => {
        answers[id] = checked
          ? selected.filter((v) => v !== opt.value)
          : [...selected, opt.value];
        clearFieldError(id);
        render();
      });
      lbl.append(input, el("span", { text: opt.label }));
      group.appendChild(lbl);
    }
    wrap.appendChild(group);
    if (hasError) wrap.appendChild(el("p", { className: "field-error-msg", text: "Seleccione al menos una opción" }));
    return wrap;
  }

  if (question.type === "select" && question.options) {
    wrap.appendChild(fieldLabel(question, hasError));
    const select = el("select", {
      className: `${inputClass}${hasError ? " field-input-error" : ""}`,
    });
    select.appendChild(el("option", { value: "", text: "Seleccionar..." }));
    for (const opt of question.options) {
      const o = el("option", { value: opt.value, text: opt.label });
      if (value === opt.value) o.selected = true;
      select.appendChild(o);
    }
    select.addEventListener("change", () => {
      answers[id] = select.value;
      clearFieldError(id);
      if (select.value) select.classList.remove("field-input-error");
    });
    wrap.appendChild(select);
    if (hasError) wrap.appendChild(el("p", { className: "field-error-msg", text: "Este campo es obligatorio" }));
    return wrap;
  }

  if (question.type === "textarea") {
    wrap.appendChild(fieldLabel(question, hasError));
    const ta = el("textarea", {
      className: `${inputClass}${hasError ? " field-input-error" : ""}`,
      rows: "3",
      placeholder: question.placeholder || "",
    });
    ta.value = value || "";
    ta.addEventListener("input", () => {
      answers[id] = ta.value;
      if (ta.value.trim()) {
        clearFieldError(id);
        ta.classList.remove("field-input-error");
      }
    });
    wrap.appendChild(ta);
    if (hasError) wrap.appendChild(el("p", { className: "field-error-msg", text: "Este campo es obligatorio" }));
    return wrap;
  }

  wrap.appendChild(fieldLabel(question, hasError));
  const input = el("input", {
    className: `${inputClass}${hasError ? " field-input-error" : ""}`,
    type: question.type,
    placeholder: question.placeholder || "",
  });
  input.value = value || "";
  input.addEventListener("input", () => {
    answers[id] = input.value;
    if (input.value.trim()) {
      clearFieldError(id);
      input.classList.remove("field-input-error");
    }
  });
  wrap.appendChild(input);
  if (hasError) wrap.appendChild(el("p", { className: "field-error-msg", text: "Este campo es obligatorio" }));
  return wrap;
}

function fieldLabel(question, hasError) {
  const wrap = el("div");
  const label = el("span", { className: `field-label${hasError ? " field-label-error" : ""}` });
  label.textContent = question.label;
  if (question.required) {
    label.appendChild(el("span", { className: "required", text: " *" }));
  }
  wrap.appendChild(label);
  if (question.help) wrap.appendChild(helpTip(question.help));
  return wrap;
}

function validateStep(blockId) {
  const questions = getVisibleQuestions(blockId, answers);
  const missing = [];
  for (const q of questions) {
    if (!q.required) continue;
    if (isEmpty(answers[q.id])) missing.push(q);
  }
  if (missing.length === 0) return null;
  return {
    message:
      missing.length === 1
        ? `Falta completar: ${missing[0].label}`
        : `Faltan ${missing.length} campos obligatorios (marcados en rojo)`,
    invalidIds: missing.map((q) => q.id),
  };
}

function applyValidationErrors(result) {
  invalidIds = new Set(result.invalidIds);
  showError(result.message);
  render();
  requestAnimationFrame(() => {
    const first = document.querySelector(".question-error");
    if (first) first.scrollIntoView({ behavior: "smooth", block: "center" });
  });
}

function flattenAnswers() {
  const flat = { Fecha: new Date().toLocaleString("es-VE") };
  for (const block of DISCOVERY_BLOCKS) {
    for (const q of DISCOVERY_QUESTIONS[block.id] || []) {
      const val = answers[q.id];
      if (val === undefined || val === "") continue;
      const label = q.label || q.id;
      flat[label] = Array.isArray(val) ? val.join(", ") : String(val);
    }
  }
  return flat;
}

function showError(msg) {
  const box = document.getElementById("error-box");
  if (!msg) {
    box.hidden = true;
    box.textContent = "";
    return;
  }
  box.hidden = false;
  box.textContent = msg;
}

function showSuccess(email) {
  document.getElementById("form-root").innerHTML = `
    <div class="success-card">
      <div class="success-icon">✓</div>
      <h2>¡Gracias por completar el cuestionario!</h2>
      <p>Hemos recibido su información. Nuestro equipo de ADE la revisará para preparar una propuesta adaptada a sus necesidades.</p>
      <p class="success-email">Nos pondremos en contacto al correo <strong>${email}</strong></p>
    </div>
  `;
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function render() {
  const blocks = getVisibleBlocks(answers);
  if (step >= blocks.length) step = Math.max(0, blocks.length - 1);
  const block = blocks[step];
  const questions = getVisibleQuestions(block.id, answers);
  const progress = ((step + 1) / blocks.length) * 100;

  const root = document.getElementById("form-root");
  root.innerHTML = "";

  const progressWrap = el("div", { className: "progress-wrap" });
  progressWrap.innerHTML = `
    <div class="progress-meta">
      <span>Paso ${step + 1} de ${blocks.length}</span>
      <span>${Math.round(progress)}%</span>
    </div>
    <div class="progress-bar"><div class="progress-fill" style="width:${progress}%"></div></div>
  `;
  const chips = el("div", { className: "step-chips" });
  blocks.forEach((b, i) => {
    chips.appendChild(
      el("span", {
        className: `chip ${i === step ? "chip-active" : i < step ? "chip-done" : ""}`,
        text: b.title,
      }),
    );
  });
  progressWrap.appendChild(chips);
  root.appendChild(progressWrap);

  const card = el("div", { className: "form-card" });
  card.appendChild(el("p", { className: "block-kicker", text: block.title }));
  card.appendChild(el("p", { className: "block-sub", text: block.subtitle }));

  const fields = el("div", { className: "questions" });
  for (const q of questions) fields.appendChild(renderQuestion(q));
  card.appendChild(fields);

  const actions = el("div", { className: "form-actions" });
  const back = el("button", {
    type: "button",
    className: "btn btn-secondary",
    text: "Anterior",
  });
  back.disabled = step === 0;
  back.addEventListener("click", () => {
    step -= 1;
    invalidIds = new Set();
    showError("");
    render();
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  if (step < blocks.length - 1) {
    const next = el("button", {
      type: "button",
      className: "btn btn-primary",
      text: "Siguiente",
    });
    next.addEventListener("click", () => {
      const err = validateStep(block.id);
      if (err) return applyValidationErrors(err);
      invalidIds = new Set();
      showError("");
      step += 1;
      render();
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
    actions.append(back, next);
  } else {
    const submit = el("button", {
      type: "button",
      className: "btn btn-primary",
      text: "Enviar cuestionario",
    });
    submit.addEventListener("click", submitForm);
    actions.append(back, submit);
  }

  card.appendChild(actions);
  root.appendChild(card);
}

async function submitForm() {
  const blocks = getVisibleBlocks(answers);
  const block = blocks[step];
  const err = validateStep(block.id);
  if (err) return applyValidationErrors(err);

  const url = ADE_CONFIG.GOOGLE_SCRIPT_URL;
  if (!url || url.includes("PEGAR_URL")) {
    showError(
      "Falta configurar la URL de Google Sheets. Revise js/config.js y el README.",
    );
    return;
  }

  showError("");
  const btn = document.querySelector(".form-actions .btn-primary");
  if (btn) {
    btn.disabled = true;
    btn.textContent = "Enviando...";
  }

  try {
    const payload = flattenAnswers();
    const res = await fetch(url, {
      method: "POST",
      mode: "cors",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify({ answers: payload }),
    });
    const data = await res.json();
    if (!data.ok) throw new Error(data.error || "Error al guardar");
    showSuccess(answers.contacto_email || payload["Correo electrónico"] || "indicado");
  } catch (e) {
    showError(
      e instanceof Error
        ? e.message
        : "No se pudo enviar. Verifique la URL de Google Apps Script.",
    );
    if (btn) {
      btn.disabled = false;
      btn.textContent = "Enviar cuestionario";
    }
  }
}

document.addEventListener("DOMContentLoaded", render);
