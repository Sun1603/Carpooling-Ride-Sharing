/**
 * Components — Thin wrappers around Nunjucks templates.
 * Each method prepares context data and delegates rendering to TemplateEngine.
 */
const Components = {

  rideCard(ride) {
    const driver = DataStore.getUser(ride.driverId);
    if (!driver) return '';
    return TemplateEngine.render('components/ride-card.njk', { ride, driver });
  },

  searchBar(from = '', to = '', date = '') {
    const today = new Date().toISOString().split('T')[0];
    return TemplateEngine.render('components/search-bar.njk', { from, to, date, today });
  },

  filterPanel(filters = {}) {
    return TemplateEngine.render('components/filter-panel.njk', { filters });
  },

  costBreakdown(ride, seats = 1) {
    const cost = Utils.calculateCostSplit(ride, ride.totalSeats - ride.availableSeats + seats);
    cost.splitCount = ride.totalSeats - ride.availableSeats + seats + 1;
    return TemplateEngine.render('components/cost-breakdown.njk', { cost, ride, seats });
  },

  bookingSidebar(ride) {
    const cost = Utils.calculateCostSplit(ride, ride.totalSeats - ride.availableSeats + 1);
    cost.splitCount = ride.totalSeats - ride.availableSeats + 1 + 1;
    return TemplateEngine.render('components/booking-sidebar.njk', { ride, cost, seats: 1 });
  },

  authModal() {
    return TemplateEngine.render('components/auth-modal.njk', {});
  },

  navbar() {
    const user = DataStore.getCurrentUser();
    return TemplateEngine.render('components/navbar.njk', { user });
  },

  footer() {
    return TemplateEngine.render('components/footer.njk', {});
  },

  publishForm() {
    const cities = DataStore.getCities();
    const today = new Date().toISOString().split('T')[0];
    return TemplateEngine.render('components/publish-form.njk', { cities, today });
  }
};
