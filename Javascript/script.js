/* ---------- NAVBAR TOGGLE ---------- */
function toggleMenu() {
  const nav = document.getElementById("navLinks");
  const btn = document.getElementById("menuToggle");

  nav.classList.toggle("active");
  if (btn) btn.classList.toggle("open");
}

/* Close mobile nav when clicking a link, toggle dropdown on mobile */
document.querySelectorAll("#navLinks > li > a").forEach((a) => {
  a.addEventListener("click", function (e) {
    const isDropdownToggle = this.parentElement.classList.contains("dropdown");

    if (isDropdownToggle && window.innerWidth <= 992) {
      e.preventDefault();
      this.parentElement.classList.toggle("active");
      return;
    }

    if (window.innerWidth <= 992 && !isDropdownToggle) {
      const nav = document.getElementById("navLinks");
      const btn = document.getElementById("menuToggle");

      nav.classList.remove("active");
      if (btn) btn.classList.remove("open");
    }
  });
});

/* Close mobile nav when clicking outside */
document.addEventListener("click", (e) => {
  const nav = document.getElementById("navLinks");
  const menuBtn = document.querySelector(".menu-icon");

  if (!nav || !menuBtn) return;

  if (
    !nav.contains(e.target) &&
    !menuBtn.contains(e.target) &&
    window.innerWidth <= 992
  ) {
    nav.classList.remove("active");
    menuBtn.classList.remove("open");
  }
});

/* Close menu when resizing back to desktop */
window.addEventListener("resize", () => {
  if (window.innerWidth > 992) {
    const nav = document.getElementById("navLinks");
    const menuBtn = document.querySelector(".menu-icon");

    if (nav) nav.classList.remove("active");
    if (menuBtn) menuBtn.classList.remove("open");
  }
});

/* ---------- HERO CAROUSEL ---------- */
(function () {
  const slides = document.querySelectorAll(".slide");
  const dots = document.querySelectorAll(".dot");

  let index = 0;
  let interval;

  function showSlide(i) {
    slides.forEach((s) => s.classList.remove("active"));
    dots.forEach((d) => d.classList.remove("active"));

    slides[i].classList.add("active");
    if (dots[i]) dots[i].classList.add("active");

    index = i;
  }

  window.goToSlide = function (i) {
    showSlide(i);
    restart();
  };

  function next() {
    index = (index + 1) % slides.length;
    showSlide(index);
  }

  function restart() {
    clearInterval(interval);
    interval = setInterval(next, 5000);
  }

  restart();
})();

/* ---------- SUCCESS STORIES ---------- */
(function () {
  const stories = document.querySelectorAll(".story");
  const count = document.getElementById("storyCount");

  let storyIndex = 0;
  let storyInterval;

  function showStory(i) {
    stories.forEach((s) => s.classList.remove("active"));

    storyIndex = (i + stories.length) % stories.length;
    stories[storyIndex].classList.add("active");

    if (count) count.innerText = `${storyIndex + 1} / ${stories.length}`;
  }

  window.nextStory = function () {
    showStory(storyIndex + 1);
    restartStory();
  };

  window.prevStory = function () {
    showStory(storyIndex - 1);
    restartStory();
  };

  function restartStory() {
    clearInterval(storyInterval);
    storyInterval = setInterval(() => showStory(storyIndex + 1), 6000);
  }

  restartStory();
})();

/* ---------- EXPAND CARDS ---------- */
const expandData = [
  {
    title: "How We Drive Real AI Automation",
    card: "service-card-0",
    desc: "Customer Quote: “AkeeTek helped us uncover real opportunities for AI automation and guided us with a systematic approach, from discovery to value realization and scaling across business functions. The automation strengthened customer confidence and gave us a competitive edge.”",
    steps: [
      "Discovery Workshops to Assess Current Processes",
      "Identify High-Impact Areas for AI Automation",
      "Define Measurable Outcomes & KPIs",
      "Build AI Foundation Fabric and Develop Solutions",
      "Implement, Measure, Monitor, and Guardrails",
      "Scale Automation Across Business Functions"
    ]
  },
  {
    title: "How We Help Customers Unlock ERP & CRM Value",
    card: "service-card-1",
    desc: "Customer Quote: “AkeeTek helped us select the right solution and execute a structured, staged implementation with strong discipline. Their approach ensured seamless system integration and smooth adoption, enabling us to launch on time with minimal disruption.”"
,
    steps: [
   " Discovery Workshops to assess current processes and goals",
 "Align ERP and CRM systems with business workflows",
 "Design tailored, scalable solutions using a phased approach",
 "Ensure seamless system integration and interoperability",
 "Deliver improved efficiency, with a focus on customer experience and adoption",
 "Ensure the business drives value and supports the value realization framework"
    ]
  },
  {
    title: "How We Help Customers in Modernize Transformation",
    card: "service-card-2",
    desc: "Customer Quote: “Much of our success in modernizing our platforms and transitioning to cloud technologies is attributed to AkeeTek’s unwavering support and expertise as a trusted and preferred partner.”",
    steps: [
      "Discovery Workshops to assess business goals and technology landscape",
      "Identify gaps across systems, processes and platformsy",
      "Design a tailored technology transformation roadmap",
      "Build and integrate scalable digital solutions",
      "Ensure a seamless connected customer experience driven by data",
      "Demonstrate value, improve operational efficiency, and reduce technical debt "
    ]
  },
  {
    title: "How We Help Organizations Deliver Best Customer Experience",
    card: "service-card-3",
    desc: "Customer Quote: “AkeeTek’s global experience and customer obsession helped us design a tailored CX strategy at scale and execute focused journeys. In essence, we gained real value through repeat customers and stronger customer loyalty.”"
 ,
    steps: [
      " Map customer journeys and align with business objectives",
      " Analyze disconnected experiences and friction across customer touchpoints",
      " Design intuitive, human-centered, and data-driven solutions ",
      " Integrate platform to deliver seamless customer journesy",
      " Optimize experiences leveraging insights and analytics",
      " Ensure improved engagement through metrics such as NPS, CSAT and LTV"
    ]
  }
];


function openExpand(index) {
  const data = expandData[index];

  const services = document.getElementById("services");
  const expanded = document.getElementById("expanded");

  const originalCard = document.getElementById(data.card);

  if (!originalCard) return;

  const cardClone = originalCard.cloneNode(true);
  cardClone.removeAttribute("id");

  document.querySelector(".expand-card").innerHTML = "";
  document.querySelector(".expand-card").appendChild(cardClone);

  // Title
  document.getElementById("expandTitle").textContent = data.title;

  // Description
  document.getElementById("expandDesc").textContent = data.desc;

  // STEPS (IMPORTANT PART)
  const stepsContainer = document.querySelector(".expand-steps");
  stepsContainer.innerHTML = "";

  data.steps.forEach(step => {
    const li = document.createElement("li");
    li.textContent = step;
    stepsContainer.appendChild(li);
  });

  services.style.display = "none";
  expanded.classList.add("active");

  window.scrollTo({
    top: expanded.offsetTop - 80,
    behavior: "smooth",
  });
}


function closeExpand() {
  const services = document.getElementById("services");
  const expanded = document.getElementById("expanded");

  expanded.classList.remove("active");
  services.style.display = "block";

  window.scrollTo({
    top: services.offsetTop - 80,
    behavior: "smooth",
  });
}

window.openExpand = openExpand;
window.closeExpand = closeExpand;
window.toggleMenu = toggleMenu;
