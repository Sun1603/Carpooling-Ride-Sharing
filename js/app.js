const App = {
  currentPage: '/',
  searchFilters: {},
  selectedSeats: 1,
  publishPrefs: { smoking: false, music: true, pets: false },

  init() {
    DataStore.init();
    TemplateEngine.init();
    window.addEventListener('hashchange', () => App.route());
    window.addEventListener('scroll', () => {
      const nav = document.getElementById('navbar');
      if (nav) nav.classList.toggle('scrolled', window.scrollY > 50);
    });
    App.route();
  },

  navigate(path) {
    window.location.hash = path;
  },

  route() {
    const hash = window.location.hash.slice(1) || '/';
    const app = document.getElementById('app');
    let page = '';

    if (hash === '/') page = App.renderHome();
    else if (hash === '/search') page = App.renderSearch();
    else if (hash.startsWith('/search?')) page = App.renderSearch(hash);
    else if (hash.startsWith('/ride/')) page = App.renderRideDetail(hash.split('/ride/')[1]);
    else if (hash === '/publish') page = App.renderPublish();
    else if (hash === '/dashboard') page = App.renderDashboard();
    else if (hash.startsWith('/profile/')) page = App.renderProfile(hash.split('/profile/')[1]);
    else page = App.renderHome();

    app.innerHTML = Components.navbar() + page + Components.footer() + Components.authModal();
    window.scrollTo(0, 0);
    App.setupAutocomplete();
    App.updateActiveNav(hash);
  },

  updateActiveNav(hash) {
    document.querySelectorAll('.nav-link').forEach(link => {
      const href = link.getAttribute('href');
      if (href) link.classList.toggle('active', href === '#' + hash || (hash === '/' && href === '#/'));
    });
  },

  setupAutocomplete() {
    ['from', 'to'].forEach(field => {
      const input = document.getElementById(`search-${field}`);
      const list = document.getElementById(`autocomplete-${field}`);
      if (!input || !list) return;
      input.addEventListener('input', Utils.debounce(() => {
        const suggestions = Utils.getCitySuggestions(input.value);
        if (suggestions.length > 0 && input.value.length >= 2) {
          list.innerHTML = suggestions.map(c => `<div class="autocomplete-item" onclick="document.getElementById('search-${field}').value='${c}';document.getElementById('autocomplete-${field}').innerHTML='';">${c}</div>`).join('');
          list.style.display = 'block';
        } else {
          list.innerHTML = '';
          list.style.display = 'none';
        }
      }, 200));
      input.addEventListener('blur', () => setTimeout(() => { list.style.display = 'none'; }, 200));
    });
  },
  renderHome() {
    const rawRides = DataStore.getRides().filter(r => r.status === 'active' && r.availableSeats > 0).slice(0, 6);
    const rides = rawRides.map(r => ({
      ride: r,
      driver: DataStore.getUser(r.driverId)
    })).filter(item => item.driver);

    const today = new Date().toISOString().split('T')[0];
    return TemplateEngine.render('pages/home.njk', {
      rides,
      from: '', to: '', date: '', today
    });
  },

  handleSearch() {
    const from = document.getElementById('search-from')?.value || '';
    const to = document.getElementById('search-to')?.value || '';
    const date = document.getElementById('search-date')?.value || '';
    App.navigate(`/search?from=${encodeURIComponent(from)}&to=${encodeURIComponent(to)}&date=${date}`);
  },

  renderSearch(hashUrl) {
    let from = '', to = '', date = '';
    if (hashUrl) {
      const params = new URLSearchParams(hashUrl.split('?')[1]);
      from = params.get('from') || '';
      to = params.get('to') || '';
      date = params.get('date') || '';
    }
    let rawRides = DataStore.searchRides(from, to, date);
    rawRides = Utils.filterRides(rawRides, App.searchFilters);

    const rides = rawRides.map(r => ({
      ride: r,
      driver: DataStore.getUser(r.driverId)
    })).filter(item => item.driver);

    const today = new Date().toISOString().split('T')[0];
    const routeLabel = from || to ? `for ${from}${to ? ' → ' + to : ''}` : '';

    return TemplateEngine.render('pages/search.njk', {
      from, to, date, today,
      rides,
      rideCount: rides.length,
      routeLabel,
      filters: App.searchFilters
    });
  },

  updateFilter(key, value) {
    if (key === 'maxPrice') {
      App.searchFilters.maxPrice = parseInt(value);
      const el = document.getElementById('filter-price-val');
      if (el) el.textContent = Utils.formatCurrency(value);
    } else if (key === 'timeSlot') {
      App.searchFilters.timeSlot = App.searchFilters.timeSlot === value ? null : value;
    }
    App.route();
  },

  togglePrefFilter(pref) {
    if (!App.searchFilters.preferences) App.searchFilters.preferences = [];
    const idx = App.searchFilters.preferences.indexOf(pref);
    if (idx >= 0) App.searchFilters.preferences.splice(idx, 1);
    else App.searchFilters.preferences.push(pref);
    App.route();
  },

  clearFilters() {
    App.searchFilters = {};
    App.route();
  },

  sortResults(sortBy) {
    const hash = window.location.hash.slice(1);
    let from = '', to = '', date = '';
    if (hash.includes('?')) {
      const params = new URLSearchParams(hash.split('?')[1]);
      from = params.get('from') || '';
      to = params.get('to') || '';
      date = params.get('date') || '';
    }
    let rides = DataStore.searchRides(from, to, date);
    rides = Utils.filterRides(rides, App.searchFilters);
    rides = Utils.sortRides(rides, sortBy);
    const grid = document.querySelector('.rides-grid');
    if (grid) grid.innerHTML = rides.map(r => Components.rideCard(r)).join('');
  },

  renderRideDetail(rideId) {
    const ride = DataStore.getRide(rideId);
    if (!ride) return '<div class="page container" style="text-align:center;padding:100px 0;"><h2>Ride not found</h2></div>';
    const driver = DataStore.getUser(ride.driverId);
    if (!driver) return '';

    const rawReviews = DataStore.getUserReviews(driver.id);
    const reviews = rawReviews.slice(0, 3).map(rv => {
      const reviewer = DataStore.getUser(rv.reviewerId);
      return { ...rv, reviewerName: reviewer ? reviewer.name : 'User' };
    });

    const bookings = DataStore.getBookingsForRide(ride.id);
    const passengers = bookings.map(b => {
      const p = DataStore.getUser(b.passengerId);
      return p ? { name: p.name, seats: b.seats } : null;
    }).filter(Boolean);

    const totalBooked = bookings.reduce((a, b) => a + b.seats, 0);
    App.selectedSeats = 1;

    const cost = Utils.calculateCostSplit(ride, ride.totalSeats - ride.availableSeats + 1);
    cost.splitCount = ride.totalSeats - ride.availableSeats + 1 + 1;

    return TemplateEngine.render('pages/ride-detail.njk', {
      ride, driver, reviews, passengers, totalBooked,
      cost, seats: 1
    });
  },

  updateSeats(delta) {
    const ride = DataStore.getRide(window.location.hash.split('/ride/')[1]);
    if (!ride) return;
    App.selectedSeats = Math.max(1, Math.min(ride.availableSeats, App.selectedSeats + delta));
    const countEl = document.getElementById('seat-count');
    const btnEl = document.getElementById('book-btn');
    if (countEl) countEl.textContent = App.selectedSeats;
    if (btnEl) btnEl.textContent = `Book Now — ${Utils.formatCurrency(ride.pricePerSeat * App.selectedSeats)}`;

    // Re-render sidebar with updated cost breakdown
    const sidebar = document.querySelector('.booking-sidebar');
    if (sidebar) {
      const cost = Utils.calculateCostSplit(ride, ride.totalSeats - ride.availableSeats + App.selectedSeats);
      cost.splitCount = ride.totalSeats - ride.availableSeats + App.selectedSeats + 1;

      const costHtml = TemplateEngine.render('components/cost-breakdown.njk', { cost, ride, seats: App.selectedSeats });
      sidebar.innerHTML = costHtml + `
        <div class="booking-card">
          <h3>🎫 Book Your Seat</h3>
          <label style="font-size:0.85rem;color:var(--text-secondary);margin-bottom:8px;display:block;">Number of seats</label>
          <div class="seats-selector">
            <button onclick="App.updateSeats(-1)">−</button>
            <span class="count" id="seat-count">${App.selectedSeats}</span>
            <button onclick="App.updateSeats(1)">+</button>
            <span style="font-size:0.82rem;color:var(--text-muted);">(${ride.availableSeats} available)</span>
          </div>
          <button class="btn btn-primary btn-lg" onclick="App.bookRide('${ride.id}')" id="book-btn">Book Now — ${Utils.formatCurrency(ride.pricePerSeat * App.selectedSeats)}</button>
        </div>`;
    }
  },

  bookRide(rideId) {
    const user = DataStore.getCurrentUser();
    if (!user) { App.showAuthModal(); return; }
    const ride = DataStore.getRide(rideId);
    if (!ride) return;
    if (ride.driverId === user.id) { Utils.showToast('You cannot book your own ride', 'error'); return; }
    const booking = DataStore.createBooking(rideId, user.id, App.selectedSeats);
    if (booking) {
      Utils.showToast(`Booked ${App.selectedSeats} seat(s) successfully!`, 'success');
      App.route();
    } else {
      Utils.showToast('Not enough seats available', 'error');
    }
  },

  renderPublish() {
    const user = DataStore.getCurrentUser();
    const cities = DataStore.getCities();
    const today = new Date().toISOString().split('T')[0];
    return TemplateEngine.render('pages/publish.njk', {
      loggedIn: !!user,
      cities,
      today
    });
  },

  nextStep(current) {
    if (current === 1) {
      if (!document.getElementById('pub-from').value || !document.getElementById('pub-to').value ||
        !document.getElementById('pub-date').value || !document.getElementById('pub-time').value) {
        Utils.showToast('Please fill all required fields', 'error'); return;
      }
    }
    if (current === 2) {
      if (!document.getElementById('pub-vehicle').value) { Utils.showToast('Please enter vehicle details', 'error'); return; }
    }
    if (current === 3) {
      if (!document.getElementById('pub-price').value) { Utils.showToast('Please set a price', 'error'); return; }
    }
    document.getElementById(`step-${current}`).classList.remove('active');
    document.getElementById(`step-${current + 1}`).classList.add('active');
    document.getElementById(`sdot-${current}`).classList.remove('active');
    document.getElementById(`sdot-${current}`).classList.add('done');
    document.getElementById(`sline-${current}`).classList.add('done');
    document.getElementById(`sdot-${current + 1}`).classList.add('active');
  },

  prevStep(current) {
    document.getElementById(`step-${current}`).classList.remove('active');
    document.getElementById(`step-${current - 1}`).classList.add('active');
    document.getElementById(`sdot-${current}`).classList.remove('active');
    document.getElementById(`sdot-${current - 1}`).classList.remove('done');
    document.getElementById(`sdot-${current - 1}`).classList.add('active');
    document.getElementById(`sline-${current - 1}`).classList.remove('done');
  },

  togglePref(key, value) {
    App.publishPrefs[key] = value;
    if (key === 'smoking') {
      document.getElementById('pref-smoking')?.classList.toggle('active', value);
      document.getElementById('pref-nosmoking')?.classList.toggle('active', !value);
    } else if (key === 'music') {
      document.getElementById('pref-music')?.classList.toggle('active', value);
      document.getElementById('pref-nomusic')?.classList.toggle('active', !value);
    } else if (key === 'pets') {
      document.getElementById('pref-pets')?.classList.toggle('active', value);
      document.getElementById('pref-nopets')?.classList.toggle('active', !value);
    }
  },

  publishRide() {
    const user = DataStore.getCurrentUser();
    if (!user) return;
    const from = document.getElementById('pub-from').value;
    const to = document.getElementById('pub-to').value;
    const date = document.getElementById('pub-date').value;
    const time = document.getElementById('pub-time').value;
    const stops = document.getElementById('pub-stops').value.split(',').map(s => s.trim()).filter(Boolean);
    const vehicle = document.getElementById('pub-vehicle').value;
    const seats = parseInt(document.getElementById('pub-seats').value);
    const price = parseInt(document.getElementById('pub-price').value);
    const toll = parseInt(document.getElementById('pub-toll').value) || 0;
    const fuel = parseInt(document.getElementById('pub-fuel').value) || 0;
    const distance = parseInt(document.getElementById('pub-distance').value) || 0;
    const luggage = document.getElementById('pub-luggage').value;

    const [h, m] = time.split(':').map(Number);
    const totalMinutes = h * 60 + m + Math.round(distance / 60 * 60);
    const arrH = Math.floor(totalMinutes / 60) % 24;
    const arrM = totalMinutes % 60;
    const arrivalTime = `${String(arrH).padStart(2, '0')}:${String(arrM).padStart(2, '0')}`;

    const ride = {
      id: Utils.generateId('r'),
      driverId: user.id, from, to, date,
      departureTime: time, arrivalTime,
      totalSeats: seats, availableSeats: seats,
      pricePerSeat: price, tollCost: toll, fuelCost: fuel,
      distance, duration: `${Math.floor(distance / 60)}h ${Math.round((distance / 60 % 1) * 60)}m`,
      vehicle, preferences: { ...App.publishPrefs, luggage },
      stops, status: 'active'
    };
    DataStore.saveRide(ride);
    Utils.showToast('Ride published successfully!', 'success');
    App.navigate('/dashboard');
  },

  renderDashboard() {
    const user = DataStore.getCurrentUser();
    if (!user) return '<div class="page container" style="text-align:center;padding:100px 0;"><h2>Please log in</h2><button class="btn btn-primary" style="margin-top:16px;" onclick="App.showAuthModal()">Log In</button></div>';

    const myRides = DataStore.getDriverRides(user.id);
    const myBookings = DataStore.getUserBookings(user.id);
    const totalEarnings = myRides.reduce((sum, r) => {
      const bks = DataStore.getBookingsForRide(r.id);
      return sum + bks.reduce((s, b) => s + b.totalCost, 0);
    }, 0);
    const totalSpent = myBookings.reduce((s, b) => s + b.totalCost, 0);

    // Prepare booking items with ride data
    const bookingItems = myBookings.map(b => {
      const ride = DataStore.getRide(b.rideId);
      if (!ride) return null;
      return { rideId: b.rideId, from: ride.from, to: ride.to, date: ride.date, seats: b.seats, status: b.status, totalCost: b.totalCost };
    }).filter(Boolean);

    return TemplateEngine.render('pages/dashboard.njk', {
      user, myRides, myBookings, totalEarnings, totalSpent, bookingItems
    });
  },

  switchDashTab(tab) {
    document.querySelectorAll('.dashboard-tab').forEach(t => t.classList.remove('active'));
    event.target.classList.add('active');
    document.getElementById('dash-published').style.display = tab === 'published' ? 'block' : 'none';
    document.getElementById('dash-booked').style.display = tab === 'booked' ? 'block' : 'none';
  },

  renderProfile(userId) {
    const user = DataStore.getUser(userId);
    if (!user) return '<div class="page container" style="text-align:center;padding:100px 0;"><h2>User not found</h2></div>';

    const rawReviews = DataStore.getUserReviews(userId);
    const reviews = rawReviews.map(rv => {
      const reviewer = DataStore.getUser(rv.reviewerId);
      return { ...rv, reviewerName: reviewer ? reviewer.name : 'User' };
    });

    const activeRides = DataStore.getDriverRides(userId).filter(r => r.status === 'active');
    const rides = activeRides.map(r => ({
      ride: r,
      driver: DataStore.getUser(r.driverId)
    })).filter(item => item.driver);

    return TemplateEngine.render('pages/profile.njk', { user, reviews, rides });
  },

  showAuthModal() {
    const modal = document.getElementById('auth-modal');
    if (modal) modal.classList.add('active');
  },

  closeModal(id) {
    const modal = document.getElementById(id);
    if (modal) modal.classList.remove('active');
  },

  switchAuthTab(tab) {
    document.querySelectorAll('.auth-tab').forEach(t => t.classList.remove('active'));
    if (tab === 'login') {
      document.querySelectorAll('.auth-tab')[0].classList.add('active');
      document.getElementById('auth-login').style.display = 'block';
      document.getElementById('auth-signup').style.display = 'none';
    } else {
      document.querySelectorAll('.auth-tab')[1].classList.add('active');
      document.getElementById('auth-login').style.display = 'none';
      document.getElementById('auth-signup').style.display = 'block';
    }
  },

  handleLogin() {
    const email = document.getElementById('login-email').value;
    const password = document.getElementById('login-password').value;
    if (!email || !password) { Utils.showToast('Please fill all fields', 'error'); return; }
    const user = DataStore.login(email, password);
    if (user) {
      Utils.showToast(`Welcome back, ${user.name}!`, 'success');
      App.closeModal('auth-modal');
      App.route();
    } else {
      Utils.showToast('Invalid email or password', 'error');
    }
  },

  handleSignup() {
    const name = document.getElementById('signup-name').value;
    const email = document.getElementById('signup-email').value;
    const phone = document.getElementById('signup-phone').value;
    const password = document.getElementById('signup-password').value;
    if (!name || !email || !phone || !password) { Utils.showToast('Please fill all fields', 'error'); return; }
    if (!Utils.isValidEmail(email)) { Utils.showToast('Invalid email format', 'error'); return; }
    const existing = DataStore.getUsers().find(u => u.email === email);
    if (existing) { Utils.showToast('Email already registered', 'error'); return; }
    const user = DataStore.createUser({ name, email, phone, password });
    DataStore.setCurrentUser(user.id);
    Utils.showToast(`Welcome, ${user.name}!`, 'success');
    App.closeModal('auth-modal');
    App.route();
  },

  handleLogout() {
    DataStore.logout();
    Utils.showToast('Logged out successfully', 'info');
    App.navigate('/');
  },

  toggleMobileMenu() {
    document.getElementById('nav-links')?.classList.toggle('open');
  }
};
document.addEventListener('DOMContentLoaded', () => App.init());
