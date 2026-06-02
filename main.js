// EcoShield Animation and Logic Engine
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// Register ScrollTrigger Plugin
gsap.registerPlugin(ScrollTrigger);

// Global Variables
let currentTestimonialIndex = 0;
const testimonials = [
  {
    quote: `"Thanks to the support of EcoShield, our village was able to transition to sustainable farming methods. Not only did our crop yields improve, but the local river is cleaner than it has been in decades."`,
    author: "Sarah Jenkins",
    title: "Community Leader, Blue Valley Project",
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuDBb_DkSH6MREoIpOFDeF2Gyb3A4Uki5wpHTIiG_nM2yu1jhNtaVBWMRhe54jT5kz_aAqo7JhttCuBIFZ0yIRsbqba3aoJXx_qe2KI8PvcTlKXZManV9RSboFKFb2EK3VLB54vioO-O20WY_Tf26xmvw6I5VnLAcTPzR-ZgqKDWJee9RJ6xin2tgnF4Z3MzEPRxm4bQqF-yPOPLM9n6NVvPcsYLKENMoaIszzK3XviAwbsByv1MUUevGaI8olBdhudqPTMR-lhYQw"
  },
  {
    quote: `"Our research team was able to study the migration patterns of endangered species over a three-year period. The wildlife corridor conservation has secured their future for generations to come."`,
    author: "Dr. Aris Thorne",
    title: "Lead Wildlife Conservation Biologist",
    img: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=800&q=80"
  },
  {
    quote: `"Cleaning the oceans is not just about picking up trash; it's about deploying advanced filtration technology and involving coastal schools. EcoShield made this connection a reality for us."`,
    author: "Elena Rostov",
    title: "Co-Founder, Ocean Shield Marine Health Initiative",
    img: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=800&q=80"
  }
];

document.addEventListener('DOMContentLoaded', () => {
  initStickyHeader();
  initMobileMenu();
  initBackToTop();
  initGeneralReveals();
  initCounters();
  initTestimonials();
  initLiveCounter();
  
  // Page-specific initializations
  if (document.querySelector('.programs-list')) {
    initProgramsFilter();
    initFundingChart();
  }
  
  if (document.querySelector('.world-map')) {
    initInteractiveMap();
    initImpactCharts();
  }
  
  if (document.querySelector('.timeline-wrapper')) {
    initAboutTimeline();
    initAboutAccordion();
  }
});

/* =========================================
   GLOBAL FUNCTIONS
   ========================================= */

// Sticky Header Transition
function initStickyHeader() {
  const header = document.querySelector('header.sticky-header');
  if (!header) return;

  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });
}

// Mobile Overlay Toggle with GSAP Stagger animations
function initMobileMenu() {
  const toggleBtn = document.querySelector('.mobile-nav-toggle');
  const overlay = document.querySelector('.mobile-menu-overlay');
  const links = document.querySelectorAll('.mobile-menu-links li');
  const actionBtn = document.querySelectorAll('.mobile-menu-actions button');
  const lines = document.querySelectorAll('.hamburger-line');

  if (!toggleBtn || !overlay) return;

  let isOpen = false;

  toggleBtn.addEventListener('click', () => {
    isOpen = !isOpen;
    
    if (isOpen) {
      overlay.classList.add('active');
      toggleBtn.setAttribute('aria-expanded', 'true');
      
      // Animate hamburger to X
      gsap.to(lines[0], { y: 8, rotate: 45, duration: 0.3 });
      gsap.to(lines[1], { opacity: 0, duration: 0.2 });
      gsap.to(lines[2], { y: -8, rotate: -45, duration: 0.3 });
      
      // Fade in links and buttons
      gsap.fromTo([links, actionBtn], 
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.4, stagger: 0.08, delay: 0.3, ease: 'power2.out' }
      );
    } else {
      overlay.classList.remove('active');
      toggleBtn.setAttribute('aria-expanded', 'false');
      
      // Animate X back to hamburger
      gsap.to(lines[0], { y: 0, rotate: 0, duration: 0.3 });
      gsap.to(lines[1], { opacity: 1, duration: 0.2 });
      gsap.to(lines[2], { y: 0, rotate: 0, duration: 0.3 });
    }
  });

  // Close menu on clicking links
  document.querySelectorAll('.mobile-menu-links a').forEach(link => {
    link.addEventListener('click', () => {
      if (isOpen) toggleBtn.click();
    });
  });
}

