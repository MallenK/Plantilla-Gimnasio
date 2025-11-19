import React from 'react';
import { Trainer, ClassSession, PricingPlan, Testimonial, DayOfWeek, ClassType } from './types';
import { Dumbbell, Activity, Heart, Flame, User, Calendar, Mail, Home, MapPin } from 'lucide-react';

// --- CUSTOMIZE TRAINERS HERE ---
// Replace names, specialties, and images with real data
export const TRAINERS: Trainer[] = [
  {
    id: 1,
    name: "ALEX 'THE HAMMER' STEELE",
    specialty: "Weightlifting & Hypertrophy",
    bio: "Former competitive bodybuilder focusing on precision mechanics and explosive power.",
    image: "https://picsum.photos/id/338/400/500"
  },
  {
    id: 2,
    name: "SARAH 'SPEED' JENKINS",
    specialty: "HIIT & Sprinter Mechanics",
    bio: "Olympic track background. She will make your heart rate comfortably uncomfortable.",
    image: "https://picsum.photos/id/334/400/500"
  },
  {
    id: 3,
    name: "MARCUS VANCE",
    specialty: "Functional Strength & Mobility",
    bio: "Combining calisthenics with heavy lifting to build bodies that move as good as they look.",
    image: "https://picsum.photos/id/342/400/500"
  },
  {
    id: 4,
    name: "ELENA ROSSI",
    specialty: "Power Yoga & Recovery",
    bio: "Finding the balance between chaos and calm. Deep tissue restoration specialist.",
    image: "https://picsum.photos/id/64/400/500"
  },
  {
    id: 5,
    name: "JAXSON TITAN",
    specialty: "Cross-Training & Endurance",
    bio: "Special Forces veteran who brings military discipline to civilian fitness.",
    image: "https://picsum.photos/id/91/400/500"
  }
];

// --- CUSTOMIZE SCHEDULE HERE ---
export const SCHEDULE_DATA: ClassSession[] = [
  { id: '1', title: 'Inferno HIIT', time: '06:00 AM', instructor: 'Sarah Jenkins', type: 'HIIT', day: 'Monday', duration: 45 },
  { id: '2', title: 'Iron Temple', time: '07:00 PM', instructor: 'Alex Steele', type: 'Weightlifting', day: 'Monday', duration: 60 },
  { id: '3', title: 'Zen Power', time: '08:00 AM', instructor: 'Elena Rossi', type: 'Yoga', day: 'Tuesday', duration: 60 },
  { id: '4', title: 'Shredder', time: '05:30 PM', instructor: 'Sarah Jenkins', type: 'HIIT', day: 'Tuesday', duration: 45 },
  { id: '5', title: 'Deadlift Clinic', time: '06:00 PM', instructor: 'Alex Steele', type: 'Weightlifting', day: 'Wednesday', duration: 90 },
  { id: '6', title: 'Mobility Flow', time: '07:00 AM', instructor: 'Marcus Vance', type: 'Yoga', day: 'Thursday', duration: 50 },
  { id: '7', title: 'Spartan 300', time: '06:00 PM', instructor: 'Jaxson Titan', type: 'HIIT', day: 'Friday', duration: 60 },
  { id: '8', title: 'Weekend Warrior', time: '09:00 AM', instructor: 'Jaxson Titan', type: 'Weightlifting', day: 'Saturday', duration: 90 },
  { id: '9', title: 'Sunday Recovery', time: '10:00 AM', instructor: 'Elena Rossi', type: 'Yoga', day: 'Sunday', duration: 75 },
];

export const PRICING_PLANS: PricingPlan[] = [
  {
    id: 'basic',
    name: 'ROOKIE',
    price: '$59',
    period: '/mo',
    features: ['Access to Gym Floor', 'Locker Room Access', '1 Guest Pass/mo', 'Free WiFi'],
    recommended: false
  },
  {
    id: 'pro',
    name: 'ELITE',
    price: '$99',
    period: '/mo',
    features: ['All Rookie Features', 'Unlimited Classes', 'Sauna Access', 'Towel Service', 'Nutritional Guide'],
    recommended: true
  },
  {
    id: 'vip',
    name: 'LEGEND',
    price: '$149',
    period: '/mo',
    features: ['All Elite Features', '2 Personal Training Sessions', 'Private Locker', 'Priority Booking', 'Gear Discounts'],
    recommended: false
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 1,
    name: "Jessica M.",
    role: "Member since 2022",
    comment: "The energy here is unlike anything else. It’s not just a gym, it’s a rave where you get shredded.",
    image: "https://picsum.photos/id/1005/100/100"
  },
  {
    id: 2,
    name: "David K.",
    role: "Professional Athlete",
    comment: "Equipment is top tier. The trainers actually know biomechanics. Worth every penny.",
    image: "https://picsum.photos/id/1012/100/100"
  },
  {
    id: 3,
    name: "Sarah L.",
    role: "Design Director",
    comment: "I joined for the aesthetics, I stayed for the community. The HIIT classes are brutal in the best way.",
    image: "https://picsum.photos/id/1027/100/100"
  }
];

export const DAYS: DayOfWeek[] = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
export const CLASS_TYPES: (ClassType | 'All')[] = ['All', 'HIIT', 'Weightlifting', 'Yoga'];

export const NAV_ITEMS = [
  { label: 'Home', href: '#hero', icon: <Home size={20} /> },
  { label: 'About', href: '#about', icon: <User size={20} /> },
  { label: 'Trainers', href: '#trainers', icon: <Dumbbell size={20} /> },
  { label: 'Schedule', href: '#schedule', icon: <Calendar size={20} /> },
  { label: 'Pricing', href: '#pricing', icon: <Activity size={20} /> },
  { label: 'Contact', href: '#contact', icon: <Mail size={20} /> },
];