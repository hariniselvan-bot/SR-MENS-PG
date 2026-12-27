/* Central frontend configuration. Credentials and notification secrets belong only in the backend. */
window.SR_CONFIG = Object.freeze({
  contacts: Object.freeze({
    ramesh: Object.freeze({ display: '+91 98401 08472', tel: '+919840108472', whatsapp: 'https://wa.me/919840108472' }),
    office: Object.freeze({ display: '+91 93846 76700', tel: '+919384676700', whatsapp: 'https://wa.me/919384676700' }),
    email: 'Srguesthouse2025@gmail.com'
  }),
  endpoints: Object.freeze({
    pgEnquiry: '/api/pg/enquiry',
    pgContact: '/api/pg/contact',
    pgBookingEnquiry: '/api/pg/booking-enquiry'
  }),
  branches: Object.freeze({
    'sri-krishna-nagar': 'Sri Krishna Nagar',
    'sekaran-nagar': 'Sekaran Nagar',
    'siruseri-nagar': 'Siruseri Nagar',
    keelpattur: 'Keelpattur / Pattur'
  }),
  requestTimeoutMs: 12000
});
