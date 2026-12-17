// Everything editable lives here: contact details, copy and image paths.
// If a photo is missing, the site shows an elegant placeholder automatically.
const P = "/images/hotel/";

export const SITE = {
  name: "Adila Hotel",
  phone: "+251 969 037 777", // check this number
  wa: "251969037777", // WhatsApp number: digits only, with country code
  email: "info@adilahotel.com",
  city: "Hossana, Ethiopia",
  map: "https://maps.app.goo.gl/BYcgS68G13UFpTju8?g_st=ac",
  mapEmbed: "https://maps.google.com/maps?q=Adila+Hotel+HVC5%2B87G+Hosaina+Hossana&z=16&output=embed",
  plus: "HVC5+87G",
  currency: "ETB",
  // Hero photo: the first file that exists is used. Put yours in public/images/hotel/ with one of these names.
  hero: [P + "hero.jpg", P + "exterior.jpg", P + "exterior.webp", P + "exterior.png", P + "exterior.svg"],
  credit: { name: "Adisalem", url: "https://adisalem.netlify.app/" }, // footer developer credit
  rating: null, // e.g. "4.9" once you have real guest reviews. Leave null to hide the number
  // About photo: same idea. Name your file about.jpg, or it falls back to the exterior photo.
  about: [P + "about.jpg", P + "about.webp", P + "exterior.jpg", P + "exterior.webp", P + "exterior.png", P + "exterior.svg"],
  // Paste your page links here. Empty ones are hidden automatically.
  social: { Facebook: "", Instagram: "", TikTok: "", Telegram: "" },
  // Short looping hero video. Drop your file at public/videos/hero.mp4 (10-15 s, under 6 MB).
  // If the file is missing the hero simply shows the photo.
  heroVideo: "/videos/hero.mp",
};

export const NAV = [
  { id: "about", label: "About" },
  { id: "rooms", label: "Rooms" },
  { id: "dining", label: "Dining" },
  { id: "events", label: "Events" },
  { id: "gallery", label: "Gallery" },
  { id: "contact", label: "Contact" },
];

export const ROOMS = [
  {
    name: "Standard Room",
    price: null, // nightly price in numbers, e.g. 2500. Leave null to show "Ask for today's rate"
    img: P + "room-standard.jpg",
    bed: "Queen or twin beds",
    sleeps: 2, // check
    text: "A comfortable, practical room for short stays, business trips and single travellers.",
    perks: ["Queen or twin beds", "Private bathroom", "Free Wi-Fi", "Daily breakfast"],
  },
  {
    name: "Deluxe Room",
    price: null, // nightly price in numbers, e.g. 2500. Leave null to show "Ask for today's rate"
    img: P + "room-deluxe.jpg",
    bed: "King bed",
    sleeps: 2, // check
    text: "More space, softer light and a work desk. Made for longer stays and couples.",
    perks: ["King bed", "Seating area", "Work desk", "Free Wi-Fi", "Daily breakfast"],
  },
  {
    name: "Suite",
    price: null, // nightly price in numbers, e.g. 2500. Leave null to show "Ask for today's rate"
    img: P + "room-suite.jpg",
    bed: "King bed",
    sleeps: 3, // check
    text: "Our most generous room, with a separate lounge for guests who want room to spread out.",
    perks: ["Separate living room", "King bed", "Large bathroom", "Priority service"],
  },
];

export const DINING = [
  { name: "Main restaurant", img: P + "restaurant.jpg", text: "Ethiopian and international dishes, served all day in a calm, warm dining room." },
  { name: "Café", img: P + "cafe.jpg", text: "Fresh coffee, pastries and light meals for slow mornings and quick meetings." },
  { name: "Sports bar", img: P + "sports-bar.jpg", text: "Big screens, cold drinks and a lively room for match days." },
  { name: "VIP restaurant", img: P + "vip.jpg", text: "A private room for business dinners and special occasions." },
];

export const PERKS = [
  { t: "Comfortable stay", d: "Clean, quiet rooms with the essentials done properly." },
  { t: "Dining", d: "Breakfast to late dinner, a café and a bar under one roof." },
  { t: "Events", d: "Halls and meeting rooms set up for your guest list." },
  { t: "Central location", d: "Easy to reach, close to Hossana's business and city life." },
];

export const EVENTS = [
  { name: "Meetings", img: P + "meeting.jpg", text: "Boardroom and conference layouts with projector, Wi-Fi and catering." },
  { name: "Celebrations", img: P + "celebration.jpg", text: "Birthdays, anniversaries and family gatherings, styled to suit." },
  { name: "Weddings", img: P + "wedding.jpg", text: "A refined hall, a dedicated team and menus planned with you." },
];

