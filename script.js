// Sync and wake up the GSAP mechanics
gsap.registerPlugin(ScrollTrigger);

// 1. TIMELINE MAPPED DIRECTLY TO THE TOTAL VEHICLE SCROLLBAR
const tl = gsap.timeline({
  scrollTrigger: {
    trigger: ".scroll-container",
    start: "top top",
    end: "bottom bottom",
    scrub: 1.2, // Adds a minor fluid drag delay so it feels weighted
    pin: true,  // Locks the frame while scaling down the rabbit hole
  }
});

// Sequenced visual steps mapped directly into the scroll distance
tl
  // Step A: Blow up and vanish the Profile Bio out of the perspective view frame
  .to("#layerBio", { scale: 8, opacity: 0, ease: "power1.inOut", pointerEvents: "none" })
  
  // Step B: Simultaneously zoom the Day 01 Biryani frame from deep inside up into normal eye view
  .to("#layer1", { scale: 1, opacity: 1, ease: "power1.inOut", pointerEvents: "auto" }, "<")
  
  // Step C: Blow up and fly out Day 01 past the screen perspective
  .to("#layer1", { scale: 8, opacity: 0, ease: "power1.inOut", pointerEvents: "none" })
  
  // Step D: Simultaneously drag Day 02 up from zero into normal focus position
  .to("#layer2", { scale: 1, opacity: 1, ease: "power1.inOut", pointerEvents: "auto" }, "<");


// 2. TEXT DATABASE HOLDING YOUR ACTUAL UNFILTERED RANTS
const blogData = {
  blog1: `
    <div class="full-blog-text">
      <h1>Day 01: The 2 AM Gym vs Biryani Loop</h1>
      <p>My brain is completely not braining and sleep is definitely not sleeping. My face is absolutely covered in full acne but somehow my stomach is completely spared and ready for war.</p>
      <p>It is literally 2:00 in the morning and I looked into the cooker and saw pure Biryani sitting there staring back at me... common let's eat!</p>
      <p>Oh, and guess what? Morning is technically Day 01 at the gym. Realized I just got caught paying a fucking 2.5K upfront fee to the gym gym. Absolute tactical self-sabotage!</p>
    </div>
  `,
  blog2: `
    <div class="full-blog-text">
      <h1>Day 02: Post-Nut Clarity & Broke Realities</h1>
      <p>The post-nut clarity hits completely differently when you open your banking app right after and look at your dashboard balance.</p>
      <p>Exactly $0.75 remaining. That gym membership single-handedly took out my entire net worth. Tomorrow I will look for roles. Today we sleep.</p>
    </div>
  `
};

// 3. EXPAND POPUP WINDOW LOGIC
function openFullBlog(blogId) {
  const overlay = document.getElementById("blogOverlay");
  const body = document.getElementById("blogBody");
  
  body.innerHTML = blogData[blogId];
  overlay.classList.add("active");
}

function closeFullBlog() {
  document.getElementById("blogOverlay").classList.remove("active");
}

// 4. ARCHIVE DRAWER ACCELERATION INTERFACES
const archiveBtn = document.getElementById("archiveBtn");
const closeDrawerBtn = document.getElementById("closeDrawerBtn");
const drawer = document.getElementById("archiveDrawer");

archiveBtn.addEventListener("click", () => {
  gsap.to(drawer, { right: "0%", duration: 0.4, ease: "power2.out" });
});

closeDrawerBtn.addEventListener("click", () => {
  gsap.to(drawer, { right: "-100%", duration: 0.4, ease: "power2.in" });
});

// 5. WARP JUMP DIRECTLY TO ANY CHOSEN LAYER VIA INDEX DRAWER LINKS
function jumpToLayer(layerId) {
  // Pull drawer closed first
  gsap.to(drawer, { right: "-100%", duration: 0.2 });

  const scrollMax = document.documentElement.scrollHeight - window.innerHeight;
  let targetScroll = 0;

  // Split calculation points smoothly across scrollbar height track
  if (layerId === 'layer1') targetScroll = scrollMax * 0.45;
  if (layerId === 'layer2') targetScroll = scrollMax * 1.0;

  window.scrollTo({
    top: targetScroll,
    behavior: "smooth"
  });
}

// 6. REAL-TIME SEARCH BOX LOOKUP FILTER
document.getElementById("blogSearch").addEventListener("input", function(e) {
  const query = e.target.value.toLowerCase();
  const items = document.querySelectorAll(".grid-item");

  items.forEach(item => {
    if (item.innerText.toLowerCase().includes(query)) {
      item.style.display = "block";
    } else {
      item.style.display = "none";
    }
  });
});