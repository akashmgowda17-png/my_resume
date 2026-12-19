/**
 * ✏️  EDIT YOUR DETAILS HERE — everything on the site reads from this file.
 */
export const PROFILE = {
  name: 'Akash M',
  roles: ['Computer Science Student', 'Web Developer in the making', 'Curious Problem Solver'],
  tagline:
    'B.E. Computer Science Engineering student at RIT, building websites and learning something new every day.',
  about:
    'Motivated Computer Science Engineering student seeking opportunities to apply programming knowledge, develop practical skills, and contribute to meaningful projects while continuing to learn.',
  college: 'RIT',
  degree: 'B.E. Computer Science Engineering',
  semester: '5th Semester',
  languages: ['Kannada', 'English', 'Hindi'],
  hobbies: ['Reading', 'Writing', 'Coding', 'Testing', 'Executing'],
};

export const CONTACT = {
  email: 'akashgowda@gmail.com',
  github: 'https://github.com/akashmgowda17-png',
  linkedin: 'https://www.linkedin.com/in/akash-m-b468a230b',
  /**
   * WhatsApp number with country code, digits only. Example for India: '919481647500'.
   * Your resume shows only 8 digits (94816475), so please type the full number here.
   * Until it is set, the WhatsApp button opens WhatsApp without a pre-selected chat.
   */
  whatsapp: '',
  whatsappMessage: 'Hi Akash, I saw your portfolio and would like to connect.',
};

export const SKILLS = [
  { name: 'C', level: 'Core language', icon: 'C' },
  { name: 'C++', level: 'Core language', icon: 'C++' },
  { name: 'HTML', level: 'Web', icon: '</>' },
  { name: 'JavaScript', level: 'Web', icon: 'JS' },
];

export const PROJECTS = [
  {
    title: 'Movie Ticket Booking Website',
    description: 'A website project focused on the movie ticket booking process.',
    tags: ['Web project'],
    link: '', // paste a live or GitHub link here to show a "View project" button
  },
  {
    title: 'Personal Portfolio Website',
    description: 'A personal website to present profile information, skills, and projects.',
    tags: ['Web project'],
    link: '',
  },
];

export const buildWhatsAppLink = (): string => {
  const digits = CONTACT.whatsapp.replace(/\D/g, '');
  const text = encodeURIComponent(CONTACT.whatsappMessage);
  return digits.length >= 10 ? `https://wa.me/${digits}?text=${text}` : `https://wa.me/?text=${text}`;
};
