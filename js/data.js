const STORAGE_KEYS = {
  USERS: 'rideShareUsers',
  RIDES: 'rideShareRides',
  BOOKINGS: 'rideShareBookings',
  CURRENT_USER: 'rideShareCurrentUser',
  REVIEWS: 'rideShareReviews'
};

const SAMPLE_USERS = [
  { id: 'u1', name: 'Rahul Sharma', email: 'rahul@email.com', phone: '9876543210', password: 'pass123', avatar: null, rating: 4.8, totalRides: 156, totalReviews: 89, memberSince: '2023-03-15', verified: true, vehicle: { make: 'Maruti', model: 'Swift Dzire', color: 'White', plate: 'DL01AB1234', year: 2022 }, preferences: { smoking: false, music: true, pets: false, chat: 'moderate' } },
  { id: 'u2', name: 'Priya Patel', email: 'priya@email.com', phone: '9876543211', password: 'pass123', avatar: null, rating: 4.9, totalRides: 234, totalReviews: 145, memberSince: '2022-08-20', verified: true, vehicle: { make: 'Hyundai', model: 'Creta', color: 'Blue', plate: 'MH02CD5678', year: 2023 }, preferences: { smoking: false, music: true, pets: true, chat: 'chatty' } },
  { id: 'u3', name: 'Amit Kumar', email: 'amit@email.com', phone: '9876543212', password: 'pass123', avatar: null, rating: 4.6, totalRides: 78, totalReviews: 42, memberSince: '2024-01-10', verified: true, vehicle: { make: 'Tata', model: 'Nexon', color: 'Red', plate: 'KA03EF9012', year: 2024 }, preferences: { smoking: false, music: false, pets: false, chat: 'quiet' } },
  { id: 'u4', name: 'Sneha Reddy', email: 'sneha@email.com', phone: '9876543213', password: 'pass123', avatar: null, rating: 4.7, totalRides: 112, totalReviews: 67, memberSince: '2023-06-05', verified: true, vehicle: { make: 'Honda', model: 'City', color: 'Silver', plate: 'TN04GH3456', year: 2023 }, preferences: { smoking: false, music: true, pets: false, chat: 'moderate' } },
  { id: 'u5', name: 'Vikram Singh', email: 'vikram@email.com', phone: '9876543214', password: 'pass123', avatar: null, rating: 4.5, totalRides: 45, totalReviews: 23, memberSince: '2024-06-12', verified: false, vehicle: { make: 'Mahindra', model: 'XUV300', color: 'Black', plate: 'RJ05IJ7890', year: 2022 }, preferences: { smoking: false, music: true, pets: true, chat: 'chatty' } },
  { id: 'u6', name: 'Ananya Gupta', email: 'ananya@email.com', phone: '9876543215', password: 'pass123', avatar: null, rating: 4.9, totalRides: 198, totalReviews: 132, memberSince: '2022-11-01', verified: true, vehicle: { make: 'Toyota', model: 'Innova', color: 'Grey', plate: 'UP06KL1234', year: 2023 }, preferences: { smoking: false, music: true, pets: false, chat: 'moderate' } },
  { id: 'u7', name: 'Rohan Desai', email: 'rohan@email.com', phone: '9876543216', password: 'pass123', avatar: null, rating: 4.3, totalRides: 34, totalReviews: 18, memberSince: '2024-09-20', verified: true, vehicle: { make: 'Kia', model: 'Seltos', color: 'White', plate: 'GJ07MN5678', year: 2024 }, preferences: { smoking: false, music: true, pets: false, chat: 'quiet' } },
  { id: 'u8', name: 'Meera Nair', email: 'meera@email.com', phone: '9876543217', password: 'pass123', avatar: null, rating: 4.8, totalRides: 167, totalReviews: 98, memberSince: '2023-02-14', verified: true, vehicle: { make: 'Volkswagen', model: 'Virtus', color: 'Red', plate: 'KL08OP9012', year: 2023 }, preferences: { smoking: false, music: false, pets: true, chat: 'moderate' } }
];