// Back to Top functionality
function initBackToTop() {
  const btn = document.querySelector('.back-to-top');
  if (!btn) return;

  window.addEventListener('scroll', () => {
    if (window.scrollY > 400) {
      btn.classList.add('visible');
    } else {
      btn.classList.remove('visible');
    }
  });

  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

// General Scroll Trigger Reveals
function initGeneralReveals() {
  // Hero Fade-In and lift on load
  gsap.from('.hero-content > *', {
    opacity: 0,
    y: 40,
    duration: 1.2,
    stagger: 0.15,
    ease: 'power3.out'
  });

  // Generic Stagger Reveal for grids/cards
  const staggers = document.querySelectorAll('.reveal-stagger');
  staggers.forEach(container => {
    const children = container.children;
    gsap.from(children, {
      scrollTrigger: {
        trigger: container,
        start: 'top 85%',
        toggleActions: 'play none none none'
      },
      opacity: 0,
      y: 50,
      duration: 0.8,
      stagger: 0.12,
      ease: 'power2.out'
    });
  });

  // Single Element Slide Reveal
  const reveals = document.querySelectorAll('.reveal-fade, .reveal-slide-left, .reveal-slide-right');
  reveals.forEach(element => {
    let fromProps = { opacity: 0 };
    if (element.classList.contains('reveal-slide-left')) {
      fromProps.x = -80;
    } else if (element.classList.contains('reveal-slide-right')) {
      fromProps.x = 80;
    } else {
      fromProps.y = 40;
    }

    gsap.from(element, {
      scrollTrigger: {
        trigger: element,
        start: 'top 85%',
        toggleActions: 'play none none none'
      },
      ...fromProps,
      duration: 1,
      ease: 'power3.out'
    });
  });

  // Progress Bar fill-ups
  const fillBars = document.querySelectorAll('.progress-bar-fill');
  fillBars.forEach(bar => {
    const targetPct = bar.getAttribute('data-percentage') || '0';
    gsap.to(bar, {
      scrollTrigger: {
        trigger: bar,
        start: 'top 90%'
      },
      width: targetPct + '%',
      duration: 1.5,
      ease: 'power3.out'
    });
  });
}

// Stats Ticker Count-up animations
function initCounters() {
  const stats = document.querySelectorAll('.stat-num');
  
  stats.forEach(stat => {
    const rawVal = stat.getAttribute('data-value');
    if (!rawVal) return;
    
    // Parse value
    const match = rawVal.match(/^([\d.]+)(.*)$/);
    if (!match) return;

    const finalNum = parseFloat(match[1]);
    const suffix = match[2];
    
    const obj = { val: 0 };
    
    gsap.to(obj, {
      scrollTrigger: {
        trigger: stat,
        start: 'top 85%'
      },
      val: finalNum,
      duration: 2,
      ease: 'power2.out',
      onUpdate: () => {
        // Handle floating points if any
        if (finalNum % 1 !== 0) {
          stat.innerText = obj.val.toFixed(1) + suffix;
        } else {
          stat.innerText = Math.floor(obj.val) + suffix;
        }
      }
    });
  });
}

// Live Tree Counter Ticker (Footer Widget)
function initLiveCounter() {
  const counters = document.querySelectorAll('.footer-counter');
  counters.forEach(counter => {
    let baseCount = parseInt(counter.getAttribute('data-start') || '12452192', 10);
    counter.innerText = baseCount.toLocaleString();
    
    setInterval(() => {
      baseCount += Math.floor(Math.random() * 3);
      counter.innerText = baseCount.toLocaleString();
    }, 3000);
  });
}

// Testimonials Carousel Logic with GSAP cross-fade
function initTestimonials() {
  const quoteEl = document.querySelector('.testimonial-quote');
  const authorEl = document.querySelector('.testimonial-author-name');
  const titleEl = document.querySelector('.testimonial-author-title');
  const imgEl = document.querySelector('.testimonial-img');
  
  const prevBtn = document.querySelector('.control-btn.prev');
  const nextBtn = document.querySelector('.control-btn.next');

  if (!quoteEl || !authorEl || !titleEl || !imgEl || !prevBtn || !nextBtn) return;

  function updateTestimonial(index) {
    const data = testimonials[index];
    
    const tl = gsap.timeline();
    // Fade out
    tl.to([quoteEl, authorEl, titleEl, imgEl], {
      opacity: 0,
      y: -10,
      duration: 0.3,
      onComplete: () => {
        quoteEl.innerText = data.quote;
        authorEl.innerText = data.author;
        titleEl.innerText = data.title;
        imgEl.src = data.img;
        imgEl.alt = data.author;
      }
    });
    
    // Fade in
    tl.to([quoteEl, authorEl, titleEl], {
      opacity: 1,
      y: 0,
      duration: 0.5,
      stagger: 0.08,
      ease: 'power2.out'
    });
    
    tl.to(imgEl, {
      opacity: 1,
      scale: 1,
      duration: 0.5,
      ease: 'power2.out'
    }, '-=0.3');
  }

  prevBtn.addEventListener('click', () => {
    currentTestimonialIndex = (currentTestimonialIndex - 1 + testimonials.length) % testimonials.length;
    updateTestimonial(currentTestimonialIndex);
  });

  nextBtn.addEventListener('click', () => {
    currentTestimonialIndex = (currentTestimonialIndex + 1) % testimonials.length;
    updateTestimonial(currentTestimonialIndex);
  });
}


/* =========================================
   PAGE SPECIFIC FUNCTIONS
   ========================================= */

// --- PROGRAMS PAGE ---
// Filtering tags transitions
function initProgramsFilter() {
  const filterBtns = document.querySelectorAll('.filter-btn');
  const cards = document.querySelectorAll('.program-card');
  
  if (filterBtns.length === 0 || cards.length === 0) return;

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      // Toggle active class
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      
      const filter = btn.getAttribute('data-filter');

      // Animate filtering transitions
      const toHide = [];
      const toShow = [];

      cards.forEach(card => {
        const category = card.getAttribute('data-category');
        if (filter === 'all' || category === filter) {
          toShow.push(card);
        } else {
          toHide.push(card);
        }
      });

      // Execute layouts
      if (toHide.length > 0) {
        gsap.to(toHide, {
          opacity: 0,
          scale: 0.9,
          y: 20,
          duration: 0.3,
          stagger: 0.05,
          onComplete: () => {
            toHide.forEach(el => el.style.display = 'none');
          }
        });
      }

      toShow.forEach(el => {
        el.style.display = 'flex';
      });

      if (toShow.length > 0) {
        gsap.fromTo(toShow,
          { opacity: 0, scale: 0.9, y: 20 },
          { opacity: 1, scale: 1, y: 0, duration: 0.4, stagger: 0.08, delay: 0.25, ease: 'power2.out' }
        );
      }
    });
  });
}

