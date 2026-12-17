/**
 * Single Source of Truth for Acceleration Church Website
 * Synchronized directly with `./acceleration_church_info.md`.
 *
 * To update pending [TODO] copy, swap church photos, or enable optional sections
 * (YouTube, Upcoming Events, Giving, Phone), edit the fields and `features` flags below.
 */

export interface ServiceSchedule {
  id: string;
  name: string;
  day: string;
  time: string;
  fullLabel: string;
  description: string;
}

export interface G12Pillar {
  step: string;
  title: string;
  subtitle: string;
  description: string;
}

export interface CoreBelief {
  title: string;
  description: string;
}

export interface MinistryItem {
  id: string;
  name: string;
  description: string;
  imageUrl: string;
  imageAlt: string;
  ctaLabel: string;
  inquiryTopic: InquiryTopic;
}

export interface UpcomingEventItem {
  title: string;
  dateTime: string;
  location: string;
  description: string;
}

export interface GivingChannel {
  method: string;
  accountName: string;
  accountNumber: string;
  instructions?: string;
}

export type InquiryTopic =
  | "Plan Your Visit"
  | "General Inquiry"
  | "Join a G12 Cell Group"
  | "Worship / Ministry"
  | "Campus Ministry";

export const INQUIRY_TOPICS: InquiryTopic[] = [
  "Plan Your Visit",
  "General Inquiry",
  "Join a G12 Cell Group",
  "Worship / Ministry",
  "Campus Ministry",
];

