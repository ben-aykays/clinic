
import React from 'react';
import { Service, Therapist } from './types';

export const CLINIC_NAME = "PhysioCare Karachi";
export const CLINIC_PHONE = "+92 21 34567890";
export const CLINIC_WHATSAPP = "+92 300 1234567";
export const CLINIC_ADDRESS = "Plot 123, Block 4, Clifton, Karachi, Pakistan";

export const SERVICES: Service[] = [
  {
    id: 'pt',
    title: 'Physical Therapy',
    description: 'Evidence-based movement restoration and strengthening programs designed for long-term recovery.',
    icon: '🏃‍♂️',
    target: 'Individuals with chronic pain or mobility issues seeking natural recovery.'
  },
  {
    id: 'sri',
    title: 'Sports Injury Rehab',
    description: 'Specialized care for athletes to return to peak performance safely after muscle, joint, or ligament injuries.',
    icon: '⚽',
    target: 'Athletes and active individuals looking for rapid, safe return to sport.'
  },
  {
    id: 'mt',
    title: 'Manual Therapy',
    description: 'Hands-on techniques including joint mobilization and soft tissue manipulation to reduce stiffness.',
    icon: '👐',
    target: 'Patients suffering from joint stiffness, back pain, or restricted movement.'
  },
  {
    id: 'pm',
    title: 'Pain Management',
    description: 'Comprehensive strategies to manage and alleviate chronic back, neck, and nerve pain without surgery.',
    icon: '🛡️',
    target: 'Anyone dealing with persistent pain that affects daily activities.'
  },
  {
    id: 'bgt',
    title: 'Balance & Gait Training',
    description: 'Improving stability and walking patterns to prevent falls and increase independence in daily life.',
    icon: '⚖️',
    target: 'Elderly patients or those recovering from neurological conditions.'
  },
  {
    id: 'por',
    title: 'Post-Op Rehabilitation',
    description: 'Carefully structured recovery protocols following orthopedic surgeries like ACL repair or joint replacement.',
    icon: '🏥',
    target: 'Patients who have recently undergone surgery and need guided recovery.'
  }
];

export const THERAPISTS: Therapist[] = [
  {
    id: '1',
    name: 'Dr. Sarah Ahmed',
    qualification: 'DPT, MS-OMPT (Jinnah Medical University)',
    specialty: 'Orthopedic Manual Specialist',
    bio: 'With over 8 years of experience, Dr. Sarah specializes in spinal health and manual therapy techniques.',
    image: '/images/sarah.png'
  },
  {
    id: '2',
    name: 'Dr. Faisal Khan',
    qualification: 'DPT, Sports Medicine Cert.',
    specialty: 'Sports Rehabilitation',
    bio: 'Dr. Faisal has worked with national-level athletes, focusing on injury prevention and peak performance.',
    image: '/images/doctor.png'
  },
  {
    id: '3',
    name: 'Dr. Amna Zaid',
    qualification: 'DPT, Neurological Rehab Specialist',
    specialty: 'Gait & Neuro Rehab',
    bio: 'Specializing in stroke recovery and balance disorders, Dr. Amna provides patient-centric compassionate care.',
    image: '/images/amna.png'
  }
];
