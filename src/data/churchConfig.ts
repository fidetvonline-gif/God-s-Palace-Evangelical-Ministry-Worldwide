import type { ChurchActivityItem } from '../utils/churchLogic';

/**
 * CENTRAL CHURCH CONTENT CONFIGURATION — GOD'S PALACE EVANGELICAL MINISTRY WORLDWIDE (GPEMWW)
 * ---------------------------------------------------------------------------
 * Core church details, address, phone, email, bank transfer details, Facebook link,
 * and ministry photography are sourced directly from the ministry's official records.
 */

export interface LeadershipMember {
  id: string;
  name?: string;
  departmentTag?: string;
  role: string;
  isSeniorPastor?: boolean;
  photo?: string;
  photoAlt?: string;
  photoPosition?: string;
  bio: string;
  email?: string;
}

export interface ServiceItem {
  id: string;
  name: string;
  day: string;
  time: string;
  venue: string;
  description: string;
  featuredOnHome?: boolean;
}

export type MinistryIconKey =
  | 'music'
  | 'door'
  | 'sparkles'
  | 'baby'
  | 'heart-handshake'
  | 'compass'
  | 'radio'
  | 'hand-helping'
  | 'users'
  | 'shield-check';

export interface MinistryItem {
  id: string;
  name: string;
  icon: MinistryIconKey;
  purpose: string;
  description: string;
  schedule?: string;
  contactInfo?: string;
  image?: string;
  featured?: boolean;
}

export interface BeliefItem {
  title: string;
  summary: string;
}

export interface InternationalPresenceItem {
  id: string;
  country: string;
  regionLabel: string;
  statusLabel: string;
  legalName: string;
  registrationNumber?: string;
  registryJurisdiction?: string;
  registeredDate?: string;
  address?: string;
  phone?: string;
  phoneHref?: string;
  email: string;
  summary: string;
}

export const CHURCH_MEDIA = {
  logo: '/src/assets/images/gpemww_logo.png',
  heroCross: '/src/assets/images/hero_white_cross_1796559511428.jpg',
  heroChurchExterior: '/src/assets/images/gpemww_hero_church_exterior.jpg',
  heroSanctuary: '/src/assets/images/gpemww_hero_sanctuary_1795464580386.jpg',
  communityFellowship: '/src/assets/images/gpemww_fb_congregation.jpg',
  pastorPortrait: '/src/assets/images/gpemww_overseer_8j4chRxV.jpg',
  pastorMinistry: '/src/assets/images/gpemww_fb_hero_sanctuary.jpg',
  pastorWithMembers: '/src/assets/images/gpemww_pastor_members.jpg',
  worshipChoir: '/src/assets/images/gpemww_fb_choir.jpg',
  worshipBand: '/src/assets/images/gpemww_fb_worship_band.jpg',
  sanctuaryPrayer: '/src/assets/images/gpemww_fb_scripture_prayer.jpg',
  familyFirstHome: '/src/assets/images/gpemww_first_family.jpg',
  prayerKneeling: '/src/assets/images/gpemww_fb_prayer_kneeling.jpg',
  charityPresentation:
    '/src/assets/images/charity_presentation_children_families_1.jpg',
  leadershipMummyGo: '/src/assets/images/leadership_mummy_go.jpg',
  leadershipSamuelBako: '/src/assets/images/leadership_samuel_bako.jpg',
  leadershipMonarchGbakeji: '/src/assets/images/leadership_monarch_gbakeji.jpg',
} as const;

