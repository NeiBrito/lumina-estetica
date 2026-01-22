
import React from 'react';

export interface Service {
  id: string;
  category: 'Facial' | 'Corporal';
  title: string;
  description: string;
  image: string;
}

export interface Testimonial {
  id: string;
  name: string;
  text: string;
  rating: number;
  avatar: string;
  role?: string;
  status: 'pending' | 'approved';
  date: string;
}

export interface Differentiator {
  id: string;
  title: string;
  description: string;
  icon: React.ReactNode;
}