export const GALLERY = [
  { cat: "Rooms", src: P + "room-standard.jpg", alt: "Standard room" },
  { cat: "Rooms", src: P + "room-deluxe.jpg", alt: "Deluxe room" },
  { cat: "Rooms", src: P + "room-suite.jpg", alt: "Suite" },
  { cat: "Dining", src: P + "restaurant.jpg", alt: "Main restaurant" },
  { cat: "Dining", src: P + "cafe.jpg", alt: "Café" },
  { cat: "Dining", src: P + "vip.jpg", alt: "VIP restaurant" },
  { cat: "Events", src: P + "meeting.jpg", alt: "Meeting room" },
  { cat: "Events", src: P + "celebration.jpg", alt: "Celebration hall" },
  { cat: "Events", src: P + "wedding.jpg", alt: "Wedding hall" },
];

// Amharic translations. Key = the exact English text used on the site.
// Please have a native speaker review before launch.
export const AM = {
  Rooms: "ክፍሎች", Dining: "ምግብ", Events: "ዝግጅቶች", Gallery: "ማዕከለ ስዕል", Contact: "ያግኙን",
  "Book a stay": "ክፍል ይያዙ",
  "Hossana, Ethiopia": "ሆሳዕና፣ ኢትዮጵያ",
  "A considered stay in the heart of Hossana.": "በሆሳዕና እምብርት ላይ ምቹና የተመረጠ ቆይታ።",
  "Rooms made for rest, food worth lingering over, and spaces for the moments that matter. Welcome to Adila.": "ለእረፍት የተዘጋጁ ክፍሎች፣ ጣፋጭ ምግብ እና ለልዩ ጊዜያት የሚሆኑ አዳራሾች። ወደ አዲላ እንኳን በደህና መጡ።",
  "Check availability": "ክፍት ክፍል ይመልከቱ", "Explore rooms": "ክፍሎችን ይመልከቱ",
  "Check-in": "መግቢያ ቀን", "Check-out": "መውጫ ቀን", Guests: "እንግዶች", Room: "ክፍል",
  "1 guest": "1 እንግዳ", "2 guests": "2 እንግዶች", "3 guests": "3 እንግዶች", "4 guests": "4 እንግዶች", "5+ guests": "5+ እንግዶች",
  "More than a place to sleep.": "ከመኝታ ቦታ በላይ።",
  "Adila Hotel brings accommodation, dining and event experiences together in one convenient destination in Hossana. Whether you are visiting for business, travelling through Ethiopia, or celebrating with family, we plan every detail so your time with us is comfortable and unhurried.": "አዲላ ሆቴል ማረፊያ፣ ምግብና የዝግጅት አገልግሎቶችን በሆሳዕና በአንድ ምቹ ቦታ ያቀርባል። ለሥራ ቢመጡ፣ በኢትዮጵያ ሲጓዙ ቢያልፉ ወይም ከቤተሰብ ጋር ቢያከብሩ፣ ቆይታዎ ምቹና ያለ ጥድፊያ እንዲሆን እያንዳንዱን ዝርዝር እናቅዳለን።",
  "Talk to our team": "ከቡድናችን ጋር ይነጋገሩ",
  "Comfortable stay": "ምቹ ቆይታ", "Central location": "ማእከላዊ አካባቢ",
  "Clean, quiet rooms with the essentials done properly.": "ንጹሕና ጸጥ ያሉ ክፍሎች፣ አስፈላጊ ነገሮች ሁሉ በትክክል የተሟሉባቸው።",
  "Breakfast to late dinner, a café and a bar under one roof.": "ከቁርስ እስከ ዘግይቶ እራት፣ ካፌና ባር በአንድ ጣራ ሥር።",
  "Halls and meeting rooms set up for your guest list.": "ለእንግዶችዎ ብዛት የተዘጋጁ አዳራሾችና የስብሰባ ክፍሎች።",
  "Easy to reach, close to Hossana's business and city life.": "ለመድረስ ቀላል፣ ከሆሳዕና የንግድና የከተማ ሕይወት ቅርብ።",
  "Rooms designed for comfort.": "ለምቾት የተነደፉ ክፍሎች።",
  "Practical, comfortable accommodation for business trips, family visits and longer journeys.": "ለሥራ ጉዞ፣ ለቤተሰብ ጉብኝትና ለረጅም ቆይታ የሚሆን ምቹና ተግባራዊ ማረፊያ።",
  "Standard Room": "መደበኛ ክፍል", "Deluxe Room": "ዴሉክስ ክፍል", Suite: "ስዊት",
  "A comfortable, practical room for short stays, business trips and single travellers.": "ለአጭር ቆይታ፣ ለሥራ ጉዞና ለብቻ ለሚጓዙ ምቹ ክፍል።",
  "More space, softer light and a work desk. Made for longer stays and couples.": "ሰፋ ያለ ቦታ፣ ለስላሳ ብርሃንና የሥራ ጠረጴዛ። ለረጅም ቆይታና ለጥንዶች።",
  "Our most generous room, with a separate lounge for guests who want room to spread out.": "በጣም ሰፊው ክፍላችን፣ ለየብቻ የመቀመጫ ሳሎን ያለው።",
  "Queen or twin beds": "ባለ ሁለት ወይም ሁለት ነጠላ አልጋ", "Private bathroom": "የግል መታጠቢያ", "Free Wi-Fi": "ነጻ ዋይፋይ", "Daily breakfast": "ዕለታዊ ቁርስ",
  "King bed": "ትልቅ አልጋ", "Seating area": "የመቀመጫ ቦታ", "Work desk": "የሥራ ጠረጴዛ", "Separate living room": "የተለየ ሳሎን", "Large bathroom": "ሰፊ መታጠቢያ", "Priority service": "ቅድሚያ አገልግሎት",
  "Request availability": "ክፍት መሆኑን ይጠይቁ", From: "ከ", "per night": "በአዳር", "Ask for today's rate": "የዛሬውን ዋጋ ይጠይቁ",
  "Good food. Easy atmosphere.": "ጥሩ ምግብ። ዘና ያለ ድባብ።",
  "From your first coffee to a late dinner with friends, there is a table for every mood.": "ከማለዳ ቡናዎ እስከ ዘግይቶ እራት ከጓደኞች ጋር፣ ለሁሉም ስሜት የሚሆን ጠረጴዛ አለ።",
  "Main restaurant": "ዋና ምግብ ቤት", "Café": "ካፌ", "Sports bar": "ስፖርት ባር", "VIP restaurant": "ቪአይፒ ምግብ ቤት",
  "Ethiopian and international dishes, served all day in a calm, warm dining room.": "ኢትዮጵያዊና ዓለም አቀፍ ምግቦች፣ ቀኑን ሙሉ በሚያረጋጋ ሞቅ ያለ አዳራሽ ውስጥ።",
  "Fresh coffee, pastries and light meals for slow mornings and quick meetings.": "ትኩስ ቡና፣ ኬክና ቀላል ምግቦች ለዝግታ ማለዳና ለፈጣን ስብሰባ።",
  "Big screens, cold drinks and a lively room for match days.": "ትላልቅ ስክሪኖች፣ ቀዝቃዛ መጠጦችና ለጨዋታ ቀናት ሕያው ቦታ።",
  "A private room for business dinners and special occasions.": "ለንግድ እራትና ለልዩ ዝግጅቶች የተለየ ክፍል።",
  "Spaces for moments that matter.": "ለልዩ ጊዜያት የሚሆኑ አዳራሾች።",
  "Professional meetings, weddings and celebrations, planned with you from the first call.": "ሙያዊ ስብሰባዎች፣ ሠርግና ክብረ በዓላት፣ ከመጀመሪያው ጥሪ ጀምሮ ከእርስዎ ጋር የሚታቀዱ።",
  Meetings: "ስብሰባዎች", Celebrations: "ክብረ በዓላት", Weddings: "ሠርግ", "Make an enquiry": "ይጠይቁ",
  "Boardroom and conference layouts with projector, Wi-Fi and catering.": "የቦርድና የኮንፈረንስ አቀማመጥ፣ ከፕሮጀክተር፣ ዋይፋይና ምግብ አገልግሎት ጋር።",
  "Birthdays, anniversaries and family gatherings, styled to suit.": "የልደት፣ የዓመት በዓልና የቤተሰብ ስብሰባዎች፣ እንደ ፍላጎትዎ ተዘጋጅተው።",
  "A refined hall, a dedicated team and menus planned with you.": "ማራኪ አዳራሽ፣ ቁርጠኛ ቡድንና ከእርስዎ ጋር የሚዘጋጅ ሜኑ።",
  "See Adila for yourself.": "አዲላን በራስዎ ይመልከቱ።",
  "Rooms, tables and halls as our guests find them.": "እንግዶቻችን እንደሚያገኟቸው ክፍሎች፣ ጠረጴዛዎችና አዳራሾች።",
  All: "ሁሉም",
  "What guests remember.": "እንግዶች የሚያስታውሱት።",
  "Verified guest reviews will appear here. Stayed with us? Tell us how it went.": "የተረጋገጡ የእንግዶች አስተያየቶች እዚህ ይታያሉ። ከእኛ ጋር ቆይተዋል? ምን እንደነበር ይንገሩን።",
  "Share your stay": "ልምድዎን ያካፍሉ",
  "Let's plan your stay.": "ቆይታዎን አብረን እናቅዳ።",
  "Contact us directly for room availability, current rates, group bookings, meetings and event enquiries.": "ለክፍል መኖር፣ ወቅታዊ ዋጋ፣ ለቡድን ቦታ ማስያዝ፣ ለስብሰባና ለዝግጅት ጥያቄዎች በቀጥታ ያግኙን።",
  Phone: "ስልክ", Email: "ኢሜይል", Address: "አድራሻ",
  "Call the hotel": "ሆቴሉን ይደውሉ", "Open in Google Maps": "በጎግል ካርታ ይክፈቱ", "Book on WhatsApp": "በዋትስአፕ ይያዙ",
  "Send an enquiry": "ጥያቄ ይላኩ", Name: "ስም", "Phone or email": "ስልክ ወይም ኢሜይል", Message: "መልእክት", "Send message": "መልእክት ላክ", "Sending…": "በመላክ ላይ…",
  "Thank you. We will reply soon.": "እናመሰግናለን። በቅርቡ እንመልሳለን።",
  "Could not send your message. Please call us or use WhatsApp.": "መልእክትዎ አልተላከም። እባክዎ ይደውሉልን ወይም ዋትስአፕ ይጠቀሙ።",
  "All rights reserved.": "መብቱ በሕግ የተጠበቀ ነው።",
};

