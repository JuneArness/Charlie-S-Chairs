/* ==========================================================================
   CHARLIE'S CHAIRS | data.js : website settings
   --------------------------------------------------------------------------
   1. CONNECTION: paste the two values from Supabase > Project Settings > API Keys.
      The publishable key is public by design. NEVER paste the secret /
      service_role key anywhere in this website.
   2. Everything else (inventory, fabrics, projects, videos, FAQs, hours,
      YouTube channel, policies) is managed in the Admin page: admin.html.
   3. The contact details below are only a fallback shown until the site is
      connected. Once connected, the Admin page Settings are used instead.
   Keep text inside "double quotes"; every list item ends with a comma except
   the last one.
   ========================================================================== */
window.CC = {
  supabaseUrl: "https://uyceuunvlrwvdahzlwre.supabase.co",
  supabaseKey: "sb_publishable_oyHQ2MQly0QQA4zHfDdYTQ_dsaWc0Cc",
  // Charlie's Chairs shares the A MAE Zing Deals Supabase project, so its data
  // lives in its own "charlies" schema. Leave this as is.
  supabaseSchema: "charlies",

  // The award-winning chair on the home page. Fill in "award" once Charles
  // confirms it, e.g. "Best in Show, 2024 Michigan Upholstery Expo".
  featured: {
    label: "Award-Winning Piece",
    award: ""
  },

  // Fallback contact details, as printed on Charles's business card.
  fallback: {
    business_name: "Charlie’s Chairs",
    owner_name: "Charles Parks",
    phone: "616-655-5225",
    email: "parkscharles838@gmail.com",
    address_line: "436 Northpark NE",
    city_state_zip: "Grand Rapids, MI 49525",
    address_confirmed: false,
    hours: "",
    service_area: "",
    youtube_channel_url: ""
  },

  // Choices on the quote form (edit freely).
  projectTypes: ["Reupholstery", "Restoration", "Custom build", "Fabric inquiry", "Other"],
  furnitureTypes: ["Chair", "Sofa", "Loveseat", "Sectional", "Ottoman", "Dining set", "Headboard", "Bench", "Commercial seating", "Other"],
  budgetRanges: ["Not sure yet", "Under $500", "$500 – $1,000", "$1,000 – $2,500", "$2,500 – $5,000", "$5,000+"],

  // EVENTS (Events page + the banner on the home page).
  // Add a new event by copying one { ... } block. Dates are YYYY-MM-DD.
  // An event moves to "Past events" automatically the day after its date.
  // Photos are files in this folder: "event-mal-01.jpg" needs a matching
  // "event-mal-01-sm.jpg" (smaller copy for phones).
  events: [
    {
      title: "Material Activation Lab: Leather",
      date: "2026-12-04",
      time: "6–9 pm",
      summary: "An evening of hands-on leatherwork: cutting, layering and piecing real hides and scraps into something new.",
      // What Charles is doing at this event, in one line (leave blank to hide).
      role: "",
      tickets: [
        { label: "publicthread.org", url: "https://www.publicthread.org" },
        { label: "publicthreadlab.org", url: "https://www.publicthreadlab.org" }
      ],
      flyer: { src: "event-mal-flyer.jpg", alt: "Event flyer: Material Activation Lab, Leather. December 4th, 6 to 9 pm. Tickets on sale now at publicthread.org or publicthreadlab.org, printed over a mustard leather hide." },
      photosTitle: "A leather ocean, piece by piece",
      photosIntro: "A wall piece in progress: a deep-blue hide for the water, cognac and mustard leather for the sea floor, and suede sea turtles, starfish, a crab, seagrass and a school of fish.",
      photos: [
        { src: "event-mal-01.jpg", alt: "The full leather ocean scene laid out on a work table: fish, sea turtles, starfish, a crab, seagrass and rocks on a blue leather background" },
        { src: "event-mal-02.jpg", alt: "Close-up of yellow leather fish with button eyes, green suede sea turtles and a red crab over cognac and mustard leather hills" },
        { src: "event-mal-03.jpg", alt: "The left side of the scene: a blue fish, a school of small gray fish and a dark creature peeking out from gray leather rocks" },
        { src: "event-mal-04.jpg", alt: "Right side of the scene: yellow and dark seagrass, three sea turtles and a starfish on a mustard leather dune" },
        { src: "event-mal-05.jpg", alt: "A school of gray suede fish swimming above the cognac leather sea floor, with a red crab and seagrass" },
        { src: "event-mal-06.jpg", alt: "Angled view of the whole piece showing the layered leather rocks and sea floor" },
        { src: "event-mal-07.jpg", alt: "An early stage of the piece: just the blue water, two leather hills, dark seagrass and one sea turtle" },
        { src: "event-mal-08.jpg", alt: "Close-up of the glossy cognac leather hill being placed on the blue background" },
        { src: "event-mal-09.jpg", alt: "The finished scene photographed lengthwise from one end of the table" }
      ]
    }
  ],

  // PIECES FOR SALE listed straight from this file (Shop page + home page).
  // They show even before the database is connected. Pieces added later in
  // the Admin page appear alongside these.
  // When one sells, change its status to "sold" (or "reserved" if on hold).
  // Prices are in dollars. Photos are files in this folder; the first one is
  // the thumbnail. Leave a field "" to hide it.
  pieces: [
    {
      slug: "working-mans-chair",
      title: "The Carhartt Working Man’s Chair",
      category: "Chair",
      price: 4350,
      status: "available",
      description: "Prize-winning piece. A flared-arm chair reworked with genuine Carhartt workwear: the bib of a pair of black overalls, buckled straps and all, runs up the inside back, the seat of the overalls covers the cushion, and the back pockets finish the outside back. A Carhartt pouch hangs from the arm. Framed with brass nailhead trim on a black reeded frame.",
      materials: "Repurposed Carhartt workwear, brass nailhead trim",
      dimensions: "",
      condition: "",
      finish: "Black",
      images: ["shop-workingman-01.jpg", "shop-workingman-02.jpg", "shop-workingman-03.jpg", "shop-workingman-04.jpg", "shop-workingman-05.jpg"]
    },
    {
      slug: "ocean-ottoman",
      title: "Ocean-Themed Ottoman",
      category: "Ottoman",
      price: 485,
      status: "available",
      description: "A round ottoman covered in deep blue with a hand-cut undersea scene all the way around: a yellow fish and a blue fish with button eyes, a sea turtle, coral, seagrass, starfish on a cognac sea floor, and a rocky cave with a few sparkles inside. Built by Charles from the frame up (last photo).",
      materials: "Leather and suede appliqué",
      dimensions: "",
      condition: "",
      finish: "",
      images: ["shop-ocean-01.jpg", "shop-ocean-02.jpg", "shop-ocean-03.jpg", "shop-ocean-04.jpg", "shop-ocean-05.jpg"]
    }
  ],

  developerCredit: "Website by SAP Development Solutions, LLC"
};
