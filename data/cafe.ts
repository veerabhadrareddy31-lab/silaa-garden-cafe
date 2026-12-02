export const cafe = {
  name: 'SILAA',
  tagline: 'The Garden Café',
  subtitle: 'A place to slow down, gather, taste and listen.',
  concept: 'Step outside. Step into SILAA.',
  location: {
    area: 'Jubilee Hills, Hyderabad',
    addressLines: [
      'Silaa The Garden Cafe',
      '2nd Floor, Plot No. 381',
      'Film Nagar, Jubilee Hills',
      'Hyderabad, Telangana 500033, India',
    ],
    fullAddress:
      '2nd Floor, Plot No. 381, Film Nagar, Jubilee Hills, Hyderabad, Telangana 500033, India',
    mapsUrl:
      'https://www.google.com/maps/search/?api=1&query=Silaa+The+Garden+Cafe+Jubilee+Hills+Hyderabad',
    lat: 17.4239,
    lng: 78.4083,
  },
  hours: [
    { day: 'Monday', time: '12:00 PM – 11:00 PM' },
    { day: 'Tuesday', time: '12:00 PM – 11:00 PM' },
    { day: 'Wednesday', time: '12:00 PM – 11:00 PM' },
    { day: 'Thursday', time: '12:00 PM – 11:00 PM' },
    { day: 'Friday', time: '12:00 PM – 11:30 PM' },
    { day: 'Saturday', time: '11:00 AM – 11:30 PM' },
    { day: 'Sunday', time: '11:00 AM – 11:00 PM' },
  ],
  // Verified contact number from SILAA's official Instagram & Facebook
  contact: {
    phone: '8296256667',
    phoneDisplay: '+91 82962 56667',
    whatsapp: '918296256667',
    telLink: 'tel:+918296256667',
  },
  social: {
    instagram: 'https://www.instagram.com/silaathegardencafe',
    facebook: 'https://www.facebook.com/profile.php?id=61573916872097',
    zomato: '',
  },
  rating: {
    score: 4.7,
    count: 2400,
    source: 'Google Reviews',
  },
  nav: [
    { label: 'Experience', href: '#experience' },
    { label: 'Food', href: '#food' },
    { label: 'Sessions', href: '#sessions' },
    { label: 'Visit', href: '#visit' },
  ],
} as const;