// Programs Page SVG Donut Chart Animation
function initFundingChart() {
  const segments = document.querySelectorAll('.donut-segment');
  if (segments.length === 0) return;

  segments.forEach(segment => {
    const pct = parseFloat(segment.getAttribute('data-percentage') || '0');
    // Circle circumference = 2 * PI * r = 2 * 3.14159 * 100 = 628.318
    const circumference = 628.318;
    const strokeDash = (pct / 100) * circumference;
    
    // Set initial dasharray to "0 628.318" (empty)
    segment.setAttribute('stroke-dasharray', `0 ${circumference}`);

    gsap.to(segment, {
      scrollTrigger: {
        trigger: '.chart-widget',
        start: 'top 85%'
      },
      attr: { 'stroke-dasharray': `${strokeDash} ${circumference}` },
      duration: 1.5,
      ease: 'power2.inOut',
      delay: 0.2
    });
  });
}


// --- IMPACT PAGE ---
// Dashboard Pulsing Interactive Hotspots and tooltips
function initInteractiveMap() {
  const hotspots = document.querySelectorAll('.map-hotspot');
  const tooltip = document.getElementById('mapTooltip');
  const mapContainer = document.querySelector('.map-svg-container');

  if (hotspots.length === 0 || !tooltip || !mapContainer) return;

  hotspots.forEach(hotspot => {
    hotspot.addEventListener('mouseenter', (e) => {
      const location = hotspot.getAttribute('data-location');
      const trees = hotspot.getAttribute('data-trees');
      const species = hotspot.getAttribute('data-species');
      const acres = hotspot.getAttribute('data-acres');

      // Update tooltip info
      tooltip.querySelector('.tooltip-location').innerText = location;
      tooltip.querySelector('[data-tip="trees"]').innerText = trees;
      tooltip.querySelector('[data-tip="species"]').innerText = species;
      tooltip.querySelector('[data-tip="acres"]').innerText = acres;

      // Position tooltip relative to container
      const hotspotRect = hotspot.getBoundingClientRect();
      const containerRect = mapContainer.getBoundingClientRect();
      
      const left = hotspotRect.left - containerRect.left + (hotspotRect.width / 2);
      const top = hotspotRect.top - containerRect.top - 120; // Position above hotspot

      tooltip.style.left = `${left}px`;
      tooltip.style.top = `${top}px`;
      tooltip.classList.add('visible');
    });

    hotspot.addEventListener('mouseleave', () => {
      tooltip.classList.remove('visible');
    });
  });
}

