/**
 * TemplateEngine — Nunjucks-based template rendering for RideShare
 * Initializes Nunjucks with WebLoader, registers custom filters,
 * and provides a simple render() API for components and pages.
 */
const TemplateEngine = {
  env: null,
  cache: {},

  init() {
    // Configure Nunjucks with WebLoader for fetching .njk files
    this.env = new nunjucks.Environment(
      new nunjucks.WebLoader('/templates', { async: false, useCache: true }),
      { autoescape: true, trimBlocks: true, lstripBlocks: true }
    );

    // Register custom filters
    this.env.addFilter('currency', (amount) => {
      return '₹' + Number(amount).toLocaleString('en-IN');
    });

    this.env.addFilter('formatDate', (dateStr) => {
      const d = new Date(dateStr + 'T00:00:00');
      return d.toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' });
    });

    this.env.addFilter('formatDateShort', (dateStr) => {
      const d = new Date(dateStr + 'T00:00:00');
      return d.toLocaleDateString('en-IN', { day: 'numeric', month: 'short' });
    });

    this.env.addFilter('formatTime', (timeStr) => {
      const [h, m] = timeStr.split(':');
      const hr = parseInt(h);
      const ampm = hr >= 12 ? 'PM' : 'AM';
      const hr12 = hr % 12 || 12;
      return `${hr12}:${m} ${ampm}`;
    });

    this.env.addFilter('initials', (name) => {
      return name.split(' ').map(w => w[0]).join('').toUpperCase().slice(0, 2);
    });

    this.env.addFilter('stars', (rating) => {
      return Utils.renderStars(rating);
    });

    this.env.addFilter('relativeDate', (dateStr) => {
      return Utils.getRelativeDate(dateStr);
    });

    this.env.addFilter('memberYears', (dateStr) => {
      return new Date().getFullYear() - new Date(dateStr).getFullYear();
    });
  },

  /**
   * Render a Nunjucks template with the given context.
   * @param {string} templatePath — path relative to /templates/, e.g. 'components/navbar.njk'
   * @param {Object} ctx — template context variables
   * @returns {string} rendered HTML
   */
  render(templatePath, ctx = {}) {
    try {
      return this.env.render(templatePath, ctx);
    } catch (err) {
      console.error(`[TemplateEngine] Error rendering "${templatePath}":`, err);
      return `<!-- Template error: ${templatePath} -->`;
    }
  }
};