function getFutureDate(daysAhead) {
  const d = new Date();
  d.setDate(d.getDate() + daysAhead);
  return d.toISOString().split('T')[0];
}

const INDIAN_CITIES = [
  'Delhi', 'Mumbai', 'Bangalore', 'Chennai', 'Kolkata', 'Hyderabad', 'Pune',
  'Ahmedabad', 'Jaipur', 'Lucknow', 'Chandigarh', 'Agra', 'Varanasi',
  'Goa', 'Kochi', 'Mysore', 'Udaipur', 'Amritsar', 'Indore', 'Bhopal'
];

const SAMPLE_RIDES = [
  { id: 'r1', driverId: 'u1', from: 'Delhi', to: 'Jaipur', date: getFutureDate(1), departureTime: '06:00', arrivalTime: '11:30', totalSeats: 3, availableSeats: 2, pricePerSeat: 450, tollCost: 180, fuelCost: 800, distance: 280, duration: '5h 30m', vehicle: 'Maruti Swift Dzire', preferences: { smoking: false, music: true, pets: false, luggage: '2 bags max' }, stops: ['Manesar', 'Neemrana'], status: 'active' },
  { id: 'r2', driverId: 'u2', from: 'Mumbai', to: 'Pune', date: getFutureDate(1), departureTime: '07:30', arrivalTime: '10:30', totalSeats: 3, availableSeats: 3, pricePerSeat: 350, tollCost: 150, fuelCost: 500, distance: 150, duration: '3h 00m', vehicle: 'Hyundai Creta', preferences: { smoking: false, music: true, pets: true, luggage: '2 bags max' }, stops: ['Lonavala'], status: 'active' },
  { id: 'r3', driverId: 'u3', from: 'Bangalore', to: 'Mysore', date: getFutureDate(2), departureTime: '08:00', arrivalTime: '11:00', totalSeats: 3, availableSeats: 1, pricePerSeat: 300, tollCost: 80, fuelCost: 400, distance: 145, duration: '3h 00m', vehicle: 'Tata Nexon', preferences: { smoking: false, music: false, pets: false, luggage: '1 bag max' }, stops: ['Ramanagara'], status: 'active' },
  { id: 'r4', driverId: 'u4', from: 'Chennai', to: 'Bangalore', date: getFutureDate(2), departureTime: '05:00', arrivalTime: '11:30', totalSeats: 3, availableSeats: 2, pricePerSeat: 550, tollCost: 250, fuelCost: 1100, distance: 350, duration: '6h 30m', vehicle: 'Honda City', preferences: { smoking: false, music: true, pets: false, luggage: '2 bags max' }, stops: ['Vellore', 'Krishnagiri'], status: 'active' },
  { id: 'r5', driverId: 'u6', from: 'Delhi', to: 'Agra', date: getFutureDate(1), departureTime: '06:30', arrivalTime: '10:00', totalSeats: 5, availableSeats: 4, pricePerSeat: 350, tollCost: 200, fuelCost: 700, distance: 230, duration: '3h 30m', vehicle: 'Toyota Innova', preferences: { smoking: false, music: true, pets: false, luggage: '3 bags max' }, stops: ['Mathura'], status: 'active' },
  { id: 'r6', driverId: 'u5', from: 'Jaipur', to: 'Udaipur', date: getFutureDate(3), departureTime: '07:00', arrivalTime: '13:30', totalSeats: 3, availableSeats: 3, pricePerSeat: 500, tollCost: 150, fuelCost: 1000, distance: 395, duration: '6h 30m', vehicle: 'Mahindra XUV300', preferences: { smoking: false, music: true, pets: true, luggage: '2 bags max' }, stops: ['Ajmer', 'Chittorgarh'], status: 'active' },
  { id: 'r7', driverId: 'u7', from: 'Ahmedabad', to: 'Mumbai', date: getFutureDate(2), departureTime: '05:30', arrivalTime: '13:30', totalSeats: 3, availableSeats: 2, pricePerSeat: 600, tollCost: 300, fuelCost: 1500, distance: 530, duration: '8h 00m', vehicle: 'Kia Seltos', preferences: { smoking: false, music: true, pets: false, luggage: '2 bags max' }, stops: ['Vadodara', 'Surat'], status: 'active' },
  { id: 'r8', driverId: 'u8', from: 'Kochi', to: 'Chennai', date: getFutureDate(3), departureTime: '04:00', arrivalTime: '15:00', totalSeats: 3, availableSeats: 3, pricePerSeat: 700, tollCost: 350, fuelCost: 2000, distance: 700, duration: '11h 00m', vehicle: 'Volkswagen Virtus', preferences: { smoking: false, music: false, pets: true, luggage: '2 bags max' }, stops: ['Coimbatore', 'Salem'], status: 'active' },
  { id: 'r9', driverId: 'u1', from: 'Delhi', to: 'Chandigarh', date: getFutureDate(3), departureTime: '09:00', arrivalTime: '13:30', totalSeats: 3, availableSeats: 2, pricePerSeat: 400, tollCost: 150, fuelCost: 800, distance: 250, duration: '4h 30m', vehicle: 'Maruti Swift Dzire', preferences: { smoking: false, music: true, pets: false, luggage: '2 bags max' }, stops: ['Panipat', 'Karnal'], status: 'active' },
  { id: 'r10', driverId: 'u2', from: 'Pune', to: 'Goa', date: getFutureDate(4), departureTime: '06:00', arrivalTime: '14:00', totalSeats: 3, availableSeats: 2, pricePerSeat: 650, tollCost: 200, fuelCost: 1300, distance: 460, duration: '8h 00m', vehicle: 'Hyundai Creta', preferences: { smoking: false, music: true, pets: true, luggage: '2 bags max' }, stops: ['Kolhapur', 'Belgaum'], status: 'active' },
  { id: 'r11', driverId: 'u6', from: 'Lucknow', to: 'Varanasi', date: getFutureDate(2), departureTime: '07:00', arrivalTime: '12:00', totalSeats: 5, availableSeats: 3, pricePerSeat: 380, tollCost: 120, fuelCost: 800, distance: 300, duration: '5h 00m', vehicle: 'Toyota Innova', preferences: { smoking: false, music: true, pets: false, luggage: '3 bags max' }, stops: ['Sultanpur'], status: 'active' },
  { id: 'r12', driverId: 'u4', from: 'Hyderabad', to: 'Bangalore', date: getFutureDate(1), departureTime: '06:00', arrivalTime: '14:00', totalSeats: 3, availableSeats: 1, pricePerSeat: 580, tollCost: 280, fuelCost: 1600, distance: 570, duration: '8h 00m', vehicle: 'Honda City', preferences: { smoking: false, music: true, pets: false, luggage: '2 bags max' }, stops: ['Kurnool', 'Anantapur'], status: 'active' },
  { id: 'r13', driverId: 'u3', from: 'Bangalore', to: 'Chennai', date: getFutureDate(4), departureTime: '05:30', arrivalTime: '11:30', totalSeats: 3, availableSeats: 2, pricePerSeat: 520, tollCost: 220, fuelCost: 1050, distance: 350, duration: '6h 00m', vehicle: 'Tata Nexon', preferences: { smoking: false, music: false, pets: false, luggage: '1 bag max' }, stops: ['Vellore'], status: 'active' },
  { id: 'r14', driverId: 'u8', from: 'Delhi', to: 'Lucknow', date: getFutureDate(5), departureTime: '08:00', arrivalTime: '16:00', totalSeats: 3, availableSeats: 3, pricePerSeat: 550, tollCost: 250, fuelCost: 1500, distance: 555, duration: '8h 00m', vehicle: 'Volkswagen Virtus', preferences: { smoking: false, music: false, pets: true, luggage: '2 bags max' }, stops: ['Agra', 'Kanpur'], status: 'active' },
  { id: 'r15', driverId: 'u5', from: 'Chandigarh', to: 'Amritsar', date: getFutureDate(3), departureTime: '10:00', arrivalTime: '14:00', totalSeats: 3, availableSeats: 3, pricePerSeat: 350, tollCost: 100, fuelCost: 700, distance: 230, duration: '4h 00m', vehicle: 'Mahindra XUV300', preferences: { smoking: false, music: true, pets: true, luggage: '2 bags max' }, stops: ['Jalandhar'], status: 'active' }
];

