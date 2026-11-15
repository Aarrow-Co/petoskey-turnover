(() => {
  // Footer year
  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  // Header shadow on scroll
  const header = document.querySelector(".site-header");
  const onScroll = () => header.classList.toggle("scrolled", window.scrollY > 8);
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // Mobile nav
  const toggle = document.querySelector(".nav-toggle");
  const nav = document.getElementById("site-nav");
  const setOpen = (open) => {
    toggle.setAttribute("aria-expanded", String(open));
    nav.classList.toggle("open", open);
  };
  toggle.addEventListener("click", () => setOpen(toggle.getAttribute("aria-expanded") !== "true"));
  nav.addEventListener("click", (e) => { if (e.target.closest("a")) setOpen(false); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") setOpen(false); });

  // Quote form
  const form = document.getElementById("quote-form");
  if (!form) return;
  const status = form.querySelector(".form-status");
  const submit = form.querySelector('button[type="submit"]');

  const setStatus = (msg, kind) => {
    status.textContent = msg;
    status.className = "form-status" + (kind ? " " + kind : "");
  };

  const validate = () => {
    let firstBad = null;
    form.querySelectorAll("input, select, textarea").forEach((el) => {
      const bad = !el.checkValidity();
      el.classList.toggle("invalid", bad);
      el.setAttribute("aria-invalid", String(bad));
      if (bad && !firstBad) firstBad = el;
    });
    if (firstBad) firstBad.focus();
    return !firstBad;
  };

  form.addEventListener("input", (e) => {
    if (e.target.classList.contains("invalid") && e.target.checkValidity()) {
      e.target.classList.remove("invalid");
      e.target.setAttribute("aria-invalid", "false");
    }
  });

  const summarize = (data) => {
    const services = data.getAll("services").join(", ") || "Not specified";
    return [
      `Name: ${data.get("name")}`,
      `Email: ${data.get("email")}`,
      `Phone: ${data.get("phone") || "-"}`,
      `Town: ${data.get("town")}`,
      `Bedrooms: ${data.get("bedrooms")}`,
      `Bathrooms: ${data.get("bathrooms")}`,
      `Services: ${services}`,
      "",
      data.get("message") || "",
    ].join("\n");
  };

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    if (!validate()) {
      setStatus("Please fill in the highlighted fields.", "err");
      return;
    }

    const data = new FormData(form);
    const endpoint = form.dataset.endpoint;

    // No backend configured yet: fall back to the visitor's email app.
    if (!endpoint) {
      const subject = encodeURIComponent(`Quote request: ${data.get("town")} rental`);
      const body = encodeURIComponent(summarize(data));
      window.location.href = `mailto:${form.dataset.email}?subject=${subject}&body=${body}`;
      setStatus("Opening your email app to send the request…", "ok");
      return;
    }

    submit.disabled = true;
    setStatus("Sending…");
    try {
      const res = await fetch(endpoint, {
        method: "POST",
        body: data,
        headers: { Accept: "application/json" },
      });
      if (!res.ok) throw new Error(res.statusText);
      form.reset();
      setStatus("Thanks! We'll be in touch within one business day.", "ok");
    } catch {
      setStatus(`Something went wrong. Please email us at ${form.dataset.email}.`, "err");
    } finally {
      submit.disabled = false;
    }
  });
})();
