// Single source of truth for clinic facts + page content.
// Facts below come from the clinic's own system (branches, doctor, phones). Nothing invented:
// no prices, no review quotes, no patient counts, no photos.
const SITE = {
  url: "https://cr-dental-care.vercel.app", // change when a custom domain is attached
  name: "CR Dental Care",
  tamil: "சிஆர் டெண்ட்டா கேர்",
  whatsapp: "919087625553",
  phoneMain: { tel: "+914448625553", display: "044-4862 5553" },
  whatsappDisplay: "90876 25553",
  googleReviews: "https://www.google.com/search?q=CR+Dental+Care+Alapakkam+reviews",
  // Maps search link. Swap for the Place ID write-review link (https://search.google.com/local/writereview?placeid=...) once known.
  googleWriteReview: "https://www.google.com/maps/search/?api=1&query=CR+Dental+Care+Astalakshmi+Nagar+Alapakkam+Chennai",
  rating: "4.9",
  hours: { days: "Monday – Saturday", open: "9:30 AM", close: "9:00 PM", sunday: "By appointment", opens: "09:30", closes: "21:00" },
};

const BRANCHES = [
  {
    id: "alapakkam",
    name: "CR Dental Care — Alapakkam",
    short: "Alapakkam",
    tag: "Clinic 1",
    street: "#9, Plot No.100, 1st Main Road, Astalakshmi Nagar",
    locality: "Alapakkam",
    city: "Chennai",
    state: "Tamil Nadu",
    pin: "600116",
    phoneTel: "+914448625553",
    phoneDisplay: "044-4862 5553",
    mapQuery: "CR Dental Care, 1st Main Road, Astalakshmi Nagar, Alapakkam, Chennai 600116",
  },
];

const DOCTOR = {
  name: "Dr. C. Vijai Krishnan",
  quals: "MDS",
  role: "Oral & Maxillofacial Prosthodontist & Implantologist",
};

// icon paths are 24x24 stroke icons
const ICONS = {
  check: '<path d="M5 12.5l4 4 10-10"/>',
  shield: '<path d="M12 3l7 2.6v4.9c0 4.4-3 7.4-7 8.9-4-1.5-7-4.5-7-8.9V5.6L12 3z"/><path d="M8.7 12l2.2 2.2 4.4-4.5"/>',
  tooth: '<path d="M12 3.4c-1.7-1-4.2-1-5.3.7-1 1.6-.6 3.6-.2 5.4.3 1.4.4 4.7 1.6 4.7 1 0 1-2.1 1.4-3.1.3-.7.5-1.1 2.5-1.1s2.2.4 2.5 1.1c.4 1 .4 3.1 1.4 3.1 1.2 0 1.3-3.3 1.6-4.7.4-1.8.8-3.8-.2-5.4-1.1-1.7-3.6-1.7-5.3-.7-.3.2-.5.2-.8 0z"/>',
  implant: '<path d="M9 4.5h6l-1.5 2.5h-3L9 4.5z"/><path d="M12 7v13"/><path d="M9.5 10h5M9.5 13h5M10.5 16.5h3"/>',
  braces: '<path d="M3 12h18"/><rect x="4.5" y="9.5" width="3" height="5" rx="1"/><rect x="10.5" y="9.5" width="3" height="5" rx="1"/><rect x="16.5" y="9.5" width="3" height="5" rx="1"/>',
  spark: '<path d="M12 3l1.7 4.6L18.3 9.3 13.7 11 12 15.6 10.3 11 5.7 9.3 10.3 7.6 12 3z"/><path d="M18.5 15l.7 1.9 1.8.7-1.8.7-.7 1.9-.7-1.9-1.8-.7 1.8-.7.7-1.9z"/>',
  crown: '<path d="M4 8.5l3.4 2.8L12 6l4.6 5.3L20 8.5 18.4 17H5.6L4 8.5z"/><path d="M5.6 17h12.8"/>',
  heart: '<path d="M12 20.5S4.5 16 4.5 10.4C4.5 7.6 6.5 6 8.6 6c1.5 0 2.7.8 3.4 2 .7-1.2 1.9-2 3.4-2 2.1 0 4.1 1.6 4.1 4.4 0 5.6-7.5 10.1-7.5 10.1z"/>',
  plus: '<rect x="3.5" y="7.5" width="17" height="11.5" rx="2"/><path d="M9 7.5V5.5h6v2"/><path d="M12 10.5v5M9.5 13h5"/>',
  pin: '<path d="M12 21s6.5-5.5 6.5-10.5A6.5 6.5 0 0 0 5.5 10.5C5.5 15.5 12 21 12 21z"/><circle cx="12" cy="10.5" r="2.2"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7.5V12l3 2"/>',
  phone: '<path d="M5 3.5h3l1.4 4-2 1.4a11 11 0 0 0 5 5l1.4-2 4 1.4V17a1.5 1.5 0 0 1-1.5 1.5A14 14 0 0 1 4 5 1.5 1.5 0 0 1 5.5 3.5"/>',
  chat: '<path d="M4 5h16v10H9l-4 3.5V5z"/><path d="M8 9h8M8 12h5"/>',
  chat2: '<path d="M20 4H4a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h3v3.5L11 16h9a1 1 0 0 0 1-1V5a1 1 0 0 0-1-1z"/><path d="M8 9h8M8 12h5"/>',
  eye: '<circle cx="12" cy="12" r="3"/><path d="M12 2.5v3M12 18.5v3M5.1 5.1l2.1 2.1M16.8 16.8l2.1 2.1M2.5 12h3M18.5 12h3M5.1 18.9l2.1-2.1M16.8 7.2l2.1-2.1"/>',
  tag: '<path d="M11 3.5H4.5a1 1 0 0 0-1 1V11a1 1 0 0 0 .3.7l8.5 8.5a1 1 0 0 0 1.4 0l6.5-6.5a1 1 0 0 0 0-1.4L11.7 3.8a1 1 0 0 0-.7-.3z"/><circle cx="8" cy="8" r="1.3"/>',
  arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
  star: '<path d="M12 3.5l2.6 5.3 5.9.9-4.2 4.1 1 5.8L12 17l-5.3 2.6 1-5.8-4.2-4.1 5.9-.9L12 3.5z"/>',
  calendar: '<rect x="3.5" y="5" width="17" height="15" rx="2"/><path d="M3.5 10h17M8 3v4M16 3v4"/>',
};

