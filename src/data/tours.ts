import type { ImageMetadata } from "astro";

// Import all tour images
import downtownTour from "../assets/new-downtown-test.jpg";
import goldenGateVilla from "../assets/GoldenGate_Villa.jpg";
import beachHillHero from "../assets/me-talking-on-a-tour2.jpeg";
import beachHillCard from "../assets/me-talking-on-a-tour2.jpeg";
import surfer from "../assets/hardy-photo-nelly.jpg";
import newSurfHero from "../assets/new-surf-hero2.avif";

// Import surf tour gallery images
import bigWave from "../assets/surf-tour/bigWave_Brocken-Inaglory_wikimediaCommons.jpg";
import brokenInaglory from "../assets/surf-tour/By Brocken Inaglory_wikimediaCommons.jpg";
import cowells from "../assets/surf-tour/Cowells_IMG_7032.jpg";
import cypressPoint from "../assets/surf-tour/CypressPointIMG_0028.jpg";
import img9631 from "../assets/surf-tour/IMG_9631.jpg";
import itsBeach from "../assets/surf-tour/Its_Beach.jpg";
import otter from "../assets/surf-tour/otter.jpg";
import pexelsSurf from "../assets/surf-tour/pexels-steven-bero-2154551604-33281927.jpg";
import surfingClub from "../assets/surf-tour/SurfingClub-Mayo-UCSC.jpg";

// Import heart tour gallery images
import heartImg9251 from "../assets/heart-photos/IMG_9251.jpg";
import heartImg9265 from "../assets/heart-photos/IMG_9265.jpg";
import heartMission from "../assets/heart-photos/mission-santa-cruz_MARELBU-wikimedia.jpg";
import heartSquidRow from "../assets/heart-photos/SquidRow.jpg";
import heartVictorian from "../assets/heart-photos/Victorian.jpg";
import heartWalnutAve from "../assets/heart-photos/walnut-ave.jpg";

// Import beach hill tour gallery images
import beachDelMar from "../assets/beach-hill/DelMar-Theater_IMG_6099-Recovered.jpg";
import beachDowntown from "../assets/beach-hill/downtown2-aaronbrick_wikimedia.jpg";
import beachHindsHouse from "../assets/beach-hill/hinds-house.jpg";
import beachImg0074 from "../assets/beach-hill/IMG_0074.jpg";
import beachImg0083 from "../assets/beach-hill/IMG_0083.jpg";
import beachImg0472 from "../assets/beach-hill/IMG_0472.jpg";
import beachImg1066 from "../assets/beach-hill/IMG_1066.jpeg.jpg";
import beachMission from "../assets/beach-hill/mission-santa-cruz_photo-MARELBU-wikimedia.jpg";
import beachWalnut5 from "../assets/beach-hill/walnut5.jpg";

// TypeScript Interfaces
export interface MeetingPoint {
  name: string;
  url: string;
  embedUrl?: string;
  appleUrl?: string;
}

export interface TourItineraryStop {
  title: string;
  description: string;
  duration?: string;
}

export interface TourFAQ {
  question: string;
  answer: string;
}

export interface TourIncludes {
  included: string[];
  toBring: string[];
  notIncluded?: string[];
}

export interface Tour {
  // Basic Info
  slug: string;
  title: string;
  shortDescription: string; // For cards
  longDescription: string; // For tour page hero

  // Images
  cardImage: ImageMetadata;
  cardImageAlt: string;
  heroImage: ImageMetadata;
  heroImageAlt: string;
  galleryImages: {
    src: ImageMetadata;
    alt: string;
    caption?: string;
  }[];

  // Logistics
  duration: string;
  price: string; // display string, shared by all public tours (PUBLIC_PRICE)
  adultPrice: number;
  schedule: string;
  meetingPoint: MeetingPoint;
  bookingUrl: string;
  fareharborCalendarId?: string;
  byRequest?: boolean; // true = no online booking prompt; guests call, text or email
  analyticsName?: string; // name sent to analytics, if it differs from title

  // Detailed Content
  storytelling: string;
  itinerary: TourItineraryStop[];
  highlights: string[];
  includes: TourIncludes;
  faqs: TourFAQ[];

  // SEO
  seoTitle: string;
  seoDescription: string;
  keywords: string[];

  // Related
  relatedTourSlugs: string[];
}

// Details shared by all three public tours
export const PUBLIC_PRICE =
  "$60 adults · $30 children (ages 6–17) · Kids 5 & under free";
export const GROUP_MINIMUM =
  "2-person minimum for the first booking on a date. Once a tour has a booking, single guests can join.";
export const ACCESSIBILITY =
  "Wheelchair accessible by an alternate route that avoids stairs. Please tell us when booking.";