const SAMPLE_REVIEWS = [
  { id: 'rv1', userId: 'u1', reviewerId: 'u2', rating: 5, text: 'Excellent driver! Very punctual and the car was super clean. Great conversation throughout the trip.', date: '2025-12-20', tripFrom: 'Delhi', tripTo: 'Jaipur' },
  { id: 'rv2', userId: 'u1', reviewerId: 'u3', rating: 4, text: 'Good ride, reached on time. Would travel again.', date: '2025-11-05', tripFrom: 'Delhi', tripTo: 'Agra' },
  { id: 'rv3', userId: 'u2', reviewerId: 'u1', rating: 5, text: 'Priya is an amazing driver. Smooth ride from Mumbai to Pune. Highly recommended!', date: '2025-10-18', tripFrom: 'Mumbai', tripTo: 'Pune' },
  { id: 'rv4', userId: 'u2', reviewerId: 'u4', rating: 5, text: 'Very friendly and safe driver. Made sure everyone was comfortable.', date: '2025-09-22', tripFrom: 'Pune', tripTo: 'Goa' },
  { id: 'rv5', userId: 'u3', reviewerId: 'u6', rating: 4, text: 'Amit drives carefully. Trip was smooth but car could have been cleaner.', date: '2025-08-10', tripFrom: 'Bangalore', tripTo: 'Mysore' },
  { id: 'rv6', userId: 'u4', reviewerId: 'u2', rating: 5, text: 'Sneha is a wonderful host. Safe driving, great music playlist!', date: '2025-07-14', tripFrom: 'Chennai', tripTo: 'Bangalore' },
  { id: 'rv7', userId: 'u6', reviewerId: 'u5', rating: 5, text: 'Ananya and her Innova are both excellent. So much legroom and arrived early!', date: '2025-11-28', tripFrom: 'Delhi', tripTo: 'Agra' },
  { id: 'rv8', userId: 'u7', reviewerId: 'u1', rating: 4, text: 'Nice ride. Rohan was friendly and the Seltos is very comfortable.', date: '2025-12-01', tripFrom: 'Ahmedabad', tripTo: 'Mumbai' }
];

