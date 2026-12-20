import yogendraPhoto from '../assets/speakers/yogendra-singh-yadav.jpg';
import komalPhoto from '../assets/speakers/komal-somani.jpg';
import smritiPhoto from '../assets/speakers/smriti-kuchhal.jpg';
import avinashPhoto from '../assets/speakers/avinash-dharmadhikari.jpg';
import bharatPhoto from '../assets/speakers/bharat-chandak.jpg';
import ashishPhoto from '../assets/speakers/ashish-bharatvanshi.jpg';
import avadhootPerformancePhoto from '../assets/performances/avadhoot-gandhi.jpg';
import bharatPerformancePhoto from '../assets/performances/bharat-chandak.jpg';
import wasanToyotaLogo from '../assets/sponsors/wasan-toyota.png';
import fizzyFoxLogo from '../assets/sponsors/fizzy-fox.png';
import hotelShagunTadkaLogo from '../assets/sponsors/hotel-shagun-tadka.png';
import shodhCareerInstituteLogo from '../assets/sponsors/shodh-career-institute.png';

export interface NavItem {
  id: string;
  label: string;
  href: string;
}

export interface Speaker {
  id: string;
  name: string;
  profession: string;
  bio: string;
  isBioPlaceholder: boolean;
  /**
   * Optional talk title from the official TEDxKKWIEER reference.
   */
  talkTitle?: string;
  /**
   * Replaceable portrait image path or URL.
   * Leave empty to display the labelled editorial portrait placeholder.
   */
  photoUrl: string;
  initials: string;
}

export interface Performance {
  id: string;
  name: string;
  category: string;
  description: string;
  icon: 'invocation' | 'fusion' | 'acoustic' | 'beats' | 'classical';
  /**
   * Replaceable performer photograph path or URL.
   * Leave empty to display the labelled editorial photo placeholder.
   */
  photoUrl: string;
}

export type TimelineCategory = 'ceremony' | 'talk' | 'performance';

export interface TimelineItem {
  id: string;
  title: string;
  subtitle?: string;
  category: TimelineCategory;
  /**
   * Editable timing placeholder (e.g. "09:30 AM IST").
   * Replace once confirmed schedule timings are finalized.
   */
  time: string;
  isTimePlaceholder: boolean;
  note: string;
}

export type SponsorTierId = 'main' | 'associate' | 'partner';

export interface SponsorSlot {
  id: string;
  /**
   * Replaceable sponsor label (e.g. actual sponsor name once confirmed).
   */
  label: string;
  /**
   * Replaceable sponsor logo path or URL. Leave empty to render placeholder.
   */
  logoUrl: string;
  /**
   * Optional sponsor website URL. Leave empty to keep card non-navigating.
   */
  websiteUrl: string;
  /**
   * Optional partner role/subtitle (e.g. "Marketing Partner").
   */
  role?: string;
  isPlaceholder: boolean;
}

export interface SponsorCategory {
  id: SponsorTierId;
  title: string;
  subtitle: string;
  slots: SponsorSlot[];
}

export interface SocialLink {
  id: 'instagram' | 'linkedin' | 'youtube' | 'x';
  label: string;
  /**
   * Replaceable social media URL. Leave empty for placeholder state.
   */
  url: string;
  handlePlaceholder: string;
}

export interface RecapVideoItem {
  id: string;
  youtubeId: string;
  url: string;
  title: string;
  speaker: string;
}

