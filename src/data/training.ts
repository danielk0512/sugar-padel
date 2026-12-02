import type { TrainingType } from '../types';

export const trainingTypes: TrainingType[] = [
  {
    id: 'private',
    name: 'Privat træning',
    description: 'En-til-en træning med en professionel coach. Skræddersyet til dit niveau og dine mål.',
    duration: 60,
    price: 599,
    maxParticipants: 1
  },
  {
    id: 'duo',
    name: 'Duo-træning',
    description: 'Træn sammen med en ven eller partner. Fokus på teknik, taktik og samspil.',
    duration: 60,
    price: 399,
    maxParticipants: 2
  },
  {
    id: 'group',
    name: 'Holdtræning',
    description: 'Dynamisk holdtræning for op til 4 spillere. Perfekt til at forbedre dig i et socialt miljø.',
    duration: 90,
    price: 249,
    maxParticipants: 4
  }
];

// Mock available time slots
export const generateTimeSlots = (date: string) => {
  const slots = [
    '08:00', '09:00', '10:00', '11:00', '12:00',
    '13:00', '14:00', '15:00', '16:00', '17:00',
    '18:00', '19:00', '20:00'
  ];
  // Simulate some booked slots based on date
  const booked = new Set<string>();
  const day = new Date(date).getDate();
  if (day % 2 === 0) {
    booked.add('10:00');
    booked.add('14:00');
    booked.add('18:00');
  } else {
    booked.add('09:00');
    booked.add('15:00');
    booked.add('19:00');
  }
  return slots.map(time => ({
    time,
    available: !booked.has(time)
  }));
};
