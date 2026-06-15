import {
  HiAcademicCap,
  HiArrowTrendingUp,
  HiBolt,
  HiBriefcase,
  HiChatBubbleLeftRight,
  HiCheck,
  HiCodeBracket,
  HiCommandLine,
  HiGlobeAlt,
  HiLockClosed,
  HiMegaphone,
  HiPlayCircle,
  HiQuestionMarkCircle,
  HiSignal,
  HiSparkles,
  HiStar,
  HiUserGroup,
  HiVideoCamera,
} from 'react-icons/hi2'

export const stats = [
  { value: '50,000+', label: 'Learners', icon: HiUserGroup },
  { value: '1,200+', label: 'Live Sessions', icon: HiVideoCamera },
  { value: '250+', label: 'Mentors', icon: HiAcademicCap },
  { value: '120+', label: 'Countries', icon: HiGlobeAlt },
  { value: '4.9', label: 'Rating', icon: HiStar },
  { value: '96%', label: 'Completion', icon: HiCheck },
]

export const categories = [
  { title: 'Web Dev', icon: HiCodeBracket },
  { title: 'AI', icon: HiSparkles },
  { title: 'Data Science', icon: HiSignal },
  { title: 'UI/UX', icon: HiCommandLine },
  { title: 'Cybersecurity', icon: HiLockClosed },
  { title: 'Marketing', icon: HiMegaphone },
]

export const pricingPlans = [
  {
    name: 'Starter',
    price: '₹1,999',
    features: ['Access to 1 Course', 'Standard Support'],
    featured: false,
  },
  {
    name: 'Professional',
    price: '₹4,999',
    period: '/mo',
    badge: 'Most Popular',
    features: [
      'Access to All Courses',
      'Priority Support',
      'Certification',
      'Community Access',
    ],
    featured: true,
  },
  {
    name: 'Ultimate',
    price: '₹8,999',
    period: '/mo',
    features: [
      'Unlimited Courses',
      '1-on-1 Mentorship',
      'Career Guidance',
      'Interview Prep',
      'Resume Reviews',
      'Exclusive Workshops',
    ],
    featured: false,
  },
]

export const testimonials = [
  {
    quote:
      'The web dev course was fantastic. I learned so much in just a few weeks.',
    author: 'User A',
  },
  {
    quote:
      'Highly recommend the AI bootcamp. Complex topics were broken down perfectly.',
    author: 'User B',
  },
  {
    quote: 'Great learning experience.',
    author: 'User C',
  },
  {
    quote:
      'The community is so supportive. Found study partners easily.',
    author: 'User D',
  },
  {
    quote:
      'Worth every penny. The career support team helped me revamp my resume.',
    author: 'User E',
  },
  {
    quote: 'Best platform for upskilling.',
    author: 'User F',
  },
  {
    quote:
      'I loved the practical assignments. They really test your knowledge.',
    author: 'User G',
  },
  {
    quote: 'The mentors are top-notch professionals.',
    author: 'User H',
  },
  {
    quote: 'Transformative journey from beginner to pro.',
    author: 'User I',
  },
]

export const faqs = [
  {
    question: 'Are Lumina Academy courses beginner friendly?',
    answer:
      'Yes. Each track starts with foundations and builds toward practical projects, so beginners and working professionals can both progress confidently.',
  },
  {
    question: 'Do I get access to recordings?',
    answer:
      'All live sessions include recordings, lesson resources, and project briefs that remain available through your learner dashboard.',
  },
  {
    question: 'Will I receive a certificate?',
    answer:
      'Certificates are issued after completing the required lessons, assignments, and final project review for eligible programs.',
  },
  {
    question: 'Can I switch plans later?',
    answer:
      'You can upgrade your plan anytime. Your course progress and community access continue without interruption.',
  },
]

export const footerLinks = [
  {
    title: 'Platform',
    links: ['Courses', 'Categories', 'Pricing', 'Mentors'],
  },
  {
    title: 'Company',
    links: ['About', 'Contact', 'Careers', 'Blog'],
  },
  {
    title: 'Support',
    links: ['Help Center', 'FAQ', 'Privacy', 'Terms'],
  },
]

export const newsletterHighlights = [
  HiBolt,
  HiBriefcase,
  HiChatBubbleLeftRight,
]