// ---------- TREATMENTS ----------
// Copy is general patient education. Where clinical outcomes vary we say "where suitable / your dentist will advise".
const TREATMENTS = [
  {
    slug: "dental-implants-chennai",
    name: "Dental Implants",
    icon: "implant",
    short: "Fixed, natural-looking replacement for missing teeth, planned by an implantologist.",
    metaTitle: "Dental Implants in Chennai (Alapakkam) | CR Dental Care",
    metaDesc: "Dental implants in Chennai at CR Dental Care, Alapakkam. Planned by an MDS Oral & Maxillofacial Prosthodontist & Implantologist. Book a consultation.",
    h1: "Dental implants in Chennai",
    lead: "Missing a tooth — or several? A dental implant replaces the root with a small titanium post and is finished with a crown, so it looks, feels and works like a natural tooth. At CR Dental Care your plan is led by an Oral & Maxillofacial Prosthodontist & Implantologist.",
    forWho: [
      "You have one or more missing teeth and want a fixed (non-removable) solution",
      "Your dentures feel loose, uncomfortable or unstable",
      "You want to avoid grinding down healthy neighbouring teeth for a bridge",
      "You want to restore chewing strength and your smile together",
    ],
    steps: [
      ["Consultation & scan", "We examine your mouth, review your health history and take the X-rays/scans needed to check bone and gum health."],
      ["Personal plan", "You get a clear plan: how many implants, what crown or bridge, timeline and cost — explained before anything starts."],
      ["Implant placement", "The implant is placed under local anaesthesia. Most patients describe it as far easier than expected."],
      ["Healing", "The implant fuses with the jawbone over a healing period your dentist will specify for your case."],
      ["Final crown", "A custom crown (or bridge/denture on implants) is made and fitted, then checked for bite and comfort."],
    ],
    know: [
      "Not everyone is suited to implants straight away — bone volume, gum health, smoking and conditions like uncontrolled diabetes matter. Your dentist will tell you honestly.",
      "Good home care and regular check-ups are what keep an implant healthy long term.",
      "Timelines and costs depend entirely on your case; we give you a written estimate after examination.",
    ],
    faqs: [
      ["Is the dental implant procedure painful?", "The procedure is done under local anaesthesia, so you should not feel pain during it. Some soreness afterwards is normal and is managed with medication your dentist advises."],
      ["How long does an implant take from start to finish?", "It varies from case to case because healing time and any preparation such as bone or gum work differ. You will get a timeline at your consultation."],
      ["Who is not a good candidate for implants?", "Insufficient bone, active gum disease, heavy smoking and certain medical conditions can make implants unsuitable or require treatment first. A proper examination decides this."],
      ["Do implants need special care?", "They are cleaned like natural teeth — brushing, flossing or interdental brushes — plus regular dental review."],
    ],
    related: ["crowns-bridges-dentures-chennai", "dental-checkup-cleaning-chennai", "emergency-dentist-chennai"],
  },
  {
    slug: "root-canal-treatment-chennai",
    name: "Root Canal Treatment",
    icon: "tooth",
    short: "Save a painful, infected tooth instead of removing it — comfortably.",
    metaTitle: "Root Canal Treatment in Chennai (Alapakkam) | CR Dental Care",
    metaDesc: "Root canal treatment (RCT) in Chennai at CR Dental Care. Relieve tooth pain and save your natural tooth. Clinics in Alapakkam. Book online.",
    h1: "Root canal treatment (RCT) in Chennai",
    lead: "Severe toothache, lingering sensitivity to hot or cold, or a swollen gum can mean the nerve inside a tooth is infected. A root canal removes the infection and keeps your natural tooth — usually the best alternative to extraction.",
    forWho: [
      "A tooth that throbs, especially at night",
      "Pain when biting or lingering sensitivity to hot and cold",
      "A deep cavity, cracked tooth, or swelling/pimple on the gum",
      "A darkened tooth after an old injury",
    ],
    steps: [
      ["Diagnosis", "Examination and an X-ray confirm whether the nerve is affected and how many canals the tooth has."],
      ["Numbing", "The area is fully numbed so the treatment itself is comfortable."],
      ["Cleaning the canals", "Infected tissue is removed and the canals are cleaned and shaped."],
      ["Sealing", "The canals are filled and sealed. Depending on the tooth, this may need more than one visit."],
      ["Crown protection", "Most root-canal-treated back teeth need a crown to protect them from fracture."],
    ],
    know: [
      "The pain people associate with root canals usually comes from the infection, not the treatment — modern anaesthesia makes the procedure itself comfortable.",
      "Whether it is done in one sitting or several depends on the infection and the tooth; your dentist will advise.",
      "Don't wait: untreated infection can spread and make treatment harder.",
    ],
    faqs: [
      ["Does a root canal hurt?", "The tooth is numbed before treatment, so it should feel similar to having a filling. You may feel tenderness for a few days afterwards, which your dentist will help you manage."],
      ["Can a root canal be done in one visit?", "Sometimes, if the tooth and infection allow. Others need two or more visits. You will be told what to expect after your X-ray."],
      ["Do I need a crown after a root canal?", "Often yes, especially for back teeth, because a treated tooth can be more brittle. Your dentist will recommend what your tooth needs."],
      ["What if I ignore the pain?", "It may settle temporarily, but the infection usually remains and can lead to abscess, swelling and bone loss. Early treatment is simpler and safer."],
    ],
    related: ["emergency-dentist-chennai", "crowns-bridges-dentures-chennai", "dental-checkup-cleaning-chennai"],
  },
  {
    slug: "braces-and-clear-aligners-chennai",
    name: "Braces & Aligners",
    icon: "braces",
    short: "Straighten teeth and correct your bite — for teens and adults.",
    metaTitle: "Braces & Clear Aligners in Chennai | CR Dental Care Alapakkam",
    metaDesc: "Braces and clear aligners in Chennai for teens and adults. Straighter teeth and a healthier bite at CR Dental Care, Alapakkam. Book a consultation.",
    h1: "Braces & clear aligners in Chennai",
    lead: "Crooked, crowded or gapped teeth are harder to clean and can affect your bite. Orthodontic treatment moves teeth into a healthier, better-looking position. Options such as metal braces, ceramic braces and clear aligners are discussed to suit your age, goals and budget.",
    forWho: [
      "Crowded, crooked or gapped teeth",
      "Overbite, underbite or a bite that doesn't meet properly",
      "Teenagers whose permanent teeth have come in",
      "Adults who want to straighten teeth discreetly",
    ],
    steps: [
      ["Assessment", "Examination, photographs and records show what's moving and what's possible."],
      ["Options explained", "We compare braces and aligners honestly — comfort, visibility, duration and cost."],
      ["Fitting", "Braces are placed or your first aligners are issued, with instructions for cleaning and wear."],
      ["Regular adjustments", "Short check-ups keep treatment on track."],
      ["Retention", "Retainers hold the new position — an essential final step."],
    ],
    know: [
      "Treatment time depends on how complex your case is; your dentist gives an estimate after assessment.",
      "Gum health and cavities should be treated before or during orthodontic care.",
      "Aligners only work if worn as directed; braces suit patients who prefer a fixed option.",
    ],
    faqs: [
      ["Am I too old for braces?", "No. Adults can have orthodontic treatment as long as teeth and gums are healthy. Clear aligners and ceramic braces are popular discreet options."],
      ["Do braces hurt?", "Teeth feel sore for a few days after fitting and adjustments, but it is usually mild and manageable."],
      ["Braces or clear aligners — which is better?", "It depends on your case. Some movements are better handled by braces; aligners suit many mild to moderate cases. Your dentist will recommend an option."],
      ["Do I need retainers afterwards?", "Yes. Teeth tend to drift back without retention, so retainers are part of the treatment."],
    ],
    related: ["kids-dentistry-chennai", "teeth-whitening-chennai", "dental-checkup-cleaning-chennai"],
  },
  {
    slug: "crowns-bridges-dentures-chennai",
    name: "Crowns, Bridges & Dentures",
    icon: "crown",
    short: "Prosthodontic care — repair, replace and rebuild teeth, up to full-mouth rehabilitation.",
    metaTitle: "Crowns, Bridges & Dentures in Chennai | Prosthodontist | CR Dental Care",
    metaDesc: "Dental crowns, bridges, dentures and full-mouth rehabilitation in Chennai by an MDS Oral & Maxillofacial Prosthodontist. CR Dental Care, Alapakkam.",
    h1: "Crowns, bridges & dentures in Chennai",
    lead: "Prosthodontics is the speciality of restoring and replacing teeth. Whether you need one crown on a weak tooth, a bridge, comfortable dentures, or a complete full-mouth rehabilitation, your treatment is planned by a prosthodontist.",
    forWho: [
      "A broken, heavily filled or root-canal-treated tooth that needs protection",
      "One or more missing teeth (bridge, denture or implant-supported options)",
      "Worn, stained or uneven teeth needing a full rebuild",
      "Loose or ill-fitting dentures that need replacement or re-fitting",
    ],
    steps: [
      ["Examination & planning", "We assess teeth, gums, bite and jaw function and discuss the options available for your case."],
      ["Preparation", "The tooth is shaped (for crowns/bridges) or impressions are taken (for dentures)."],
      ["Lab fabrication", "Your restoration is custom-made to match shape, shade and bite."],
      ["Trial & fitting", "Fit, bite and appearance are checked and adjusted before final placement."],
      ["Aftercare", "We show you how to care for it and schedule follow-ups."],
    ],
    know: [
      "Crowns and bridges can be made in different materials; your dentist will explain the trade-offs between strength, appearance and cost.",
      "Missing teeth left untreated can let neighbouring teeth drift, so replacing them early helps.",
      "Dentures usually need adjustment during the first weeks while you get used to them.",
    ],
    faqs: [
      ["What is the difference between a crown and a bridge?", "A crown covers a single damaged tooth. A bridge replaces missing teeth by anchoring an artificial tooth to neighbouring teeth (or implants)."],
      ["Are dentures or implants better?", "Implants are fixed and feel closer to natural teeth but need healthy bone and a longer process. Dentures are removable and may suit patients who aren't candidates for implants. We'll explain both."],
      ["What is full-mouth rehabilitation?", "A planned, comprehensive treatment to restore function and appearance when many teeth are worn, damaged or missing — often combining crowns, bridges, implants and gum care."],
      ["How long does a crown last?", "It depends on the material, your bite habits and oral hygiene. With good care and regular check-ups, many last for years."],
    ],
    related: ["dental-implants-chennai", "root-canal-treatment-chennai", "dental-checkup-cleaning-chennai"],
  },
  {
    slug: "teeth-whitening-chennai",
    name: "Teeth Whitening",
    icon: "spark",
    short: "Professional whitening to lift stains safely.",
    metaTitle: "Teeth Whitening in Chennai | Professional Dentist | CR Dental Care",
    metaDesc: "Professional teeth whitening in Chennai at CR Dental Care, Alapakkam. Brighter smile, supervised by a dentist. Book your appointment.",
    h1: "Professional teeth whitening in Chennai",
    lead: "Tea, coffee, tobacco and ageing darken teeth over time. Dentist-supervised whitening lifts stains in a controlled way, so you get a brighter smile without harming your enamel or gums.",
    forWho: [
      "Surface stains from tea, coffee or tobacco",
      "Teeth that have yellowed with age",
      "A bright-smile goal before an event — planned ahead",
    ],
    steps: [
      ["Check & clean", "A check-up and scaling first — whitening works best on clean teeth with no untreated decay."],
      ["Shade & options", "We record your starting shade and discuss realistic results."],
      ["Whitening", "Protective gel guards your gums while the whitening agent is applied."],
      ["Aftercare", "We advise what to avoid for the first few days to keep results."],
    ],
    know: [
      "Whitening does not change the colour of crowns, veneers or fillings.",
      "Temporary sensitivity can occur; tell your dentist if you have sensitive teeth.",
      "Results vary and fade with lifestyle, so maintenance matters.",
    ],
    faqs: [
      ["Is teeth whitening safe?", "When supervised by a dentist after an examination, whitening is considered safe. Over-the-counter kits used incorrectly can irritate gums or damage enamel."],
      ["How long do results last?", "It varies with diet, smoking and oral care. Avoiding heavy staining foods and drinks helps results last longer."],
      ["Will whitening make my teeth sensitive?", "Some people notice temporary sensitivity. Tell your dentist beforehand so the approach can be adjusted."],
    ],
    related: ["dental-checkup-cleaning-chennai", "braces-and-clear-aligners-chennai", "crowns-bridges-dentures-chennai"],
  },
  {
    slug: "kids-dentistry-chennai",
    name: "Kids' Dentistry",
    icon: "heart",
    short: "Gentle, patient dental care that keeps children relaxed.",
    metaTitle: "Children's Dentist in Chennai (Alapakkam) | CR Dental Care",
    metaDesc: "Gentle children's dentistry in Chennai at CR Dental Care, Alapakkam. Check-ups, cavity care, preventive treatment and habit guidance for kids.",
    h1: "Kids' dentistry in Chennai",
    lead: "Good dental habits start early. We help children feel safe at the dentist — with simple explanations, patience and gentle care — and help parents prevent cavities before they start.",
    forWho: [
      "Toddlers and children for first dental visits and regular check-ups",
      "Cavities in milk teeth or new permanent teeth",
      "Thumb-sucking, teeth grinding or crowding concerns",
      "Early orthodontic assessment",
    ],
    steps: [
      ["Meet & settle", "A relaxed first visit so your child gets comfortable with the clinic."],
      ["Gentle check-up", "We look at teeth, gums and bite and talk through brushing and diet."],
      ["Prevention", "Cleaning and preventive care where suitable."],
      ["Treatment if needed", "Fillings or other care, explained simply and done gently."],
    ],
    know: [
      "Milk teeth matter — they hold space for permanent teeth and affect eating and speech.",
      "A first dental visit is generally recommended around the first birthday or when the first tooth appears.",
      "Limiting sugary snacks and drinks is the biggest cavity-prevention step.",
    ],
    faqs: [
      ["When should my child first see a dentist?", "Dental bodies generally recommend a first visit when the first tooth appears or by the first birthday."],
      ["Should cavities in milk teeth be treated?", "Yes. Untreated decay can cause pain and infection and affect the permanent teeth coming in."],
      ["My child is scared of the dentist. What helps?", "Short, friendly first visits and calm, simple explanations help a lot. Let us know your child's worries beforehand."],
    ],
    related: ["dental-checkup-cleaning-chennai", "braces-and-clear-aligners-chennai", "emergency-dentist-chennai"],
  },
  {
    slug: "emergency-dentist-chennai",
    name: "Emergency Dental Care",
    icon: "plus",
    short: "Sudden tooth pain, swelling or injury? Call us — we'll guide you quickly.",
    metaTitle: "Emergency Dentist in Chennai | Tooth Pain Relief | CR Dental Care",
    metaDesc: "Emergency dentist in Chennai: sudden toothache, swelling, broken or knocked-out tooth. Call CR Dental Care, Alapakkam, for urgent advice and appointments.",
    h1: "Emergency dentist in Chennai",
    lead: "Dental pain rarely waits for a convenient time. If you have severe toothache, a swollen face or gum, a broken tooth or an injury, call us — we'll advise you on what to do and arrange the earliest appointment we can.",
    forWho: [
      "Severe, throbbing toothache or pain that keeps you awake",
      "Swelling of the gum, cheek or face",
      "A broken, chipped or knocked-out tooth",
      "A lost filling or crown, or bleeding after an extraction",
    ],
    steps: [
      ["Call us first", "Describe your symptoms; we'll tell you what to do and the earliest time to come in."],
      ["Examination & X-ray", "We find the cause of pain and take the images needed."],
      ["Relief first", "Treatment to relieve pain and control infection comes first."],
      ["Follow-up plan", "If further treatment (like a root canal or crown) is needed, we plan it with you."],
    ],
    know: [
      "Knocked-out permanent tooth: keep it moist (in milk, not water), avoid touching the root, and see a dentist immediately — time matters.",
      "Facial swelling with fever or difficulty swallowing or breathing needs urgent medical attention — go to a hospital emergency department.",
      "Avoid placing aspirin on the gum; it can burn the tissue.",
    ],
    faqs: [
      ["What counts as a dental emergency?", "Severe pain, swelling, bleeding that won't stop, a knocked-out tooth, or trauma to the face or mouth."],
      ["Can I get a same-day appointment?", "We try to see urgent cases as early as possible. Call the clinic so we can confirm the earliest slot."],
      ["What can I do for toothache until I reach the clinic?", "Rinse gently with warm water, floss out any trapped food, and use a cold compress on the cheek. Take only medicines suitable for you, and see a dentist promptly."],
    ],
    related: ["root-canal-treatment-chennai", "crowns-bridges-dentures-chennai", "kids-dentistry-chennai"],
  },
  {
    slug: "dental-checkup-cleaning-chennai",
    name: "Check-ups & Cleaning",
    icon: "shield",
    short: "Prevent problems early with scaling, polishing and regular exams.",
    metaTitle: "Dental Check-up & Teeth Cleaning in Chennai | CR Dental Care",
    metaDesc: "Dental check-up, scaling and teeth cleaning in Chennai at CR Dental Care, Alapakkam. Prevent cavities and gum disease. Book your visit.",
    h1: "Dental check-up & teeth cleaning in Chennai",
    lead: "Most serious dental problems start small and painless. A regular check-up and professional cleaning catches cavities and gum disease early, when treatment is simplest and most affordable.",
    forWho: [
      "Anyone who hasn't seen a dentist in the last 6–12 months",
      "Bleeding or swollen gums, bad breath, or tartar build-up",
      "Before orthodontic treatment, whitening or dentures",
      "Families who want a regular dental home",
    ],
    steps: [
      ["Examination", "Teeth, gums, bite and soft tissues are checked, with X-rays only when needed."],
      ["Scaling", "Tartar and plaque are removed from above and below the gumline."],
      ["Polishing", "Surface stains are polished away, leaving teeth smooth."],
      ["Personal advice", "Brushing, flossing and diet guidance tailored to you, plus a recall interval."],
    ],
    know: [
      "Bleeding gums are a sign of gum inflammation, not a reason to brush less.",
      "Most adults benefit from a check-up and cleaning every six months, though your dentist may suggest a different interval.",
      "Scaling does not damage enamel when done by a dentist.",
    ],
    faqs: [
      ["How often should I get my teeth cleaned?", "Most people do well with every six months; people with gum disease may need it more often. Your dentist will advise."],
      ["Does scaling loosen teeth or cause gaps?", "No. Scaling removes tartar that was already hiding gum recession and spaces; teeth may feel different at first, but cleaning does not cause gaps."],
      ["Why do my gums bleed when I brush?", "Usually due to plaque and gum inflammation. A professional clean and better home care typically helps; persistent bleeding should be examined."],
    ],
    related: ["teeth-whitening-chennai", "kids-dentistry-chennai", "dental-implants-chennai"],
  },
];

