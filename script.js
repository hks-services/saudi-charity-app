/**
 * SAUDI CHARITY APP - ANIMATIONS & INTERACTIONS
 * Using GSAP and ScrollTrigger for advanced animations
 */

// Wait for DOM to be ready
document.addEventListener("DOMContentLoaded", () => {
  // Register GSAP plugins
  gsap.registerPlugin(ScrollTrigger);

  // ===================================
  // SMOOTH SCROLLING WITH INERTIA
  // ===================================

  const initSmoothScroll = () => {
    // Smooth scroll behavior already handled by CSS
    // Additional locomotive scroll can be added here if needed
  };

  // ===================================
  // HERO SECTION ANIMATIONS
  // ===================================

  const initHeroAnimations = () => {
    // Animate floating icons
    gsap.to(".floating-icon--heart", {
      y: -30,
      x: 20,
      rotation: 10,
      duration: 6,
      repeat: -1,
      yoyo: true,
      ease: "power1.inOut",
      opacity: 0.6,
      delay: 0,
    });

    gsap.to(".floating-icon--water", {
      y: -25,
      x: -15,
      rotation: -8,
      duration: 5.5,
      repeat: -1,
      yoyo: true,
      ease: "power1.inOut",
      opacity: 0.6,
      delay: 2,
    });

    gsap.to(".floating-icon--kaaba", {
      y: -20,
      x: 10,
      rotation: 5,
      duration: 7,
      repeat: -1,
      yoyo: true,
      ease: "power1.inOut",
      opacity: 0.6,
      delay: 4,
    });

    // Animate decorative lines
    gsap.from(".line", {
      scaleX: 0,
      duration: 1.5,
      stagger: 0.2,
      ease: "power2.out",
      delay: 0.5,
    });

    // Charity icon entrance
    gsap.from(".charity-icon", {
      scale: 0,
      rotation: -180,
      duration: 1,
      ease: "back.out(1.7)",
      delay: 0.3,
    });

    // Hero content stagger
    const heroTimeline = gsap.timeline({ delay: 0.5 });
    heroTimeline
      .from(".hero__title", {
        y: 50,
        opacity: 0,
        duration: 0.8,
        ease: "power2.out",
      })
      .from(
        ".hero__subtitle",
        { y: 30, opacity: 0, duration: 0.6, ease: "power2.out" },
        "-=0.4"
      )
      .from(
        ".hero__tags .tag",
        { y: 20, opacity: 0, duration: 0.4, stagger: 0.1, ease: "power2.out" },
        "-=0.3"
      )
      .from(
        ".hero__meta",
        { y: 20, opacity: 0, duration: 0.6, ease: "power2.out" },
        "-=0.2"
      )
      .from(
        ".hero__cta .btn",
        { y: 20, opacity: 0, duration: 0.5, stagger: 0.15, ease: "power2.out" },
        "-=0.2"
      );
  };

  // ===================================
  // SCROLL TRIGGERED ANIMATIONS
  // ===================================

  const initScrollAnimations = () => {
    // Fade in sections on scroll
    gsap.utils.toArray(".panel").forEach((panel) => {
      gsap.from(panel, {
        opacity: 0,
        y: 50,
        duration: 1,
        ease: "power2.out",
        scrollTrigger: {
          trigger: panel,
          start: "top 80%",
          end: "top 30%",
          toggleActions: "play none none reverse",
        },
      });
    });

    // Stagger animations for pillar cards
    const pillarCards = gsap.utils.toArray(".pillar-card");
    pillarCards.forEach((card) => {
      gsap.from(card, {
        y: 80,
        opacity: 0,
        duration: 0.8,
        ease: "power3.out",
        scrollTrigger: {
          trigger: card,
          start: "top 85%",
          end: "top 40%",
          toggleActions: "play none none reverse",
        },
      });
    });

    // Feature vs Outcome cards
    gsap.from(".feature-card", {
      x: -100,
      opacity: 0,
      duration: 1,
      ease: "power2.out",
      scrollTrigger: {
        trigger: ".feature-outcome-grid",
        start: "top 75%",
        toggleActions: "play none none reverse",
      },
    });

    gsap.from(".outcome-card", {
      x: 100,
      opacity: 0,
      duration: 1,
      ease: "power2.out",
      scrollTrigger: {
        trigger: ".feature-outcome-grid",
        start: "top 75%",
        toggleActions: "play none none reverse",
      },
    });

    gsap.from(".arrow-container", {
      scale: 0,
      rotation: 360,
      duration: 0.8,
      ease: "back.out(1.7)",
      scrollTrigger: {
        trigger: ".feature-outcome-grid",
        start: "top 75%",
        toggleActions: "play none none reverse",
      },
    });
  };

  // ===================================
  // NUMBER COUNTER ANIMATIONS
  // ===================================

  const initCounterAnimations = () => {
    const animateCounter = (element) => {
      const target = parseInt(element.dataset.count);
      gsap.to(element, {
        textContent: target,
        duration: 2,
        ease: "power1.out",
        snap: { textContent: 1 },
        scrollTrigger: {
          trigger: element,
          start: "top 80%",
          toggleActions: "play none none none",
        },
      });
    };

    // Animate all stat numbers
    document
      .querySelectorAll(".stat-number, .metric-value")
      .forEach(animateCounter);
  };

  // ===================================
  // PROGRESS BARS
  // ===================================

  const initProgressBars = () => {
    // Linear progress bars
    document.querySelectorAll(".progress-fill").forEach((bar) => {
      const progress = bar.dataset.progress;
      gsap.to(bar, {
        width: `${progress}%`,
        duration: 1.5,
        ease: "power2.out",
        scrollTrigger: {
          trigger: bar,
          start: "top 80%",
          toggleActions: "play none none none",
        },
      });
    });

    // Circular progress
    document.querySelectorAll(".circular-progress").forEach((circle) => {
      const progress = parseInt(circle.dataset.progress);
      const progressCircle = circle.querySelector(".progress-circle");
      const circumference = 314; // 2 * PI * radius (50)
      const offset = circumference - (progress / 100) * circumference;

      gsap.to(progressCircle, {
        strokeDashoffset: offset,
        duration: 2,
        ease: "power2.out",
        scrollTrigger: {
          trigger: circle,
          start: "top 80%",
          toggleActions: "play none none none",
        },
      });
    });
  };

  // ===================================
  // GROWTH CHART BARS
  // ===================================

  const initGrowthChart = () => {
    document.querySelectorAll(".bar").forEach((bar) => {
      const height = bar.dataset.height;
      gsap.to(bar, {
        height: `${height}%`,
        duration: 1,
        ease: "power2.out",
        scrollTrigger: {
          trigger: ".growth-chart",
          start: "top 80%",
          toggleActions: "play none none none",
        },
      });
    });
  };

  // ===================================
  // SAUDI MAP PINS
  // ===================================

  const initMapPins = () => {
    const pins = gsap.utils.toArray(".city-pin");

    pins.forEach((pin, index) => {
      gsap.to(pin, {
        opacity: 1,
        duration: 0.6,
        ease: "power2.out",
        delay: index * 0.3,
        scrollTrigger: {
          trigger: ".saudi-map-container",
          start: "top 70%",
          toggleActions: "play none none reverse",
        },
      });
    });

    // Pulse animation on hover
    pins.forEach((pin) => {
      pin.addEventListener("mouseenter", () => {
        gsap.to(pin.querySelector("circle:first-child"), {
          scale: 1.3,
          duration: 0.3,
          ease: "power2.out",
        });
      });

      pin.addEventListener("mouseleave", () => {
        gsap.to(pin.querySelector("circle:first-child"), {
          scale: 1,
          duration: 0.3,
          ease: "power2.out",
        });
      });
    });
  };

  // ===================================
  // TIMELINE ANIMATION
  // ===================================

  const initTimeline = () => {
    const timeline = document.querySelector(".timeline");
    if (!timeline) return;

    // Animate timeline line
    gsap.to(".timeline-line", {
      height: "100%",
      duration: 2,
      ease: "power2.inOut",
      scrollTrigger: {
        trigger: ".timeline-container",
        start: "top 60%",
        end: "bottom 30%",
        scrub: 1,
      },
    });

    // Animate timeline items
    document.querySelectorAll(".timeline-item").forEach((item, index) => {
      gsap.from(item, {
        opacity: 0,
        x: index % 2 === 0 ? -100 : 100,
        duration: 0.8,
        ease: "power2.out",
        scrollTrigger: {
          trigger: item,
          start: "top 80%",
          toggleActions: "play none none reverse",
        },
      });
    });
  };

  // ===================================
  // CREDENTIAL HIGHLIGHT BARS
  // ===================================

  const initCredentialHighlights = () => {
    document.querySelectorAll(".credential-item").forEach((item) => {
      ScrollTrigger.create({
        trigger: item,
        start: "top 80%",
        onEnter: () => {
          gsap.to(item.querySelector(".credential-highlight"), {
            height: "100%",
            duration: 0.6,
            ease: "power2.out",
          });
        },
      });
    });
  };

  // ===================================
  // PIE CHART ANIMATION
  // ===================================

  const initPieChart = () => {
    const pieChart = document.querySelector(".pie-chart");
    if (!pieChart) return;

    ScrollTrigger.create({
      trigger: ".pie-chart-container",
      start: "top 70%",
      onEnter: () => {
        // Animate aid segment (92% = 460.64 of 502 circumference)
        gsap.to(".pie-segment--aid", {
          strokeDasharray: "460.64 502",
          duration: 1.5,
          ease: "power2.out",
        });

        // Animate admin segment (8% = 40.16 of 502 circumference)
        gsap.to(".pie-segment--admin", {
          strokeDasharray: "40.16 502",
          rotation: 331, // Start after 92% (331 degrees)
          transformOrigin: "center",
          duration: 1.5,
          ease: "power2.out",
          delay: 0.2,
        });
      },
    });
  };

  // ===================================
  // TYPEWRITER EFFECT
  // ===================================

  const initTypewriter = () => {
    const typewriterElement = document.querySelector(".typewriter-text");
    if (!typewriterElement) return;

    const text = typewriterElement.dataset.text;
    typewriterElement.textContent = "";

    ScrollTrigger.create({
      trigger: typewriterElement,
      start: "top 70%",
      onEnter: () => {
        let i = 0;
        const typeInterval = setInterval(() => {
          if (i < text.length) {
            typewriterElement.textContent += text.charAt(i);
            i++;
          } else {
            clearInterval(typeInterval);
            // Remove blinking cursor after typing
            setTimeout(() => {
              typewriterElement.style.setProperty("--after-content", "none");
            }, 500);
          }
        }, 30);
      },
    });
  };

  // ===================================
  // SOCIAL POSTS ANIMATION
  // ===================================

  const initSocialPosts = () => {
    const posts = gsap.utils.toArray(".social-post");

    posts.forEach((post, index) => {
      const direction = index % 3 === 0 ? -100 : index % 3 === 1 ? 0 : 100;

      gsap.to(post, {
        opacity: 1,
        y: 0,
        x: 0,
        duration: 0.8,
        ease: "power2.out",
        delay: index * 0.2,
        scrollTrigger: {
          trigger: ".social-posts",
          start: "top 75%",
          toggleActions: "play none none reverse",
        },
      });

      gsap.from(post, {
        x: direction,
        scrollTrigger: {
          trigger: ".social-posts",
          start: "top 75%",
          toggleActions: "play none none reverse",
        },
      });
    });
  };

  // ===================================
  // PAYMENT LOGOS HOVER EFFECT
  // ===================================

  const initPaymentLogos = () => {
    document.querySelectorAll(".payment-logo").forEach((logo) => {
      logo.addEventListener("mouseenter", () => {
        gsap.to(logo, {
          scale: 1.15,
          duration: 0.3,
          ease: "back.out(1.7)",
        });
      });

      logo.addEventListener("mouseleave", () => {
        gsap.to(logo, {
          scale: 1,
          duration: 0.3,
          ease: "power2.out",
        });
      });
    });
  };

  // ===================================
  // MORPH ANIMATION (BIG IDEA)
  // ===================================

  const initMorphAnimation = () => {
    const morphContainer = document.querySelector(".morph-container");
    if (!morphContainer) return;

    ScrollTrigger.create({
      trigger: morphContainer,
      start: "top 70%",
      onEnter: () => {
        gsap.from(".morph-before", {
          opacity: 0,
          scale: 0.8,
          duration: 0.8,
          ease: "back.out(1.7)",
        });

        gsap.from(".morph-after", {
          opacity: 0,
          scale: 0.8,
          duration: 0.8,
          delay: 0.3,
          ease: "back.out(1.7)",
        });

        gsap.from(".morph-arrow", {
          opacity: 0,
          x: -30,
          duration: 0.6,
          delay: 0.15,
          ease: "power2.out",
        });
      },
    });
  };

  // ===================================
  // HARAMAIN SHIMMER EFFECT
  // ===================================

  const initHaramainEffect = () => {
    const silhouette = document.querySelector(".haramain-silhouette");
    if (!silhouette) return;

    // Add parallax effect
    ScrollTrigger.create({
      trigger: ".panel--haramain",
      start: "top bottom",
      end: "bottom top",
      scrub: 1,
      onUpdate: (self) => {
        const progress = self.progress;
        gsap.to(silhouette, {
          y: progress * 50,
          duration: 0.1,
        });
      },
    });
  };

  // ===================================
  // CELEBRATION BUTTON
  // ===================================

  const initCelebrationButton = () => {
    const celebrationBtn = document.querySelector(".celebration-btn");
    if (!celebrationBtn) return;

    celebrationBtn.addEventListener("click", (e) => {
      const rect = e.target.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      // Create particles
      for (let i = 0; i < 20; i++) {
        const particle = document.createElement("div");
        particle.style.position = "absolute";
        particle.style.left = x + "px";
        particle.style.top = y + "px";
        particle.style.width = "8px";
        particle.style.height = "8px";
        particle.style.background = "#D4AF37";
        particle.style.borderRadius = "50%";
        particle.style.pointerEvents = "none";

        celebrationBtn.appendChild(particle);

        const angle = (Math.PI * 2 * i) / 20;
        const velocity = 100 + Math.random() * 100;

        gsap.to(particle, {
          x: Math.cos(angle) * velocity,
          y: Math.sin(angle) * velocity,
          opacity: 0,
          scale: 0,
          duration: 1 + Math.random(),
          ease: "power2.out",
          onComplete: () => particle.remove(),
        });
      }

      // Button feedback
      gsap.to(celebrationBtn, {
        scale: 0.95,
        duration: 0.1,
        yoyo: true,
        repeat: 1,
        ease: "power2.inOut",
      });
    });
  };

  // ===================================
  // PARALLAX BACKGROUNDS
  // ===================================

  const initParallaxBackgrounds = () => {
    const backgrounds = gsap.utils.toArray(".panel__bg");

    backgrounds.forEach((bg) => {
      const depth = bg.dataset.depth || 0.5;

      gsap.to(bg, {
        yPercent: 20 * depth,
        ease: "none",
        scrollTrigger: {
          trigger: bg.parentElement,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      });
    });
  };

  // ===================================
  // TAG ANIMATIONS
  // ===================================

  const initTagAnimations = () => {
    document.querySelectorAll(".tag, .chip, .ai-chip").forEach((tag) => {
      tag.addEventListener("mouseenter", () => {
        gsap.to(tag, {
          scale: 1.1,
          duration: 0.3,
          ease: "back.out(1.7)",
        });
      });

      tag.addEventListener("mouseleave", () => {
        gsap.to(tag, {
          scale: 1,
          duration: 0.3,
          ease: "power2.out",
        });
      });
    });
  };

  // ===================================
  // SCROLL TO TOP
  // ===================================

  const initScrollToTop = () => {
    const buttons = document.querySelectorAll(".btn");

    buttons.forEach((btn) => {
      btn.addEventListener("click", (e) => {
        const text = btn.textContent.toLowerCase();

        // If it's a navigation button, smooth scroll
        if (text.includes("explore") || text.includes("see")) {
          e.preventDefault();
          gsap.to(window, {
            scrollTo: { y: "#feature-outcome", offsetY: 80 },
            duration: 1.5,
            ease: "power2.inOut",
          });
        }
      });
    });
  };

  // ===================================
  // RESPONSIVE UPDATES
  // ===================================

  const initResponsiveUpdates = () => {
    ScrollTrigger.matchMedia({
      // Desktop
      "(min-width: 769px)": function () {
        // Desktop-specific animations
      },

      // Mobile
      "(max-width: 768px)": function () {
        // Mobile-specific adjustments
        ScrollTrigger.getAll().forEach((st) => {
          if (st.vars.scrub) {
            st.vars.scrub = 2; // Slower scrub on mobile
          }
        });
      },
    });
  };

  // ===================================
  // INITIALIZE ALL
  // ===================================

  const init = () => {
    console.log("🚀 Saudi Charity App - Initializing animations...");

    initSmoothScroll();
    initHeroAnimations();
    initScrollAnimations();
    initCounterAnimations();
    initProgressBars();
    initGrowthChart();
    initMapPins();
    initTimeline();
    initCredentialHighlights();
    initPieChart();
    initTypewriter();
    initSocialPosts();
    initPaymentLogos();
    initMorphAnimation();
    initHaramainEffect();
    initCelebrationButton();
    initParallaxBackgrounds();
    initTagAnimations();
    initScrollToTop();
    initResponsiveUpdates();

    console.log("✨ Animations initialized successfully!");
  };

  // Run initialization
  init();

  // Refresh ScrollTrigger on window resize
  let resizeTimer;
  window.addEventListener("resize", () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
      ScrollTrigger.refresh();
    }, 250);
  });

  // Add loading complete class
  setTimeout(() => {
    document.body.classList.add("loaded");
  }, 500);
});

// ===================================
// UTILITIES
// ===================================

// Debounce function for performance
function debounce(func, wait) {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
}

// Log performance
if (window.performance) {
  window.addEventListener("load", () => {
    const perfData = window.performance.timing;
    const pageLoadTime = perfData.loadEventEnd - perfData.navigationStart;
    console.log(`⚡ Page loaded in ${pageLoadTime}ms`);
  });
}
