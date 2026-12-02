import { profile, socials, contact } from "../content.js";
import { icon, SOCIAL_ICONS } from "../icons.js";

function escapeHtml(text) {
  return String(text)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function detailRow({ iconName, label, valueHTML }) {
  return `
  <li class="contact__row" data-contact-item data-reveal>
    <span class="contact__row-icon" aria-hidden="true">${icon(iconName, 20)}</span>
    <div class="contact__row-body">
      <span class="contact__row-label">${label}</span>
      <span class="contact__row-value">${valueHTML}</span>
    </div>
  </li>`;
}

function field({ id, name, label, required, type = "text", placeholder, autoComplete }) {
  const requiredMark = required
    ? '<span class="contact-field__required" aria-hidden="true">*</span><span class="sr-only">(required)</span>'
    : "";
  const inputAttrs = [
    `id="${id}"`,
    `name="${name}"`,
    `type="${type}"`,
    required ? "required" : "",
    `aria-describedby="${id}-error"`,
    autoComplete ? `autocomplete="${autoComplete}"` : "",
    placeholder ? `placeholder="${placeholder}"` : ""
  ]
    .filter(Boolean)
    .join(" ");
  return `
  <div class="contact-field" data-contact-item data-reveal data-field="${name}">
    <label class="contact-field__label" for="${id}">${label}${requiredMark}</label>
    <span class="contact-field__shell notch">
      <input ${inputAttrs} />
    </span>
    <p class="contact-field__error" id="${id}-error" aria-live="polite"></p>
  </div>`;
}

function render() {
  /* social buttons: mailto entries are excluded (Email has its
     own row above); values that are missing or TODO render nothing */
  const socialButtons = socials
    .filter((social) => social && social.url && !social.url.startsWith("mailto") && social.name)
    .map(
      (social) =>
        `<span class="shadow-hard shadow-hard--dark">` +
        `<a class="btn btn--outline-dark btn--sm" href="${escapeHtml(social.url)}" ` +
        `aria-label="${escapeHtml(social.name)}" target="_blank" rel="noopener noreferrer">` +
        `<span class="btn__label">${escapeHtml(social.name)}</span>` +
        `${icon(SOCIAL_ICONS[social.name] || "arrow-up-right", 16)}</a></span>`
    )
    .join("");

  const copyButton = profile.email
    ? `<span class="shadow-hard shadow-hard--dark">
        <button type="button" class="btn btn--outline-dark btn--sm contact__copy"
          data-copy-email data-copy-value="${escapeHtml(profile.email)}">
          <span class="contact__copy-text" aria-live="polite">Copy</span>
        </button>
      </span>`
    : "";

  const rows = [
    profile.email
      ? detailRow({
          iconName: "mail",
          label: "Email",
          valueHTML:
            `<span class="contact__row-value-text" data-email-value>${escapeHtml(profile.email)}</span>` +
            copyButton
        })
      : "",
    profile.location
      ? detailRow({ iconName: "map-pin", label: "Location", valueHTML: escapeHtml(profile.location) })
      : ""
  ]
    .filter(Boolean)
    .join("");

  return `
  <section id="contact" class="contact on-dark">
    <span class="pixel-cluster pixel-cluster--tr" aria-hidden="true"></span>
    <span class="pixel-cluster pixel-cluster--bl" aria-hidden="true"></span>
    <div class="container">
      <header class="contact__intro">
        <p class="label contact__label" data-contact-fade data-reveal><span class="contact__label-mark">//</span> 06 / Contact</p>
        <h2 class="section-heading" data-contact-fade data-reveal>Contact</h2>
      </header>
      <div class="contact__panel-wrap" data-contact-panel data-reveal>
        <span class="shadow-hard">
          <div class="notch-lg ring-lg contact__panel">
            <div class="contact__details">
              ${contact.heading ? `<p class="contact__heading" data-contact-item data-reveal>${escapeHtml(contact.heading)}</p>` : ""}
              ${rows ? `<ul class="contact__rows">${rows}</ul>` : ""}
              ${socialButtons ? `<div class="contact__socials" data-contact-item data-reveal aria-label="Social profiles">${socialButtons}</div>` : ""}
              ${contact.responseNote ? `<p class="contact__note" data-contact-item data-reveal>&gt;_ ${escapeHtml(contact.responseNote)}</p>` : ""}
            </div>
            <div class="contact__formcol" data-form-col>
              <form class="contact-form" id="contact-form" method="post" novalidate>
                <div class="contact-form__hp-wrap" aria-hidden="true">
                  <label for="contact-botcheck" class="sr-only">Leave this field empty</label>
                  <input class="contact-form__hp" type="text" id="contact-botcheck" name="botcheck" tabindex="-1" autocomplete="off" aria-hidden="true" />
                </div>
                <div class="contact-form__grid">
                  ${field({ id: "contact-name", name: "name", label: "Name", required: true, autoComplete: "name", placeholder: "Your Name" })}
                  ${field({ id: "contact-email", name: "email", label: "Email", required: true, type: "email", autoComplete: "email", placeholder: "you@example.com" })}
                  ${field({ id: "contact-subject", name: "subject", label: "Subject", placeholder: "Optional" })}
                </div>
                <div class="contact-field contact-field--full" data-contact-item data-reveal data-field="message">
                  <label class="contact-field__label" for="contact-message">Message<span class="contact-field__required" aria-hidden="true">*</span><span class="sr-only">(required)</span></label>
                  <span class="contact-field__shell notch">
                    <textarea id="contact-message" name="message" rows="5" required aria-describedby="contact-message-error" placeholder="You can write..."></textarea>
                  </span>
                  <p class="contact-field__error" id="contact-message-error" aria-live="polite"></p>
                </div>
                <div class="contact-form__actions" data-contact-item data-reveal>
                  <span class="shadow-hard">
                    <button type="submit" class="btn btn--primary contact-form__submit" data-submit>
                      <span class="contact-form__loader" aria-hidden="true"><span></span><span></span><span></span></span>
                      <span class="btn__label">Send Message</span>
                      ${icon("arrow-right", 18)}
                    </button>
                  </span>
                </div>
              </form>
              <div class="contact-successbox notch-lg ring-lg" data-success-panel role="status" tabindex="-1" hidden>
                <span class="contact-successbox__icon" aria-hidden="true">${icon("mail", 24)}</span>
                <p class="contact-successbox__text" data-success-text>Message sent. Thanks, I'll get back to you soon.</p>
                <span class="shadow-hard shadow-hard--dark">
                  <button type="button" class="btn btn--outline-dark btn--sm" data-send-another><span class="btn__label">Send another</span></button>
                </span>
              </div>
              <div class="contact-errorbox notch-lg ring-lg" data-error-panel role="alert" tabindex="-1" hidden>
                <p class="contact-errorbox__text" data-error-text></p>
                <div class="contact-errorbox__actions">
                  <button type="button" class="btn btn--outline btn--sm" data-try-again><span class="btn__label">Try again</span></button>
                  <a class="contact-errorbox__mail mono-link" href="mailto:${escapeHtml(profile.email || "")}">or email me directly &gt;</a>
                </div>
              </div>
            </div>
          </div>
        </span>
      </div>
    </div>
  </section>`;
}

/* ============================================================
   behaviour: copy email, validation, honeypot, submit states
   ============================================================ */

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function init() {
  const section = document.querySelector("#contact");
  if (!section) return;

  /* ---------- land the #contact jump inside the form ---------- */
  document.addEventListener("click", (event) => {
    const link = event.target.closest ? event.target.closest('a[href="#contact"]') : null;
    if (!link) return;
    const nameField = section.querySelector("#contact-name");
    if (!nameField) return;
    const focusName = () => nameField.focus({ preventScroll: true });
    if ("onscrollend" in window) {
      const timer = window.setTimeout(focusName, 900);
      window.addEventListener(
        "scrollend",
        () => {
          window.clearTimeout(timer);
          focusName();
        },
        { once: true }
      );
    } else {
      window.setTimeout(focusName, 700);
    }
  });

  /* ---------- copy email (Clipboard API, text-select
     fallback) ---------- */
  const copyBtn = section.querySelector("[data-copy-email]");
  if (copyBtn && copyBtn.dataset.copyValue) {
    const value = copyBtn.dataset.copyValue;
    const label = copyBtn.querySelector(".contact__copy-text");
    let timer;
    const showCopied = () => {
      label.textContent = "Copied";
      copyBtn.classList.add("is-copied");
      clearTimeout(timer);
      timer = setTimeout(() => {
        label.textContent = "Copy";
        copyBtn.classList.remove("is-copied");
      }, 2000);
    };
    const selectValue = () => {
      const target = section.querySelector("[data-email-value]");
      if (!target || !window.getSelection || !document.createRange) return;
      const range = document.createRange();
      range.selectNodeContents(target);
      const selection = window.getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
    };
    copyBtn.addEventListener("click", async () => {
      if (!navigator.clipboard) {
        selectValue();
        return;
      }
      try {
        await navigator.clipboard.writeText(value);
        showCopied();
      } catch {
        selectValue();
      }
    });
  }

  /* ---------- form ---------- */
  const form = section.querySelector("#contact-form");
  if (!form) return;

  const successPanel = section.querySelector("[data-success-panel]");
  const successText = section.querySelector("[data-success-text]");
  const errorPanel = section.querySelector("[data-error-panel]");
  const errorText = section.querySelector("[data-error-text]");
  const submitBtn = form.querySelector("[data-submit]");
  const submitLabel = submitBtn ? submitBtn.querySelector(".btn__label") : null;
  const honeypot = form.querySelector('input[name="botcheck"]');

  const validators = {
    name: (v) => (v.trim().length >= 2 ? "" : "Please enter at least 2 characters."),
    email: (v) => (EMAIL_RE.test(v.trim()) ? "" : "Please enter a valid email address."),
    message: (v) => (v.trim().length >= 10 ? "" : "Please write at least 10 characters.")
  };

  const fieldWrap = (name) => form.querySelector(`[data-field="${name}"]`);
  const fieldInput = (name) => form.querySelector(`[name="${name}"]`);
  const setError = (name, message) => {
    const wrap = fieldWrap(name);
    const p = wrap ? wrap.querySelector(".contact-field__error") : null;
    if (!wrap || !p) return;
    p.textContent = message;
    wrap.classList.toggle("has-error", Boolean(message));
    const input = fieldInput(name);
    if (input) input.setAttribute("aria-invalid", message ? "true" : "false");
  };

  const validate = (name) => {
    const input = fieldInput(name);
    if (!input || !validators[name]) return true;
    const message = validators[name](input.value);
    setError(name, message);
    return !message;
  };

  Object.keys(validators).forEach((name) => {
    const input = fieldInput(name);
    if (!input) return;
    input.addEventListener("blur", () => validate(name));
    input.addEventListener("input", () => {
      if (fieldWrap(name)?.classList.contains("has-error")) validate(name);
    });
  });

  const setSending = (sending) => {
    if (!submitBtn) return;
    submitBtn.disabled = sending;
    submitBtn.classList.toggle("is-sending", sending);
    if (submitLabel) submitLabel.textContent = sending ? "Sending..." : "Send Message";
  };

  const mailtoUrl = () => {
    const name = fieldInput("name")?.value.trim() || "";
    const email = fieldInput("email")?.value.trim() || "";
    const subject = fieldInput("subject")?.value.trim() || "";
    const message = fieldInput("message")?.value.trim() || "";
    const body = `Name: ${name}\nEmail: ${email}\n\n${message}`;
    const params = new URLSearchParams({
      subject: subject || "New message from portfolio",
      body
    });
    return `mailto:${profile.email}?${params.toString()}`;
  };

  const hideForm = () => {
    form.hidden = true;
  };

  const showSuccess = (message) => {
    hideForm();
    if (errorPanel) errorPanel.hidden = true;
    if (successText) successText.textContent = message;
    if (successPanel) {
      successPanel.hidden = false;
      successPanel.focus();
    }
  };

  const showError = (message) => {
    hideForm();
    if (successPanel) successPanel.hidden = true;
    if (errorText) errorText.textContent = message;
    if (errorPanel) {
      const mailLink = errorPanel.querySelector(".contact-errorbox__mail");
      if (mailLink) mailLink.href = mailtoUrl();
      errorPanel.hidden = false;
      errorPanel.focus();
    }
  };

  const resetToForm = () => {
    if (successPanel) successPanel.hidden = true;
    if (errorPanel) errorPanel.hidden = true;
    form.hidden = false;
    form.reset();
    ["name", "email", "message"].forEach((name) => setError(name, ""));
    setSending(false);
    fieldInput("name")?.focus();
  };

  section.querySelector("[data-send-another]")?.addEventListener("click", resetToForm);

  section.querySelector("[data-try-again]")?.addEventListener("click", () => {
    if (errorPanel) errorPanel.hidden = true;
    form.hidden = false;
    setSending(false);
    fieldInput("name")?.focus();
  });

  form.addEventListener("submit", async (event) => {
    event.preventDefault();

    /* honeypot filled: pretend success, send nothing */
    if (honeypot && honeypot.value) {
      showSuccess("Message sent. Thanks, I'll get back to you soon.");
      return;
    }

    const firstInvalid = Object.keys(validators)
      .map((name) => (validate(name) ? null : name))
      .find(Boolean);
    if (firstInvalid) {
      fieldInput(firstInvalid)?.focus();
      return;
    }

    const name = fieldInput("name").value.trim();
    const email = fieldInput("email").value.trim();
    const subject = fieldInput("subject").value.trim();
    const message = fieldInput("message").value.trim();

    /* no access key yet ("TODO"): open the visitor's email app
       via mailto and still show the success panel */
    if (!contact.web3formsKey || contact.web3formsKey === "TODO") {
      showSuccess("Opening your email app...");
      window.location.href = mailtoUrl();
      return;
    }

    setSending(true);
    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json"
        },
        body: JSON.stringify({
          access_key: contact.web3formsKey,
          name,
          email,
          subject: subject || "New message from portfolio",
          message,
          botcheck: ""
        })
      });
      const data = await response.json().catch(() => null);
      setSending(false);
      if (data && data.success === true) {
        showSuccess("Message sent. Thanks, I'll get back to you soon.");
      } else {
        showError("Something went wrong and the message did not send.");
      }
    } catch {
      setSending(false);
      showError("Network error — the message did not send.");
    }
  });
}

export { render, init };
