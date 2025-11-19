import React from 'react';

export interface Trainer {
  id: number;
  name: string;
  specialty: string;
  bio: string;
  image: string;
}

export type ClassType = 'HIIT' | 'Weightlifting' | 'Yoga' | 'Cardio';
export type DayOfWeek = 'Monday' | 'Tuesday' | 'Wednesday' | 'Thursday' | 'Friday' | 'Saturday' | 'Sunday';

export interface ClassSession {
  id: string;
  title: string;
  time: string;
  instructor: string;
  type: ClassType;
  day: DayOfWeek;
  duration: number; // in minutes
}

export interface PricingPlan {
  id: string;
  name: string;
  price: string;
  period: string;
  features: string[];
  recommended?: boolean;
}

export interface Testimonial {
  id: number;
  name: string;
  role: string; // e.g., "Member since 2021"
  comment: string;
  image: string;
}

export interface NavItem {
  label: string;
  href: string;
  icon: React.ReactNode;
}