export const churchConfig = {
  identity: {
    name: "God's Palace Evangelical Ministry Worldwide",
    headerName: "God's Palace Evangelical Ministry",
    shortName: 'GPEMWW',
    welcomeHeadline: 'A Sanctuary of Purpose, Worship, and Grace.',
    welcomeSubtext:
      "Welcome to God's Palace Evangelical Ministry Worldwide (GPEMWW)—a Christ-centered church family headquartered in Ikot Anwa, Ukana, Nigeria with our approved and registered Canada Church Office at 15370 Danby Rd, Georgetown ON L7G 0N2, Canada.",
    themeTitle: 'City of the Great King · Purposeful Living',
    themeScripture: 'GPEMWW',
    scriptureQuote:
      'In the journey of life, do not walk without a purpose—purpose in Christ is the key to a fulfilled life.',
    introTitle: "God's Palace Evangelical Ministry Worldwide",
    introParagraph:
      "Founded by Rev. Dr. Anthony Agbonmwanre Omorogieva, God's Palace Evangelical Ministry Worldwide (City of the Great King) is headquartered along Federal Polytechnic Ukana Annex Campus Road in Ikot Anwa (Ukana Ikot Ntuen), Essien Udim LGA, Akwa Ibom State, Nigeria, and serves North America from our approved and registered Canada office at 15370 Danby Rd, Georgetown ON L7G 0N2, Canada.",
  },

  contact: {
    addressLine1: 'Federal Polytechnic Ukana Annex Campus Road',
    cityStateZip: 'Ikot Anwa (Ukana Ikot Ntuen), Essien Udim LGA, Akwa Ibom State, Nigeria',
    fullAddress:
      'Federal Polytechnic Ukana Annex Campus Road, Ikot Anwa (Ukana Ikot Ntuen), Essien Udim LGA, Akwa Ibom State, Nigeria',
    phone: '08136958098',
    phoneHref: 'tel:+2348136958098',
    canadaAddressLine1: '15370 Danby Rd',
    canadaCityStateZip: 'Georgetown ON L7G 0N2, Canada',
    canadaAddress: '15370 Danby Rd, Georgetown ON L7G 0N2, Canada',
    canadaPhone: '+1 (437) 992-7441',
    email: 'gpemww@gmail.com',
    prayerEmail: 'gpemww@gmail.com',
    whatsappNumber: '+2348136958098',
    whatsappDisplay: '08136958098',
    whatsappPrefill:
      "Hello God's Palace Evangelical Ministry Worldwide (GPEMWW), I would like to connect with the church.",
    officeHours: 'Nigeria & Canada Offices · Call, Email, or WhatsApp',
    sundaySummary: 'Ikot Anwa, Nigeria · Georgetown, ON, Canada',
    facebookUrl: 'https://www.facebook.com/profile.php?id=100080364799775',
    youtubeUrl: 'https://youtube.com/@gpemww',
    socials: [
      {
        label: 'Facebook',
        href: 'https://www.facebook.com/profile.php?id=100080364799775',
      },
      {
        label: 'YouTube',
        href: 'https://youtube.com/@gpemww',
      },
    ],
  },

  about: {
    overview:
      "God's Palace Evangelical Ministry Worldwide (City of the Great King) is a Christian organization dedicated to evangelism, sound biblical teaching, fervent intercession, youth empowerment, and equipping believers to excel in both faith and career.",
    history: [
      "Driven by a divine mandate to raise purposeful, spiritually grounded, and impactful believers, Rev. Dr. Anthony Agbonmwanre Omorogieva established God's Palace Evangelical Ministry Worldwide (City of the Great King) in Ukana, Essien Udim Local Government Area, Akwa Ibom State.",
      'Located along the Federal Polytechnic Ukana Annex Campus Road in Ikot Anwa (Ukana Ikot Ntuen), the ministry continues to serve as a welcoming spiritual home for families, professionals, and the vibrant student community.',
    ],
    akaName: 'City of the Great Kings',
    vision:
      'To reach out to our community and the world at large evangelically, operate co-education schools, operate a profitable business, and be an agent of growth and development.',
    visionPoints: [
      'To reach out to our community and the world at large evangelically.',
      'To operate co-education schools.',
      'To operate a profitable business.',
      'To be an agent of growth and development.',
    ],
    mission:
      'To reach out to the lost souls in the world, make disciples that follow the way of Christ, teach godly principles (Matt 28:19–20), restore the less privileged, and care for widows/widowers and orphans.',
    missionPoints: [
      'To reach out to the lost souls in the world.',
      'To make disciples that will follow the way of Christ.',
      'To teach the disciples godly principles. (Matt 28:19–20)',
      'To restore the less privileged to their original position of destiny in life.',
      'To care for the widows/widowers.',
      'To care for the orphans.',
    ],
    beliefs: [
      {
        title: 'The Holy Scriptures',
        summary:
          'We believe the Holy Bible is the inspired, infallible, and authoritative Word of God, and our sure foundation for faith, doctrine, and daily Christian living.',
      },
      {
        title: 'The Triune God',
        summary:
          'We confess one eternal, sovereign God revealed in three Persons—God the Father, God the Son, and God the Holy Spirit.',
      },
      {
        title: 'Salvation Through Jesus Christ',
        summary:
          'We believe salvation, forgiveness, and new life in Christ are received by grace through faith in the Lord Jesus Christ, His death, and His resurrection.',
      },
      {
        title: 'Evangelism, Prayer & Fellowship',
        summary:
          'We believe the church is called to fervent intercession, Spirit-led worship, mutual care among believers, and proclaiming the gospel across nations.',
      },
    ] as BeliefItem[],
    coreValues: [
      {
        title: 'Living With Divine Purpose',
        description:
          'Encouraging every believer to discover and fulfill God’s purpose in their spiritual, family, and daily life.',
      },
      {
        title: 'Wholehearted Worship',
        description:
          'Gathering with joyful praise, sanctuary choir ministration, and reverence before God.',
      },
      {
        title: 'Sound Biblical Teaching',
        description:
          'Opening the Scriptures clearly to equip believers for victorious Christian living.',
      },
      {
        title: 'Warm Christian Hospitality',
        description:
          'Welcoming students, neighbors, and families around Federal Polytechnic Ukana and across Akwa Ibom State.',
      },
    ],
    objectives: [
      'Preach the gospel of Jesus Christ in Ukana Ikot Ntuen and beyond.',
      'Nurture believers of every age through worship services, Bible study, and prayer gatherings.',
      'Encourage purposeful living among youths, students, families, and community members.',
      'Stand in faithful prayer and practical support with households in times of need.',
    ],
    pastorWelcome: {
      heading: 'A Welcome From Our General Overseer',
      authorName: 'Rev. Dr. Anthony Agbonmwanre Omorogieva ("Daddy G.O.")',
      authorTitle:
        "Founder & General Overseer · God's Palace Evangelical Ministry Worldwide (City of the Great King)",
      message: [
        "Warm greetings in the name of our Lord Jesus Christ, and welcome to God's Palace Evangelical Ministry Worldwide (GPEMWW)—the City of the Great King.",
        'In the journey of life, we believe no one should walk without purpose. Whether you are a student near Federal Polytechnic Ukana, a family living in Ukana, or visiting us from afar, you are warmly welcome to worship, grow in the Word, and walk in divine purpose with us.',
      ],
    },
  },

  generalOverseer: {
    eyebrow: 'Founder & General Overseer',
    headline: 'Meet Our General Overseer: Rev. Dr. Anthony Agbonmwanre Omorogieva',
    subtitle: 'Visionary Leader. Scholar. Father in the Lord.',
    fullName: 'Rev. Dr. Anthony Agbonmwanre Omorogieva',
    affectionateTitle: 'Daddy G.O.',
    role: "Founder & General Overseer · God's Palace Evangelical Ministry Worldwide (City of the Great King)",
    photo: CHURCH_MEDIA.pastorPortrait,
    email: 'gpemww@gmail.com',
    overview:
      'Rev. Dr. Anthony Agbonmwanre Omorogieva is the Founder and General Overseer of God’s Palace Evangelical Ministry Worldwide (City of the Great King). Affectionately known to his congregation and spiritual children as "Daddy G.O.," he is a dynamic preacher of the Gospel, a passionate mentor to youths and students, and an accomplished academic leader.',
    mandate: {
      eyebrow: 'Spiritual Leadership',
      heading: 'The Call & Ministry Mandate',
      paragraphs: [
        'Driven by a divine mandate to raise purposeful, spiritually grounded, and impactful believers, Rev. Dr. Omorogieva established God’s Palace Evangelical Ministry Worldwide in Ukana, Essien Udim Local Government Area, Akwa Ibom State. Located along the Federal Polytechnic Ukana Annex Campus Road in Ikot Anwa, the ministry serves as a spiritual home for families, professionals, and the vibrant student community.',
        'Through sound biblical teaching, fervent prayer, and practical life mentorship, his ministry focuses on spiritual transformation, youth empowerment, and equipping believers to excel in both faith and career.',
      ],
    },
    academic: {
      eyebrow: 'Scholarship & Higher Education',
      heading: 'Academic & Leadership Excellence',
      intro:
        'Beyond the pulpit, Rev. Dr. Omorogieva is a distinguished scholar and higher-education administrator. He serves as a lecturer in Management and the Acting Director of Academic Planning at Federal Polytechnic Ukana.',
      credentials: [
        {
          degree: 'Ph.D.',
          field: 'Human Resource Management / Personnel Administration',
          honour: 'Distinction',
          institution: 'Rivers State University',
        },
        {
          degree: 'M.Sc.',
          field: 'Postgraduate Studies',
          institution: 'Ignatius Ajuru University of Education',
        },
        {
          degree: 'B.Sc.',
          field: 'Undergraduate Studies',
          institution: 'Ambrose Alli University, Ekpoma',
        },
      ],
      researchSummary:
        'As a published researcher in entrepreneurship, organizational leadership, and youth development, he seamlessly bridges faith and intellect—regularly hosting campus fellowships, career transformation seminars, and student leadership dedications.',
    },
    family: {
      eyebrow: 'Godly Heritage',
      heading: 'Family & First Home',
      photo: CHURCH_MEDIA.familyFirstHome,
      body: 'Rev. Dr. Omorogieva is a devoted husband and loving father who believes that strong, Christ-centered homes are the foundation of a thriving church. Alongside his wife—who serves faithfully beside him as a pillar of support and mother in the ministry—he raises their children in the fear and admonition of the Lord. Together, the first family models warmth, hospitality, and godly family values to the entire congregation.',
    },
  },

  leadership: [
    {
      id: 'senior-pastor',
      name: 'Rev. Dr. Anthony Agbonmwanre Omorogieva',
      role: 'Founder & General Overseer ("Daddy G.O.") · City of the Great King',
      isSeniorPastor: true,
      photo: CHURCH_MEDIA.pastorPortrait,
      bio: 'Affectionately known as "Daddy G.O.," Rev. Dr. Omorogieva is a dynamic preacher of the Gospel, mentor to youths and students, Management lecturer, and Acting Director of Academic Planning at Federal Polytechnic Ukana.',
      email: 'gpemww@gmail.com',
    },
    {
      id: 'church-administrator',
      name: 'Rev. (Mrs) Evangelistal Omorogieva (Mummy G.O)',
      departmentTag: 'Church Administration',
      role: 'Church Administrator',
      photo: CHURCH_MEDIA.leadershipMummyGo,
      photoAlt: 'Rev. (Mrs) Evangelistal Omorogieva (Mummy G.O), Church Administrator of God\'s Palace Evangelical Ministry Worldwide',
      photoPosition: 'center 18%',
      bio: 'Serves as Church Administrator of God\'s Palace Evangelical Ministry Worldwide.',
    },
    {
      id: 'assistant-church-admin',
      name: 'Pst. Samuel Kenneth Bako',
      departmentTag: 'Church Administration',
      role: 'Assistant Church Admin',
      photo: CHURCH_MEDIA.leadershipSamuelBako,
      photoAlt: 'Pst. Samuel Kenneth Bako, Assistant Church Admin, pictured with his wife Sis Seno Kenneth',
      photoPosition: 'center 22%',
      bio: 'Serves as Assistant Church Admin. Happily married to Sis Seno Kenneth.',
    },
    {
      id: 'second-assistant-church-admin',
      name: 'Pst. Monarch Oghenemehga Gbakeji',
      departmentTag: 'Church Administration & Youth',
      role: 'Second Assistant Church Admin / Youth Pastor',
      photo: CHURCH_MEDIA.leadershipMonarchGbakeji,
      photoAlt: 'Pst. Monarch Oghenemehga Gbakeji, Second Assistant Church Admin and Youth Pastor',
      photoPosition: 'center 12%',
      bio: 'Serves as Second Assistant Church Admin and Youth Pastor.',
    },
    {
      id: 'assistant-pastors',
      departmentTag: 'Pastoral Office',
      role: 'Assistant Pastors',
      bio: 'Assists the General Overseer in weekly Bible teaching, pastoral counsel, new-convert follow-up, and congregational visitation across our campuses.',
      email: 'gpemww@gmail.com',
    },
    {
      id: 'associate-ministers',
      departmentTag: 'Ministry & Evangelism',
      role: 'Associate Ministers',
      bio: 'Supports weekly worship gatherings, community evangelism, and discipleship care across families, professionals, and students.',
    },
    {
      id: 'choir-worship',
      departmentTag: 'Sanctuary Worship',
      role: 'Choir & Worship Ministry',
      bio: 'Leads congregational praise and sanctuary worship with vocals, keyboard, guitar, and percussion during the Amazing Grace Sunday Service and special programmes.',
    },
    {
      id: 'youth-campus',
      departmentTag: 'Youth & Students',
      role: 'Youth & Campus Outreach',
      bio: 'Mentors young adults and students around Federal Polytechnic Ukana through Scripture study, leadership seminars, and purposeful Christian living.',
    },
    {
      id: 'prayer-intercession',
      departmentTag: 'Intercession',
      role: 'Prayer & Deliverance Ministry',
      bio: 'Leads Wednesday Upper Room Experience and Thursday Amazing Grace Prophetic and Deliverance prayer sessions, and upholds confidential prayer requests.',
    },
    {
      id: 'ushering-protocol',
      departmentTag: 'Hospitality',
      role: 'Ushering & Protocol Department',
      bio: 'Welcomes first-time worshippers and visiting guests warmly at the sanctuary entrance and ensures orderly, reverent gatherings.',
    },
  ] as LeadershipMember[],

  services: [
    {
      id: 'workers-prayer-meeting',
      name: 'Workers Prayer Meeting',
      day: 'Every Sunday',
      time: '7:00 AM – 7:30 AM',
      venue: 'Main Sanctuary · Ikot Anwa, Ukana',
      description:
        'Workers gather in prayer before Sunday School and the Amazing Grace Sunday Service.',
      featuredOnHome: false,
    },
    {
      id: 'sunday-school',
      name: 'Sunday School',
      day: 'Every Sunday',
      time: '7:30 AM – 8:00 AM',
      venue: 'Main Sanctuary · Ikot Anwa, Ukana',
      description:
        'Sunday School teaching before the Amazing Grace Sunday Service.',
      featuredOnHome: false,
    },
    {
      id: 'amazing-grace-sunday-service',
      name: 'Amazing Grace Sunday Service',
      day: 'Every Sunday',
      time: '8:00 AM – 11:30 AM',
      venue: 'Main Sanctuary · Ikot Anwa, Ukana',
      description:
        'Our weekly Sunday worship gathering featuring vibrant sanctuary choir praise, thanksgiving, fervent prayer, and purposeful biblical preaching.',
      featuredOnHome: true,
    },
    {
      id: 'amazing-grace-bible-study',
      name: 'Amazing Grace Bible Study',
      day: 'Every Monday',
      time: '4:00 PM – 6:00 PM',
      venue: 'Main Sanctuary · Ikot Anwa, Ukana',
      description:
        'An interactive, verse-by-verse exploration of Scripture equipping believers for steadfast faith, family life, and practical Christian discipleship.',
      featuredOnHome: true,
    },
    {
      id: 'upper-room-experience',
      name: 'Upper Room Experience',
      day: 'Every Wednesday',
      time: '5:00 PM – 6:30 PM',
      venue: 'Main Sanctuary · Ikot Anwa, Ukana',
      description:
        'A dedicated Wednesday evening gathering for earnest prayer, spiritual renewal, and standing together in intercession over households and petitions.',
      featuredOnHome: true,
    },
    {
      id: 'amazing-grace-prophetic-deliverance',
      name: 'Amazing Grace Prophetic and Deliverance Service',
      day: 'Every Thursday',
      time: '4:00 PM – 6:00 PM',
      venue: 'Main Sanctuary · Ikot Anwa, Ukana',
      description:
        'Prophetic ministration, deliverance, and corporate prayer seeking breakthrough, spiritual strength, and divine guidance.',
      featuredOnHome: true,
    },
    {
      id: 'counseling-dreams-interpretation',
      name: 'Counseling and Dreams Interpretation Service',
      day: 'Every Saturday',
      time: '7:00 AM',
      venue: 'Main Sanctuary · Ikot Anwa, Ukana',
      description:
        'Counseling and dreams interpretation. For counseling/prayer contact: +234 (0) 8136958098.',
      featuredOnHome: true,
    },
  ] as ServiceItem[],

  ministries: [
    {
      id: 'choir',
      name: 'Choir & Worship Band',
      icon: 'music',
      purpose: 'Leading the congregation in uplifting praise and worship.',
      description:
        'Singers and instrumentalists (keyboard, guitar, and percussion) ministering during Sunday worship and special programmes.',
      schedule: 'Weekly Rehearsals · Contact Church Office for Times',
      contactInfo: 'Speak with the Choir Coordinator after Sunday service.',
      image: CHURCH_MEDIA.worshipChoir,
      featured: true,
    },
    {
      id: 'ushering',
      name: 'Ushering Ministry',
      icon: 'door',
      purpose: 'Welcoming guests warmly and maintaining order in the sanctuary.',
      description:
        'Receiving first-time visitors and members at the entrance, assisting with seating, and supporting smooth service flow.',
      schedule: 'Sundays 8:00 AM & Weekly Services',
      contactInfo: 'Connect with any usher at the sanctuary doors.',
      featured: false,
    },
    {
      id: 'youth',
      name: 'Youth Ministry',
      icon: 'sparkles',
      purpose: 'Equipping young people and students to live with purpose.',
      description:
        'Building godly character, biblical wisdom, and strong Christian fellowship among youths and polytechnic students.',
      schedule: 'Weekly Fellowship & Monday Amazing Grace Bible Study (4:00 PM – 6:00 PM)',
      contactInfo: 'Call or WhatsApp 08136958098',
      image: CHURCH_MEDIA.worshipBand,
      featured: true,
    },
    {
      id: 'children',
      name: "Children's Ministry",
      icon: 'baby',
      purpose: 'Teaching children the love of Jesus in a nurturing environment.',
      description:
        'Bible stories, memory verses, songs, and joyful fellowship tailored for children during Sunday worship.',
      schedule: 'Sundays · 7:30 AM Sunday School & 8:00 AM Amazing Grace Sunday Service',
      contactInfo: 'Ask an usher for the Children’s Class.',
      featured: true,
    },
    {
      id: 'prayer',
      name: 'Prayer & Intercessory Ministry',
      icon: 'heart-handshake',
      purpose: 'Standing in the gap through faithful, confidential prayer.',
      description:
        'Dedicated intercessors praying over church programmes, the community of Ukana Ikot Ntuen, and submitted prayer requests.',
      schedule: 'Wednesdays 5:00 PM – 6:30 PM & Thursdays 4:00 PM – 6:00 PM',
      contactInfo: 'Submit a prayer request anytime on our Prayer page.',
      image: CHURCH_MEDIA.sanctuaryPrayer,
      featured: true,
    },
    {
      id: 'evangelism',
      name: 'Evangelism & Missions',
      icon: 'compass',
      purpose: "Carrying out the ministry's evangelical mandate worldwide.",
      description:
        'Community outreach, personal witnessing, tract distribution, and invitations to neighbors across Essien Udim and beyond.',
      schedule: 'Monthly Outreach · Confirm Dates',
      contactInfo: 'Inquire through the Contact page.',
      featured: false,
    },
    {
      id: 'media',
      name: 'Media & Sound Ministry',
      icon: 'radio',
      purpose: 'Sharing sermons and messages online and supporting sanctuary audio.',
      description:
        'Recording video messages and reels, managing church sound equipment, and maintaining online outreach on Facebook.',
      schedule: 'All Weekly Services',
      contactInfo: 'Inquire via gpemww@gmail.com',
      featured: false,
    },
    {
      id: 'welfare',
      name: 'Welfare & Care Ministry',
      icon: 'hand-helping',
      purpose: 'Extending practical love and encouragement to members in need.',
      description:
        'Supporting families during celebrations, bereavement, illness, and seasonal welfare distributions.',
      schedule: 'Ongoing Care Support',
      contactInfo: 'Reach out confidentially via Call or WhatsApp: 08136958098.',
      featured: false,
    },
    {
      id: 'mens-fellowship',
      name: "Men's Fellowship",
      icon: 'users',
      purpose: 'Strengthening men in faith, leadership, and godly service.',
      description:
        'Fellowship meetings, Bible discussions, and practical service supporting church growth and family life.',
      schedule: 'Monthly Fellowship · Confirm Schedule',
      contactInfo: 'All men are warmly welcome.',
      featured: false,
    },
    {
      id: 'womens-fellowship',
      name: "Women's Fellowship",
      icon: 'users',
      purpose: 'Uniting women in prayer, sisterhood, and hospitality.',
      description:
        'Prayer meetings, family encouragement, and outreach hospitality led by the women of the church.',
      schedule: 'Monthly Fellowship · Confirm Schedule',
      contactInfo: 'Contact the church office for details.',
      featured: false,
    },
    {
      id: 'protocol',
      name: 'Protocol Ministry',
      icon: 'shield-check',
      purpose: 'Ensuring gracious care for visiting ministers and special guests.',
      description:
        'Coordinating guest reception, altar order, and hospitality during conventions and special programmes.',
      schedule: 'Sundays & Special Programmes',
      contactInfo: 'Inquire via the Contact page.',
      featured: false,
    },
  ] as MinistryItem[],

  activities: [
    {
      id: 'sunday-amazing-grace',
      title: 'Sunday: Workers Prayer Meeting, Sunday School & Amazing Grace Sunday Service',
      category: 'Weekly Activity',
      date: 'Every Sunday',
      isoDate: '2026-12-06',
      time: '7:00 AM – 11:30 AM',
      venue: 'Main Sanctuary · Ikot Anwa, Ukana',
      status: 'upcoming',
      description:
        'Workers Prayer Meeting 7:00–7:30 AM, Sunday School 7:30–8:00 AM, Amazing Grace Sunday Service 8:00–11:30 AM.',
      image: CHURCH_MEDIA.sanctuaryPrayer,
      registrationLabel: 'Plan Your Visit',
      registrationHref: '/visit',
    },
    {
      id: 'monday-bible-study',
      title: 'Monday: Amazing Grace Bible Study',
      category: 'Weekly Activity',
      date: 'Every Monday',
      isoDate: '2026-12-07',
      time: '4:00 PM – 6:00 PM',
      venue: 'Main Sanctuary · Ikot Anwa, Ukana',
      status: 'upcoming',
      description:
        'Amazing Grace Bible Study.',
      image: CHURCH_MEDIA.sanctuaryPrayer,
      registrationLabel: 'Plan Your Visit',
      registrationHref: '/visit',
    },
    {
      id: 'wednesday-upper-room',
      title: 'Wednesday: Upper Room Experience',
      category: 'Weekly Activity',
      date: 'Every Wednesday',
      isoDate: '2026-12-09',
      time: '5:00 PM – 6:30 PM',
      venue: 'Main Sanctuary · Ikot Anwa, Ukana',
      status: 'upcoming',
      description:
        'Upper Room Experience prayer gathering.',
      image: CHURCH_MEDIA.sanctuaryPrayer,
      registrationLabel: 'Plan Your Visit',
      registrationHref: '/visit',
    },
    {
      id: 'thursday-prophetic-deliverance',
      title: 'Thursday: Amazing Grace Prophetic and Deliverance Service',
      category: 'Weekly Activity',
      date: 'Every Thursday',
      isoDate: '2026-12-10',
      time: '4:00 PM – 6:00 PM',
      venue: 'Main Sanctuary · Ikot Anwa, Ukana',
      status: 'upcoming',
      description:
        'Amazing Grace Prophetic and Deliverance Service.',
      image: CHURCH_MEDIA.sanctuaryPrayer,
      registrationLabel: 'Plan Your Visit',
      registrationHref: '/visit',
    },
    {
      id: 'saturday-counseling-dreams',
      title: 'Saturday: Counseling and Dreams Interpretation Service',
      category: 'Weekly Activity',
      date: 'Every Saturday',
      isoDate: '2026-12-12',
      time: '7:00 AM',
      venue: 'Main Sanctuary · Ikot Anwa, Ukana',
      status: 'upcoming',
      description:
        'Counseling and Dreams Interpretation Service.',
      image: CHURCH_MEDIA.sanctuaryPrayer,
      registrationLabel: 'Plan Your Visit',
      registrationHref: '/visit',
    },
    {
      id: 'purpose-teaching-series',
      title: 'In the Journey of Life: Walking in Divine Purpose',
      category: 'Word & Message Series',
      date: 'Ongoing Word Series',
      isoDate: '2026-12-15',
      time: 'Featured Ministry Message',
      venue: 'Main Sanctuary · Ukana Ikot Ntuen & Facebook Live',
      status: 'upcoming',
      description:
        '“In the journey of life, don’t go without a purpose — purpose is a key to a fulfilled life.” Watch our General Overseer’s teaching series and worship with us in person or online.',
      image: CHURCH_MEDIA.sanctuaryPrayer,
      registrationLabel: 'Watch Sermon Video',
      registrationHref: '/videos?v=1507625324804658',
    },
    {
      id: 'evangelism-outreach-programme',
      title: 'Community Evangelism & Prayer Outreach',
      category: 'Evangelism Outreach',
      date: 'Scheduled Outreach',
      isoDate: '2026-12-19',
      time: 'Confirm Schedule via Church Office',
      venue: 'Ukana Ikot Ntuen & Environs',
      status: 'upcoming',
      description:
        'Sharing the good news of Christ and praying with households around Federal Polytechnic Ukana Annex Campus Road and neighboring communities.',
      registrationLabel: 'Inquire to Participate',
      registrationHref: '/contact?subject=Community%20Evangelism%20Outreach',
    },
    {
      id: 'choir-praise-concert',
      title: 'Sanctuary Choir Praise & Thanksgiving Gathering',
      category: 'Special Worship Programme',
      date: 'Recent Ministry Highlight',
      isoDate: '2026-10-18',
      time: 'Sunday Worship',
      venue: 'Main Sanctuary · City of Great King',
      status: 'completed',
      description:
        'A joyful time of hymns, contemporary praise, and thanksgiving led by the GPEMWW Choir and instrumentalists.',
      image: CHURCH_MEDIA.worshipBand,
    },
  ] as ChurchActivityItem[],

  visitGuide: {
    welcomeHeading: "We look forward to welcoming you to God's Palace.",
    welcomeBody:
      'Whether you live in Ukana Ikot Ntuen, study near Federal Polytechnic Ukana, or are visiting Akwa Ibom State, let us know when you plan to worship with us so our hospitality team can receive you warmly.',
    whatToExpect: [
      {
        title: 'Warm Reception at the Doors',
        detail:
          'Our Ushering and Protocol team greets every guest warmly upon arrival along Off Federal Polytechnic Road and helps you find comfortable seating.',
      },
      {
        title: 'Vibrant Praise & Worship',
        detail:
          'Expect joyful congregational singing, choir ministration, keyboard, guitar, and heartfelt thanksgiving.',
      },
      {
        title: 'Practical Teaching & Prayer',
        detail:
          'Every service centers on the Word of God and includes dedicated time to pray for personal needs, families, and purposeful living.',
      },
      {
        title: 'Need Directions?',
        detail:
          'Call or WhatsApp 08136958098 before Sunday morning and our welcome team will gladly guide you to the sanctuary.',
      },
    ],
  },

  giving: {
    eyebrow: 'Stewardship & Generosity',
    headline: 'Tithes, Offerings & Kingdom Giving',
    description:
      "Thank you for partnering with God's Palace Evangelical Ministry Worldwide (GPEMWW). Enter your details to view our Zenith Bank transfer details, make your transfer, and contact our church office on WhatsApp.",
    displayImage: CHURCH_MEDIA.communityFellowship,
    displayCaption:
      "Worshippers gathered inside God's Palace Evangelical Ministry Worldwide (City of the Great King), Ikot Anwa.",
    bankName: 'Zenith Bank',
    accountName: "God's Palace Evangelical Ministry Worldwide",
    accountNumber: '1015633917',
    accounts: [
      { label: 'For Offerings & Tithes', bankName: 'Zenith Bank', accountName: "God's Palace Evangelical Ministry Worldwide", accountNumber: '1015633917' },
      { label: 'Free will donation / Welfare donations', bankName: 'Zenith Bank', accountName: "God's Palace Evangelical Ministry Worldwide", accountNumber: '1015810561' },
      { label: 'Seed / Partnership account', bankName: 'Zenith Bank', accountName: "God's Palace Evangelical Ministry Worldwide", accountNumber: '2004934806' },
      { label: 'Canada Church Account', bankName: 'TD Canada Trust', accountName: "God's Palace Evangelical Ministry Worldwide", accountNumber: '2369503590', routingOrSwift: 'TDOMCATTTOR' },
    ],
    scriptureQuote:
      'Bring ye all the tithes into the storehouse, that there may be meat in mine house, and prove me now herewith, saith the LORD of hosts, if I will not open you the windows of heaven.',
    scriptureReference: 'Malachi 3:10 (KJV)',
  },

  charity: {
    eyebrow: 'Compassion & Benevolence Mandate',
    headline: 'Charity, Widows & Orphans Care',
    intro:
      "At God's Palace Evangelical Ministry Worldwide, the Gospel is demonstrated through active mercy. Guided by our mission mandate, our Welfare & Benevolence Outreach stands beside widows, widowers, orphans, and vulnerable households with food provisions, educational encouragement, and pastoral care.",
    pillars: [
      {
        code: '01',
        title: 'Restoring the Less Privileged',
        detail:
          'To restore the less privileged to their original position of destiny in life through practical upliftment and prayer.',
      },
      {
        code: '02',
        title: 'Caring for Widows & Widowers',
        detail:
          'To care for the widows/widowers with regular food provisions, household support, and loving sanctuary fellowship.',
      },
      {
        code: '03',
        title: 'Caring for Orphans & Children',
        detail:
          'To care for the orphans by nurturing children with school supplies, nourishing meals, and godly mentorship.',
      },
    ],
    // Gallery: add new charity photos here (copy file into src/assets/images/ first).
    photos: [
      {
        id: 'charity-presentation-1',
        src: '/src/assets/images/charity_presentation_children_families_1.jpg',
        alt: 'Charity presentation to children and families at God\'s Palace Evangelical Ministry Worldwide',
        title: 'Charity Presentation to Children & Families',
        caption:
          'Sharing practical love and support with children and families through our charity outreach.',
      },
      {
        id: 'charity-presentation-2',
        src: '/src/assets/images/charity_presentation_children_families_2.jpg',
        alt: 'Charity presentation to children and families at God\'s Palace Evangelical Ministry Worldwide',
        title: 'Caring for Children & Families',
        caption:
          'Our Welfare & Benevolence Outreach standing beside children and families in our community.',
      },
    ],
  },

  international: {
    eyebrow: 'Global Ministry Mandate',
    headline: 'International Presence · Nigeria HQ & Canada Church Office',
    description:
      "God's Palace Evangelical Ministry Worldwide fulfills its global evangelical mandate across continents—anchored by our international headquarters in Ikot Anwa, Nigeria and our officially approved and registered Canada Church Office in Georgetown, Ontario.",
    locations: [
      {
        id: 'nigeria-hq',
        country: 'Nigeria Headquarters',
        regionLabel: 'West Africa · Global Apostolic Base',
        statusLabel: 'Active Sanctuary & Headquarters',
        legalName: "God's Palace Evangelical Ministry Worldwide",
        address:
          'Federal Polytechnic Ukana Annex Campus Road, Ikot Anwa (Ukana Ikot Ntuen), Essien Udim LGA, Akwa Ibom State, Nigeria',
        phone: '08136958098',
        phoneHref: 'tel:+2348136958098',
        email: 'gpemww@gmail.com',
        summary:
          'Home sanctuary led by Founder & General Overseer Rev. Dr. Anthony Agbonmwanre Omorogieva, serving families, professionals, and students around Federal Polytechnic Ukana. Call or message 08136958098 on WhatsApp anytime.',
      },
      {
        id: 'canada-registration',
        country: 'Canada Church Office',
        regionLabel: 'North America · Georgetown, Ontario',
        statusLabel: 'Officially Approved & Registered in Canada',
        legalName: "God's Palace Evangelical Ministry Worldwide",
        registrationNumber: '',
        registryJurisdiction: 'Canada (Official Approval & Registration Documents Issued)',
        registeredDate: '',
        address: '15370 Danby Rd, Georgetown ON L7G 0N2, Canada',
        phone: '+1 (437) 992-7441',
        email: 'gpemww@gmail.com',
        summary:
          "God's Palace Evangelical Ministry Worldwide is officially approved and registered in Canada with our regional church office at 15370 Danby Rd, Georgetown ON L7G 0N2, Canada. Reach our Canada line at +1 (437) 992-7441 or gpemww@gmail.com.",
      },
    ] as InternationalPresenceItem[],
  },
};
