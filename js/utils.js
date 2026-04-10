
const Utils = {
  formatCurrency(amount) {
    return '₹' + amount.toLocaleString('en-IN');
  },

  formatDate(dateStr) {
    const d = new Date(dateStr + 'T00:00:00');
    const options = { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' };
    return d.toLocaleDateString('en-IN', options);
  },

  formatDateShort(dateStr) {
    const d = new Date(dateStr + 'T00:00:00');
    return d.toLocaleDateString('en-IN', { day: 'numeric', month: 'short' });
  },

  formatTime(timeStr) {
    const [h, m] = timeStr.split(':');
    const hr = parseInt(h);
    const ampm = hr >= 12 ? 'PM' : 'AM';
    const hr12 = hr % 12 || 12;
    return `${hr12}:${m} ${ampm}`;
  },

  calculateCostSplit(ride, numPassengers) {
    const totalPassengers = numPassengers || 1;
    const fuelPerPerson = Math.round(ride.fuelCost / (totalPassengers + 1));
    const tollPerPerson = Math.round(ride.tollCost / (totalPassengers + 1));
    const platformFee = Math.round(ride.pricePerSeat * 0.05);
    const totalPerSeat = ride.pricePerSeat;
    const soloTripCost = ride.fuelCost + ride.tollCost;
    const savings = soloTripCost - totalPerSeat;
    const savingsPercent = Math.round((savings / soloTripCost) * 100);

    return {
      fuelPerPerson,
      tollPerPerson,
      platformFee,
      basePrice: ride.pricePerSeat - platformFee,
      totalPerSeat,
      soloTripCost,
      savings: Math.max(0, savings),
      savingsPercent: Math.max(0, savingsPercent)
    };
  },

  renderStars(rating) {
    const full = Math.floor(rating);
    const half = rating % 1 >= 0.5 ? 1 : 0;
    const empty = 5 - full - half;
    let html = '';
    for (let i = 0; i < full; i++) html += '★';
    for (let i = 0; i < half; i++) html += '★';
    for (let i = 0; i < empty; i++) html += '☆';
    return html;
  },

  getInitials(name) {
    return name.split(' ').map(w => w[0]).join('').toUpperCase().slice(0, 2);
  },

  filterRides(rides, filters) {
    let result = [...rides];
    if (filters.maxPrice) {
      result = result.filter(r => r.pricePerSeat <= filters.maxPrice);
    }
    if (filters.minRating) {
      result = result.filter(r => {
        const driver = DataStore.getUser(r.driverId);
        return driver && driver.rating >= filters.minRating;
      });
    }
    if (filters.timeSlot) {
      const hour = parseInt(filters.timeSlot);
      result = result.filter(r => {
        const depHour = parseInt(r.departureTime.split(':')[0]);
        if (filters.timeSlot === 'morning') return depHour >= 5 && depHour < 12;
        if (filters.timeSlot === 'afternoon') return depHour >= 12 && depHour < 17;
        if (filters.timeSlot === 'evening') return depHour >= 17 && depHour < 21;
        if (filters.timeSlot === 'night') return depHour >= 21 || depHour < 5;
        return true;
      });
    }
    if (filters.preferences) {
      if (filters.preferences.includes('pets')) {
        result = result.filter(r => r.preferences.pets);
      }
      if (filters.preferences.includes('music')) {
        result = result.filter(r => r.preferences.music);
      }
    }
    return result;
  },

  sortRides(rides, sortBy) {
    const sorted = [...rides];
    switch (sortBy) {
      case 'price-low': return sorted.sort((a, b) => a.pricePerSeat - b.pricePerSeat);
      case 'price-high': return sorted.sort((a, b) => b.pricePerSeat - a.pricePerSeat);
      case 'departure': return sorted.sort((a, b) => a.departureTime.localeCompare(b.departureTime));
      case 'rating':
        return sorted.sort((a, b) => {
          const dA = DataStore.getUser(a.driverId);
          const dB = DataStore.getUser(b.driverId);
          return (dB ? dB.rating : 0) - (dA ? dA.rating : 0);
        });
      default: return sorted;
    }
  },

  showToast(message, type = 'info') {
    const container = document.getElementById('toast-container');
    if (!container) return;
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    const icons = { success: '✓', error: '✕', info: 'ℹ' };
    toast.innerHTML = `<span>${icons[type] || 'ℹ'}</span><span>${message}</span>`;
    container.appendChild(toast);
    setTimeout(() => toast.remove(), 3000);
  },

  debounce(fn, delay) {
    let timer;
    return (...args) => {
      clearTimeout(timer);
      timer = setTimeout(() => fn(...args), delay);
    };
  },

  animateCounter(element, target, duration = 1500) {
    let start = 0;
    const increment = target / (duration / 16);
    const timer = setInterval(() => {
      start += increment;
      if (start >= target) {
        element.textContent = target.toLocaleString('en-IN');
        clearInterval(timer);
      } else {
        element.textContent = Math.floor(start).toLocaleString('en-IN');
      }
    }, 16);
  },

  generateId(prefix = '') {
    return prefix + Date.now() + Math.random().toString(36).slice(2, 8);
  },

  isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  },

  getRelativeDate(dateStr) {
    const d = new Date(dateStr + 'T00:00:00');
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const diff = Math.floor((d - today) / (1000 * 60 * 60 * 24));
    if (diff === 0) return 'Today';
    if (diff === 1) return 'Tomorrow';
    if (diff < 7) return `In ${diff} days`;
    return Utils.formatDateShort(dateStr);
  },

  getCitySuggestions(query) {
    if (!query || query.length < 2) return [];
    const q = query.toLowerCase();
    return DataStore.getCities().filter(c => c.toLowerCase().includes(q));
  }
};
