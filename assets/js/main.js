// TravelX front-end data and interactions. Replace these arrays with API data when adding a backend.
const INR = new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 });

const image = (id, w = 900) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`;

const destinations = [
  ["India", "Delhi, Jaipur, Agra", 29999, "4.8", "5D/4N", image("photo-1524492412937-b28074a5d7da")],
  ["Thailand", "Bangkok and Phuket", 45999, "4.7", "6D/5N", image("photo-1508009603885-50cf7c579365")],
  ["Bali", "Ubud and Nusa Dua", 62999, "4.9", "7D/6N", image("photo-1537996194471-e657df975ab4")],
  ["Dubai", "Desert and Downtown", 55999, "4.8", "5D/4N", image("photo-1512453979798-5ea266f8880c")],
  ["Singapore", "Sentosa and Marina Bay", 51999, "4.7", "4D/3N", image("photo-1525625293386-3f8f99389edd")],
  ["Maldives", "Private Island Resort", 89999, "5.0", "5D/4N", image("photo-1514282401047-d79a71a590e8")],
  ["Europe", "Swiss, Paris, Rome", 189999, "4.9", "12D/11N", image("photo-1491557345352-5929e343eb89")],
  ["Japan", "Tokyo, Kyoto, Osaka", 149999, "4.9", "9D/8N", image("photo-1493976040374-85c8e12f0c0e")],
  ["Vietnam", "Hanoi and Da Nang", 48999, "4.6", "6D/5N", image("photo-1528127269322-539801943592")],
  ["Kashmir", "Srinagar and Gulmarg", 34999, "4.9", "6D/5N", image("photo-1595815771614-ade9d652a65d")],
  ["Goa", "Beaches and Nightlife", 19999, "4.5", "4D/3N", image("photo-1512343879784-a960bf40e7f2")],
  ["Kerala", "Backwaters and Munnar", 27999, "4.8", "5D/4N", image("photo-1602216056096-3b40cc0c9944")]
];

const packages = [
  {
    title: "Bali Luxe Escape",
    destination: "Bali",
    price: 62999,
    discount: "18% off",
    duration: "7D/6N",
    image: image("photo-1537996194471-e657df975ab4"),
    gallery: [image("photo-1537996194471-e657df975ab4", 500), image("photo-1555400038-63f5ba517a47", 500), image("photo-1518548419970-58e3b4079ab2", 500)],
    highlights: ["Private pool villa", "Ubud swing", "Nusa Penida day tour", "Candlelight dinner"],
    inclusions: ["Flights optional", "4 star hotel", "Breakfast", "Transfers", "Sightseeing"],
    exclusions: ["Visa fee", "Personal expenses", "Travel insurance"],
    itinerary: ["Arrival and leisure", "Ubud culture trail", "Kintamani volcano", "Nusa Penida", "Spa and beach day", "Water sports", "Departure"],
    review: "A seamless honeymoon experience with beautiful stays and quick support."
  },
  {
    title: "Dubai Signature",
    destination: "Dubai",
    price: 55999,
    discount: "12% off",
    duration: "5D/4N",
    image: image("photo-1512453979798-5ea266f8880c"),
    gallery: [image("photo-1512453979798-5ea266f8880c", 500), image("photo-1582672060674-bc2bd808a8b5", 500), image("photo-1526495124232-a04e1849168c", 500)],
    highlights: ["Burj Khalifa", "Desert safari", "Dhow cruise", "Miracle Garden"],
    inclusions: ["Hotel", "Breakfast", "Transfers", "Visa assistance"],
    exclusions: ["Tourism tax", "Meals not listed", "Shopping expenses"],
    itinerary: ["Arrival", "City tour", "Desert safari", "Theme parks", "Departure"],
    review: "Professional coordination, great hotel location, and clean itinerary."
  },
  {
    title: "Kashmir Royal Trail",
    destination: "Kashmir",
    price: 34999,
    discount: "15% off",
    duration: "6D/5N",
    image: image("photo-1595815771614-ade9d652a65d"),
    gallery: [image("photo-1595815771614-ade9d652a65d", 500), image("photo-1589793907316-f94025b46850", 500), image("photo-1566837497312-7be4b96f4d08", 500)],
    highlights: ["Houseboat stay", "Gulmarg gondola", "Pahalgam valley", "Shikara ride"],
    inclusions: ["Hotels", "Breakfast and dinner", "Private cab", "Local guide"],
    exclusions: ["Gondola tickets", "Lunch", "Adventure activities"],
    itinerary: ["Srinagar arrival", "Gulmarg", "Pahalgam", "Sonmarg", "Houseboat", "Departure"],
    review: "The family loved every day, especially the houseboat and private cab."
  }
];

const hotels = [
  ["Ocean Pearl Resort", "Maldives", 18200, "Infinity pool, spa, reef access", "4.9", image("photo-1573843981267-be1999ff37cd")],
  ["Skyline Grand", "Dubai", 12600, "City view, rooftop dining, gym", "4.7", image("photo-1566073771259-6a8506099945")],
  ["Valley Crown", "Kashmir", 7200, "Heated rooms, mountain view, local cuisine", "4.8", image("photo-1500534314209-a25ddb2bd429")],
  ["Lotus Bay Retreat", "Kerala", 6400, "Backwater deck, Ayurveda, houseboat pickup", "4.6", image("photo-1602002418082-a4443e081dd1")]
];

const visas = [
  ["Dubai", "Passport, photo, PAN, bank proof", "INR 7,499", "3-5 working days"],
  ["Singapore", "Passport, photo, form 14A, employment proof", "INR 4,999", "5-7 working days"],
  ["Schengen", "Passport, bank statement, insurance, itinerary", "INR 12,999", "15-25 working days"],
  ["Japan", "Passport, photo, ITR, cover letter", "INR 6,999", "7-10 working days"]
];

const reviews = [
  ["Aarav Mehta", "Verified honeymoon traveler", "TravelX handled Bali perfectly. The villa, transfers, and day tours felt premium.", image("photo-1500648767791-00dcc994a43e", 200)],
  ["Nisha Rao", "Verified family traveler", "Our Kashmir trip was smooth, safe, and thoughtfully paced for parents and kids.", image("photo-1494790108377-be9c29b29330", 200)],
  ["Kabir Shah", "Verified corporate traveler", "Fast flight changes, clean invoices, and excellent hotel choices for our offsite.", image("photo-1506794778202-cad84cf45f1d", 200)]
];

const blogs = [
  ["Visa Updates", "2026 checklist for Schengen tourist visa applications", image("photo-1436491865332-7a61a109cc05")],
  ["Travel Tips", "How to pack light for a 10 day international trip", image("photo-1553531384-cc64ac80f931")],
  ["Budget Travel", "Luxury experiences that still fit a smart budget", image("photo-1488646953014-85cb44e25828")]
];

const gallery = [
  ["Maldives Reels", image("photo-1514282401047-d79a71a590e8"), "wide"],
  ["Japan Streets", image("photo-1493976040374-85c8e12f0c0e"), ""],
  ["Dubai Nights", image("photo-1512453979798-5ea266f8880c"), "tall"],
  ["Kerala Calm", image("photo-1602216056096-3b40cc0c9944"), ""],
  ["Goa Sunset", image("photo-1512343879784-a960bf40e7f2"), ""],
  ["Swiss Rail", image("photo-1491557345352-5929e343eb89"), "wide"]
];

const qs = (selector, parent = document) => parent.querySelector(selector);
const qsa = (selector, parent = document) => [...parent.querySelectorAll(selector)];

function toast(message) {
  const el = qs("#siteToast");
  if (!el || !window.bootstrap) return;
  qs(".toast-body", el).textContent = message;
  bootstrap.Toast.getOrCreateInstance(el).show();
}

function renderDestinations() {
  const grid = qs("#destinationGrid");
  if (!grid) return;
  // Destination cards are generated from one data source to keep content updates simple.
  grid.innerHTML = destinations.map(([name, location, price, rating, duration, img]) => `
    <article class="card-lite reveal">
      <div class="image-wrap">
        <img loading="lazy" src="${img}" alt="${name} travel package">
        <span class="badge-float">${duration}</span>
      </div>
      <div class="card-body-custom">
        <div class="meta-row"><span><i class="fa-solid fa-location-dot"></i> ${location}</span><span class="stars"><i class="fa-solid fa-star"></i> ${rating}</span></div>
        <h3 class="h5 mt-2">${name}</h3>
        <div class="meta-row"><strong class="price">From ${INR.format(price)}</strong><button class="btn btn-sm btn-primary-brand book-destination" data-name="${name}">Book Now</button></div>
      </div>
    </article>
  `).join("");
}

function renderPackages() {
  const grid = qs("#packageGrid");
  if (!grid) return;
  grid.innerHTML = packages.map((pkg, index) => `
    <div class="col-lg-4 col-md-6 reveal">
      <article class="package-card h-100">
        <div class="image-wrap">
          <img loading="lazy" src="${pkg.image}" alt="${pkg.title}">
          <span class="badge-float">${pkg.discount}</span>
        </div>
        <div class="card-body-custom">
          <div class="meta-row"><span>${pkg.duration}</span><span class="stars"><i class="fa-solid fa-star"></i> 4.9</span></div>
          <h3 class="h5 mt-2">${pkg.title}</h3>
          <p>${pkg.highlights.slice(0, 3).join(" | ")}</p>
          <strong class="price">${INR.format(pkg.price)}</strong>
          <div class="package-actions">
            <button class="btn btn-primary-brand btn-sm view-package" data-index="${index}"><i class="fa-solid fa-eye"></i></button>
            <button class="btn btn-outline-primary btn-sm wishlist" data-title="${pkg.title}"><i class="fa-solid fa-heart"></i></button>
            <button class="btn btn-outline-primary btn-sm compare" data-title="${pkg.title}"><i class="fa-solid fa-code-compare"></i></button>
            <button class="btn btn-accent btn-sm book-package" data-destination="${pkg.destination}"><i class="fa-solid fa-calendar-check"></i></button>
          </div>
        </div>
      </article>
    </div>
  `).join("");
}

function renderHotels() {
  const grid = qs("#hotelGrid");
  if (!grid) return;
  grid.innerHTML = hotels.map(([name, place, price, amenities, rating, img]) => `
    <div class="col-lg-3 col-md-6 reveal">
      <article class="hotel-card h-100">
        <div class="image-wrap"><img loading="lazy" src="${img}" alt="${name} hotel"><span class="badge-float"><i class="fa-solid fa-star"></i> ${rating}</span></div>
        <div class="card-body-custom">
          <h3 class="h5">${name}</h3>
          <p><i class="fa-solid fa-map-location-dot"></i> ${place}</p>
          <p>${amenities}</p>
          <div class="meta-row"><strong class="price">${INR.format(price)}</strong><button class="btn btn-sm btn-primary-brand">Book Hotel</button></div>
        </div>
      </article>
    </div>
  `).join("");
}

function renderVisas() {
  const grid = qs("#visaGrid");
  if (!grid) return;
  grid.innerHTML = visas.map(([country, docs, fees, time]) => `
    <div class="col-lg-3 col-md-6 reveal">
      <div class="price-plan h-100">
        <h3>${country} Visa</h3>
        <p><strong class="fs-6">Documents:</strong> ${docs}</p>
        <p><strong class="fs-6">Visa Fees:</strong> ${fees}</p>
        <p><strong class="fs-6">Processing:</strong> ${time}</p>
        <button class="btn btn-primary-brand w-100">Apply Online</button>
      </div>
    </div>
  `).join("");
}

function renderReviews() {
  const grid = qs("#reviewGrid");
  if (!grid) return;
  grid.innerHTML = reviews.map(([name, tag, text, img]) => `
    <div class="col-lg-4 reveal">
      <article class="review-card">
        <div class="review-head">
          <img loading="lazy" src="${img}" alt="${name}">
          <div><h3 class="h6 mb-0">${name}</h3><span class="verified"><i class="fa-solid fa-circle-check"></i> ${tag}</span></div>
        </div>
        <div class="stars mb-2">${'<i class="fa-solid fa-star"></i>'.repeat(5)}</div>
        <p>${text}</p>
      </article>
    </div>
  `).join("");
}

function renderGallery() {
  const grid = qs("#galleryGrid");
  if (!grid) return;
  grid.innerHTML = gallery.map(([label, img, size]) => `
    <button class="gallery-item ${size} reveal" data-label="${label}" aria-label="Open ${label}">
      <img loading="lazy" src="${img}" alt="${label}">
    </button>
  `).join("");
}

function renderBlogs() {
  const grid = qs("#blogGrid");
  if (!grid) return;
  grid.innerHTML = blogs.map(([cat, title, img]) => `
    <div class="col-lg-4 reveal">
      <article class="blog-card h-100">
        <div class="image-wrap"><img loading="lazy" src="${img}" alt="${title}"></div>
        <div class="card-body-custom">
          <span class="eyebrow">${cat}</span>
          <h3 class="h5">${title}</h3>
          <p>Practical travel advice from TravelX planners, updated for modern travelers.</p>
          <a href="#" class="btn btn-outline-primary btn-sm">Read Guide</a>
        </div>
      </article>
    </div>
  `).join("");
}

function populateBookingOptions() {
  const select = qs("#bookingDestination");
  if (!select) return;
  select.innerHTML = destinations.map(([name]) => `<option>${name}</option>`).join("");
}

function openPackage(index) {
  const pkg = packages[index];
  const title = qs("#packageModalTitle");
  const body = qs("#packageModalBody");
  const modal = qs("#packageModal");
  if (!title || !body || !modal || !window.bootstrap) {
    window.location.href = "booking.html";
    return;
  }
  const bookingHref = location.pathname.includes("/pages/") ? "booking.html" : "pages/booking.html";
  title.textContent = pkg.title;
  body.innerHTML = `
    <div class="package-detail-grid">
      <div>
        <img class="rounded-3 mb-3" src="${pkg.image}" alt="${pkg.title}">
        <div class="detail-gallery">${pkg.gallery.map(src => `<img src="${src}" alt="${pkg.title} gallery">`).join("")}</div>
      </div>
      <div>
        <div class="meta-row mb-2"><strong class="price">${INR.format(pkg.price)}</strong><span>${pkg.discount} | ${pkg.duration}</span></div>
        <h3>Highlights</h3><ul>${pkg.highlights.map(item => `<li>${item}</li>`).join("")}</ul>
        <h3>Inclusions</h3><ul>${pkg.inclusions.map(item => `<li>${item}</li>`).join("")}</ul>
        <h3>Exclusions</h3><ul>${pkg.exclusions.map(item => `<li>${item}</li>`).join("")}</ul>
        <h3>Day-wise itinerary</h3><ol>${pkg.itinerary.map(item => `<li>${item}</li>`).join("")}</ol>
        <h3>Availability Calendar</h3>
        <div class="calendar-grid mb-3">${Array.from({ length: 28 }, (_, i) => `<span class="${[2,5,8,12,17,21,25].includes(i) ? "available" : ""}">${i + 1}</span>`).join("")}</div>
        <h3>Reviews</h3><p>${pkg.review}</p>
        <div class="d-flex flex-wrap gap-2">
          <a class="btn btn-accent" href="${bookingHref}" data-bs-dismiss="modal">Book Now</a>
          <button class="btn btn-outline-primary" onclick="window.print()"><i class="fa-solid fa-print"></i>Print Itinerary</button>
          <button class="btn btn-outline-primary" id="downloadPdfBtn"><i class="fa-solid fa-file-pdf"></i>Download PDF</button>
          <button class="btn btn-outline-primary" id="sharePkgBtn"><i class="fa-solid fa-share-nodes"></i>Share Package</button>
        </div>
      </div>
    </div>
  `;
  bootstrap.Modal.getOrCreateInstance(modal).show();
}

function updateBookingSummary() {
  if (!qs('[name="adults"]') || !qs("#couponCode") || !qs("#totalPrice")) return;
  // Demo pricing logic for instant feedback. A production checkout should verify totals server-side.
  const adults = Number(qs('[name="adults"]').value || 1);
  const children = Number(qs('[name="children"]').value || 0);
  const rooms = Number(qs('[name="rooms"]').value || 1);
  const coupon = qs("#couponCode").value.trim().toUpperCase();
  const base = 46000 * adults + 24000 * children;
  const room = 12000 * rooms;
  const tax = Math.round((base + room) * 0.08);
  const discount = coupon === "TRAVELX10" ? Math.round((base + room) * 0.1) : 0;
  const total = base + room + tax - discount;
  qs("#basePrice").textContent = INR.format(base);
  qs("#roomPrice").textContent = INR.format(room);
  qs("#taxPrice").textContent = INR.format(tax);
  qs("#discountPrice").textContent = `-${INR.format(discount)}`;
  qs("#totalPrice").textContent = INR.format(total);
}

function animateCounters() {
  qsa("[data-count]").forEach(counter => {
    const target = Number(counter.dataset.count);
    let current = 0;
    const step = Math.max(1, Math.floor(target / 90));
    const tick = () => {
      current = Math.min(target, current + step);
      counter.textContent = current.toLocaleString("en-IN") + (target >= 1000 ? "+" : "");
      if (current < target) requestAnimationFrame(tick);
    };
    tick();
  });
}

function setupReveal() {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  qsa(".reveal").forEach(el => observer.observe(el));
}

function setupEvents() {
  window.addEventListener("load", () => setTimeout(() => qs("#loader")?.classList.add("hidden"), 300));
  window.addEventListener("scroll", () => qs(".nav-glass")?.classList.toggle("scrolled", window.scrollY > 20));

  qs("#themeToggle")?.addEventListener("click", () => {
    document.body.classList.toggle("dark");
    qs("#themeToggle i").className = document.body.classList.contains("dark") ? "fa-solid fa-sun" : "fa-solid fa-moon";
  });

  qsa("form").forEach(form => {
    form.addEventListener("submit", event => {
      event.preventDefault();
      if (!form.checkValidity()) {
        form.reportValidity();
        return;
      }
      toast("Thanks. TravelX has captured your request.");
    });
  });

  qs("#quickSearch")?.addEventListener("submit", () => {
    const value = qs("#heroDestination").value || "selected destination";
    toast(`Searching packages for ${value}`);
    window.location.href = "pages/packages.html";
  });

  qsa(".quick-tags button").forEach(btn => btn.addEventListener("click", () => {
    qs("#heroDestination").value = btn.textContent;
    toast(`${btn.textContent} packages selected`);
  }));

  document.addEventListener("click", event => {
    const view = event.target.closest(".view-package");
    const wish = event.target.closest(".wishlist");
    const compare = event.target.closest(".compare");
    const bookPkg = event.target.closest(".book-package, .book-destination");
    const galleryItem = event.target.closest(".gallery-item");
    if (view) openPackage(Number(view.dataset.index));
    if (wish) toast(`${wish.dataset.title} added to wishlist`);
    if (compare) toast(`${compare.dataset.title} added to compare`);
    if (bookPkg) {
      const bookingDestination = qs("#bookingDestination");
      if (bookingDestination) {
        bookingDestination.value = bookPkg.dataset.destination || bookPkg.dataset.name;
        location.hash = "#booking";
      } else {
        window.location.href = "booking.html";
      }
      toast("Booking form updated");
    }
    if (galleryItem) toast(`Opening ${galleryItem.dataset.label || "gallery item"} lightbox`);
  });

  document.addEventListener("click", event => {
    if (event.target.closest("#downloadPdfBtn")) toast("PDF itinerary is ready for download in a connected backend.");
    if (event.target.closest("#sharePkgBtn")) {
      if (navigator.share) navigator.share({ title: qs("#packageModalTitle").textContent, url: location.href });
      else toast("Package link copied to clipboard.");
    }
  });

  qsa(".booking-count, #couponCode").forEach(input => input.addEventListener("input", updateBookingSummary));

  qsa(".segmented button").forEach(btn => btn.addEventListener("click", () => {
    qsa(".segmented button").forEach(item => item.classList.remove("active"));
    btn.classList.add("active");
  }));

  qs("#aiPlanBtn")?.addEventListener("click", () => {
    const prompt = qs("#aiPrompt").value || "your dream trip";
    qs("#aiPlanResult").textContent = `Draft plan: ${prompt}. Day 1 arrival, Day 2 highlights, Day 3 local culture, Day 4 adventure, final day leisure and return.`;
  });

  qs("#budgetBtn")?.addEventListener("click", () => {
    const people = Number(qs("#budgetPeople").value || 1);
    const days = Number(qs("#budgetDays").value || 1);
    qs("#budgetResult").textContent = `Estimated trip cost: ${INR.format(people * days * 8500)} excluding flights.`;
  });

  qs("#emiBtn")?.addEventListener("click", () => {
    const amount = Number(qs("#emiAmount").value || 0);
    const months = Number(qs("#emiMonths").value || 1);
    qs("#emiResult").textContent = `Approx EMI: ${INR.format(Math.ceil(amount / months))} per month.`;
  });

  qs("#weatherCity")?.addEventListener("change", event => {
    const map = { Bali: "29C, sunny intervals", Dubai: "38C, clear and dry", Kashmir: "18C, cool mountain breeze", Singapore: "31C, humid with showers" };
    qs("#weatherResult").textContent = `${event.target.value}: ${map[event.target.value]}.`;
  });

  qs("#currencyTo")?.addEventListener("change", convertCurrency);
  qs("#currencyAmount")?.addEventListener("input", convertCurrency);

  qs("#checklistBtn")?.addEventListener("click", () => {
    qs("#checklistResult").innerHTML = ["Passport and visas", "Insurance policy", "Currency and cards", "Chargers and adapters", "Medicines", "Printed vouchers"].map(item => `<li>${item}</li>`).join("");
  });

  qs("#backToTop")?.addEventListener("click", () => scrollTo({ top: 0, behavior: "smooth" }));
  qs("#chatBtn")?.addEventListener("click", () => toast("Live chat is online. A consultant will join shortly."));
}

function convertCurrency() {
  if (!qs("#currencyAmount") || !qs("#currencyTo") || !qs("#currencyResult")) return;
  const rates = { USD: 0.012, AED: 0.044, EUR: 0.011, JPY: 1.88 };
  const amount = Number(qs("#currencyAmount").value || 0);
  const code = qs("#currencyTo").value;
  qs("#currencyResult").textContent = `Approx ${code} ${(amount * rates[code]).toFixed(2)} based on sample rates.`;
}

function init() {
  renderDestinations();
  renderPackages();
  renderHotels();
  renderVisas();
  renderReviews();
  renderGallery();
  renderBlogs();
  populateBookingOptions();
  setupEvents();
  setupReveal();
  updateBookingSummary();
  convertCurrency();
  animateCounters();
}

init();
