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
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") {
      setOpen(false);
      toggle.focus();
    }
  });

  // Quote form
  const form = document.getElementById("quote-form");
  if (!form) return;
  const status = form.querySelector(".form-status");
  const submit = form.querySelector('button[type="submit"]');
  const email = form.dataset.email;
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const setStatus = (msg, kind) => {
    status.textContent = msg;
    status.className = "form-status" + (kind ? " " + kind : "");
  };

  const fieldError = (el) => el.getAttribute("aria-describedby") && document.getElementById(el.getAttribute("aria-describedby"));

  const markField = (el) => {
    const bad = !el.checkValidity();
    el.setAttribute("aria-invalid", String(bad));
    const err = fieldError(el);
    if (err) err.textContent = bad ? el.dataset.error || el.validationMessage : "";
    return bad;
  };

  const validate = () => {
    const bad = [...form.querySelectorAll("input[required], select[required], textarea[required]")].filter(markField);
    if (bad.length) bad[0].focus();
    return bad.length;
  };

  // Clear an error as soon as the field becomes valid
  form.addEventListener("input", (e) => {
    if (e.target.getAttribute("aria-invalid") === "true") markField(e.target);
  });

  // Hero quote starter: carry town + bedrooms into the full form
  const starter = document.getElementById("quote-starter");
  if (starter) {
    starter.addEventListener("submit", (e) => {
      e.preventDefault();
      const town = starter.elements.town.value;
      const beds = starter.elements.bedrooms.value;
      if (town) form.elements.town.value = town;
      if (beds) form.elements.bedrooms.value = beds;
      document.getElementById("quote").scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth" });
      form.classList.remove("highlight");
      void form.offsetWidth; // restart the highlight animation
      form.classList.add("highlight");
      form.elements.name.focus({ preventScroll: true });
    });
  }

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
    const badCount = validate();
    if (badCount) {
      setStatus(badCount === 1 ? "One field needs attention." : `${badCount} fields need attention.`, "err");
      return;
    }

    const data = new FormData(form);
    const endpoint = form.dataset.endpoint;

    // No backend configured yet: fall back to the visitor's email app.
    if (!endpoint) {
      const subject = encodeURIComponent(`Quote request: ${data.get("town")} rental`);
      const body = encodeURIComponent(summarize(data));
      window.location.href = `mailto:${email}?subject=${subject}&body=${body}`;
      setStatus(`Your email app should open with the details filled in. If it doesn't, email ${email} or call us.`, "ok");
      return;
    }

    submit.disabled = true;
    submit.textContent = "Sending…";
    setStatus("");
    try {
      const res = await fetch(endpoint, {
        method: "POST",
        body: data,
        headers: { Accept: "application/json" },
      });
      if (!res.ok) throw new Error(res.statusText);
      form.reset();
      setStatus("Thanks! We'll reply within one business day.", "ok");
    } catch {
      // Keep what the visitor typed so they can retry
      setStatus(`We couldn't send that. Your details are still here: try again, or email ${email}.`, "err");
    } finally {
      submit.disabled = false;
      submit.textContent = "Request my quote";
    }
  });
})();