export const EVENT_CONFIG = {
  brand: {
    prefix: 'TED',
    mark: 'x',
    suffix: 'KKWIEER',
    fullName: 'TEDxKKWIEER',
    licenseNote: 'x = independently organized TED event',
    location: 'Nashik, India',
  },
  theme: {
    title: 'THE UNSEEN',
    tagline: 'Beyond What Meets the Eye.',
    eyebrow: 'INDEPENDENTLY ORGANIZED TED EVENT',
  },

  /**
   * Configurable event countdown target (ISO-8601 with IST offset).
   * Currently set to 19 February 2027 at 00:00 IST.
   */
  countdown: {
    label: 'Event Starts In',
    targetIso: '2027-02-19T00:00:00+05:30',
    displayDate: '19 February 2027 · 00:00 IST',
    completeHeading: 'The Curtain Has Risen',
    completeSubtext: 'TEDxKKWIEER: THE UNSEEN is now underway.',
  },

  /**
   * Configurable ticketing destination.
   * Set to an external registration URL (e.g. 'https://konfhub.com/...')
   * to link directly. Leave empty to display the built-in pass status dialog.
   */
  ticketsUrl: '',
  ticketsLabel: 'Get Tickets',
  ticketsOpenNewTab: true,

  navItems: [
    { id: 'home', label: 'Home', href: '#home' },
    { id: 'about', label: 'About', href: '#about' },
    { id: 'speakers', label: 'Speakers', href: '#speakers' },
    { id: 'performances', label: 'Performances', href: '#performances' },
    { id: 'timeline', label: 'Timeline', href: '#timeline' },
    { id: 'contact', label: 'Contact', href: '#contact' },
  ] satisfies NavItem[],

  /**
   * Verified speaker roster drawn from official TEDxKKWIEER references
   * (kkwagh.edu.in, konfhub.com, and published TEDx talk descriptions).
   * Replace `photoUrl` and placeholder biographies once finalized.
   */
  speakers: [
    {
      id: 'yogendra-singh-yadav',
      name: 'Captain Yogendra Singh Yadav',
      profession: 'Param Vir Chakra Awardee · Former Indian Army Officer',
      bio: 'Featured speaker at TEDxKKWIEER. Official event biography to be updated here.',
      isBioPlaceholder: true,
      photoUrl: yogendraPhoto,
      initials: 'YY',
    },
    {
      id: 'komal-somani',
      name: 'Komal Somani',
      profession: 'Entrepreneur & Business Professional',
      talkTitle: 'Beyond Perks: Creating a Culture Where People Thrive',
      bio: 'Entrepreneur, business professional, and leadership advocate exploring workplace cultures grounded in trust, unity, and emotional well-being.',
      isBioPlaceholder: false,
      photoUrl: komalPhoto,
      initials: 'KS',
    },
    {
      id: 'smriti-kuchhal',
      name: 'Smriti Kuchhal',
      profession: 'National-Level Weightlifting Athlete & Mindset Coach',
      talkTitle: 'Strength Begins in the Mind',
      bio: 'National-level weightlifting athlete and mindset coach sharing insights on resilience, mental discipline, and overcoming self-doubt.',
      isBioPlaceholder: false,
      photoUrl: smritiPhoto,
      initials: 'SK',
    },
    {
      id: 'avinash-dharmadhikari',
      name: 'Avinash Dharmadhikari',
      profession: 'Former IAS Officer, Author & Public Speaker',
      bio: 'Featured speaker at TEDxKKWIEER. Official event biography to be updated here.',
      isBioPlaceholder: true,
      photoUrl: avinashPhoto,
      initials: 'AD',
    },
    {
      id: 'bharat-chandak',
      name: 'Bharat Chandak',
      profession: 'Entrepreneur & Business Leader',
      bio: 'Featured speaker at TEDxKKWIEER. Official event biography to be updated here.',
      isBioPlaceholder: true,
      photoUrl: bharatPhoto,
      initials: 'BC',
    },
    {
      id: 'ashish-bharatvanshi',
      name: 'Ashish Bharatvanshi',
      profession: 'Social Entrepreneur & Changemaker',
      bio: 'Featured speaker at TEDxKKWIEER. Official event biography to be updated here.',
      isBioPlaceholder: true,
      photoUrl: ashishPhoto,
      initials: 'AB',
    },
    {
      id: 'ankita-mehra',
      name: 'Ankita Mehra',
      profession: 'Featured Speaker · Role Placeholder',
      bio: 'Listed on the official TEDxKKWIEER 2026 report. Profession and biography placeholder to be replaced.',
      isBioPlaceholder: true,
      photoUrl: '',
      initials: 'AM',
    },
  ] satisfies Speaker[],

  /**
   * Known performances from the original TEDxKKWIEER reference.
   * Replace `photoUrl` once confirmed stage photography is supplied.
   */
  performances: [
    {
      id: 'ganesh-vandana',
      name: 'Ganesh Vandana',
      category: 'Invocation Dance Performance',
      description:
        'A traditional opening invocation through dance, welcoming the audience and setting a reverent tone for the stage.',
      icon: 'invocation',
      photoUrl: '',
    },
    {
      id: 'avadhoot-gandhi',
      name: 'Avadhoot Gandhi',
      category: 'Classical Fusion Performance',
      description:
        'A classical fusion interlude blending traditional Indian musical idioms with contemporary expressive form.',
      icon: 'fusion',
      photoUrl: avadhootPerformancePhoto,
    },
    {
      id: 'bharat-chandak-performance',
      name: 'Bharat Chandak',
      category: 'Live Singing and Acoustic Performance',
      description:
        'An intimate live vocal and acoustic set bringing warmth and pause between sessions.',
      icon: 'acoustic',
      photoUrl: bharatPerformancePhoto,
    },
    {
      id: 'clover-beats',
      name: 'Clover Beats',
      category: 'Live Musical Performance',
      description:
        'A live ensemble musical performance energizing the auditorium between talks.',
      icon: 'beats',
      photoUrl: '',
    },
    {
      id: 'classical-dance',
      name: 'Classical Dance',
      category: 'Classical Dance Performance',
      description:
        'A classical dance showcase celebrating rhythm, discipline, and graceful storytelling through movement.',
      icon: 'classical',
      photoUrl: '',
    },
  ] satisfies Performance[],

  /**
   * Chronological event timeline ("The Journey of Ideas").
   * All timings are editable placeholders — replace `time` and set
   * `isTimePlaceholder: false` once confirmed timings are available.
   */
  timeline: [
    {
      id: 'doors-open',
      title: 'Doors Open',
      subtitle: 'Registration & Seating',
      category: 'ceremony',
      time: 'Time TBD',
      isTimePlaceholder: true,
      note: 'Attendee arrival, pass check-in, and entry into the auditorium.',
    },
    {
      id: 'welcome-intro',
      title: 'Welcome and Introduction',
      subtitle: 'Opening Remarks',
      category: 'ceremony',
      time: 'Time TBD',
      isTimePlaceholder: true,
      note: 'Welcome address introducing TEDxKKWIEER and the theme THE UNSEEN.',
    },
    {
      id: 'tl-ganesh-vandana',
      title: 'Ganesh Vandana',
      subtitle: 'Invocation Dance Performance',
      category: 'performance',
      time: 'Time TBD',
      isTimePlaceholder: true,
      note: 'Traditional invocation dance opening the day on stage.',
    },
    {
      id: 'ted-talk-1',
      title: 'TED Talk 1',
      subtitle: 'Speaker Session',
      category: 'talk',
      time: 'Time TBD',
      isTimePlaceholder: true,
      note: 'First featured talk of the day. Speaker slot timing editable.',
    },
    {
      id: 'tl-avadhoot-gandhi',
      title: 'Avadhoot Gandhi',
      subtitle: 'Classical Fusion Performance',
      category: 'performance',
      time: 'Time TBD',
      isTimePlaceholder: true,
      note: 'Intervening classical fusion performance.',
    },
    {
      id: 'ted-talk-2',
      title: 'TED Talk 2',
      subtitle: 'Speaker Session',
      category: 'talk',
      time: 'Time TBD',
      isTimePlaceholder: true,
      note: 'Second featured talk of the day. Speaker slot timing editable.',
    },
    {
      id: 'ted-talk-3',
      title: 'TED Talk 3',
      subtitle: 'Speaker Session',
      category: 'talk',
      time: 'Time TBD',
      isTimePlaceholder: true,
      note: 'Third featured talk of the day. Speaker slot timing editable.',
    },
    {
      id: 'tl-bharat-chandak',
      title: 'Bharat Chandak',
      subtitle: 'Live Singing & Acoustic',
      category: 'performance',
      time: 'Time TBD',
      isTimePlaceholder: true,
      note: 'Intervening live singing and acoustic performance.',
    },
    {
      id: 'ted-talk-4',
      title: 'TED Talk 4',
      subtitle: 'Speaker Session',
      category: 'talk',
      time: 'Time TBD',
      isTimePlaceholder: true,
      note: 'Fourth featured talk of the day. Speaker slot timing editable.',
    },
    {
      id: 'tl-clover-beats',
      title: 'Clover Beats',
      subtitle: 'Live Musical Performance',
      category: 'performance',
      time: 'Time TBD',
      isTimePlaceholder: true,
      note: 'Intervening live musical performance.',
    },
    {
      id: 'ted-talk-5',
      title: 'TED Talk 5',
      subtitle: 'Speaker Session',
      category: 'talk',
      time: 'Time TBD',
      isTimePlaceholder: true,
      note: 'Fifth featured talk of the day. Speaker slot timing editable.',
    },
    {
      id: 'tl-classical-dance',
      title: 'Classical Dance',
      subtitle: 'Classical Dance Performance',
      category: 'performance',
      time: 'Time TBD',
      isTimePlaceholder: true,
      note: 'Closing classical dance showcase.',
    },
    {
      id: 'event-ends',
      title: 'Event Ends',
      subtitle: 'Closing Remarks',
      category: 'ceremony',
      time: 'Time TBD',
      isTimePlaceholder: true,
      note: 'Concluding vote of thanks and formal close of the event.',
    },
  ] satisfies TimelineItem[],

  /**
   * Last year's TEDxKKWIEER YouTube videos displayed in "Relive the Moments".
   */
  recapVideo: {
    heading: 'Relive the Moments',
    eyebrow: 'Last Year on Stage',
    intro:
      'Step back into the atmosphere of last year’s TEDxKKWIEER—the quiet silences, resonant voices, and moments that stayed with the room long after the lights faded.',
    videos: [
      {
        id: 'ranjit-bajaj',
        youtubeId: 'qgmhSBNVjCo',
        url: 'https://youtu.be/qgmhSBNVjCo?si=wLEj4WOGPM_e38eO',
        title: 'How to be a champion for life',
        speaker: 'Ranjit Bajaj',
      },
      {
        id: 'zeeshan-ali',
        youtubeId: '5zQD6vC5tys',
        url: 'https://youtu.be/5zQD6vC5tys?si=QENdzHGDHbBWbUs9',
        title: 'Chasing Dreams, Not Just Paychecks',
        speaker: 'Zeeshan Ali',
      },
      {
        id: 'bharat-chandak-talk',
        youtubeId: 'ZRX5yczvEZE',
        url: 'https://youtu.be/ZRX5yczvEZE?si=J6KYPVbueFQpbiVg',
        title: 'Silence, Song, and Echo',
        speaker: 'Bharat Chandak',
      },
    ] satisfies RecapVideoItem[],
  },

  /**
   * Confirmed sponsors for TEDxKKWIEER.
   * Wasan Toyota includes the cropped logo asset; replace `logoUrl` for
   * ESDS, DBD, and T.I.M.E once official logo files are supplied.
   */
  sponsorCategories: [
    {
      id: 'main',
      title: 'Main Sponsors',
      subtitle: 'Lead partners supporting THE UNSEEN stage',
      slots: [
        {
          id: 'esds',
          label: 'ESDS',
          logoUrl: '',
          websiteUrl: '',
          isPlaceholder: false,
        },
        {
          id: 'wasan-toyota',
          label: 'Wasan Toyota',
          logoUrl: wasanToyotaLogo,
          websiteUrl: '',
          isPlaceholder: false,
        },
      ],
    },
    {
      id: 'associate',
      title: 'Associate Sponsors',
      subtitle: 'Supporting brands championing ideas worth spreading',
      slots: [
        {
          id: 'dbd',
          label: 'DBD',
          logoUrl: '',
          websiteUrl: '',
          isPlaceholder: false,
        },
        {
          id: 'time',
          label: 'T.I.M.E',
          logoUrl: '',
          websiteUrl: '',
          isPlaceholder: false,
        },
      ],
    },
    {
      id: 'partner',
      title: 'Partners',
      subtitle: 'Collaborators helping bring THE UNSEEN to life',
      slots: [
        {
          id: 'fizzy-fox',
          label: 'Fizzy Fox',
          role: 'Marketing Partner',
          logoUrl: fizzyFoxLogo,
          websiteUrl: '',
          isPlaceholder: false,
        },
        {
          id: 'hotel-shagun-tadka',
          label: 'Hotel Shagun Tadka',
          role: 'Food Partner',
          logoUrl: hotelShagunTadkaLogo,
          websiteUrl: '',
          isPlaceholder: false,
        },
        {
          id: 'shodh-career-institute',
          label: 'Shodh Career Institute',
          role: 'Associate Partner',
          logoUrl: shodhCareerInstituteLogo,
          websiteUrl: '',
          isPlaceholder: false,
        },
      ],
    },
  ] satisfies SponsorCategory[],

  /**
   * Editable footer contact & social placeholders.
   */
  contact: {
    emailLabel: 'Contact email placeholder',
    emailValue: 'Update in event config',
    emailHref: '',
    phoneLabel: 'Phone number placeholder',
    phoneValue: '+91 XXXXX XXXXX',
    venueLabel: 'Venue',
    venueValue: 'KKWIEER Campus · Venue details placeholder, Nashik',
  },

  socialLinks: [
    {
      id: 'instagram',
      label: 'Instagram',
      url: '',
      handlePlaceholder: 'Social link placeholder',
    },
    {
      id: 'linkedin',
      label: 'LinkedIn',
      url: '',
      handlePlaceholder: 'Social link placeholder',
    },
    {
      id: 'youtube',
      label: 'YouTube',
      url: '',
      handlePlaceholder: 'Social link placeholder',
    },
    {
      id: 'x',
      label: 'X / Twitter',
      url: '',
      handlePlaceholder: 'Social link placeholder',
    },
  ] satisfies SocialLink[],

  copyrightYear: '2027',
} as const;