// ---------- AREAS (local landing pages) ----------
const AREAS = [
  { slug: "alapakkam", name: "Alapakkam", note: "Our clinic is on 1st Main Road, Astalakshmi Nagar, Alapakkam.", blurb: "If you live or work in Alapakkam, you don't need to travel across the city for good dental care. We're on 1st Main Road, Astalakshmi Nagar — convenient for families, students and working professionals, with evening hours until 9 PM on weekdays." },
  { slug: "maduravoyal", name: "Maduravoyal", note: "Maduravoyal is a short drive from our Alapakkam clinic.", blurb: "Patients from Maduravoyal choose us for specialist-led treatment — implants, crowns, dentures and root canals — without a trip to the city centre. Evening appointments (until 9 PM, Mon–Sat) suit people commuting back from work." },
  { slug: "porur", name: "Porur", note: "Patients from Porur and surrounding areas visit our Alapakkam clinic.", blurb: "Porur has plenty of dental options; patients come to CR Dental Care for a prosthodontist-led plan, a clear estimate before treatment starts, and a calm, unhurried visit." },
  { slug: "valasaravakkam", name: "Valasaravakkam", note: "Patients from Valasaravakkam visit our Alapakkam clinic.", blurb: "For families in Valasaravakkam, we offer everything from children's check-ups to dentures and implants in one place, so the whole household can see the same dentist." },
  { slug: "vanagaram", name: "Vanagaram", note: "Patients from Vanagaram visit our Alapakkam clinic.", blurb: "Vanagaram residents can reach us for routine care and urgent problems alike — if you have sudden tooth pain or swelling, call first and we'll fit you in as early as we can." },
  { slug: "ayanambakkam", name: "Ayanambakkam", note: "Patients from Ayanambakkam visit our Alapakkam clinic.", blurb: "From Ayanambakkam, our Alapakkam clinic offers cleaning, fillings, root canals, braces and replacement of missing teeth, with the cost explained before treatment begins." },
  { slug: "karambakkam", name: "Karambakkam", note: "Patients from Karambakkam visit our Alapakkam clinic.", blurb: "If you're in Karambakkam and looking for a dependable dental clinic nearby, CR Dental Care offers specialist implant and denture planning alongside everyday family dentistry." },
];

