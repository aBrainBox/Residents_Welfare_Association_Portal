/* ==========================================================================
   THE AURELIA CREST — RESIDENTS WELFARE ASSOCIATION (RWA) PORTAL TEMPLATE
   Main Interactive Script (main.js)
   ========================================================================== */

(function () {
  "use strict";

  const THEME_STORAGE_KEY = "rwa_portal_theme_v1";
  const DIR_STORAGE_KEY = "rwa_portal_dir_v1";

  /* ------------------------------------------------------------------------
     1. THEME & RTL MANAGEMENT (WITH LOCALSTORAGE)
     ------------------------------------------------------------------------ */
  function getInitialTheme() {
    try {
      const saved = localStorage.getItem(THEME_STORAGE_KEY);
      if (saved === "dark" || saved === "light") return saved;
    } catch (e) {
      // ignore storage errors
    }
    return "light";
  }

  function getInitialDir() {
    try {
      const saved = localStorage.getItem(DIR_STORAGE_KEY);
      if (saved === "rtl" || saved === "ltr") return saved;
    } catch (e) {
      // ignore
    }
    return "ltr";
  }

  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    const toggleBtns = document.querySelectorAll("[data-theme-toggle]");
    toggleBtns.forEach((btn) => {
      const icon = btn.querySelector("i");
      if (icon) {
        icon.className = theme === "dark" ? "bi bi-sun-fill" : "bi bi-moon-stars-fill";
      }
      btn.setAttribute(
        "aria-label",
        theme === "dark" ? "Switch to light mode" : "Switch to dark mode"
      );
      btn.setAttribute(
        "title",
        theme === "dark" ? "Switch to Light Mode" : "Switch to Dark Mode"
      );
    });
  }

  function applyDir(dir) {
    document.documentElement.setAttribute("dir", dir);
    document.querySelectorAll("[data-rtl-toggle]").forEach((btn) => {
      btn.textContent = "RTL";
      btn.setAttribute("aria-pressed", dir === "rtl" ? "true" : "false");
      btn.setAttribute(
        "title",
        dir === "rtl" ? "Switch to LTR Layout" : "Switch to RTL Layout"
      );
    });
  }

  // Apply immediately on script load
  applyTheme(getInitialTheme());
  applyDir(getInitialDir());

  document.addEventListener("DOMContentLoaded", function () {
    // Re-sync toggle buttons after DOM ready
    applyTheme(document.documentElement.getAttribute("data-theme") || "light");
    applyDir(document.documentElement.getAttribute("dir") || "ltr");

    document.querySelectorAll("[data-theme-toggle]").forEach((btn) => {
      btn.addEventListener("click", function (e) {
        if (e) {
          e.preventDefault();
          e.stopPropagation();
        }
        const current = document.documentElement.getAttribute("data-theme") || "light";
        const next = current === "dark" ? "light" : "dark";
        try {
          localStorage.setItem(THEME_STORAGE_KEY, next);
        } catch (err) {
          // ignore
        }

        // Prevent mobile navigation menu links from automatically closing on theme toggle
        const mobileNav = document.getElementById("rwaMainNavbar");
        const wasMobileNavOpen = mobileNav && mobileNav.classList.contains("show");

        applyTheme(next);

        if (wasMobileNavOpen && mobileNav && !mobileNav.classList.contains("show")) {
          mobileNav.classList.add("show");
        }
      });
    });

    document.querySelectorAll("[data-rtl-toggle]").forEach((btn) => {
      btn.addEventListener("click", function (e) {
        if (e) {
          e.preventDefault();
          e.stopPropagation();
        }
        const current = document.documentElement.getAttribute("dir") || "ltr";
        const next = current === "rtl" ? "ltr" : "rtl";
        try {
          localStorage.setItem(DIR_STORAGE_KEY, next);
        } catch (err) {
          // ignore
        }

        // Prevent mobile navigation menu links from automatically closing on RTL toggle
        const mobileNav = document.getElementById("rwaMainNavbar");
        const wasMobileNavOpen = mobileNav && mobileNav.classList.contains("show");

        applyDir(next);

        if (wasMobileNavOpen && mobileNav && !mobileNav.classList.contains("show")) {
          mobileNav.classList.add("show");
        }
      });
    });

    /* ----------------------------------------------------------------------
       2. FIXED NAVBAR BODY PADDING, SCROLL SHADOW & DROPDOWN ENHANCEMENTS
       ---------------------------------------------------------------------- */
    const navbar = document.querySelector(".rwa-navbar");
    function syncNavbarPadding() {
      if (navbar && document.body.classList.contains("has-fixed-navbar")) {
        document.body.style.paddingTop = navbar.offsetHeight + "px";
      }
    }
    if (navbar) {
      syncNavbarPadding();
      window.addEventListener("resize", syncNavbarPadding);
      window.addEventListener(
        "scroll",
        function () {
          if (window.scrollY > 24) {
            navbar.classList.add("navbar-scrolled");
          } else {
            navbar.classList.remove("navbar-scrolled");
          }
        },
        { passive: true }
      );
    }

    // Desktop hover + click support for Home dropdown
    const dropdownItems = document.querySelectorAll(".rwa-navbar .nav-item.dropdown");
    dropdownItems.forEach((item) => {
      const toggle = item.querySelector(".dropdown-toggle");
      const menu = item.querySelector(".dropdown-menu");
      if (!toggle || !menu) return;

      item.addEventListener("mouseenter", function () {
        if (window.innerWidth >= 1200) {
          menu.classList.add("show");
          toggle.setAttribute("aria-expanded", "true");
        }
      });

      item.addEventListener("mouseleave", function () {
        if (window.innerWidth >= 1200) {
          menu.classList.remove("show");
          toggle.setAttribute("aria-expanded", "false");
        }
      });
    });

    /* ----------------------------------------------------------------------
       3. NOTICE BOARD CATEGORY FILTERING & SEARCH
       ---------------------------------------------------------------------- */
    const noticeFilterBtns = document.querySelectorAll("[data-notice-filter]");
    const noticeItems = document.querySelectorAll("[data-notice-category]");
    const noticeSearchInput = document.getElementById("noticeSearchInput");
    const noticeEmptyState = document.getElementById("noticeEmptyState");
    let currentNoticeCategory = "all";

    function filterNotices() {
      if (!noticeItems.length) return;
      const query = noticeSearchInput ? noticeSearchInput.value.trim().toLowerCase() : "";
      let visibleCount = 0;

      noticeItems.forEach((item) => {
        const cat = (item.getAttribute("data-notice-category") || "").toLowerCase();
        const text = item.textContent.toLowerCase();
        const matchesCat =
          currentNoticeCategory === "all" || cat === currentNoticeCategory.toLowerCase();
        const matchesQuery = !query || text.includes(query);

        if (matchesCat && matchesQuery) {
          item.classList.remove("d-none");
          visibleCount++;
        } else {
          item.classList.add("d-none");
        }
      });

      if (noticeEmptyState) {
        if (visibleCount === 0) {
          noticeEmptyState.classList.remove("d-none");
        } else {
          noticeEmptyState.classList.add("d-none");
        }
      }
    }

    noticeFilterBtns.forEach((btn) => {
      btn.addEventListener("click", function () {
        noticeFilterBtns.forEach((b) => b.classList.remove("active"));
        this.classList.add("active");
        currentNoticeCategory = this.getAttribute("data-notice-filter") || "all";
        filterNotices();
      });
    });

    if (noticeSearchInput) {
      noticeSearchInput.addEventListener("input", filterNotices);
    }

    /* ----------------------------------------------------------------------
       4. NOTICE DETAIL MODAL INTERACTION
       ---------------------------------------------------------------------- */
    const noticeModalEl = document.getElementById("noticeDetailModal");
    if (noticeModalEl && window.RWA_SAMPLE_DATA && window.RWA_SAMPLE_DATA.notices) {
      document.addEventListener("click", function (e) {
        const trigger = e.target.closest("[data-notice-id]");
        if (!trigger) return;
        e.preventDefault();

        const noticeId = trigger.getAttribute("data-notice-id");
        const data = window.RWA_SAMPLE_DATA.notices[noticeId];
        if (!data) return;

        const refEl = document.getElementById("modalNoticeRef");
        const badgeEl = document.getElementById("modalNoticeBadge");
        const dateEl = document.getElementById("modalNoticeDate");
        const titleEl = document.getElementById("modalNoticeTitle");
        const issuedEl = document.getElementById("modalNoticeIssuedBy");
        const blocksEl = document.getElementById("modalNoticeBlocks");
        const scheduleEl = document.getElementById("modalNoticeSchedule");
        const bodyEl = document.getElementById("modalNoticeBody");
        const contactEl = document.getElementById("modalNoticeContact");

        if (refEl) refEl.textContent = data.refNo;
        if (badgeEl) {
          badgeEl.className = "badge-rwa " + (data.badgeClass || "badge-guidelines");
          badgeEl.textContent = data.category + " • " + data.priority;
        }
        if (dateEl) dateEl.innerHTML = '<i class="bi bi-calendar3 me-1"></i>' + data.date;
        if (titleEl) titleEl.textContent = data.title;
        if (issuedEl) issuedEl.textContent = data.issuedBy;
        if (blocksEl) blocksEl.textContent = data.affectedBlocks;
        if (scheduleEl) scheduleEl.textContent = data.schedule;
        if (contactEl) contactEl.textContent = data.contactDesk;

        if (bodyEl) {
          bodyEl.innerHTML = data.details
            .map((p) => '<p class="mb-2">' + p + "</p>")
            .join("");
        }

        if (window.bootstrap && window.bootstrap.Modal) {
          const modalInstance = window.bootstrap.Modal.getOrCreateInstance(noticeModalEl);
          modalInstance.show();
        }
      });

      const copyRefBtn = document.getElementById("copyCircularRefBtn");
      if (copyRefBtn) {
        copyRefBtn.addEventListener("click", function () {
          const refText = document.getElementById("modalNoticeRef")?.textContent || "AC-RWA/CIR";
          if (navigator.clipboard) {
            navigator.clipboard.writeText(refText).catch(() => {});
          }
          const origHTML = this.innerHTML;
          this.innerHTML = '<i class="bi bi-check2-circle me-1"></i>Copied Ref!';
          setTimeout(() => {
            this.innerHTML = origHTML;
          }, 2000);
        });
      }
    }

    /* ----------------------------------------------------------------------
       5. FACILITIES FILTERING & FACILITY DETAIL / SLOT ENQUIRY MODAL
       ---------------------------------------------------------------------- */
    const facilityFilterBtns = document.querySelectorAll("[data-facility-filter]");
    const facilityItems = document.querySelectorAll("[data-facility-category]");

    facilityFilterBtns.forEach((btn) => {
      btn.addEventListener("click", function () {
        facilityFilterBtns.forEach((b) => b.classList.remove("active"));
        this.classList.add("active");
        const selected = (this.getAttribute("data-facility-filter") || "all").toLowerCase();

        facilityItems.forEach((item) => {
          const cat = (item.getAttribute("data-facility-category") || "").toLowerCase();
          if (selected === "all" || cat === selected) {
            item.classList.remove("d-none");
          } else {
            item.classList.add("d-none");
          }
        });
      });
    });

    const facilityModalEl = document.getElementById("facilityDetailModal");
    if (facilityModalEl && window.RWA_SAMPLE_DATA && window.RWA_SAMPLE_DATA.facilities) {
      document.addEventListener("click", function (e) {
        const trigger = e.target.closest("[data-facility-id]");
        if (!trigger) return;
        e.preventDefault();

        const facId = trigger.getAttribute("data-facility-id");
        const data = window.RWA_SAMPLE_DATA.facilities[facId];
        if (!data) return;

        const nameEl = document.getElementById("modalFacilityName");
        const catEl = document.getElementById("modalFacilityCategory");
        const hoursEl = document.getElementById("modalFacilityHours");
        const accessEl = document.getElementById("modalFacilityAccess");
        const descEl = document.getElementById("modalFacilityDesc");
        const bookingEl = document.getElementById("modalFacilityBooking");
        const rulesEl = document.getElementById("modalFacilityRules");
        const featuresEl = document.getElementById("modalFacilityFeatures");
        const selectEl = document.getElementById("modalFacilitySelectInput");
        const feedbackEl = document.getElementById("facilityModalFeedback");

        if (nameEl) nameEl.textContent = data.name;
        if (catEl) catEl.textContent = data.category;
        if (hoursEl) hoursEl.textContent = data.hours;
        if (accessEl) accessEl.textContent = data.access;
        if (descEl) descEl.textContent = data.description;
        if (bookingEl) bookingEl.textContent = data.bookingInfo;
        if (rulesEl) rulesEl.textContent = data.rules;
        if (selectEl) selectEl.value = data.name;
        if (feedbackEl) feedbackEl.classList.add("d-none");

        if (featuresEl) {
          featuresEl.innerHTML = data.features
            .map(
              (f) =>
                '<span class="facility-feature-tag"><i class="bi bi-check2-circle text-success me-1"></i>' +
                f +
                "</span>"
            )
            .join("");
        }

        if (window.bootstrap && window.bootstrap.Modal) {
          const modalInstance = window.bootstrap.Modal.getOrCreateInstance(facilityModalEl);
          modalInstance.show();
        }
      });

      const facilityQuickForm = document.getElementById("facilitySlotRequestForm");
      if (facilityQuickForm) {
        facilityQuickForm.addEventListener("submit", function (e) {
          e.preventDefault();
          const feedbackEl = document.getElementById("facilityModalFeedback");
          if (feedbackEl) {
            const flatNo = document.getElementById("facReqFlat")?.value || "Resident";
            const facName = document.getElementById("modalFacilitySelectInput")?.value || "Amenity";
            feedbackEl.innerHTML =
              '<div class="alert alert-success mb-0 py-2 px-3 small">' +
              '<i class="bi bi-check-circle-fill me-2"></i>' +
              "<strong>Sample Enquiry Recorded (Ref #FAC-" +
              Math.floor(1000 + Math.random() * 9000) +
              "):</strong> Slot enquiry for <em>" +
              facName +
              "</em> (" +
              flatNo +
              ") has been logged in this frontend demo." +
              "</div>";
            feedbackEl.classList.remove("d-none");
            facilityQuickForm.reset();
          }
        });
      }
    }

    /* ----------------------------------------------------------------------
       6. EVENTS FILTERING & EVENT DETAIL / RSVP MODAL
       ---------------------------------------------------------------------- */
    const eventFilterBtns = document.querySelectorAll("[data-event-filter]");
    const eventItems = document.querySelectorAll("[data-event-category]");
    const eventSearchInput = document.getElementById("eventSearchInput");
    const eventEmptyState = document.getElementById("eventEmptyState");
    let currentEventCategory = "all";

    function filterEvents() {
      if (!eventItems.length) return;
      const query = eventSearchInput ? eventSearchInput.value.trim().toLowerCase() : "";
      let visibleCount = 0;

      eventItems.forEach((item) => {
        const cat = (item.getAttribute("data-event-category") || "").toLowerCase();
        const text = item.textContent.toLowerCase();
        const matchesCat =
          currentEventCategory === "all" || cat === currentEventCategory.toLowerCase();
        const matchesQuery = !query || text.includes(query);

        if (matchesCat && matchesQuery) {
          item.classList.remove("d-none");
          visibleCount++;
        } else {
          item.classList.add("d-none");
        }
      });

      if (eventEmptyState) {
        if (visibleCount === 0) {
          eventEmptyState.classList.remove("d-none");
        } else {
          eventEmptyState.classList.add("d-none");
        }
      }
    }

    eventFilterBtns.forEach((btn) => {
      btn.addEventListener("click", function () {
        eventFilterBtns.forEach((b) => b.classList.remove("active"));
        this.classList.add("active");
        currentEventCategory = this.getAttribute("data-event-filter") || "all";
        filterEvents();
      });
    });

    if (eventSearchInput) {
      eventSearchInput.addEventListener("input", filterEvents);
    }

    const eventModalEl = document.getElementById("eventDetailModal");
    if (eventModalEl && window.RWA_SAMPLE_DATA && window.RWA_SAMPLE_DATA.events) {
      document.addEventListener("click", function (e) {
        const trigger = e.target.closest("[data-event-id]");
        if (!trigger) return;
        e.preventDefault();

        const evtId = trigger.getAttribute("data-event-id");
        const data = window.RWA_SAMPLE_DATA.events[evtId];
        if (!data) return;

        const titleEl = document.getElementById("modalEventTitle");
        const catEl = document.getElementById("modalEventCategory");
        const dateEl = document.getElementById("modalEventDate");
        const locEl = document.getElementById("modalEventLocation");
        const orgEl = document.getElementById("modalEventOrganizer");
        const capEl = document.getElementById("modalEventCapacity");
        const descEl = document.getElementById("modalEventDetails");
        const inputEl = document.getElementById("rsvpEventNameInput");
        const feedbackEl = document.getElementById("eventRsvpFeedback");

        if (titleEl) titleEl.textContent = data.title;
        if (catEl) catEl.textContent = data.category;
        if (dateEl) dateEl.textContent = data.fullDate;
        if (locEl) locEl.textContent = data.location;
        if (orgEl) orgEl.textContent = data.organizer;
        if (capEl) capEl.textContent = data.capacity;
        if (descEl) descEl.textContent = data.details;
        if (inputEl) inputEl.value = data.title;
        if (feedbackEl) feedbackEl.classList.add("d-none");

        if (window.bootstrap && window.bootstrap.Modal) {
          const modalInstance = window.bootstrap.Modal.getOrCreateInstance(eventModalEl);
          modalInstance.show();
        }
      });

      const rsvpForm = document.getElementById("eventRsvpForm");
      if (rsvpForm) {
        rsvpForm.addEventListener("submit", function (e) {
          e.preventDefault();
          const feedbackEl = document.getElementById("eventRsvpFeedback");
          const nameVal = document.getElementById("rsvpResidentName")?.value || "Resident";
          const flatVal = document.getElementById("rsvpFlatNo")?.value || "Flat";
          const countVal = document.getElementById("rsvpAttendees")?.value || "1";
          if (feedbackEl) {
            feedbackEl.innerHTML =
              '<div class="alert alert-success mb-0 py-2 px-3 small">' +
              '<i class="bi bi-check-circle-fill me-2"></i>' +
              "<strong>Sample RSVP Confirmed (Pass #EVT-" +
              Math.floor(1000 + Math.random() * 9000) +
              "):</strong> Thank you, " +
              nameVal +
              " (" +
              flatVal +
              "). Registered for " +
              countVal +
              " attendee(s). (Frontend UI demonstration)" +
              "</div>";
            feedbackEl.classList.remove("d-none");
            rsvpForm.reset();
          }
        });
      }
    }

    /* ----------------------------------------------------------------------
       7. PASSWORD VISIBILITY TOGGLE (LOGIN & SIGN UP)
       ---------------------------------------------------------------------- */
    document.querySelectorAll(".password-toggle-btn").forEach((btn) => {
      btn.addEventListener("click", function () {
        const targetId = this.getAttribute("data-target");
        const input = targetId
          ? document.getElementById(targetId)
          : this.parentElement.querySelector("input");
        if (!input) return;

        const isPassword = input.getAttribute("type") === "password";
        input.setAttribute("type", isPassword ? "text" : "password");

        const icon = this.querySelector("i");
        if (icon) {
          icon.className = isPassword ? "bi bi-eye-slash" : "bi bi-eye";
        }
        this.setAttribute("aria-label", isPassword ? "Hide password" : "Show password");
      });
    });

    /* ----------------------------------------------------------------------
       8. FORM VALIDATIONS (CONTACT ENQUIRY, LOGIN, SIGN UP, FORGOT PASSWORD)
       ---------------------------------------------------------------------- */
    // Contact Page Resident Enquiry Form
    const enquiryForm = document.getElementById("residentEnquiryForm");
    if (enquiryForm) {
      enquiryForm.addEventListener("submit", function (e) {
        e.preventDefault();
        const feedbackBox = document.getElementById("enquiryFormFeedback");
        const fullName = document.getElementById("enqFullName")?.value.trim();
        const email = document.getElementById("enqEmail")?.value.trim();
        const mobile = document.getElementById("enqMobile")?.value.trim();
        const flatNo = document.getElementById("enqFlatNo")?.value.trim();
        const category = document.getElementById("enqCategory")?.value;
        const subject = document.getElementById("enqSubject")?.value.trim();
        const message = document.getElementById("enqMessage")?.value.trim();

        if (!fullName || !email || !mobile || !flatNo || !category || !subject || !message) {
          if (feedbackBox) {
            feedbackBox.innerHTML =
              '<div class="alert alert-danger d-flex align-items-center gap-2 mb-0">' +
              '<i class="bi bi-exclamation-triangle-fill"></i>' +
              "<div>Please complete all required fields including your Apartment / Flat Number and Enquiry Category.</div>" +
              "</div>";
            feedbackBox.classList.remove("d-none");
          }
          return;
        }

        const refCode = "RWA-ENQ-" + Math.floor(10000 + Math.random() * 90000);
        if (feedbackBox) {
          feedbackBox.innerHTML =
            '<div class="alert alert-success mb-0 p-3">' +
            '<div class="d-flex align-items-center gap-2 fw-bold mb-1">' +
            '<i class="bi bi-check-circle-fill"></i> Resident Enquiry Logged — Reference #' +
            refCode +
            "</div>" +
            '<p class="small mb-0">Thank you, <strong>' +
            fullName +
            "</strong> (Flat <strong>" +
            flatNo +
            "</strong>). Your <strong>" +
            category +
            "</strong> enquiry has been validated in this frontend template preview. In a live deployment, the RWA Helpdesk responds within 4 working hours.</p>" +
            "</div>";
          feedbackBox.classList.remove("d-none");
          enquiryForm.reset();
        }
      });
    }

    // Login Form
    const loginForm = document.getElementById("residentLoginForm");
    if (loginForm) {
      loginForm.addEventListener("submit", function (e) {
        e.preventDefault();
        const feedback = document.getElementById("loginFormFeedback");
        const identifier = document.getElementById("loginIdentifier")?.value.trim();
        const password = document.getElementById("loginPassword")?.value;

        if (!identifier || !password) {
          if (feedback) {
            feedback.innerHTML =
              '<div class="alert alert-danger py-2 px-3 small mb-0">' +
              '<i class="bi bi-exclamation-circle me-1"></i> Please enter your registered Email / Mobile Number and Password.' +
              "</div>";
            feedback.classList.remove("d-none");
          }
          return;
        }

        if (feedback) {
          feedback.innerHTML =
            '<div class="alert alert-success py-2 px-3 small mb-0">' +
            '<i class="bi bi-shield-check me-1"></i> <strong>Frontend Demo Verification:</strong> Credentials validated for <em>' +
            identifier +
            "</em>. (This template provides standalone frontend UI without a backend session server.)" +
            "</div>";
          feedback.classList.remove("d-none");
        }
      });
    }

    // Forgot Password Modal Form
    const forgotForm = document.getElementById("forgotPasswordForm");
    if (forgotForm) {
      forgotForm.addEventListener("submit", function (e) {
        e.preventDefault();
        const fb = document.getElementById("forgotPasswordFeedback");
        const emailVal = document.getElementById("resetIdentifierInput")?.value.trim();
        if (fb && emailVal) {
          fb.innerHTML =
            '<div class="alert alert-success py-2 px-3 small mb-0">' +
            '<i class="bi bi-envelope-check me-1"></i> Sample password recovery instructions simulated for <strong>' +
            emailVal +
            "</strong>." +
            "</div>";
          fb.classList.remove("d-none");
          forgotForm.reset();
        }
      });
    }

    // Sign Up Form
    const signupForm = document.getElementById("residentSignupForm");
    if (signupForm) {
      const pwInput = document.getElementById("signupPassword");
      const pwStrengthText = document.getElementById("passwordStrengthText");

      if (pwInput && pwStrengthText) {
        pwInput.addEventListener("input", function () {
          const val = this.value;
          if (!val) {
            pwStrengthText.textContent = "Use at least 8 characters with letters & numbers.";
            pwStrengthText.className = "small text-muted mt-1";
          } else if (val.length < 8) {
            pwStrengthText.textContent = "Password strength: Weak (minimum 8 characters)";
            pwStrengthText.className = "small text-danger mt-1";
          } else if (/[A-Z]/.test(val) && /[0-9]/.test(val)) {
            pwStrengthText.textContent = "Password strength: Strong";
            pwStrengthText.className = "small text-success mt-1";
          } else {
            pwStrengthText.textContent = "Password strength: Moderate (add an uppercase letter & digit)";
            pwStrengthText.className = "small text-warning mt-1";
          }
        });
      }

      signupForm.addEventListener("submit", function (e) {
        e.preventDefault();
        const feedback = document.getElementById("signupFormFeedback");
        const fullName = document.getElementById("signupFullName")?.value.trim();
        const email = document.getElementById("signupEmail")?.value.trim();
        const mobile = document.getElementById("signupMobile")?.value.trim();
        const tower = document.getElementById("signupTower")?.value;
        const flatNo = document.getElementById("signupFlat")?.value.trim();
        const pw = document.getElementById("signupPassword")?.value || "";
        const confirmPw = document.getElementById("signupConfirmPassword")?.value || "";
        const terms = document.getElementById("signupTerms")?.checked;

        if (!fullName || !email || !mobile || !tower || !flatNo || !pw || !confirmPw) {
          if (feedback) {
            feedback.innerHTML =
              '<div class="alert alert-danger py-2 px-3 small mb-0">' +
              '<i class="bi bi-exclamation-triangle me-1"></i> Please fill in all required resident registration fields.' +
              "</div>";
            feedback.classList.remove("d-none");
          }
          return;
        }

        if (pw.length < 8) {
          if (feedback) {
            feedback.innerHTML =
              '<div class="alert alert-danger py-2 px-3 small mb-0">' +
              '<i class="bi bi-exclamation-triangle me-1"></i> Password must be at least 8 characters long.' +
              "</div>";
            feedback.classList.remove("d-none");
          }
          return;
        }

        if (pw !== confirmPw) {
          if (feedback) {
            feedback.innerHTML =
              '<div class="alert alert-danger py-2 px-3 small mb-0">' +
              '<i class="bi bi-x-circle me-1"></i> Password and Confirm Password do not match.' +
              "</div>";
            feedback.classList.remove("d-none");
          }
          return;
        }

        if (!terms) {
          if (feedback) {
            feedback.innerHTML =
              '<div class="alert alert-danger py-2 px-3 small mb-0">' +
              '<i class="bi bi-check2-square me-1"></i> Please accept the Aurelia Crest RWA Community Bylaws & Terms.' +
              "</div>";
            feedback.classList.remove("d-none");
          }
          return;
        }

        const regId = "AC-RES-" + Math.floor(1000 + Math.random() * 9000);
        if (feedback) {
          feedback.innerHTML =
            '<div class="alert alert-success p-3 small mb-0">' +
            '<div class="fw-bold mb-1"><i class="bi bi-check-circle-fill me-1"></i> Registration Request Simulated (ID #' +
            regId +
            ")</div>" +
            "Welcome, <strong>" +
            fullName +
            "</strong> (" +
            tower +
            ", Flat " +
            flatNo +
            "). Your registration form has been validated in this frontend UI template." +
            "</div>";
          feedback.classList.remove("d-none");
          signupForm.reset();
        }
      });
    }

    /* ----------------------------------------------------------------------
       9. COPY ADDRESS BUTTON ON CONTACT PAGE
       ---------------------------------------------------------------------- */
    const copyAddressBtn = document.getElementById("copyOfficeAddressBtn");
    if (copyAddressBtn) {
      copyAddressBtn.addEventListener("click", function () {
        const addr =
          "The Aurelia Crest RWA Secretariat, Clubhouse Level G, Sector 42, Whitefield Boulevard, Bengaluru - 560066";
        if (navigator.clipboard) {
          navigator.clipboard.writeText(addr).catch(() => {});
        }
        const original = this.innerHTML;
        this.innerHTML = '<i class="bi bi-check2 me-1"></i>Address Copied!';
        setTimeout(() => {
          this.innerHTML = original;
        }, 2000);
      });
    }

    /* ----------------------------------------------------------------------
       10. BACK TO TOP BUTTON
       ---------------------------------------------------------------------- */
    const backToTopBtn = document.getElementById("backToTopBtn");
    if (backToTopBtn) {
      window.addEventListener(
        "scroll",
        function () {
          if (window.scrollY > 360) {
            backToTopBtn.classList.add("show");
          } else {
            backToTopBtn.classList.remove("show");
          }
        },
        { passive: true }
      );

      backToTopBtn.addEventListener("click", function () {
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    }

    /* ----------------------------------------------------------------------
       11. SUBTLE GSAP ENTRANCE ANIMATIONS
       ---------------------------------------------------------------------- */
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!prefersReducedMotion && typeof window.gsap !== "undefined") {
      try {
        window.gsap.from(".gsap-hero-fade", {
          y: 22,
          opacity: 0,
          duration: 0.75,
          stagger: 0.12,
          ease: "power2.out",
          clearProps: "all"
        });
      } catch (e) {
        // fallback silently
      }
    }
    /* ----------------------------------------------------------------------
       12. RESIDENT DASHBOARD INTERACTIONS (MAINTENANCE, CLUBHOUSE, COMPLAINTS)
       ---------------------------------------------------------------------- */
    const dashRoot = document.getElementById("residentDashboardRoot");
    if (dashRoot) {
      const sidebar = document.getElementById("dashSidebar");
      const backdrop = document.getElementById("dashBackdrop");
      const sidebarToggle = document.getElementById("dashSidebarToggle");
      const navBtns = dashRoot.querySelectorAll("[data-dash-target]");
      const panels = dashRoot.querySelectorAll("[data-dash-panel]");
      const topbarTitle = document.getElementById("dashTopbarTitle");

      function closeMobileSidebar() {
        if (sidebar) sidebar.classList.remove("open");
        if (backdrop) backdrop.classList.remove("show");
      }

      if (sidebarToggle) {
        sidebarToggle.addEventListener("click", function () {
          if (sidebar) sidebar.classList.toggle("open");
          if (backdrop) backdrop.classList.toggle("show");
        });
      }

      if (backdrop) {
        backdrop.addEventListener("click", closeMobileSidebar);
      }

      function switchDashSection(targetId, labelText) {
        navBtns.forEach((b) => {
          if (b.getAttribute("data-dash-target") === targetId) {
            b.classList.add("active");
          } else {
            b.classList.remove("active");
          }
        });
        panels.forEach((p) => {
          if (p.getAttribute("data-dash-panel") === targetId) {
            p.classList.remove("d-none");
          } else {
            p.classList.add("d-none");
          }
        });
        if (topbarTitle && labelText) {
          topbarTitle.textContent = labelText;
        }
        closeMobileSidebar();
      }

      navBtns.forEach((btn) => {
        btn.addEventListener("click", function () {
          const target = this.getAttribute("data-dash-target");
          const label = this.getAttribute("data-dash-title") || this.textContent.trim();
          switchDashSection(target, label);
        });
      });

      // Quick action jump buttons inside Overview
      dashRoot.querySelectorAll("[data-dash-jump]").forEach((btn) => {
        btn.addEventListener("click", function () {
          const target = this.getAttribute("data-dash-jump");
          const matchingNav = dashRoot.querySelector('[data-dash-target="' + target + '"]');
          const label = matchingNav ? matchingNav.getAttribute("data-dash-title") : "";
          switchDashSection(target, label);
        });
      });

      // 12a. Pay Maintenance Form
      const payForm = document.getElementById("payMaintenanceForm");
      if (payForm) {
        payForm.addEventListener("submit", function (e) {
          e.preventDefault();
          const method = document.getElementById("payMethodSelect")?.value || "UPI";
          const feedback = document.getElementById("payMaintenanceFeedback");
          const dueBadge = document.getElementById("maintenanceDueBadge");
          const dueAmount = document.getElementById("maintenanceDueAmount");
          const overviewDue = document.getElementById("overviewDueAmount");
          const paySubmitBtn = document.getElementById("payMaintenanceSubmitBtn");
          const historyBody = document.getElementById("maintenanceHistoryBody");
          const txnId = "TXN-AC-" + Math.floor(100000 + Math.random() * 900000);

          if (dueBadge) {
            dueBadge.className = "badge-rwa badge-guidelines";
            dueBadge.textContent = "Paid • Nov 2026";
          }
          if (dueAmount) dueAmount.textContent = "₹0.00";
          if (overviewDue) overviewDue.textContent = "₹0";
          if (paySubmitBtn) {
            paySubmitBtn.disabled = true;
            paySubmitBtn.innerHTML = '<i class="bi bi-check-circle-fill"></i><span>November Maintenance Paid</span>';
          }
          if (historyBody) {
            const row = document.createElement("tr");
            row.innerHTML =
              '<td class="font-mono-code">' + txnId + '</td>' +
              '<td>Nov 2026 Monthly CAM</td>' +
              '<td>Today</td>' +
              '<td>' + method + '</td>' +
              '<td class="fw-bold">₹6,850</td>' +
              '<td><span class="badge-rwa badge-guidelines">Paid</span></td>';
            historyBody.prepend(row);
          }
          if (feedback) {
            feedback.innerHTML =
              '<div class="alert alert-success small mb-0">' +
              '<i class="bi bi-check-circle-fill me-2"></i>' +
              '<strong>Sample Receipt Generated (' + txnId + '):</strong> ₹6,850 paid via <strong>' + method + '</strong> for Tower B, Flat 904. (Frontend UI simulation)' +
              '</div>';
            feedback.classList.remove("d-none");
          }
        });
      }

      // 12b. Book Clubhouse Form
      const bookForm = document.getElementById("bookClubhouseForm");
      if (bookForm) {
        bookForm.addEventListener("submit", function (e) {
          e.preventDefault();
          const facility = document.getElementById("dashClubFacility")?.value;
          const dateVal = document.getElementById("dashClubDate")?.value;
          const slotVal = document.getElementById("dashClubSlot")?.value;
          const guests = document.getElementById("dashClubGuests")?.value || "2";
          const feedback = document.getElementById("bookClubhouseFeedback");
          const bookingsBody = document.getElementById("clubhouseBookingsBody");

          if (!facility || !dateVal || !slotVal) return;

          const ref = "BK-" + Math.floor(1000 + Math.random() * 9000);
          if (bookingsBody) {
            const tr = document.createElement("tr");
            tr.innerHTML =
              '<td class="font-mono-code">' + ref + '</td>' +
              '<td class="fw-semibold">' + facility + '</td>' +
              '<td>' + dateVal + '</td>' +
              '<td>' + slotVal + '</td>' +
              '<td>' + guests + '</td>' +
              '<td><span class="badge-rwa badge-guidelines">Confirmed</span></td>' +
              '<td class="text-end"><button type="button" class="btn btn-sm btn-outline-danger py-0 px-2 dash-cancel-booking">Cancel</button></td>';
            bookingsBody.prepend(tr);
          }
          if (feedback) {
            feedback.innerHTML =
              '<div class="alert alert-success small mb-0">' +
              '<i class="bi bi-calendar-check-fill me-2"></i>' +
              '<strong>Booking Confirmed (' + ref + '):</strong> ' + facility + ' reserved on ' + dateVal + ' (' + slotVal + ').' +
              '</div>';
            feedback.classList.remove("d-none");
          }
          bookForm.reset();
        });

        document.addEventListener("click", function (e) {
          const cancelBtn = e.target.closest(".dash-cancel-booking");
          if (!cancelBtn) return;
          const row = cancelBtn.closest("tr");
          if (row) {
            const statusCell = row.querySelector("td:nth-child(6)");
            if (statusCell) {
              statusCell.innerHTML = '<span class="badge-rwa badge-urgent">Cancelled</span>';
            }
            cancelBtn.remove();
          }
        });
      }

      // 12c. Raise Complaint Form
      const complaintForm = document.getElementById("raiseComplaintForm");
      if (complaintForm) {
        complaintForm.addEventListener("submit", function (e) {
          e.preventDefault();
          const cat = document.getElementById("dashCompCategory")?.value;
          const prio = document.getElementById("dashCompPriority")?.value || "Normal";
          const subj = document.getElementById("dashCompSubject")?.value.trim();
          const desc = document.getElementById("dashCompDesc")?.value.trim();
          const feedback = document.getElementById("raiseComplaintFeedback");
          const compBody = document.getElementById("complaintsTrackerBody");

          if (!cat || !subj || !desc) return;

          const ticketId = "CMP-" + Math.floor(2100 + Math.random() * 800);
          const badgeClass = prio === "Urgent" ? "badge-urgent" : "badge-maintenance";
          if (compBody) {
            const tr = document.createElement("tr");
            tr.innerHTML =
              '<td class="font-mono-code">' + ticketId + '</td>' +
              '<td>' + cat + '</td>' +
              '<td class="fw-semibold">' + subj + '</td>' +
              '<td><span class="badge-rwa ' + badgeClass + '">' + prio + '</span></td>' +
              '<td>Today</td>' +
              '<td><span class="badge-rwa badge-security">Assigned</span></td>';
            compBody.prepend(tr);
          }
          if (feedback) {
            feedback.innerHTML =
              '<div class="alert alert-success small mb-0">' +
              '<i class="bi bi-ticket-detailed-fill me-2"></i>' +
              '<strong>Ticket Logged (' + ticketId + '):</strong> Your <em>' + cat + '</em> complaint has been routed to the Estate Helpdesk. (Frontend UI simulation)' +
              '</div>';
            feedback.classList.remove("d-none");
          }
          complaintForm.reset();
        });
      }
    }
  });
})();