// Tour Data
export const tours: Tour[] = [
  {
    slug: "downtown-mission-hill",
    title: "Heart of Downtown Santa Cruz Tour",
    shortDescription:
      "Explore Santa Cruz's rich history, architecture, and culture on a relaxed 90-minute walking tour. Led by a knowledgeable local guide.",
    longDescription:
      "Journey through time as we explore downtown Santa Cruz's architectural gems and the historic Mission Hill district. Discover the stories behind the buildings, the people who shaped this coastal town, and the vibrant culture that makes Santa Cruz unique.",

    cardImage: downtownTour,
    cardImageAlt: "Downtown Santa Cruz street scene",
    heroImage: downtownTour,
    heroImageAlt: "Historic downtown Santa Cruz architecture",
    galleryImages: [
      {
        src: heartSquidRow,
        alt: "Squid Row alley",
        caption: "Squid Row - Photo by M. O'Leary",
      },
      {
        src: heartMission,
        alt: "Mission Santa Cruz",
        caption: "Mission Santa Cruz - Photo by MARELBU (Wikimedia)",
      },
      {
        src: heartVictorian,
        alt: "Victorian home",
        caption: "Historic Victorian - Photo by M. O'Leary",
      },
      {
        src: heartWalnutAve,
        alt: "Walnut Avenue",
        caption: "Walnut Avenue - Photo by M. O'Leary",
      },
      {
        src: heartImg9251,
        alt: "Downtown Santa Cruz",
        caption: "Downtown Santa Cruz - Photo by M. O'Leary",
      },
      {
        src: heartImg9265,
        alt: "Historic Santa Cruz building",
        caption: "Historic Santa Cruz - Photo by M. O'Leary",
      },
    ],

    duration: "90 minutes",
    price: PUBLIC_PRICE,
    adultPrice: 60,
    schedule: "Saturdays and Sundays at 1pm, starting January 9, 2027",
    meetingPoint: {
      name: "Abbott Square Market, 725 Front St, Santa Cruz, CA 95060",
      url: "https://www.google.com/maps/search/?api=1&query=Abbott+Square+Market,+725+Front+St,+Santa+Cruz,+CA+95060",
      embedUrl:
        "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3187.4667898953576!2d-122.02546669999998!3d36.9747896!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x808e4026125f9a71%3A0x8ba1abfab596ea05!2sAbbott%20Square%20Market!5e0!3m2!1sen!2sus!4v1764894658764!5m2!1sen!2sus",
      appleUrl:
        "https://maps.apple.com/?q=Abbott+Square+Market&address=725%20Front%20St,%20Santa%20Cruz,%20CA%2095060",
    },
    bookingUrl:
      "https://fareharbor.com/embeds/book/walksantacruz/items/673407/?full-items=yes",
    fareharborCalendarId: "673407",

    storytelling:
      "Discover Santa Cruz the way locals love it — on foot, at a relaxed pace, with stories that bring the streets to life. This guided walking tour connects the city's past and present, from its early mission-era beginnings to its welcoming and creative culture today. Along the way, you'll hear how natural beauty, resilience, and community spirit have shaped Santa Cruz through centuries of change — from the original Ohlone inhabitants to the rebirth that followed the 1989 earthquake. Each stop adds a new layer to the city's unique character. You'll learn in a fun, conversational way as you walk shaded streets, peek into hidden courtyards, and see historic buildings through the eyes of a local who's passionate about this place. Small groups make it personal and flexible — there's time for questions, photos, and a few good stories you won't find in a guidebook. By the end, you'll not only know Santa Cruz — you'll feel it.",

    itinerary: [
      {
        title: "Explore Upper Pacific Ave",
        description:
          "Discover the Cooper House site, iconic Town Clock, and the oldest commercial building on Upper Pacific Avenue. Learn about the architectural heritage and early commerce that shaped downtown.",
      },
      {
        title: "See the Old Santa Cruz Mission Site",
        description:
          "Visit the 1822 adobe—the county's oldest and California's best-preserved Native mission residence. Enjoy stunning downtown views while learning about the complex history of Spanish colonization and the indigenous Ohlone people.",
      },
      {
        title: "Mission Plaza",
        description:
          "Explore how the Mission's plaza became the first business district and town center after 1830s secularization. Understand the transformation from religious center to commercial hub.",
      },
      {
        title: "Stroll down Squid Row",
        description:
          "Walk through this artistic alley that hosted the legendary '80s Calamari Festival. Discover unique architecture, galleries, and the creative spirit that defines Santa Cruz.",
      },
      {
        title: "Santa Cruz City Hall",
        description:
          "Discover the 1937 City Hall and 1940 Civic Auditorium, the city's government and cultural hub. Explore the surrounding gardens and learn about the civic pride that rebuilt Santa Cruz.",
      },
      {
        title: 'Walk Santa Cruz\'s "Garden District"',
        description:
          "Stroll through this walkable neighborhood lined with grand Victorian-era homes and lush gardens. See how Santa Cruz's prosperous families created an elegant residential enclave.",
      },
      {
        title: "Historic Del Mar Theater",
        description:
          "Stroll past this 1936 Art Deco movie palace and listen to the musicians that frequent the Pacific Garden Mall. Experience the vibrant street culture and architectural gems of downtown.",
      },
    ],

    highlights: [
      "Small groups (max 10) make it personal and flexible",
      "Insider tips for local restaurants, coffee, and nearby attractions",
      "Upper Pacific Avenue - Cooper House site, iconic Town Clock, and oldest commercial building",
      "Old Santa Cruz Mission Site - last remaining adobe from the original mission",
      "Mission Plaza - the first business district and town center",
      "Squid Row - artistic alley with unique architecture and galleries",
      "Santa Cruz City Hall - 1937 building with beautiful surrounding gardens",
      'Santa Cruz\'s "Garden District" - grand Victorian-era homes and lush gardens',
      "Historic Del Mar Theater - 1936 Art Deco movie palace and Pacific Garden Mall",
    ],

    includes: {
      included: [
        "Safe, guided walking tour led by a knowledgeable local host",
        "6–7 curated stops featuring Santa Cruz's most historic and scenic landmarks",
        "Engaging stories about the people, places, and events that shaped the city",
        "Small group experience (maximum 10 guests) for a comfortable, personalized pace",
        "Relaxed walking route with frequent stops and plenty of shade",
        "Local tips and recommendations for food, coffee, and nearby attractions",
      ],
      toBring: [
        "Comfortable walking shoes (we'll encounter some stairs and uphill sections)",
        "Water bottle to stay hydrated throughout the tour",
        "Sunscreen, hat, and layered clothing (coastal weather can change quickly)",
        "Camera or smartphone for capturing the beautiful architecture and views",
        "Curiosity and questions - our guides love sharing their knowledge",
      ],
      notIncluded: [
        "Transportation to downtown / Abbott Square",
        "Parking downtown ($1.25 per hour)",
        "Food, coffee, or other refreshments",
        "Gratuities for your guide (optional but appreciated)",
      ],
    },

    faqs: [
      {
        question: "What fitness level is required for this tour?",
        answer:
          "This tour involves moderate walking with some stairs and uphill sections, particularly when ascending Mission Hill. The total distance is approximately 1.5 miles. Most people in reasonable health can comfortably complete the tour. We maintain a relaxed pace with regular breaks for storytelling and photos. Wheelchair accessible by an alternate route that avoids stairs. Please tell us when booking.",
      },
      {
        question: "Is the tour suitable for children?",
        answer:
          "Yes! Children are welcome. Children ages 6–17 are $30, and kids 5 and under are free with a paying adult. Our guides are experienced at engaging younger visitors with interesting stories, fun facts, and interactive elements. However, please note that the tour involves about 90 minutes of walking and some stairs. We recommend this tour for children ages 6 and up who are comfortable walking for extended periods.",
      },
      {
        question: "What happens if it rains or the weather is bad?",
        answer:
          "Tours operate rain or shine! Santa Cruz generally has mild weather year-round, but we recommend checking the forecast and dressing in layers. Light rain won't stop us - we'll provide some tips for staying comfortable. In the rare event of severe weather (heavy rain, high winds, or unsafe conditions), we will contact you at least 2 hours before the tour to reschedule or offer a full refund.",
      },
      {
        question: "Can I book a private tour for my group?",
        answer:
          "Absolutely! We love hosting custom tours for solo travelers, couples, families, friend groups, corporate teams, or special occasions. Tours can be customized to your interests and vision. Call or text 831-275-2566, or email hello@walksantacruz.com to arrange your experience. Check out our Custom Tours page for more ideas and inspiration.",
      },
      {
        question: "Is the tour wheelchair or stroller accessible?",
        answer:
          "Yes! Wheelchair accessible by an alternate route that avoids stairs. Please tell us when booking. The alternate route includes some gentle hills but provides the same engaging stories and beautiful sights. We're happy to discuss any specific mobility needs - just contact us at hello@walksantacruz.com or call 831-275-2566.",
      },
      {
        question: "Where do we meet and is parking available?",
        answer:
          "We meet at Abbott Square Market, 725 Front St, Santa Cruz, CA 95060. There are several parking options nearby: the Locust Street Garage (often the most convenient), metered street parking on side streets, and the Cedar Street Garage. We recommend arriving 10-15 minutes early to find parking. The meeting point is also accessible by Santa Cruz Metro buses if you prefer public transportation.",
      },
      {
        question: "Can I take photos during the tour?",
        answer:
          "Yes, please do! We encourage photos and will pause at scenic spots and architectural highlights to give you time to capture great shots. Your guide can also recommend the best vantage points and may offer to take group photos. Just remember to stay with the group and be mindful of pedestrians and traffic.",
      },
      {
        question: "Do you offer tours in languages other than English?",
        answer:
          "Currently, our scheduled public tours are conducted in English. However, for private tours, we may be able to arrange guides who speak other languages depending on availability. Please contact us with your language needs and we'll do our best to accommodate your group.",
      },
    ],

    seoTitle:
      "Heart of Downtown Santa Cruz Tour | Walk Santa Cruz",
    seoDescription:
      "Explore Santa Cruz history, Victorian architecture, and Mission Hill on a guided 90-minute walking tour. Small groups, expert local guides, fascinating stories. Book your tour today!",
    keywords: [
      "santa cruz walking tour",
      "downtown santa cruz tour",
      "mission hill santa cruz",
      "santa cruz history tour",
      "santa cruz architecture",
      "guided walking tour santa cruz",
      "things to do santa cruz",
      "santa cruz mission tour",
      "victorian architecture santa cruz",
    ],

    relatedTourSlugs: ["surfing-beach-culture", "beach-hill-loop"],
  },

  {
    slug: "beach-hill-loop",
    title: "Beach Hill to Downtown Santa Cruz Loop",
    shortDescription:
      "A 90-minute loop starting at the beach and winding through Beach Hill's historic estates, a hidden staircase locals love, and downtown's Victorian, Craftsman, and Art Deco streets — back to where you started.",
    longDescription:
      "A 90-minute, roughly 2-mile loop through two of Santa Cruz's most distinctive neighborhoods. You'll explore the grand estates of Beach Hill, discover a hidden staircase locals love, wander through downtown's architectural gems, and stroll through the stately Walnut Avenue Victorian neighborhood to complete the journey.",

    cardImage: beachHillCard,
    cardImageAlt: "Beach Hill historic district",
    heroImage: beachHillHero,
    heroImageAlt: "Beach Hill historic district overlooking Monterey Bay",
    galleryImages: [
      {
        src: goldenGateVilla,
        alt: "Golden Gate Villa",
        caption: "Golden Gate Villa - Photo by Eugene Zelenko (Wikimedia)",
      },
      {
        src: beachHindsHouse,
        alt: "Historic Hinds House",
        caption: "Hinds House - Photo by M. O'Leary",
      },
      {
        src: beachImg0074,
        alt: "Beach Hill mansion",
        caption: "Beach Hill Estate - Photo by M. O'Leary",
      },
      {
        src: beachImg0083,
        alt: "Beach Hill historic estates",
        caption: "Beach Hill Historic District - Photo by M. O'Leary",
      },
      {
        src: beachImg0472,
        alt: "Historic Santa Cruz building",
        caption: "Historic Santa Cruz - Photo by M. O'Leary",
      },
      {
        src: beachDelMar,
        alt: "Del Mar Theater",
        caption: "Del Mar Theater - Photo by M. O'Leary",
      },
      {
        src: beachDowntown,
        alt: "Downtown Santa Cruz",
        caption: "Downtown Santa Cruz - Photo by Aaron Brick (Wikimedia)",
      },
      {
        src: beachWalnut5,
        alt: "Walnut Avenue Victorian home",
        caption: "Walnut Avenue - Photo by M. O'Leary",
      },
    ],

    duration: "90 minutes",
    price: PUBLIC_PRICE,
    adultPrice: 60,
    schedule: "By request only — call, text or email us",
    meetingPoint: {
      name: "Patio outside Ideal Bar & Grill, 106 Beach St, Santa Cruz, CA 95060 — at the foot of the Santa Cruz Wharf",
      url: "https://www.google.com/maps/search/?api=1&query=Ideal+Bar+%26+Grill,+106+Beach+St,+Santa+Cruz,+CA+95060",
      embedUrl:
        "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3187.972539412074!2d-122.02585502375406!3d36.96271267220125!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x808e6a9a6826b637%3A0x4ee382bbecb26cc7!2sIdeal%20Bar%20%26%20Grill!5e0!3m2!1sen!2sus!4v1777779736225!5m2!1sen!2sus",
      appleUrl:
        "https://maps.apple.com/?q=Ideal+Bar+%26+Grill&address=106%20Beach%20St,%20Santa%20Cruz,%20CA%2095060",
    },
    bookingUrl:
      "https://fareharbor.com/embeds/book/walksantacruz/items/686749/?full-items=yes",
    fareharborCalendarId: "686749",
    byRequest: true,

    storytelling:
      "A 90-minute, roughly 2-mile loop through two of Santa Cruz's most distinctive neighborhoods — starting at the beach and winding your way back through downtown. Start at the beach and walk up through Beach Hill's historic estates, descend via a hidden staircase locals love, then explore downtown's vibrant streets and architectural gems — Victorian, Craftsman, and Art Deco buildings that survived earthquake and fire. Loop back through the stately Walnut Avenue Victorian neighborhood to complete the journey. On some tours, we've been spontaneously invited inside a historic Victorian-era home — that's the kind of thing that only happens in small groups with a local guide. You'll discover stories of wealthy families who built summer retreats here, how the Beach Boardwalk shaped the city, and how earthquakes and economic shifts transformed Santa Cruz. Perfect for history enthusiasts who want a focused deep-dive into two of the city's most storied neighborhoods.",

    itinerary: [
      {
        title: "Beach Hill Historic District",
        description:
          "Begin among the grand estates of Beach Hill, where wealthy San Francisco families built elaborate summer retreats starting in the 1870s. Learn about the architectural styles, the notable residents, and how this hilltop neighborhood became Santa Cruz's most prestigious address. We'll discuss the 1989 earthquake's impact and the ongoing preservation efforts.",
      },
      {
        title: "Beachfront History & the Boardwalk Story",
        description:
          "With the beach and Boardwalk spread out below us, we explore how Santa Cruz became a beach resort destination. You'll hear the stories of the early pleasure piers, the rise of the Beach Boardwalk, and the role tourism has played in shaping the city's economy and identity for over a century — all from a vantage point that makes the history easy to picture.",
      },
      {
        title: "Downtown Santa Cruz",
        description:
          "Move inland to downtown Santa Cruz, where we'll explore Pacific Avenue's architectural diversity, from Victorian-era buildings to modern post-earthquake reconstruction. Learn about the challenges and triumphs of downtown's evolution and the community spirit that rebuilt this area after 1989.",
      },
      {
        title: "Return Journey",
        description:
          "As we make our way back to the starting point, we'll tie together the themes of the tour and discuss modern Santa Cruz - its challenges, its character, and its future. You'll finish with a comprehensive understanding of this unique coastal city and plenty of recommendations for further exploration.",
      },
    ],

    highlights: [
      "90-minute loop covering two of Santa Cruz's most distinctive neighborhoods",
      "Small group size (maximum 10 people) for personalized attention",
      "Insider recommendations for restaurants, beaches, and hidden local spots",
      "Beach Hill Historic District - grand estates built by San Francisco's wealthy elite in the 1870s",
      "Views and history of the Santa Cruz Beach Boardwalk — California's oldest surviving amusement park",
      "The historic train depot site and rail routes that connected multiple industrial wharves — delivering lime, lumber, leather, produce, and tourists to the booming beach district",
      "Downtown Santa Cruz - Victorian, Craftsman, and Art Deco architecture",
    ],

    includes: {
      included: [
        "Expert local guide with comprehensive knowledge of Santa Cruz history and architecture",
        "90-minute loop covering two of Santa Cruz's most distinctive neighborhoods",
        "Small group size (maximum 10 people) ensuring personalized attention",
        "Elevation changes providing dramatic views and perspectives",
        "Stories connecting Beach Hill, downtown, and the Walnut Avenue Victorian neighborhood",
        "Insider tips on local restaurants, beaches, trails, and attractions",
      ],
      toBring: [
        "Sturdy, comfortable walking shoes (this tour includes hills and stairs)",
        "Water bottle",
        "Sunscreen, hat, and layered clothing (weather can vary from beach to hilltop)",
        "Camera for capturing architecture, historic details, and neighborhood character",
      ],
      notIncluded: [
        "Food and beverages (though we'll point out excellent options)",
        "Gratuities for your guide (optional but appreciated)",
        "Transportation to and from the meeting point",
        "Entry to buildings or museums (exterior viewings only)",
      ],
    },

    faqs: [
      {
        question: "What fitness level do I need?",
        answer:
          "This 90-minute tour covers approximately 2 miles with some elevation change — hills and a staircase or two. We keep a relaxed pace with regular stops for storytelling and photos. Most people in reasonable health handle it comfortably. Wheelchair accessible by an alternate route that avoids stairs. Please tell us when booking.",
      },
      {
        question:
          "How is this different from your Downtown & Mission Hill tour?",
        answer:
          "The Beach Hill Loop adds the Beach Hill Historic District and beachfront history to the downtown experience. Instead of heading up to Mission Hill, we start at the beach, climb through Beach Hill's grand estates, descend via a hidden staircase, and explore downtown before looping back through the Walnut Avenue Victorian neighborhood. Both tours are 90 minutes — this one trades Mission Hill for Beach Hill and a longer stretch of downtown.",
      },
      {
        question: "Is this tour family-friendly?",
        answer:
          "Yes, children are welcome! Children ages 6–17 are $30, and kids 5 and under are free with a paying adult. It's best suited for children age 8 and up who are comfortable with walking and a few hills. Our guides are skilled at engaging younger participants. For families with younger kids, we recommend a private tour that we can customize to your needs.",
      },
      {
        question: "What time should I arrive and where exactly do we meet?",
        answer:
          "We'll confirm the exact meeting time and location when you book. We meet at the patio outside Ideal Bar & Grill, 106 Beach St, Santa Cruz, CA 95060 — at the foot of the Santa Cruz Wharf. Look for your guide with a Walk Santa Cruz sign. Parking is available along nearby streets — we recommend arriving 15-20 minutes early.",
      },
      {
        question: "What if I need to leave the tour early?",
        answer:
          "While we hope you'll stay for the full experience, we understand that sometimes plans change. Since this is a loop tour starting and ending near the beach, you're welcome to depart at any point. Just let your guide know. However, please note that we cannot provide refunds for partial participation.",
      },
      {
        question: "Can I bring my dog?",
        answer:
          "We love dogs, but for the comfort and safety of all participants, we ask that you leave pets at home for our public group tours. However, dogs are welcome on private tours if all participants agree! Contact us to arrange a private dog-friendly tour experience.",
      },
      {
        question: "Do you take breaks during the tour?",
        answer:
          "Yes — we stop at each major location for storytelling, photos, and a chance to catch your breath. The tour is designed to be enjoyable, not exhausting. There are limited public restrooms along the route, so we recommend using facilities before the tour begins.",
      },
      {
        question: "Is this tour good for visitors or better for locals?",
        answer:
          "Both! Visitors love this tour because it provides a comprehensive introduction to Santa Cruz - you'll leave understanding the city's layout, history, and character. Locals are often amazed by how much they didn't know about their own city. Many residents tell us this tour gave them a completely new appreciation for Santa Cruz. Whether you're a first-time visitor or a long-time local, you'll discover fascinating stories and perspectives.",
      },
    ],

    seoTitle: "Beach Hill to Downtown Santa Cruz Loop | Walk Santa Cruz",
    seoDescription:
      "90-minute Santa Cruz walking tour from Beach Hill through downtown. Explore historic estates, Victorian architecture, hidden staircases, and the stories that shaped the city.",
    keywords: [
      "santa cruz walking tour",
      "beach hill santa cruz",
      "santa cruz architecture tour",
      "downtown santa cruz tour",
      "santa cruz history",
      "beach hill mansions",
      "guided tour santa cruz",
    ],

    relatedTourSlugs: ["surfing-beach-culture", "downtown-mission-hill"],
  },

  {
    slug: "surfing-beach-culture",
    title: "Santa Cruz Surf Walk: History & Culture Tour",
    analyticsName: "Santa Cruz Surf Walk - History & Culture Tour",
    shortDescription:
      "Experience Santa Cruz through its surf history, beach culture, and coastal wildlife on a fun 90-minute guided walk along the waterfront.",
    longDescription:
      "Dive into the heart of surf culture at its West Coast birthplace. This oceanfront tour explores how surfing shaped Santa Cruz's identity and continues to define our coastal community today.",

    cardImage: newSurfHero,
    cardImageAlt: "Surfer at Santa Cruz beach",
    heroImage: newSurfHero,
    heroImageAlt: "Surfing culture in Santa Cruz",
    galleryImages: [
      {
        src: cowells,
        alt: "Cowell Beach surf spot",
        caption: "Cowell Beach - Photo by M. O'Leary",
      },
      {
        src: surfer,
        alt: "Surfer at Santa Cruz",
        caption: "Santa Cruz Surfer - Photo by Dave Nelson",
      },
      {
        src: bigWave,
        alt: "Big wave at Steamer Lane",
        caption: "Steamer Lane - Photo by Brocken Inaglory (Wikimedia)",
      },
      {
        src: otter,
        alt: "Sea otter in kelp",
        caption: "Sea Otter - Photo by David Ledig, BLM",
      },
      {
        src: cypressPoint,
        alt: "Cypress Point coastline",
        caption: "Cypress Point - Photo by M. O'Leary",
      },
      {
        src: img9631,
        alt: "Santa Cruz coastal view",
        caption: "Santa Cruz Coast - Photo by M. O'Leary",
      },
      {
        src: brokenInaglory,
        alt: "Surfing at Santa Cruz",
        caption: "Santa Cruz Surfing - Photo by Brocken Inaglory (Wikimedia)",
      },
      {
        src: pexelsSurf,
        alt: "Surfer on wave",
        caption: "Surfing - Photo by Steven Bero (Pexels)",
      },
      {
        src: surfingClub,
        alt: "Surfing Club at UCSC",
        caption: "Surfing Club 1941 - Mayo collection, UCSC Digital Archives",
      },
    ],

    duration: "90 minutes",
    price: PUBLIC_PRICE,
    adultPrice: 60,
    schedule: "Saturdays and Sundays at 10am, starting January 9, 2027",
    meetingPoint: {
      name: "Patio outside Ideal Bar & Grill, 106 Beach St, Santa Cruz, CA 95060 — at the foot of the Santa Cruz Wharf",
      url: "https://www.google.com/maps/search/?api=1&query=Ideal+Bar+%26+Grill,+106+Beach+St,+Santa+Cruz,+CA+95060",
      embedUrl:
        "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3187.972539412074!2d-122.02585502375406!3d36.96271267220125!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x808e6a9a6826b637%3A0x4ee382bbecb26cc7!2sIdeal%20Bar%20%26%20Grill!5e0!3m2!1sen!2sus!4v1777779736225!5m2!1sen!2sus",
      appleUrl:
        "https://maps.apple.com/?q=Ideal+Bar+%26+Grill&address=106%20Beach%20St,%20Santa%20Cruz,%20CA%2095060",
    },
    bookingUrl:
      "https://fareharbor.com/embeds/book/walksantacruz/items/686192/?full-items=yes",
    fareharborCalendarId: "686192",

    storytelling:
      "In 1885, three Hawaiian princes rode waves at the San Lorenzo Rivermouth — and mainland American surfing was born. This is the only tour that walks you to that exact spot and tells you the full story. Santa Cruz isn't just a surf town — it's THE surf town. This is where mainland surfing in America truly began, where wetsuit innovation flourished, and where surf culture evolved from Hawaiian roots into the phenomenon it is today. On this oceanfront journey, you'll walk in the footsteps of legends — from those three Hawaiian princes to the modern shapers and surfers who continue to push the sport forward. We'll explore iconic surf spots, learn to read the waves and conditions, discover the innovations that flourished in Santa Cruz (like wetsuit and skateboard technology), and understand how surf culture permeates every aspect of this coastal community. Along the way, you'll also encounter sea lions, harbor seals, seabirds, and maybe even dolphins or whales, experiencing the vibrant marine ecosystem that makes Santa Cruz special. This tour isn't just about surfing history — it's about understanding how the ocean shapes everything about life in this unique coastal town.",

    itinerary: [
      {
        title: "Main Beach & Hawaiian Surf Origins",
        description:
          "Begin at Main Beach, where three Hawaiian princes introduced surfing to mainland America in 1885. Learn about the deep Hawaiian roots of surf culture, the significance of these early demonstrations, and how Santa Cruz became the birthplace of mainland surfing. We'll discuss wave patterns, beach geology, and what makes this beach special.",
      },
      {
        title: "Beach Culture & the Boardwalk Story",
        description:
          "With the Santa Cruz Beach Boardwalk visible along the shore, we cover how California's oldest surviving amusement park (opened 1907) shaped beach culture and tourism. You'll hear the connection between leisure, surfing, and the development of Santa Cruz as a beach destination — including the evolution of swimwear, beach activities, and coastal recreation.",
      },
      {
        title: "Cowell Beach & Beginner Surf Culture",
        description:
          "Visit Cowell Beach, Santa Cruz's premier beginner surf spot and the birthplace of longboarding renaissance. Learn why this break is perfect for learning, how surf schools operate here, and the etiquette and culture of surfing. We'll watch surfers in action and discuss what you're seeing - wave selection, positioning, and technique.",
      },
      {
        title: "Steamer Lane Overlook",
        description:
          "Stand at one of the world's most famous surf spots and watch skilled surfers tackle powerful waves. Learn about the different breaks (The Point, The Slot, Middle Peak), the history of big wave surfing here, and the territorial surf culture that developed. Hear stories of legendary surfers and the innovations that came from this wave.",
      },
      {
        title: "Surfing Museum & Innovations",
        description:
          "Visit the area around the Santa Cruz Surfing Museum (time permitting, we may enter if open) to discuss the evolution of surfboard design, the invention of the modern wetsuit by Jack O'Neill right here in Santa Cruz, and the technological innovations that made year-round surfing possible in cold Northern California waters.",
      },
      {
        title: "Lighthouse Point & Marine Wildlife",
        description:
          "Explore Lighthouse Point, watching for sea lions, harbor seals, sea otters, and diverse seabirds. Learn about the Monterey Bay National Marine Sanctuary, seasonal marine life patterns (including migrating whales), and the ecological importance of this coastal environment. Understand how surfing culture includes ocean stewardship and conservation.",
      },
      {
        title: "West Cliff Drive & Surf Spot Tour",
        description:
          "Walk along the scenic West Cliff Drive, identifying various surf breaks and discussing what makes each unique. Learn to read wave conditions, understand swell direction and tide impacts, and appreciate the geography that makes Santa Cruz one of the world's premier surf destinations. Discuss modern surf culture, contests, and the local shapers who continue to innovate.",
      },
    ],

    highlights: [
      "See the spot where surfing was introduced to mainland America by Hawaiian princes in 1885",
      "Learn to identify surf breaks and read ocean conditions",
      "Insider tips on surf shops, viewing spots, and local surf traditions",
      "The story of the Santa Cruz Beach Boardwalk — where Duke Kahanamoku once demonstrated his legendary water feats",
      "Cowell Beach - premier beginner surf spot and longboarding renaissance birthplace",
      "Steamer Lane - world-famous surf break with multiple peaks (The Point, The Slot, Middle Peak)",
      "Hear stories about surf pioneers: Jack O'Neill, Sam Reid, Dorothy Becker, and legends of today",
      "Lighthouse Point - marine wildlife viewing: sea lions, seals, otters, and migrating whales",
      "Santa Cruz Surfing Museum - historic photos, artifacts, and stories (if open)",
      `West Cliff Drive — scenic tour of various surf breaks and coastal geography; opening scene location for <a href="https://www.santacruz.org/lostboys/" target="_blank" rel="noopener noreferrer">The Lost Boys (1987)</a>`,
      "Small group experience (maximum 10 people) for personalized attention",
    ],

    includes: {
      included: [
        "Expert guide knowledgeable about surf history, culture, and marine life",
        "Oceanfront walking route with spectacular coastal views",
        "Small group experience (maximum 10 people) for personalized attention",
        "Live surfing observation at multiple world-class surf spots",
        "Marine wildlife viewing opportunities (sea lions, seals, otters, birds)",
        "Learn to identify surf breaks and read ocean conditions",
        "Insider knowledge of local surf culture, shops, and traditions",
        "Photo opportunities at iconic Santa Cruz coastal landmarks",
      ],
      toBring: [
        "Comfortable walking shoes suitable for paved paths — there is one hill",
        "Water bottle to stay hydrated",
        "Layered clothing - it can be cool and windy along the coast even on warm days",
        "Windbreaker or light jacket recommended",
        "Sunscreen and sunglasses (ocean reflection intensifies sun exposure)",
        "Camera or binoculars for wildlife viewing and surfing photos",
        "Hat that won't blow away in coastal winds",
        "Curiosity about surf culture and ocean ecology",
      ],
      notIncluded: [
        "Surfboard rental or surf lessons (we're learning about surfing, not doing it)",
        "Entry to the Surfing Museum (though we discuss it; entrance is donation-based)",
        "Food and beverages",
        "Gratuities for your guide (optional but appreciated)",
        "Transportation to and from meeting point",
        "Wetsuit or surf gear",
      ],
    },

    faqs: [
      {
        question: "Do I need to know how to surf to enjoy this tour?",
        answer:
          "Not at all! This tour is perfect for non-surfers who want to understand surf culture and appreciate what they're seeing when they watch surfers. It's equally enjoyable for experienced surfers who want to learn the history and local knowledge of Santa Cruz surf spots. We explain everything in accessible terms and help you understand what makes surfing and surf culture so special.",
      },
      {
        question: "Will I get to try surfing on this tour?",
        answer:
          "This is a walking tour focused on surf history, culture, and observation rather than a surf lesson. We don't include hands-on surfing. However, we can recommend excellent surf schools in Santa Cruz if you'd like to book a lesson separately! Many guests do this tour first to understand the culture and spots, then book a surf lesson afterward.",
      },
      {
        question: "What's the terrain like? Is it hilly?",
        answer:
          "The route follows paved paths along West Cliff Drive and the beach — you can see the ocean the entire time. There is one notable hill, but the views make it worth it. The main considerations are distance (about 2 miles over 90 minutes) and potential coastal winds. If you can comfortably walk for 90 minutes, you'll be fine. Wheelchair accessible by an alternate route that avoids stairs. Please tell us when booking.",
      },
      {
        question: "What if there are no surfers out when we visit?",
        answer:
          "Santa Cruz has surfers in the water nearly every day of the year! The beauty of places like Cowell Beach and Steamer Lane is that they're popular and consistent, so you'll almost certainly see surfing action. However, conditions vary - some days might have just a few surfers, other days dozens. Your guide will explain what you're seeing regardless of crowd size and discuss what different conditions mean for surfing.",
      },
      {
        question: "When is the best time of year for this tour?",
        answer:
          "Each season offers something unique! Fall and winter typically bring bigger swells and more dramatic surfing at Steamer Lane, plus migrating gray whales (December-April). Spring and summer offer calmer conditions, warmer weather, and great beginner surfing at Cowell. Marine life is present year-round. Really, any time is good!",
      },
      {
        question: "Will we see whales or other marine life?",
        answer:
          "Marine life sightings vary by season and luck! Sea lions and harbor seals are present nearly year-round. Gray whales migrate past from December through April, and humpback whales are often seen May through November. Dolphins are possible any time. Sea otters frequent kelp beds near the coast. Pelicans and seabirds are abundant. While we can't guarantee specific wildlife sightings, we'll keep our eyes open and your guide will help you spot and identify any animals we see.",
      },
      {
        question: "Is this tour appropriate for children?",
        answer:
          "Yes! Kids often love this tour because there's so much to see — surfers, sea lions, waves, and more. There is one hill along the route, but no stairs, and we keep a relaxed pace. Adults are $60 and children ages 6–17 are $30; kids 5 and under are free with a paying adult. Children who are interested in the ocean, animals, or surfing will be especially engaged. Our guides are great at pointing out exciting sights and explaining things in kid-friendly ways.",
      },
      {
        question: "Can we stop at the Surfing Museum?",
        answer:
          "We visit the area around the museum and discuss its contents and significance. Depending on timing and the museum's hours (it's run by volunteers with limited hours), we may be able to briefly step inside. However, this isn't guaranteed. The museum is small, free (donations appreciated), and worth returning to on your own if you want to spend more time exploring the exhibits.",
      },
      {
        question:
          "What if I want to buy surf gear or learn more after the tour?",
        answer:
          "Perfect! Your guide will share recommendations for local surf shops, surf schools, and resources for learning more. Santa Cruz has numerous excellent surf shops with knowledgeable staff, and several surf schools offering lessons for all ages and abilities. We can point you toward the best options based on your interests and experience level.",
      },
    ],

    seoTitle:
      "Santa Cruz Surf Walk: History & Culture Tour | Walk Santa Cruz",
    seoDescription:
      "Explore Santa Cruz surfing history, watch surfers at legendary Steamer Lane, spot marine wildlife, and discover beach culture on this 90-minute oceanfront walking tour. Expert guides, small groups.",
    keywords: [
      "santa cruz surf tour",
      "steamer lane tour",
      "santa cruz surfing history",
      "beach culture tour",
      "santa cruz coastal tour",
      "surfing museum santa cruz",
      "west cliff drive tour",
      "marine wildlife tour santa cruz",
      "santa cruz ocean tour",
      "guided surf tour",
    ],

    relatedTourSlugs: ["downtown-mission-hill", "beach-hill-loop"],
  },
];

// Helper function to get tour by slug
export function getTourBySlug(slug: string): Tour | undefined {
  return tours.find((tour) => tour.slug === slug);
}

// Helper function to get related tours
export function getRelatedTours(tourSlug: string): Tour[] {
  const tour = getTourBySlug(tourSlug);
  if (!tour) return [];

  return tour.relatedTourSlugs
    .map((slug) => getTourBySlug(slug))
    .filter((t): t is Tour => t !== undefined);
}