// Short legal pages shown in a pop-up from the footer. Please review and edit the wording.
export const POLICIES = {
  privacy: {
    title: "Privacy policy",
    body: [
      "When you send an enquiry we collect your name, contact details and message, only so that we can reply to you.",
      "We do not sell your information. Enquiries are handled through Netlify Forms. Messages sent on WhatsApp are handled by WhatsApp.",
      "To ask us to delete an enquiry, contact the hotel by phone or email.",
    ],
  },
  terms: {
    title: "Terms",
    body: [
      "Information on this website, including rooms, services and rates, may change. Please confirm details with the hotel when you book.",
      "Photographs are for illustration. This site may link to third-party websites that we do not control.",
    ],
  },
  booking: {
    title: "Booking policy",
    body: [
      "Bookings are confirmed by our team by phone or WhatsApp. Sending a request through this website does not reserve a room until we confirm.",
      "Rates, check-in and check-out times and cancellation terms are confirmed with you at the time of booking.",
      "For meetings, weddings and celebrations, our team will agree the date, numbers and requirements with you before confirming.",
    ],
  },
};

Object.assign(AM, {
  About: "ስለ እኛ",
  "Rooms for rest, food worth lingering over, and halls for the moments that matter.": "ለእረፍት የተዘጋጁ ክፍሎች፣ ጣፋጭ ምግብና ለልዩ ጊዜያት የሚሆኑ አዳራሾች።",
  "View details": "ዝርዝር ይመልከቱ", "Book this room": "ይህን ክፍል ይያዙ", Facilities: "አገልግሎቶች",
  "Up to": "እስከ", guests: "እንግዶች", "Get directions": "አቅጣጫ ያግኙ", Explore: "ያስሱ",
  "A calm, well-run hotel in the heart of Hossana for guests, diners and celebrations.": "በሆሳዕና እምብርት ላይ ለእንግዶች፣ ለተመጋቢዎችና ለክብረ በዓላት የሚሆን ጸጥ ያለና በደንብ የሚመራ ሆቴል።",
  "Privacy policy": "የግላዊነት ፖሊሲ", Terms: "ደንቦች", "Booking policy": "የቦታ ማስያዣ ፖሊሲ",
});

Object.assign(AM, {
  Home: "መነሻ", "Explore now": "አሁን ያስሱ", "Arrival date": "የመድረሻ ቀን", "Departure date": "የመነሻ ቀን",
  "Number of people": "የሰዎች ብዛት", "Book your stay": "ክፍል ይያዙ",
});

// Guest reviews. The two below are SAMPLES so the layout can be seen.
// Replace them with real, permitted guest reviews and delete `sample: true` on each one.
export const REVIEWS = [
  { name: "Hana T.", stay: "Business stay", stars: 5, sample: true,
    text: "A clean, quiet room and a very helpful front desk. Breakfast was ready on time and check-in was easy." },
  { name: "Daniel M.", stay: "Family dinner", stars: 5, sample: true,
    text: "We hosted a small family dinner here. The team handled the seating and the food calmly and everyone left happy." },
];

Object.assign(AM, { "Sample review": "ምሳሌ አስተያየት", "Developed by": "የተሠራው በ" });

Object.assign(AM, { "Chat on WhatsApp": "በዋትስአፕ ያውሩን", "Visit us": "ይጎብኙን" });