// Impact Dashboard SVG charts self-drawing
function initImpactCharts() {
  const lines = document.querySelectorAll('.chart-line');
  
  lines.forEach(line => {
    // Get length of path to animate drawing
    const length = line.getTotalLength();
    
    line.style.strokeDasharray = length;
    line.style.strokeDashoffset = length;
    
    gsap.to(line, {
      scrollTrigger: {
        trigger: line,
        start: 'top 90%'
      },
      strokeDashoffset: 0,
      duration: 2,
      ease: 'power2.out'
    });
  });

  // Animate Bar Charts
  const bars = document.querySelectorAll('.chart-bar');
  bars.forEach(bar => {
    const targetHeight = bar.getAttribute('data-height') || '0%';
    
    gsap.to(bar, {
      scrollTrigger: {
        trigger: bar,
        start: 'top 90%'
      },
      height: targetHeight,
      duration: 1.5,
      ease: 'power3.out'
    });
  });
}


// --- ABOUT PAGE ---
// Scroll-drawn vertical timeline progress bar and nodes active status trigger
function initAboutTimeline() {
  const lineProgress = document.getElementById('timelineProgress');
  const items = document.querySelectorAll('.timeline-item');
  const timeline = document.querySelector('.timeline-wrapper');

  if (!lineProgress || items.length === 0 || !timeline) return;

  // Track timeline container scrolling height using GSAP scroll trigger
  ScrollTrigger.create({
    trigger: timeline,
    start: 'top 40%',
    end: 'bottom 60%',
    scrub: true,
    onUpdate: (self) => {
      const pct = self.progress * 100;
      lineProgress.style.height = pct + '%';
    }
  });

  // Activate timeline item nodes as they hit the middle screen
  items.forEach(item => {
    ScrollTrigger.create({
      trigger: item,
      start: 'top 50%',
      end: 'bottom 50%',
      onEnter: () => item.classList.add('active'),
      onEnterBack: () => item.classList.add('active'),
      onLeave: () => item.classList.remove('active'),
      onLeaveBack: () => item.classList.remove('active')
    });
    
    // Animate content reveal
    const content = item.querySelector('.timeline-content');
    const visual = item.querySelector('.timeline-visual');
    
    gsap.from(content, {
      scrollTrigger: {
        trigger: item,
        start: 'top 80%',
        toggleActions: 'play none none none'
      },
      opacity: 0,
      x: item.classList.contains('right-align') || Array.from(item.parentNode.children).indexOf(item) % 2 !== 0 ? 50 : -50,
      duration: 0.8,
      ease: 'power2.out'
    });
  });
}

// Story FAQ Accordion animations
function initAboutAccordion() {
  const headers = document.querySelectorAll('.accordion-header');
  if (headers.length === 0) return;

  headers.forEach(header => {
    header.addEventListener('click', () => {
      const item = header.parentNode;
      const content = item.querySelector('.accordion-content');
      const isActive = item.classList.contains('active');

      // Close all other items
      document.querySelectorAll('.accordion-item').forEach(otherItem => {
        if (otherItem !== item && otherItem.classList.contains('active')) {
          otherItem.classList.remove('active');
          otherItem.querySelector('.accordion-content').style.maxHeight = '0px';
        }
      });

      if (!isActive) {
        item.classList.add('active');
        content.style.maxHeight = content.scrollHeight + 'px';
      } else {
        item.classList.remove('active');
        content.style.maxHeight = '0px';
      }
    });
  });
}
