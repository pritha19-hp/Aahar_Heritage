(() => {
  const labels = {
    "Kolkata bites": ["কলকাতার খাবার", "कोलकाता के व्यंजन"],
    "Where to eat": ["কোথায় খাবেন", "कहाँ खाएँ"],
    "Explore map": ["মানচিত্র দেখুন", "नक्शा देखें"],
    "Food stories": ["খাবারের গল্প", "खाने की कहानियाँ"],
    "Tourist guide": ["পর্যটক নির্দেশিকা", "पर्यटक मार्गदर्शिका"],
    "My passport": ["আমার পাসপোর্ট", "मेरा पासपोर्ट"],
    "Log in": ["লগ ইন", "लॉग इन"],
    "Log out": ["লগ আউট", "लॉग आउट"],
    "Create account": ["অ্যাকাউন্ট তৈরি করুন", "खाता बनाएँ"],
    "Back to the city": ["শহরে ফিরুন", "शहर पर लौटें"],
    "View website": ["ওয়েবসাইট দেখুন", "वेबसाइट देखें"],
    "Back to stories": ["গল্পে ফিরুন", "कहानियों पर लौटें"],
    "A little taste of Kolkata, a little piece of its history": ["কলকাতার একটু স্বাদ, ইতিহাসের এক টুকরো", "कोलकाता का थोड़ा स्वाद, उसके इतिहास की एक झलक"],
    "EST. IN THE CITY OF JOY": ["আনন্দনগরীতে প্রতিষ্ঠিত", "आनंद के शहर में स्थापित"],
    "THE CITY OF JOY, ONE BITE AT A TIME": ["প্রতি লোকমায় আনন্দনগরী", "हर निवाले में आनंद का शहर"],
    "Every flavour": ["প্রতিটি স্বাদের", "हर स्वाद की"],
    "has a": ["আছে এক", "है एक"],
    "story.": ["গল্প।", "कहानी।"],
    "Wander through Kolkata's kitchens, corners and centuries. Discover the city through the food that made it.": ["কলকাতার রান্নাঘর, অলিগলি আর শতাব্দীর পথে ঘুরুন। শহরকে চিনুন তার খাবারের স্বাদে।", "कोलकाता की रसोइयों, गलियों और सदियों में घूमें। शहर को उसके खाने के ज़रिए जानें।"],
    "Explore Kolkata bites": ["কলকাতার খাবার দেখুন", "कोलकाता के व्यंजन देखें"],
    "Read the stories": ["গল্পগুলি পড়ুন", "कहानियाँ पढ़ें"],
    "CURATED WITH CULTURE, NOT JUST CRAVINGS.": ["স্বাদের সঙ্গে সংস্কৃতিরও খোঁজ।", "स्वाद के साथ संस्कृति की भी खोज।"],
    "SCROLL TO TASTE THE CITY": ["শহরের স্বাদ পেতে নিচে যান", "शहर का स्वाद चखने के लिए नीचे जाएँ"],
    "NOT A FOOD GUIDE.": ["শুধু খাবারের নির্দেশিকা নয়।", "सिर्फ़ खाने की मार्गदर्शिका नहीं।"],
    "A TIME MACHINE, WITH A MENU.": ["মেনু নিয়ে সময়ের সফর।", "मेन्यू के साथ समय का सफ़र।"],
    "FROM TIRETTI BAZAAR TO PARK STREET": ["টেরিটি বাজার থেকে পার্ক স্ট্রিট", "टिरेटी बाज़ार से पार्क स्ट्रीट तक"],
    "A FIELD GUIDE TO THE CITY": ["শহর ঘোরার নির্দেশিকা", "शहर की मार्गदर्शिका"],
    "Come hungry.": ["ক্ষুধা নিয়ে আসুন।", "भूख लेकर आइए।"],
    "Leave with a story.": ["গল্প নিয়ে ফিরুন।", "एक कहानी लेकर जाइए।"],
    "Order the Kolkata classics, from old-school rolls and biryani to sweets and Tangra-style Chinese. Pick a dish to find a place to try it.": ["পুরোনো রোল, বিরিয়ানি, মিষ্টি আর ট্যাংরার চাইনিজ থেকে পছন্দ করুন। পদ বেছে কোথায় খাবেন জেনে নিন।", "रोल, बिरयानी, मिठाइयों और टांगरा के चाइनीज़ व्यंजनों में से चुनें। किसी व्यंजन को चखने की जगह खोजें।"],
    "All bites": ["সব খাবার", "सभी व्यंजन"],
    "Street & snacks": ["পথের খাবার ও জলখাবার", "स्ट्रीट फ़ूड और नाश्ता"],
    "Bengali plates": ["বাংলার পদ", "बंगाली व्यंजन"],
    "Chinese": ["চাইনিজ", "चाइनीज़"],
    "Sweets": ["মিষ্টি", "मिठाइयाँ"],
    "Old favourites": ["পুরোনো পছন্দ", "पुरानी पसंद"],
    "A TABLE OR A STREET CORNER": ["রেস্তোরাঁ থেকে পথের মোড়", "रेस्तराँ से सड़क के कोने तक"],
    "Find your": ["খুঁজে নিন", "अपनी पसंद की"],
    "kind of place.": ["পছন্দের ঠিকানা।", "जगह खोजें।"],
    "From beloved old dining rooms to lively neighbourhood stalls, these Kolkata stops are part of the city’s food story.": ["পুরোনো প্রিয় রেস্তোরাঁ থেকে পাড়ার জমজমাট স্টল, এই ঠিকানাগুলি কলকাতার খাবারের গল্পের অংশ।", "पुराने पसंदीदा रेस्तराँ से लेकर मोहल्ले के चहल-पहल वाले ठेले तक, ये जगहें कोलकाता की खाने की कहानी का हिस्सा हैं।"],
    "Directions": ["দিকনির্দেশ", "रास्ता देखें"],
    "Visit official website": ["অফিশিয়াল ওয়েবসাইট দেখুন", "आधिकारिक वेबसाइट देखें"],
    "No official website listed": ["অফিশিয়াল ওয়েবসাইট তালিকাভুক্ত নেই", "आधिकारिक वेबसाइट सूचीबद्ध नहीं है"],
    "OLD-SCHOOL RESTAURANT": ["পুরোনো রেস্তোরাঁ", "पुराना रेस्तराँ"],
    "BIRYANI HOUSE": ["বিরিয়ানির ঠিকানা", "बिरयानी हाउस"],
    "BAKERY IN THE MARKET": ["বাজারের বেকারি", "बाज़ार की बेकरी"],
    "CHINESE QUARTER EATERY": ["চায়নাটাউনের খাবার", "चीनी बस्ती का रेस्तराँ"],
    "STREET-FOOD LANE": ["পথের খাবারের গলি", "स्ट्रीट फ़ूड की गली"],
    "PHUCHKA STALLS": ["ফুচকার দোকান", "पुचके के ठेले"],
    "NORTH KOLKATA ICON": ["উত্তর কলকাতার পরিচিত ঠিকানা", "उत्तर कोलकाता की पहचान"],
    "SWEET SHOP": ["মিষ্টির দোকান", "मिठाई की दुकान"],
    "02 — FIND YOUR BEARINGS": ["০২ — ঠিকানা খুঁজুন", "०२ — जगह खोजें"],
    "The city is": ["শহরটাই", "शहर ही"],
    "your": ["আপনার", "आपका"],
    "menu.": ["মেনু।", "मेन्यू।"],
    "Tap a pin. Find a flavour. Every stop has a story worth slowing down for.": ["পিনে চাপ দিয়ে স্বাদের ঠিকানা খুঁজুন। প্রতিটি জায়গার আছে নিজস্ব গল্প।", "पिन दबाएँ और स्वाद खोजें। हर जगह की अपनी कहानी है।"],
    "Heritage stop": ["ঐতিহ্যের ঠিকানা", "विरासत की जगह"],
    "Street food": ["পথের খাবার", "स्ट्रीट फ़ूड"],
    "Sweet stop": ["মিষ্টির ঠিকানা", "मिठाई की जगह"],
    "A GOOD PLACE TO BEGIN": ["শুরু করার ভালো ঠিকানা", "शुरुआत की अच्छी जगह"],
    "＋ Save this stop": ["＋ এই ঠিকানা সেভ করুন", "＋ यह जगह सहेजें"],
    "Restaurants": ["রেস্তোরাঁ", "रेस्तराँ"],
    "Hotels": ["হোটেল", "होटल"],
    "Food & cuisine": ["খাবার ও রান্নার ধরন", "खाना और व्यंजन"],
    "Places": ["জায়গা", "जगहें"],
    "Search Google Maps": ["মানচিত্রে খুঁজুন", "नक्शे में खोजें"],
    "03 — FOOD STORIES": ["০৩ — খাবারের গল্প", "०३ — खाने की कहानियाँ"],
    "Recipes are": ["রেসিপি হলো", "व्यंजन विधियाँ हैं"],
    "living history.": ["জীবন্ত ইতিহাস।", "जीती-जागती विरासत।"],
    "Read more": ["আরও পড়ুন", "और पढ़ें"],
    "Get the full recipe": ["পুরো রেসিপি দেখুন", "पूरी विधि देखें"],
    "Ingredients": ["উপকরণ", "सामग्री"],
    "Method": ["প্রণালী", "विधि"],
    "Cook’s note:": ["রাঁধুনির পরামর্শ", "रसोइए का सुझाव"],
    "A FIRST-TIMER’S GUIDE": ["প্রথমবারের নির্দেশিকা", "पहली बार आने वालों की मार्गदर्शिका"],
    "Meet Kolkata": ["কলকাতাকে চিনুন", "कोलकाता से मिलें"],
    "at the": ["খাবারের", "खाने की"],
    "table.": ["টেবিলে।", "मेज़ पर।"],
    "Open the food map": ["খাবারের মানচিত্র খুলুন", "खाने का नक्शा खोलें"],
    "Browse local dishes": ["স্থানীয় খাবার দেখুন", "स्थानीय व्यंजन देखें"],
    "A GENTLE START": ["সহজ শুরু", "आसान शुरुआत"],
    "Choose a neighbourhood,": ["একটি পাড়া বেছে নিন,", "एक मोहल्ला चुनें,"],
    "not a checklist.": ["তালিকা নয়।", "सूची नहीं।"],
    "THREE WAYS TO WANDER": ["ঘোরার তিনটি পথ", "घूमने के तीन रास्ते"],
    "Make a day of": ["দিনটি কাটান", "दिन बिताएँ"],
    "it.": ["এভাবেই।", "यूँ।"],
    "See all featured foods ↗": ["সব নির্বাচিত খাবার দেখুন ↗", "सभी चुने हुए व्यंजन देखें ↗"],
    "Find a place by name": ["নাম দিয়ে জায়গা খুঁজুন", "नाम से जगह खोजें"],
    "Save places as you go": ["পথে ঠিকানা সেভ করুন", "जगहें सहेजते चलें"],
    "Ask before ordering": ["অর্ডারের আগে জিজ্ঞেস করুন", "ऑर्डर से पहले पूछें"],
    "Check official visitor details": ["অফিশিয়াল তথ্য দেখুন", "आधिकारिक जानकारी देखें"],
    "Home": ["হোম", "होम"],
    "Admin editor": ["অ্যাডমিন এডিটর", "एडमिन संपादक"],
    "Welcome back, food explorer.": ["আবার স্বাগতম, খাদ্যপ্রেমী।", "फिर स्वागत है, खानपान प्रेमी।"],
    "Start your Kolkata food journey.": ["কলকাতার খাবারের সফর শুরু করুন।", "कोलकाता का खानपान सफ़र शुरू करें।"],
    "Your name": ["আপনার নাম", "आपका नाम"],
    "Email address": ["ইমেল ঠিকানা", "ईमेल पता"],
    "Password": ["পাসওয়ার্ড", "पासवर्ड"],
    "Confirm password": ["পাসওয়ার্ড নিশ্চিত করুন", "पासवर्ड की पुष्टि करें"],
    "Tourist": ["পর্যটক", "पर्यटक"],
    "Admin": ["অ্যাডমিন", "एडमिन"],
    "Sign in as": ["হিসেবে লগ ইন", "के रूप में लॉग इन"],
    "Keep me signed in on this device": ["এই ডিভাইসে লগ ইন রাখুন", "इस डिवाइस पर लॉग इन रखें"],
    "Create your passport": ["আপনার পাসপোর্ট তৈরি করুন", "अपना पासपोर्ट बनाएँ"]
  };
  const storageKey = 'aaharLanguage';
  const languages = { en: ['US','EN'], bn: ['IN','BN'], hi: ['IN','HI'] };
  let language = 'en';
  try { const saved = localStorage.getItem(storageKey); if (saved in languages) language = saved; } catch (_) {}
  const header = document.querySelector('.site-header');
  if (!header) return;
  const picker = document.createElement('details');
  picker.className = 'language-picker';
  picker.setAttribute('data-language-ui', '');
  picker.innerHTML = '<summary aria-label="Choose language"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M5 7.5h14M5 16.5h14M12 3c-3.5 3.5-5 6.5-5 9s1.5 5.5 5 9c3.5-3.5 5-6.5 5-9S15.5 6.5 12 3z"/></svg><span class="language-code"><small></small><strong></strong></span></summary><div class="language-menu"><p>Language</p><button type="button" data-lang="en" lang="en">English <span>US</span></button><button type="button" data-lang="bn" lang="bn">বাংলা <span>IN</span></button><button type="button" data-lang="hi" lang="hi">हिन्दी <span>IN</span></button></div>';
  header.insertBefore(picker, header.querySelector('.nav-cta, .auth-home-link'));
  const originals = new WeakMap();
  const attributes = new WeakMap();
  const skip = '[data-language-ui],script,style,textarea,pre,code,svg,.chat-messages,[translate="no"],[contenteditable]';
  function translateText(node) {
    if (!node.parentElement || node.parentElement.closest(skip)) return;
    const original = originals.get(node) ?? node.data;
    const key = original.trim().replace(/\s+/g, ' ');
    if (!Object.prototype.hasOwnProperty.call(labels, key)) return;
    originals.set(node, original);
    const value = language === 'en' ? key : labels[key][language === 'bn' ? 0 : 1];
    const next = original.replace(key, value);
    if (node.data !== next) node.data = next;
  }
  function translateAttributes(el) {
    if (el.closest(skip)) return;
    let saved = attributes.get(el);
    if (!saved) { saved = {}; attributes.set(el, saved); }
    for (const attr of ['placeholder', 'aria-label', 'title']) {
      const original = saved[attr] ?? el.getAttribute(attr);
      if (!original || !Object.prototype.hasOwnProperty.call(labels, original)) continue;
      saved[attr] = original;
      const value = language === 'en' ? original : labels[original][language === 'bn' ? 0 : 1];
      if (el.getAttribute(attr) !== value) el.setAttribute(attr, value);
    }
  }
  function apply(root) {
    if (root.nodeType === Node.TEXT_NODE) { translateText(root); return; }
    if (root.nodeType !== Node.ELEMENT_NODE && root.nodeType !== Node.DOCUMENT_NODE) return;
    if (root.nodeType === Node.ELEMENT_NODE && root.closest(skip)) return;
    if (root.nodeType === Node.ELEMENT_NODE) translateAttributes(root);
    root.querySelectorAll('[placeholder],[aria-label],[title]').forEach(translateAttributes);
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    let node; while ((node = walker.nextNode())) translateText(node);
  }
  function selectLanguage(next) {
    if (!(next in languages)) return;
    language = next;
    document.documentElement.lang = next;
    try { localStorage.setItem(storageKey, next); } catch (_) {}
    const [region, code] = languages[next];
    picker.querySelector('.language-code small').textContent = region;
    picker.querySelector('.language-code strong').textContent = code;
    picker.querySelectorAll('[data-lang]').forEach(button => button.setAttribute('aria-pressed', String(button.dataset.lang === next)));
    picker.open = false;
    apply(document.body);
  }
  picker.addEventListener('click', event => {
    const button = event.target.closest('[data-lang]');
    if (button) { selectLanguage(button.dataset.lang); picker.querySelector('summary').focus(); }
  });
  document.addEventListener('click', event => { if (!picker.contains(event.target)) picker.open = false; });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && picker.open) { picker.open = false; picker.querySelector('summary').focus(); }
  });
  selectLanguage(language);
  new MutationObserver(records => {
    for (const record of records) for (const node of record.addedNodes) apply(node);
  }).observe(document.body, { childList: true, subtree: true });
})();