export const churchConfig = {
  identity: {
    name: "Acceleration Church",
    affiliation: "Part of the G12 Vision (Government of 12)",
    tagline: "Accelerate leadership ability and spiritual growth journey.",
    category: "Christian Church / Religious Organization",
    heroPhotoUrl: "/images/hero.jpg",
    heroPhotoAlt:
      "Acceleration Church congregation standing together with hands lifted in Sunday worship in Tandag City",
    visitPhotoUrl: "/images/visit.jpg",
    visitPhotoAlt:
      "Warm gathering inside the Acceleration Church sanctuary in Brgy. Mabua, Tandag City",
    // [TODO: Pending from church leadership — replace with official 1–2 paragraphs when finalized]
    aboutParagraphs: [
      "Acceleration Church is a welcoming, Christ-centered community in Brgy. Mabua, Tandag City dedicated to seeing individuals and families transformed by the love, grace, and power of Jesus Christ.",
      "Grounded in the G12 Vision (Government of 12), we walk together as spiritual family—helping every believer grow deeper in God's Word, cultivate authentic fellowship, and accelerate their God-given leadership calling to bless Surigao del Sur and beyond.",
    ],
    // [TODO: Customize core beliefs or G12 Vision values if desired]
    g12Pillars: [
      {
        step: "01",
        title: "Win",
        subtitle: "Reaching Hearts",
        description:
          "Sharing the life-changing Gospel of Jesus with compassion across homes, schools, and workplaces in Tandag City.",
      },
      {
        step: "02",
        title: "Consolidate",
        subtitle: "Rooted in Love",
        description:
          "Walking beside new believers with intentional care and prayer so their faith takes deep, lasting root in Christ.",
      },
      {
        step: "03",
        title: "Disciple",
        subtitle: "Growing Together",
        description:
          "Equipping followers of Jesus through biblical teaching, mentorship, and vibrant G12 small-group community.",
      },
      {
        step: "04",
        title: "Send",
        subtitle: "Empowering Leaders",
        description:
          "Commissioning servant-hearted leaders to disciple others and carry God's presence into every sphere of life.",
      },
    ] as G12Pillar[],
    coreBeliefs: [
      {
        title: "Jesus at the Center",
        description:
          "We believe salvation, restoration, and abundant life are found through faith in Jesus Christ alone.",
      },
      {
        title: "Living Word of God",
        description:
          "We hold the Bible as our authoritative foundation for faith, character, family life, and leadership.",
      },
      {
        title: "Spirit-Led Worship & Prayer",
        description:
          "We gather expecting God's presence to move powerfully as we lift up heartfelt praise and intercession.",
      },
      {
        title: "Every Believer a Leader",
        description:
          "Through the G12 Vision, we believe every Christian is called and equipped to grow, serve, and make disciples.",
      },
    ] as CoreBelief[],
  },

  services: [
    {
      id: "sunday",
      name: "Sunday Service",
      day: "Sundays",
      time: "7:00 AM",
      fullLabel: "Sundays at 7:00 AM",
      description:
        "Start your week in God's house with passionate praise & worship, warm fellowship, and a faith-building message for the whole family.",
    },
    {
      id: "midweek",
      name: "Mid-Week Service",
      day: "Wednesdays",
      time: "7:00 PM",
      fullLabel: "Wednesdays at 7:00 PM",
      description:
        "Pause mid-week to recharge spiritually through Spirit-led worship, corporate prayer, and practical biblical encouragement.",
    },
  ] as ServiceSchedule[],

  location: {
    venueLabel: "Purok Sonny's Farm, Brgy. Mabua",
    cityLine: "Tandag City, 8300, Surigao del Sur, Philippines",
    fullAddress:
      "Purok Sonny's Farm, Brgy. Mabua, Tandag City, 8300, Surigao del Sur, Philippines",
    directionsUrl:
      "https://www.google.com/maps/search/?api=1&query=Purok+Sonny%27s+Farm+Brgy+Mabua+Tandag+City+8300+Surigao+del+Sur+Philippines",
    // [TODO: Paste exact Google Maps embed iframe src URL here when ready to show an interactive embedded map]
    googleMapsEmbedUrl: "",
  },

  // [TODO: Customize first-time guest notes as needed]
  planYourVisit: [
    {
      title: "Come As You Are",
      description:
        "There is no formal dress code—whether you come in casual everyday wear or your Sunday best, you'll feel right at home.",
    },
    {
      title: "Warm Welcome & Arrival",
      description:
        "Arrive 10–15 minutes early at Purok Sonny's Farm, Brgy. Mabua. Our welcoming hosts will greet you, assist with parking, and help you find a comfortable seat.",
    },
    {
      title: "Authentic Family Fellowship",
      description:
        "Expect uplifting worship, practical preaching from Scripture, and genuine people ready to pray with you and connect.",
    },
  ],

  leadership: {
    seniorPastor: {
      name: "Ptr. Dong Montero Samontina",
      role: "Senior Pastor",
      // [TODO: Optional short 2-sentence bio update when finalized]
      bio: "Serving Tandag City with a shepherd's heart for prayer, family restoration, and intentional discipleship, Ptr. Dong leads Acceleration Church in raising Christ-centered leaders through the G12 Vision.",
      photoUrl: "/images/pastor.jpg",
    },
  },

  ministries: [
    {
      id: "worship",
      name: "Worship Ministry",
      description:
        "Leading the congregation into God's presence through passionate, Spirit-led praise and worship during Sunday and Mid-Week services.",
      imageUrl: "/images/ministry-worship.jpg",
      imageAlt:
        "Acceleration Church worship team playing drums, bass, guitar, and leading praise on stage",
      ctaLabel: "Connect with Worship Team",
      inquiryTopic: "Worship / Ministry",
    },
    {
      id: "cell-groups",
      name: "Cell Groups (G12)",
      description:
        "Small-group fellowship and discipleship built on the G12 Vision—helping believers grow spiritually, build authentic community, and develop their leadership potential.",
      imageUrl: "/images/ministry-cell.jpg",
      imageAlt:
        "Members of an Acceleration Church G12 Cell Group gathered in a circle for small-group fellowship and sharing",
      ctaLabel: "Join a G12 Cell Group",
      inquiryTopic: "Join a G12 Cell Group",
    },
    {
      id: "campus",
      name: "Campus Ministry",
      description:
        "Reaching and discipling high school and college students across Tandag City through campus fellowship, mentorship, and raising the next generation of Christ-centered leaders.",
      imageUrl: "/images/ministry-campus.jpg",
      imageAlt:
        "Campus Ministry leader sharing with high school and college students gathered on school bleachers in Tandag City",
      ctaLabel: "Connect with Campus Ministry",
      inquiryTopic: "Campus Ministry",
    },
  ] as MinistryItem[],

  mediaAndSocial: {
    facebookLabel: "Acceleration Church on Facebook",
    facebookUrl: "https://www.facebook.com/accelerationchurch12",
    facebookHandle: "@accelerationchurch",
    messengerLabel: "Acceleration Church",
    messengerUrl: "https://m.me/accelerationchurch12",
    // [TODO: Add YouTube or Podcast URL when available and set features.showYouTube = true]
    youtubeUrl: "",
    youtubeLabel: "Watch on YouTube",
  },

  contact: {
    email: "jamsamonte8@gmail.com",
    // [TODO: Add public church mobile number if desired and set features.showPhone = true]
    phone: "",
  },

  /**
   * Optional section toggles — kept `false` while [TODO] details are pending
   * so the website looks 100% complete and launch-ready immediately.
   */
  features: {
    showYouTube: false,
    showUpcomingEvents: false,
    showGiving: false,
    showPhone: false,
  },

  // [TODO: Add upcoming events and flip features.showUpcomingEvents = true]
  upcomingEvents: [] as UpcomingEventItem[],

  // [TODO: Add GCash, Maya, Bank details, or keep in-person note, then flip features.showGiving = true]
  giving: {
    heading: "Tithes & Offerings",
    subtitle:
      "Partnering together in generosity to advance God's Kingdom in Tandag City.",
    inPersonNote:
      "Tithes and offerings can currently be given in person during our Sunday (7:00 AM) and Wednesday (7:00 PM) services at Brgy. Mabua.",
    channels: [] as GivingChannel[],
  },
};
