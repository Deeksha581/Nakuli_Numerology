(() => {
  const htmlEl = document.documentElement;
  const toastEl = document.getElementById("toast");
  let toastTimer = null;

  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove("show"), 2600);
  }

  // Footer year
  const yearEl = document.getElementById("yearNow");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  // Theme toggle
  const savedTheme = localStorage.getItem("aum-ecard-theme");
  if (savedTheme === "dark" || savedTheme === "light") {
    htmlEl.setAttribute("data-theme", savedTheme);
  }
  document.getElementById("themeToggle")?.addEventListener("click", () => {
    const next = htmlEl.getAttribute("data-theme") === "dark" ? "light" : "dark";
    htmlEl.setAttribute("data-theme", next);
    localStorage.setItem("aum-ecard-theme", next);
  });

  // Tabs
  const tabBtns = document.querySelectorAll(".tab-btn");
  const tabPanels = document.querySelectorAll(".tab-panel");
  tabBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = btn.getAttribute("data-tab");
      tabBtns.forEach((b) => {
        b.classList.remove("active");
        b.setAttribute("aria-selected", "false");
      });
      tabPanels.forEach((p) => p.classList.remove("active"));
      btn.classList.add("active");
      btn.setAttribute("aria-selected", "true");
      document.getElementById(`tab-${target}`)?.classList.add("active");
    });
  });

  // Copy buttons
  document.querySelectorAll("[data-copy]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const value = btn.getAttribute("data-copy");
      if (!value) return;
      try {
        await navigator.clipboard.writeText(value);
        showToast("Copied to clipboard!");
      } catch {
        showToast("Copy failed — please copy manually");
      }
    });
  });

  // Direct Email: open Gmail compose on desktop browsers (where mailto: often has no handler),
  // and native mailto: on mobile devices.
  const emailBtn = document.getElementById("emailActionBtn");
  if (emailBtn && !/Android|iPhone|iPad|iPod/i.test(navigator.userAgent)) {
    emailBtn.href =
      "https://mail.google.com/mail/?view=cm&fs=1&to=anand@arninvest.in&su=Inquiry%20via%20AUM%20Capital%20E-Card";
    emailBtn.target = "_blank";
    emailBtn.rel = "noopener noreferrer";
  }

  // Save vCard (.vcf)
  document.getElementById("saveVcardBtn")?.addEventListener("click", () => {
    const vcard = [
      "BEGIN:VCARD",
      "VERSION:3.0",
      "N:Palisetty;Anand Ram;;;",
      "FN:Anand Ram Palisetty",
      "ORG:AUM Capital",
      "TITLE:Founder & CEO",
      "TEL;TYPE=CELL,VOICE:+919845610894",
      "TEL;TYPE=WORK,VOICE:+971504817855",
      "EMAIL;TYPE=WORK,INTERNET:anand@arninvest.in",
      "URL:https://www.arninvest.in",
      "ADR;TYPE=WORK:;;2, P2, 4th Floor, No. 95, Gold Signature, Mosque Road, Fraser Town;Bengaluru;Karnataka;560005;India",
      "ADR;TYPE=WORK:;;207, 2-03 Building, England Cluster, International City Phase 1;Dubai;;8735;UAE",
      "NOTE:Empanelled DSA with Bank of Baroda, J&K Bank, Tata Capital, Jio Finance, GIC Housing Finance. Home Loans without ITR up to Rs. 5 Cr, Real Estate Finance, Debt Syndication & Wealth Management.",
      "END:VCARD",
    ].join("\r\n");

    const blob = new Blob([vcard], { type: "text/vcard;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "Anand-Ram-Palisetty-AUM-Capital.vcf";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    showToast("Contact card (.vcf) downloaded!");
  });

  // Share Card
  document.getElementById("shareCardBtn")?.addEventListener("click", async () => {
    const shareData = {
      title: "Anand Ram Palisetty — Founder & CEO, AUM Capital",
      text: "Connect with Anand Ram Palisetty (Founder & CEO, AUM Capital) for Home Loans without ITR, Real Estate Finance & Wealth Advisory.",
      url: window.location.href,
    };
    if (navigator.share) {
      try {
        await navigator.share(shareData);
      } catch {
        // User cancelled share
      }
    } else {
      try {
        await navigator.clipboard.writeText(window.location.href);
        showToast("Card link copied to clipboard!");
      } catch {
        showToast("Share link: " + window.location.href);
      }
    }
  });

  // EMI Calculator
  const loanInput = document.getElementById("loanAmount");
  const rateInput = document.getElementById("interestRate");
  const tenureInput = document.getElementById("loanTenure");

  const loanLabel = document.getElementById("loanAmountLabel");
  const rateLabel = document.getElementById("interestRateLabel");
  const tenureLabel = document.getElementById("loanTenureLabel");
  const emiMonthlyEl = document.getElementById("emiMonthly");
  const emiInterestEl = document.getElementById("emiInterest");
  const emiTotalEl = document.getElementById("emiTotal");
  const emiWaBtn = document.getElementById("emiWhatsappBtn");

  function formatCompactInr(amount) {
    if (amount >= 1e7) return `₹${(amount / 1e7).toFixed(2)} Cr`;
    return `₹${(amount / 1e5).toFixed(2)} L`;
  }

  function formatLoanLabel(lakhs) {
    if (lakhs >= 100) {
      const cr = lakhs / 100;
      return `₹${Number.isInteger(cr) ? cr : cr.toFixed(2)} Cr`;
    }
    return `₹${lakhs} Lakhs`;
  }

  let latestEmiSummary = { loanText: "₹50 Lakhs", rate: "8.5%", years: 20, emi: "₹43,391" };

  function updateEmi() {
    if (!loanInput || !rateInput || !tenureInput) return;
    const lakhs = Number(loanInput.value);
    const principal = lakhs * 100000;
    const annualRate = Number(rateInput.value);
    const years = Number(tenureInput.value);

    const monthlyRate = annualRate / 12 / 100;
    const months = years * 12;
    const factor = Math.pow(1 + monthlyRate, months);
    const emi = (principal * monthlyRate * factor) / (factor - 1);
    const totalPayable = emi * months;
    const totalInterest = totalPayable - principal;

    const loanText = formatLoanLabel(lakhs);
    const emiFormatted = `₹${Math.round(emi).toLocaleString("en-IN")}`;

    if (loanLabel) loanLabel.textContent = loanText;
    if (rateLabel) rateLabel.textContent = `${annualRate}%`;
    if (tenureLabel) tenureLabel.textContent = `${years} Years`;
    if (emiMonthlyEl) emiMonthlyEl.textContent = emiFormatted;
    if (emiInterestEl) emiInterestEl.textContent = formatCompactInr(totalInterest);
    if (emiTotalEl) emiTotalEl.textContent = formatCompactInr(totalPayable);
    if (emiWaBtn) emiWaBtn.textContent = `Discuss This ${loanText} Loan on WhatsApp →`;

    latestEmiSummary = { loanText, rate: `${annualRate}%`, years, emi: emiFormatted };
  }

  [loanInput, rateInput, tenureInput].forEach((el) => {
    el?.addEventListener("input", updateEmi);
  });
  updateEmi();

  emiWaBtn?.addEventListener("click", () => {
    const msg = `Hello Anand Sir, I checked the EMI estimator on your AUM Capital E-Card:\n• Loan Amount: ${latestEmiSummary.loanText}\n• Rate: ${latestEmiSummary.rate}\n• Tenure: ${latestEmiSummary.years} Years\n• Est. EMI: ${latestEmiSummary.emi}/mo\nPlease guide me on eligible lender options.`;
    window.open(`https://wa.me/919845610894?text=${encodeURIComponent(msg)}`, "_blank", "noopener,noreferrer");
  });

  // Modals
  function openModal(id) {
    const modal = document.getElementById(id);
    if (modal) modal.hidden = false;
  }

  function closeModal(id) {
    const modal = document.getElementById(id);
    if (modal) modal.hidden = true;
  }

  document.querySelectorAll("[data-close-modal]").forEach((btn) => {
    btn.addEventListener("click", () => closeModal(btn.getAttribute("data-close-modal")));
  });

  document.querySelectorAll(".modal-backdrop").forEach((backdrop) => {
    backdrop.addEventListener("click", (e) => {
      if (e.target === backdrop) backdrop.hidden = true;
    });
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      document.querySelectorAll(".modal-backdrop").forEach((m) => {
        m.hidden = true;
      });
    }
  });

  // QR Modal
  document.getElementById("openQrModal")?.addEventListener("click", () => {
    const qrImg = document.getElementById("dynamicCardQr");
    if (qrImg) {
      const targetUrl = window.location.href;
      qrImg.src = `https://api.qrserver.com/v1/create-qr-code/?size=240x240&margin=8&data=${encodeURIComponent(targetUrl)}`;
    }
    openModal("qrModal");
  });

  document.getElementById("copyCardUrlBtn")?.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      showToast("Card link copied!");
    } catch {
      showToast("Could not copy link");
    }
  });

  // Callback Modal
  document.getElementById("openCallbackModal")?.addEventListener("click", () => openModal("callbackModal"));

  document.getElementById("callbackForm")?.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("cbName")?.value.trim() || "";
    const phone = document.getElementById("cbPhone")?.value.trim() || "";
    const service = document.getElementById("cbService")?.value || "";
    const notes = document.getElementById("cbNotes")?.value.trim() || "";

    const msg = [
      "Hello Anand Sir, Callback Request via AUM Capital E-Card:",
      `• Name: ${name}`,
      `• Phone: ${phone}`,
      `• Requirement: ${service}`,
      notes ? `• Notes: ${notes}` : "",
    ]
      .filter(Boolean)
      .join("\n");

    closeModal("callbackModal");
    window.open(`https://wa.me/919845610894?text=${encodeURIComponent(msg)}`, "_blank", "noopener,noreferrer");
  });

  // PDF Modal
  document.getElementById("viewPdfBtn")?.addEventListener("click", () => openModal("pdfModal"));

  // Calculator Tab Switcher (EMI <-> Loan Eligibility)
  const calcTabBtns = document.querySelectorAll(".calc-tab-btn");
  const calcPanels = document.querySelectorAll(".calc-panel");

  function activateCalcTab(target) {
    calcTabBtns.forEach((b) => {
      const isMatch = b.getAttribute("data-calc") === target;
      b.classList.toggle("active", isMatch);
      b.setAttribute("aria-selected", isMatch ? "true" : "false");
    });
    calcPanels.forEach((p) => {
      p.classList.toggle("active", p.id === `calc-${target}`);
    });
  }

  calcTabBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      activateCalcTab(btn.getAttribute("data-calc"));
    });
  });

  // Open Calculator Modal from Resource Links
  document.querySelectorAll("[data-open-calc]").forEach((trigger) => {
    trigger.addEventListener("click", (e) => {
      e.preventDefault();
      const target = trigger.getAttribute("data-open-calc") || "emi";
      activateCalcTab(target);
      openModal("calcModal");
    });
  });

  // Loan Eligibility Calculator
  const eligIncomeInput = document.getElementById("eligIncome");
  const eligExistingInput = document.getElementById("eligExistingEmi");
  const eligRateInput = document.getElementById("eligRate");
  const eligTenureInput = document.getElementById("eligTenure");

  const eligIncomeLabel = document.getElementById("eligIncomeLabel");
  const eligExistingLabel = document.getElementById("eligExistingEmiLabel");
  const eligRateLabel = document.getElementById("eligRateLabel");
  const eligTenureLabel = document.getElementById("eligTenureLabel");
  const eligMaxLoanEl = document.getElementById("eligMaxLoan");
  const eligMaxEmiEl = document.getElementById("eligMaxEmi");
  const eligFoirEl = document.getElementById("eligFoirDisplay");
  const eligWaBtn = document.getElementById("eligWhatsappBtn");

  let latestEligSummary = { income: "₹1,00,000", maxLoan: "₹57.61 L", rate: "8.5%", years: 20 };

  function updateEligibility() {
    if (!eligIncomeInput || !eligExistingInput || !eligRateInput || !eligTenureInput) return;

    const income = Number(eligIncomeInput.value);
    const existingEmi = Number(eligExistingInput.value);
    const annualRate = Number(eligRateInput.value);
    const years = Number(eligTenureInput.value);

    // Standard FOIR: 50% up to ₹1L/mo, 55% up to ₹2L/mo, 60% above ₹2L/mo
    const foir = income >= 200000 ? 0.6 : income >= 100000 ? 0.55 : 0.5;
    const maxAffordableEmi = Math.max(0, income * foir - existingEmi);

    const monthlyRate = annualRate / 12 / 100;
    const months = years * 12;
    const factor = Math.pow(1 + monthlyRate, months);
    const eligibleLoan =
      maxAffordableEmi > 0 && monthlyRate > 0
        ? (maxAffordableEmi * (factor - 1)) / (monthlyRate * factor)
        : 0;

    const incomeFmt = `₹${income.toLocaleString("en-IN")}`;
    const existingFmt = `₹${existingEmi.toLocaleString("en-IN")}`;
    const maxLoanFmt = eligibleLoan > 0 ? formatCompactInr(eligibleLoan) : "₹0";
    const maxEmiFmt = `₹${Math.round(maxAffordableEmi).toLocaleString("en-IN")}`;

    if (eligIncomeLabel) eligIncomeLabel.textContent = incomeFmt;
    if (eligExistingLabel) eligExistingLabel.textContent = existingFmt;
    if (eligRateLabel) eligRateLabel.textContent = `${annualRate}%`;
    if (eligTenureLabel) eligTenureLabel.textContent = `${years} Years`;
    if (eligMaxLoanEl) eligMaxLoanEl.textContent = maxLoanFmt;
    if (eligMaxEmiEl) eligMaxEmiEl.textContent = maxEmiFmt;
    if (eligFoirEl) eligFoirEl.textContent = `${Math.round(foir * 100)}%`;

    latestEligSummary = { income: incomeFmt, maxLoan: maxLoanFmt, rate: `${annualRate}%`, years };
  }

  [eligIncomeInput, eligExistingInput, eligRateInput, eligTenureInput].forEach((el) => {
    el?.addEventListener("input", updateEligibility);
  });
  updateEligibility();

  eligWaBtn?.addEventListener("click", () => {
    const msg = `Hello Anand Sir, I checked my Loan Eligibility on your E-Card:\n• Monthly Income: ${latestEligSummary.income}\n• Est. Eligible Loan: ${latestEligSummary.maxLoan}\n• Rate: ${latestEligSummary.rate} | Tenure: ${latestEligSummary.years} Years\nPlease help me with LIC Housing Finance options.`;
    window.open(`https://wa.me/919845610894?text=${encodeURIComponent(msg)}`, "_blank", "noopener,noreferrer");
  });
})();