// Home-page FAQs (also rendered as FAQPage JSON-LD; must match visible text)
const HOME_FAQS = [
  ["Where is CR Dental Care located?", "We are at #9, Plot No.100, 1st Main Road, Astalakshmi Nagar, Alapakkam, Chennai 600116."],
  ["What are your opening hours?", "Monday to Saturday, 9:30 AM to 9:00 PM. Sundays are by appointment. Please call to confirm timings."],
  ["How do I book an appointment?", "Use the booking form on this page — it opens a pre-filled WhatsApp message to our team — or call us. We confirm your slot by WhatsApp or phone."],
  ["Do you handle dental emergencies?", "Yes. If you have severe pain, swelling or a dental injury, call us and we'll arrange the earliest possible appointment and advise you in the meantime."],
  ["Who will treat me for dental implants and dentures?", "Implants, crowns, bridges, dentures and full-mouth rehabilitation are planned by Dr. C. Vijai Krishnan, MDS, an Oral & Maxillofacial Prosthodontist & Implantologist."],
  ["Is treatment painful?", "We aim to keep every visit comfortable — treatments are done under local anaesthesia where needed, and we explain each step. Tell us if you are anxious and we will go at your pace."],
  ["Which is the best dental clinic in Alapakkam?", "The best clinic is the one that suits your needs, so we suggest checking a few things: the dentist's qualifications and specialisation, whether the treatment plan and cost are explained before you start, hygiene standards, and recent patient reviews. CR Dental Care in Astalakshmi Nagar, Alapakkam is rated 4.9 on Google, and your treatment is planned by an MDS prosthodontist & implantologist."],
  ["Is there a good dentist near Maduravoyal, Porur or Valasaravakkam?", "Yes — our Alapakkam clinic serves patients from Maduravoyal, Porur, Valasaravakkam, Vanagaram, Ayanambakkam and Karambakkam. Use the directions link to see live travel time from your location."],
  ["Do you treat children?", "Yes, we provide gentle dental care for children, from first check-ups to cavity care and habit guidance."],
  ["How much will my treatment cost?", "Cost depends on the treatment and your individual case. After an examination we give you a clear explanation and estimate before any treatment begins."],
];

module.exports = { SITE, BRANCHES, DOCTOR, ICONS, TREATMENTS, AREAS, HOME_FAQS };
