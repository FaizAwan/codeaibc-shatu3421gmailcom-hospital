/* SehatCare Clinic & Hospital — main app logic (browser-only, demo data) */

(function () {
  "use strict";

  const DAY_NAMES = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
  const $ = (id) => document.getElementById(id);

  /* ---------- SVG icon set (inline, consistent) ---------- */
  const ICONS = {
    stethoscope: '<path d="M6 3v6a4 4 0 0 0 8 0V3"/><path d="M10 13v2a5 5 0 0 0 10 0v-2"/><circle cx="20" cy="9" r="2"/>',
    heart: '<path d="M19.5 13.6 12 21l-7.5-7.4a5 5 0 1 1 7.1-7.1l.4.4.4-.4a5 5 0 1 1 7.1 7.1Z"/>',
    baby: '<circle cx="12" cy="8" r="4"/><path d="M9 14h6a4 4 0 0 1 4 4v3H5v-3a4 4 0 0 1 4-4Z"/>',
    flask: '<path d="M9 3h6"/><path d="M10 3v6l-5 9a2 2 0 0 0 1.8 3h10.4A2 2 0 0 0 19 18l-5-9V3"/><path d="M7.5 15h9"/>',
    pill: '<rect x="3" y="9" width="18" height="7" rx="3.5" transform="rotate(-45 12 12)"/><path d="M8.5 8.5l7 7"/>',
    bone: '<path d="M17 10c1.5-1.5 3.5-.5 3.5 1.2 0 1.2-1 2-2 2-.3 1.4-1.6 2.3-3 2-1.2-.2-2-1.3-2-2.5L7 19c-.4 1.4-1.8 2.3-3.2 2-1.4-.3-2.3-1.7-2-3.1.3-1.1 1.2-1.8 2.2-2 .3-1.4 1.6-2.3 3-2 1 .2 1.8 1 2 2l6.5-6.4c-.2-.2-.4-.5-.5-.8Z"/>',
    eye: '<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/>',
    ambulance: '<path d="M3 8h11v9H3zM14 11h4l3 3v3h-7z"/><circle cx="7" cy="19" r="1.6"/><circle cx="17" cy="19" r="1.6"/><path d="M8.5 10v4M6.5 12h4"/>',
    brain: '<path d="M9.5 3A3 3 0 0 0 6.6 6 3 3 0 0 0 5 11a3 3 0 0 0 1 5.5A3 3 0 0 0 12 18V5a2 2 0 0 0-2.5-2Z"/><path d="M14.5 3A3 3 0 0 1 17.4 6 3 3 0 0 1 19 11a3 3 0 0 1-1 5.5A3 3 0 0 1 12 18"/>',
    plus: '<path d="M12 5v14M5 12h14"/>'
  };
  const icon = (name, size) =>
    '<svg viewBox="0 0 24 24" width="' + size + '" height="' + size + '" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (ICONS[name] || ICONS.plus) + "</svg>";

  /* ---------- Live open/closed status ---------- */
  function fmt12(h) {
    const suffix = h >= 12 ? "PM" : "AM";
    const hr = h % 12 === 0 ? 12 : h % 12;
    return hr + " " + suffix;
  }

  function updateStatus() {
    const now = new Date();
    const day = now.getDay();
    const hour = now.getHours() + now.getMinutes() / 60;
    const info = CLINIC.weeklyTimings.find((t) => t.day === day);
    const pill = $("statusPill");
    const text = $("statusText");
    let open = false;

    if (info && info.open) {
      const closeH = day === 6 ? 14 : CLINIC.opdHours.close; // Saturday half day
      if (hour >= CLINIC.opdHours.open && hour < closeH) {
        const inBreak = hour >= CLINIC.breakHours.start && hour < CLINIC.breakHours.end;
        open = !inBreak;
        text.textContent = inBreak
          ? "Break chal raha hai — " + fmt12(CLINIC.breakHours.end) + " se dobara khulenge"
          : "Clinic abhi khula hai — " + fmt12(CLINIC.opdHours.open) + " se " + fmt12(closeH) + " tak";
      } else {
        text.textContent = "Clinic band hai — kal " + fmt12(CLINIC.opdHours.open) + " se khulega";
      }
    } else {
      text.textContent = "Aaj OPD band hai — Emergency 24/7 khuli hai";
    }

    pill.classList.toggle("is-open", open);
    pill.classList.toggle("is-closed", !open);
    $("heroClock").textContent = now.toLocaleTimeString("en-PK", { hour: "2-digit", minute: "2-digit" });
  }

  /* ---------- Services, departments, FAQ ---------- */
  function renderServices() {
    $("servicesGrid").innerHTML = SERVICES.map(
      (s) =>
        '<article class="card service-card"><div class="icon-tile">' + icon(s.icon, 24) +
        "</div><h3>" + s.title + "</h3><p>" + s.text + "</p></article>"
    ).join("");
  }

  function renderDepartments() {
    $("departmentsGrid").innerHTML = DEPARTMENTS.map(
      (d) =>
        '<article class="card dept-card"><div class="icon-tile">' + icon(d.icon, 22) +
        '</div><div><h3>' + d.name + "</h3><p>Specialist OPD available</p></div></article>"
    ).join("");
  }

  function renderFaq() {
    $("faqList").innerHTML = FAQS.map(
      (f, i) =>
        '<div class="faq-item" id="faq' + i + '"><button type="button" class="faq-q" aria-expanded="false" aria-controls="faqa' + i + '">' +
        f.q + '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg></button>' +
        '<p class="faq-a" id="faqa' + i + '" hidden>' + f.a + "</p></div>"
    ).join("");
    document.querySelectorAll(".faq-q").forEach((btn) => {
      btn.addEventListener("click", () => {
        const item = btn.closest(".faq-item");
        const ans = item.querySelector(".faq-a");
        const isOpen = item.classList.toggle("open");
        ans.hidden = !isOpen;
        btn.setAttribute("aria-expanded", String(isOpen));
      });
    });
  }

  /* ---------- Doctors: search + filter ---------- */
  function initials(name) {
    return name.replace("Dr. ", "").split(" ").map((w) => w[0]).slice(0, 2).join("");
  }

  function doctorCard(d) {
    return (
      '<article class="card doctor-card"><div class="doctor-top"><span class="doctor-avatar" aria-hidden="true">' + initials(d.name) +
      '</span><div><h3>' + d.name + "</h3><p class=\"doctor-spec\">" + d.spec + " · " + d.dept + "</p></div></div>" +
      '<ul class="doctor-meta">' +
      '<li class="fee">Fee: Rs ' + d.fee.toLocaleString("en-PK") + "</li>" +
      "<li>Din: " + d.days.map((x) => DAY_NAMES[x].slice(0, 3)).join(", ") + "</li>" +
      "<li>Timing: " + d.time + "</li></ul>" +
      '<a class="btn btn-ghost btn-sm doctor-book" href="#book" data-doctor="' + d.id + '">Appointment book karein</a></article>'
    );
  }

  function renderDoctors() {
    const q = $("docSearch").value.trim().toLowerCase();
    const dept = $("docDept").value;
    const list = DOCTORS.filter(
      (d) =>
        (!dept || d.dept === dept) &&
        (!q || (d.name + " " + d.spec + " " + d.dept).toLowerCase().includes(q))
    );
    $("doctorsGrid").innerHTML = list.map(doctorCard).join("");
    $("doctorsEmpty").hidden = list.length > 0;
    // pre-fill booking form when "book" clicked from a doctor card
    document.querySelectorAll(".doctor-book").forEach((a) => {
      a.addEventListener("click", () => {
        $("pDoctor").value = a.dataset.doctor;
        updateSlots();
      });
    });
  }

  function fillDeptFilter() {
    const sel = $("docDept");
    DEPARTMENTS.forEach((d) => {
      const opt = document.createElement("option");
      opt.value = d.name;
      opt.textContent = d.name;
      sel.appendChild(opt);
    });
  }

  /* ---------- Weekly timings table ---------- */
  function renderTimings() {
    const today = new Date().getDay();
    $("timingsBody").innerHTML = CLINIC.weeklyTimings
      .map((t) => {
        const timing = t.open
          ? (t.day === 6 ? "9:00 AM – 2:00 PM" : "9:00 AM – 9:00 PM (2–5 PM break)")
          : "Band";
        return (
          "<tr" + (t.day === today ? ' class="today"' : "") + '><td>' + t.name +
          (t.day === today ? '<span class="tag-today">Aaj</span>' : "") +
          "</td><td>" + timing + "</td><td>" + t.note + "</td></tr>"
        );
      })
      .join("");
  }

  /* ---------- Booking form ---------- */
  function fillDoctorSelect() {
    const sel = $("pDoctor");
    DOCTORS.forEach((d) => {
      const opt = document.createElement("option");
      opt.value = d.id;
      opt.textContent = d.name + " — " + d.spec + " (Rs " + d.fee.toLocaleString("en-PK") + ")";
      sel.appendChild(opt);
    });
  }

  function showError(id, input, msg) {
    const el = $(id);
    el.textContent = msg;
    el.hidden = false;
    if (input) input.classList.add("invalid");
  }
  function clearError(id, input) {
    $(id).hidden = true;
    if (input) input.classList.remove("invalid");
  }

  function updateSlots() {
    const docId = $("pDoctor").value;
    const dateVal = $("pDate").value;
    const slotSel = $("pSlot");
    const hint = $("slotHint");
    slotSel.innerHTML = '<option value="">Time slot chunein…</option>';
    slotSel.disabled = true;

    if (!docId || !dateVal) {
      hint.textContent = "Slots doctor ke available din par depend karte hain.";
      return;
    }
    const doc = DOCTORS.find((d) => d.id === docId);
    const chosen = new Date(dateVal + "T00:00:00");
    const day = chosen.getDay();

    if (!doc.days.includes(day)) {
      hint.textContent =
        doc.name + " is din available nahi hain. Available din: " +
        doc.days.map((x) => DAY_NAMES[x]).join(", ") + ".";
      return;
    }
    // generate 30-minute slots inside OPD hours (skip break)
    const slots = [];
    for (let h = CLINIC.opdHours.open; h < CLINIC.opdHours.close; h++) {
      for (const m of [0, 30]) {
        if (h >= CLINIC.breakHours.start && h < CLINIC.breakHours.end) continue;
        if (doc.id === "d5" && h >= 12) continue; // eye clinic short day (demo)
        const label = fmt12(h) + " " + (m === 0 ? "00" : "30");
        slots.push(label);
      }
    }
    slots.forEach((s) => {
      const opt = document.createElement("option");
      opt.value = s;
      opt.textContent = s;
      slotSel.appendChild(opt);
    });
    slotSel.disabled = false;
    hint.textContent = doc.name + " ke liye " + slots.length + " slots available hain.";
  }

  function validate() {
    let ok = true;
    const name = $("pName"), mobile = $("pMobile"), doc = $("pDoctor"), date = $("pDate"), slot = $("pSlot");

    if (name.value.trim().length < 3) {
      showError("errName", name, "Meherbani kar ke poora naam likhein (kam az kam 3 huroof).");
      ok = false;
    } else clearError("errName", name);

    const digits = mobile.value.replace(/[^0-9]/g, "");
    if (!/^03\d{9}$/.test(digits)) {
      showError("errMobile", mobile, "Mobile number 03 se shuru ho kar 11 digits ka ho (e.g. 0300-1234567).");
      ok = false;
    } else clearError("errMobile", mobile);

    if (!doc.value) { showError("errDoctor", doc, "Doctor chunein."); ok = false; }
    else clearError("errDoctor", doc);

    if (!date.value) { showError("errDate", date, "Date chunein."); ok = false; }
    else {
      const d = new Date(date.value + "T00:00:00");
      const today = new Date(); today.setHours(0, 0, 0, 0);
      if (d < today) { showError("errDate", date, "Purani date nahi chun sakte."); ok = false; }
      else clearError("errDate", date);
    }

    if (!slot.value || slot.disabled) { showError("errSlot", slot, "Time slot chunein."); ok = false; }
    else clearError("errSlot", slot);

    return ok;
  }

  let lastMessage = "";

  function onBook(e) {
    e.preventDefault();
    if (!validate()) return;

    const doc = DOCTORS.find((d) => d.id === $("pDoctor").value);
    const name = $("pName").value.trim();
    const digits = $("pMobile").value.replace(/[^0-9]/g, "");
    const dateObj = new Date($("pDate").value + "T00:00:00");
    const dateStr = dateObj.toLocaleDateString("en-PK", { weekday: "long", day: "numeric", month: "long", year: "numeric" });
    const ref = "SC-" + new Date().getFullYear() + "-" + String(Math.floor(1000 + Math.random() * 9000));

    lastMessage =
      "SehatCare Clinic & Hospital — Appointment Confirmation\n" +
      "Reference No: " + ref + "\n" +
      "Patient: " + name + "\n" +
      "Mobile: " + digits + "\n" +
      "Doctor: " + doc.name + " (" + doc.spec + ")\n" +
      "Date: " + dateStr + "\n" +
      "Time: " + $("pSlot").value + "\n" +
      "Fee: Rs " + doc.fee.toLocaleString("en-PK") + " (clinic par ada karein)\n" +
      "(Demo booking — sirf website ke liye)";

    $("confRef").textContent = ref;
    $("confMsg").textContent = lastMessage;
    $("copyNote").hidden = true;
    $("confirmModal").hidden = false;
    $("closeModalBtn").focus();
  }

  function closeModal() {
    $("confirmModal").hidden = true;
    $("bookingForm").reset();
    $("pSlot").disabled = true;
    $("slotHint").textContent = "Slots doctor ke available din par depend karte hain.";
  }

  /* ---------- Mobile nav ---------- */
  function setupNav() {
    const toggle = $("navToggle"), nav = $("mainNav");
    toggle.addEventListener("click", () => {
      const open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(open));
    });
    nav.addEventListener("click", (e) => {
      if (e.target.tagName === "A") {
        nav.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
      }
    });
  }

  /* ---------- Init ---------- */
  document.addEventListener("DOMContentLoaded", () => {
    setupNav();
    renderServices();
    renderDepartments();
    renderFaq();
    renderTimings();
    fillDeptFilter();
    fillDoctorSelect();
    renderDoctors();
    updateStatus();
    setInterval(updateStatus, 30000);

    $("docSearch").addEventListener("input", renderDoctors);
    $("docDept").addEventListener("change", renderDoctors);
    $("pDoctor").addEventListener("change", updateSlots);
    $("pDate").addEventListener("change", updateSlots);
    $("bookingForm").addEventListener("submit", onBook);
    $("closeModalBtn").addEventListener("click", closeModal);
    $("confirmModal").addEventListener("click", (e) => {
      if (e.target === $("confirmModal")) closeModal();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && !$("confirmModal").hidden) closeModal();
    });
    $("copyMsgBtn").addEventListener("click", () => {
      const done = () => { $("copyNote").hidden = false; };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(lastMessage).then(done).catch(done);
      } else {
        const ta = document.createElement("textarea");
        ta.value = lastMessage;
        document.body.appendChild(ta);
        ta.select();
        try { document.execCommand("copy"); } catch (err) { /* clipboard unavailable */ }
        document.body.removeChild(ta);
        done();
      }
    });
  });
})();