const SAMPLE_BOOKINGS = [
  { id: 'b1', rideId: 'r1', passengerId: 'u3', seats: 1, totalCost: 450, status: 'confirmed', bookedAt: '2025-12-28' },
  { id: 'b2', rideId: 'r3', passengerId: 'u6', seats: 2, totalCost: 600, status: 'confirmed', bookedAt: '2025-12-29' },
  { id: 'b3', rideId: 'r12', passengerId: 'u7', seats: 2, totalCost: 1160, status: 'confirmed', bookedAt: '2025-12-30' }
];

const DataStore = {
  init() {
    if (!localStorage.getItem(STORAGE_KEYS.USERS)) {
      localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(SAMPLE_USERS));
    }
    if (!localStorage.getItem(STORAGE_KEYS.RIDES)) {
      localStorage.setItem(STORAGE_KEYS.RIDES, JSON.stringify(SAMPLE_RIDES));
    }
    if (!localStorage.getItem(STORAGE_KEYS.BOOKINGS)) {
      localStorage.setItem(STORAGE_KEYS.BOOKINGS, JSON.stringify(SAMPLE_BOOKINGS));
    }
    if (!localStorage.getItem(STORAGE_KEYS.REVIEWS)) {
      localStorage.setItem(STORAGE_KEYS.REVIEWS, JSON.stringify(SAMPLE_REVIEWS));
    }
  },

  resetData() {
    localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(SAMPLE_USERS));
    localStorage.setItem(STORAGE_KEYS.RIDES, JSON.stringify(SAMPLE_RIDES));
    localStorage.setItem(STORAGE_KEYS.BOOKINGS, JSON.stringify(SAMPLE_BOOKINGS));
    localStorage.setItem(STORAGE_KEYS.REVIEWS, JSON.stringify(SAMPLE_REVIEWS));
    localStorage.removeItem(STORAGE_KEYS.CURRENT_USER);
  },

  getUsers() { return JSON.parse(localStorage.getItem(STORAGE_KEYS.USERS) || '[]'); },
  getUser(id) { return this.getUsers().find(u => u.id === id); },
  saveUser(user) {
    const users = this.getUsers();
    const idx = users.findIndex(u => u.id === user.id);
    if (idx >= 0) users[idx] = user; else users.push(user);
    localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(users));
  },
  createUser(userData) {
    const user = {
      id: 'u' + Date.now(),
      ...userData,
      avatar: null, rating: 5.0, totalRides: 0, totalReviews: 0,
      memberSince: new Date().toISOString().split('T')[0],
      verified: false, vehicle: null,
      preferences: { smoking: false, music: true, pets: false, chat: 'moderate' }
    };
    this.saveUser(user);
    return user;
  },

  getCurrentUser() {
    const id = localStorage.getItem(STORAGE_KEYS.CURRENT_USER);
    return id ? this.getUser(id) : null;
  },
  setCurrentUser(userId) { localStorage.setItem(STORAGE_KEYS.CURRENT_USER, userId); },
  logout() { localStorage.removeItem(STORAGE_KEYS.CURRENT_USER); },
  login(email, password) {
    const user = this.getUsers().find(u => u.email === email && u.password === password);
    if (user) { this.setCurrentUser(user.id); return user; }
    return null;
  },

  getRides() { return JSON.parse(localStorage.getItem(STORAGE_KEYS.RIDES) || '[]'); },
  getRide(id) { return this.getRides().find(r => r.id === id); },
  saveRide(ride) {
    const rides = this.getRides();
    const idx = rides.findIndex(r => r.id === ride.id);
    if (idx >= 0) rides[idx] = ride; else rides.push(ride);
    localStorage.setItem(STORAGE_KEYS.RIDES, JSON.stringify(rides));
  },
  searchRides(from, to, date) {
    let rides = this.getRides().filter(r => r.status === 'active' && r.availableSeats > 0);
    if (from) rides = rides.filter(r => r.from.toLowerCase().includes(from.toLowerCase()));
    if (to) rides = rides.filter(r => r.to.toLowerCase().includes(to.toLowerCase()));
    if (date) rides = rides.filter(r => r.date === date);
    return rides;
  },
  getDriverRides(driverId) { return this.getRides().filter(r => r.driverId === driverId); },

  getBookings() { return JSON.parse(localStorage.getItem(STORAGE_KEYS.BOOKINGS) || '[]'); },
  saveBooking(booking) {
    const bookings = this.getBookings();
    const idx = bookings.findIndex(b => b.id === booking.id);
    if (idx >= 0) bookings[idx] = booking; else bookings.push(booking);
    localStorage.setItem(STORAGE_KEYS.BOOKINGS, JSON.stringify(bookings));
  },
  getUserBookings(userId) { return this.getBookings().filter(b => b.passengerId === userId); },
  getBookingsForRide(rideId) { return this.getBookings().filter(b => b.rideId === rideId); },
  createBooking(rideId, passengerId, seats) {
    const ride = this.getRide(rideId);
    if (!ride || ride.availableSeats < seats) return null;
    const totalCost = ride.pricePerSeat * seats;
    const booking = {
      id: 'b' + Date.now(), rideId, passengerId, seats,
      totalCost, status: 'confirmed',
      bookedAt: new Date().toISOString().split('T')[0]
    };
    ride.availableSeats -= seats;
    this.saveRide(ride);
    this.saveBooking(booking);
    return booking;
  },

  getReviews() { return JSON.parse(localStorage.getItem(STORAGE_KEYS.REVIEWS) || '[]'); },
  getUserReviews(userId) { return this.getReviews().filter(r => r.userId === userId); },
  saveReview(review) {
    const reviews = this.getReviews();
    reviews.push(review);
    localStorage.setItem(STORAGE_KEYS.REVIEWS, JSON.stringify(reviews));
  },

  getCities() { return INDIAN_CITIES; }
};
