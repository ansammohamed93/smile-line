// Detail copy for the eight treatments. The card grid reads its names from
// services.js; everything below a card's own page lives here, keyed by slug, so
// adding a treatment is one entry in each file and one slug in the router.
export const treatments = {
  back: "All services",
  more: "Details",
  meta: {
    duration: "Treatment time",
    sessions: "Visits",
    price: "Price range",
    priceNote: "The final figure is confirmed after the examination, before anything starts."
  },
  forTitle: "Who it suits",
  stepsTitle: "How a visit goes",
  faqTitle: "Common questions",
  relatedTitle: "Nearby services",
  ctaTitle: "Start with an examination",
  ctaText: "The examination shows what you actually need, then we send you the plan and the price.",
  ctaBook: "Book your visit",
  ctaWhatsapp: "Ask on WhatsApp",
  items: {
    orthodontics: {
      intro: "Braces straighten the teeth and correct the bite, and they make daily cleaning easier because there are fewer corners for tartar to hide in. We start with x-rays and a scan, then simulate the movement on screen, so you see the expected result before the first wire goes on.",
      forWho: [
        "Crowded or spaced teeth",
        "Gaps left after an extraction, or gaps with no clear cause",
        "A crossbite or an open bite between the front teeth",
        "A permanent tooth with no room to come through"
      ],
      steps: [
        "Examination and a panoramic x-ray",
        "A scan of the mouth and a digital simulation",
        "Fitting the braces and going through daily care",
        "A visit every 4 to 6 weeks to follow the movement",
        "A fixed or removable retainer once the braces come off"
      ],
      duration: "12 to 24 months, depending on the case",
      sessions: "A follow-up visit every 4 to 6 weeks",
      price: "EGP 15,000 to 35,000",
      faq: [
        {
          q: "Are clear aligners an alternative to metal braces?",
          a: "They work for plenty of cases, but not all of them. When the case needs a large movement or a bite correction, metal is more precise. The examination and the scans settle it."
        },
        {
          q: "Do braces hurt?",
          a: "The first two days after each adjustment bring pressure and a mild headache, then it settles. An ordinary painkiller is enough."
        },
        {
          q: "Can a tooth be extracted while I have braces?",
          a: "If the plan needs it, the extraction happens before or at the start, and it does not add to the treatment time."
        }
      ]
    },
    implants: {
      intro: "An implant is a titanium fixture set into the bone where the root used to be, with a crown shaped like the tooth on top. We measure bone density first: if there is enough, the implant goes in as a single stage, and if the bone needs building up, that time is written into the plan.",
      forWho: [
        "A missing tooth with healthy teeth either side",
        "A denture or a bridge that bothers you",
        "A tooth lost some time ago with enough bone left"
      ],
      steps: [
        "Examination and a scan to assess the bone",
        "A written plan with the stages and the cost",
        "Placing the fixture under local anaesthetic",
        "The bone settling around the fixture",
        "Fitting the final crown after the impression"
      ],
      duration: "3 to 6 months from the implant to the crown",
      sessions: "3 to 4 main visits",
      price: "EGP 12,000 to 25,000 per tooth",
      faq: [
        {
          q: "Can an implant fail?",
          a: "Success rates are high when there is enough bone and care is steady. Smoking and missed follow-ups lower them, and we say so in the plan before anything starts."
        },
        {
          q: "Is there pain afterwards?",
          a: "The first 48 hours bring mild swelling and pressure, which ease with cold compresses and the painkiller we prescribe."
        },
        {
          q: "How long does an implant last?",
          a: "With regular cleaning and follow-up visits, many years. The care matters more than the brand of the fixture."
        }
      ]
    },
    whitening: {
      intro: "Whitening does not change the colour of the tooth itself. It lifts the stains sitting on the surface and inside the enamel. Before the session we look at what caused them, because staining from certain medication or old fillings does not respond to whitening.",
      forWho: [
        "Staining from coffee, tea and smoking",
        "A dull or uneven shade",
        "Before a wedding or an event"
      ],
      steps: [
        "A clean and polish first, to clear the tartar",
        "Recording the current shade against a shade guide",
        "Applying the gel and running the lamp in short rounds",
        "Reading the shade again and setting the follow-up"
      ],
      duration: "One session of 45 to 60 minutes",
      sessions: "One session, repeatable every 6 to 12 months if you want",
      price: "EGP 2,500 to 4,500",
      faq: [
        {
          q: "Will the colour come back?",
          a: "The shade holds for a while, then returns gradually with coffee and tea. Regular cleaning and a little care stretch it out."
        },
        {
          q: "Does it cause sensitivity?",
          a: "Mild sensitivity for a day or two is possible, and we lower the gel strength if your teeth are already sensitive."
        },
        {
          q: "How many shades brighter?",
          a: "Three to six shades on average. The result depends on what caused the staining."
        }
      ]
    },
    veneers: {
      intro: "A veneer is a thin layer bonded to the front of the tooth, correcting shade, shape and size without removing the tooth. We design the shape around your face and skin tone, and make a temporary try-on you see in your own mouth before anything is final.",
      forWho: [
        "Chipping or a small break on a front tooth",
        "Small gaps, or front teeth that do not match",
        "Staining inside the tooth that whitening will not lift",
        "A front tooth with a large filling that has gone dark"
      ],
      steps: [
        "Examination and photographs of the smile",
        "A digital design and a try-on",
        "A small preparation of the surface under anaesthetic",
        "The impression and the lab work",
        "Bonding the veneers and checking the bite"
      ],
      duration: "5 to 10 days from the try-on to bonding",
      sessions: "Two main visits",
      price: "EGP 3,500 to 6,500 per tooth",
      faq: [
        {
          q: "Does a veneer damage the tooth?",
          a: "The preparation removes a thin layer of enamel, sized to the veneer. We explain it before we start, and if you do not need it we do not do it."
        },
        {
          q: "Will it stain later?",
          a: "The veneer itself does not stain the way a natural tooth does, but the edges need regular cleaning to keep tartar off."
        },
        {
          q: "Veneer or whitening?",
          a: "If the problem is only the colour, whitening is enough. If there is chipping or an uneven shape, a veneer handles both."
        }
      ]
    },
    "root-canals": {
      intro: "A root canal removes the inflamed tissue inside the tooth, cleans the canals and seals them, so the tooth stays where it is instead of coming out. Most cases finish in one visit, and some need a second when the inflammation is large.",
      forWho: [
        "Constant pain, or pain that gets worse at night",
        "Long sensitivity to hot and cold",
        "Swelling or an abscess in the gum under the tooth",
        "A cracked tooth where the inflammation has reached the nerve"
      ],
      steps: [
        "Examination and an x-ray to read the nerve",
        "Local anaesthetic and isolating the tooth",
        "Cleaning and disinfecting the canals",
        "Filling the canals and checking the bite",
        "A crown or a final filling over the tooth"
      ],
      duration: "A visit of 60 to 90 minutes",
      sessions: "One visit in most cases",
      price: "EGP 1,500 to 3,000",
      faq: [
        {
          q: "Does it hurt?",
          a: "With local anaesthetic you feel no pain during the visit. Afterwards there can be sensitivity for a day or two, and it fades."
        },
        {
          q: "Is the tooth weaker afterwards?",
          a: "The tooth loses some thickness, which is why we recommend a crown over it when it is a back tooth."
        },
        {
          q: "Is a follow-up x-ray needed?",
          a: "Yes, six months later, to confirm the canals are sealed and the inflammation has settled."
        }
      ]
    },
    cleaning: {
      intro: "Ultrasonic cleaning lifts the tartar that builds up along the gum line and the staining on the surface. A polish with a fine paste follows, leaving the surface smooth so tartar takes longer to come back.",
      forWho: [
        "A little bleeding when you brush",
        "Visible tartar at the gum line",
        "Breath that does not improve with brushing",
        "A six-month check and clean"
      ],
      steps: [
        "A quick look at the state of the gums",
        "Removing the tartar with the ultrasonic scaler",
        "Cleaning between the teeth with floss or a small brush",
        "Polishing and applying fluoride",
        "Showing you a brushing method that fits your mouth"
      ],
      duration: "30 to 45 minutes",
      sessions: "One session every 6 months",
      price: "EGP 500 to 900",
      faq: [
        {
          q: "Does cleaning loosen the teeth?",
          a: "No. What comes off is tartar, not enamel. Teeth can feel different afterwards because the gum returns to its normal size and a gap shows."
        },
        {
          q: "Why does it bleed afterwards?",
          a: "Light bleeding for a day or two is normal when the gums were inflamed, and it stops with gentle brushing."
        },
        {
          q: "How often should I have it done?",
          a: "Every 6 months for most people, and every 3 to 4 months with sensitive gums or smoking."
        }
      ]
    },
    "childrens-dentistry": {
      intro: "A child's first visit sets how they feel about the dentist for years. We keep it short and keep the instruments out of sight at first, we talk and look before we do anything, and coloured fillings turn a nervous child into a cooperative one.",
      forWho: [
        "A first visit for a child aged one to three",
        "Decay in the milk teeth",
        "Pain or a swelling in a milk tooth",
        "Fluoride protection and sealants"
      ],
      steps: [
        "A hello and a look, with no instruments at first",
        "Explaining it to the child in play terms",
        "A clean and fluoride protection",
        "A filling or sealant if one is needed",
        "Advice for the parents on brushing and sweets"
      ],
      duration: "20 to 40 minutes",
      sessions: "A visit every 6 months",
      price: "EGP 400 to 1,200 depending on the treatment",
      faq: [
        {
          q: "What age do we start?",
          a: "From the first tooth, and ideally before the first birthday. The first visit is more of an introduction than a treatment."
        },
        {
          q: "What if the child is scared?",
          a: "We split the visit in two and work on one small part each time. We do not force a full visit on a frightened child."
        },
        {
          q: "Milk teeth fall out anyway, why treat them?",
          a: "Decay in a milk tooth affects the permanent tooth underneath and affects chewing, so it is treated."
        }
      ]
    },
    "gum-treatment": {
      intro: "Gum inflammation starts with a little bleeding when you brush. Left alone it leads to the gum receding and the tooth loosening. Treatment goes in stages: a deep clean under the gum, measuring the pockets again, then a care plan for home.",
      forWho: [
        "Repeated bleeding and swelling in the gums",
        "Gums that have pulled back, showing part of the root",
        "Breath that stays bad",
        "Smoking with tartar built up"
      ],
      steps: [
        "Examination and measuring the depth of the gum pockets",
        "A deep clean under the gum under local anaesthetic",
        "Care instructions and a brush that fits the case",
        "Measuring again after 4 to 6 weeks",
        "A follow-up every 3 months in advanced cases"
      ],
      duration: "4 to 8 weeks for the first stage",
      sessions: "Usually two deep-cleaning visits",
      price: "EGP 1,200 to 3,000",
      faq: [
        {
          q: "Does the gum go back to normal?",
          a: "The inflammation settles and the gum reattaches, but recession that has already happened does not reverse. Follow-up keeps it from growing."
        },
        {
          q: "Is the deep clean painful?",
          a: "It is done under local anaesthetic, and afterwards there is mild sensitivity for two days that eases with a sensitive-tooth paste."
        },
        {
          q: "Does smoking matter?",
          a: "Yes. Smoking reduces the blood supply to the gums and slows healing. We say that plainly in the plan."
        }
      ]
    }
  }
};
