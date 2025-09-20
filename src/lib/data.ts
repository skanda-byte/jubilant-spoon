export type College = {
  id: string;
  name: string;
  location: string;
  latitude: number;
  longitude: number;
  description: string;
  courses: string[];
  faculty: { name: string; department: string }[];
  campusLife: string;
  reviews: string;
  imageId: string;
};

export const colleges: College[] = [
  {
    id: '1',
    name: 'Northwood University',
    location: 'Cedar Hill, TX',
    latitude: 32.5896,
    longitude: -96.9589,
    description: 'A leading university in business and technology, offering innovative programs and a vibrant campus life. Known for its strong industry connections and high graduate employment rate.',
    courses: ['Computer Science', 'Business Administration', 'Marketing', 'Data Science', 'Cybersecurity'],
    faculty: [
      { name: 'Dr. Evelyn Reed', department: 'Computer Science' },
      { name: 'Prof. Samuel Chen', department: 'Business' },
    ],
    campusLife: 'Vibrant campus with over 100 student clubs, a state-of-the-art sports complex, and regular cultural events.',
    reviews: `
      "The admission process was rigorous but fair. I felt challenged to present my best self."
      "Campus is very modern and the community is welcoming. It's competitive but not cutthroat."
      "Getting into the Data Science program is tough. You need a strong math background and some projects."
      "Social life is amazing! There's always something happening on campus. People are friendly."
      "I wish the admissions office was more responsive. It took them a while to get back to me."
    `,
    imageId: 'college-1',
  },
  {
    id: '2',
    name: 'Westbrook College',
    location: 'Oak Brook, IL',
    latitude: 41.8389,
    longitude: -87.9542,
    description: 'A liberal arts college renowned for its programs in humanities and social sciences. Fosters a close-knit community and critical thinking skills.',
    courses: ['History', 'Political Science', 'English Literature', 'Sociology', 'Fine Arts'],
    faculty: [
      { name: 'Dr. Alistair Blackwood', department: 'History' },
      { name: 'Prof. Clara Evans', department: 'Fine Arts' },
    ],
    campusLife: 'A picturesque campus with a strong focus on arts and culture. The student-faculty ratio is low, allowing for personalized mentorship.',
    reviews: `
      "The essays for admission were the hardest part. They really want to know who you are."
      "Westbrook has a very intellectual and politically active campus culture. Great for debates."
      "It's a small college, so everyone knows each other. It feels like a big family."
      "Admission is competitive, especially for the Political Science track."
      "The social scene is a bit quiet, focused more on academic clubs and small gatherings."
    `,
    imageId: 'college-2',
  },
  {
    id: '3',
    name: 'Summit Institute of Technology',
    location: 'Golden, CO',
    latitude: 39.7555,
    longitude: -105.2211,
    description: 'A premier institution for engineering and applied sciences. Summit Tech is at the forefront of research and innovation.',
    courses: ['Mechanical Engineering', 'Aerospace Engineering', 'Chemical Engineering', 'Physics', 'Robotics'],
    faculty: [
      { name: 'Dr. Kenji Tanaka', department: 'Robotics' },
      { name: 'Prof. Maria Rodriguez', department: 'Aerospace' },
    ],
    campusLife: 'A campus for innovators and builders. The culture is very hands-on, with access to advanced labs and workshops 24/7.',
    reviews: `
      "The technical interview for admission was intense. You need to know your stuff."
      "Campus culture is nerdy in the best way possible. Everyone is passionate about what they're building."
      "It's a tough environment academically, but you learn so much. Not a party school."
      "Getting admitted requires high test scores and a portfolio of projects."
      "The social life revolves around hackathons and project teams. It's collaborative and inspiring."
    `,
    imageId: 'college-3',
  },
  {
    id: '4',
    name: 'Lakeside Arts Academy',
    location: 'Portland, OR',
    latitude: 45.5152,
    longitude: -122.6784,
    description: 'A specialized college for the performing and visual arts. Lakeside offers conservatory-style training with a focus on creative expression.',
    courses: ['Graphic Design', 'Film Production', 'Theater', 'Music Composition', 'Photography'],
    faculty: [
      { name: 'Mx. Kai Miller', department: 'Graphic Design' },
      { name: 'Prof. Lena Petrova', department: 'Theater' },
    ],
    campusLife: 'A creative and bohemian atmosphere. The campus itself is a work of art, inspiring students to push their creative boundaries.',
    reviews: `
      "Your portfolio is everything for admission. Mine was reviewed by three different faculty members."
      "The campus is incredibly inspiring and the people are very expressive and open-minded."
      "It's not about grades here, it's about your creative voice. The admission process reflects that."
      "Social life is all about collaboration on projects, gallery openings, and performances."
      "If you're not deeply into art, you might feel like an outsider. It's a very specific culture."
    `,
    imageId: 'college-4',
  },
    {
    id: '5',
    name: 'Bayview Environmental College',
    location: 'San Rafael, CA',
    latitude: 37.9735,
    longitude: -122.5311,
    description: 'Dedicated to environmental science and sustainability, Bayview offers unique hands-on learning experiences in a stunning natural setting.',
    courses: ['Environmental Science', 'Marine Biology', 'Sustainable Agriculture', 'Conservation', 'Climate Studies'],
    faculty: [
      { name: 'Dr. Anya Sharma', department: 'Marine Biology' },
      { name: 'Prof. Leo Green', department: 'Sustainability' },
    ],
    campusLife: 'An outdoor-focused campus with a passionate community dedicated to making a difference. Learning often happens in the field, not just in classrooms.',
    reviews: `
      "The admission essay on environmentalism was key. They want to see your passion."
      "Everyone here is an activist in some way. The culture is very mission-driven."
      "Getting in wasn't just about grades; they looked at my volunteer work with a local conservancy."
      "Social life involves hiking, beach cleanups, and community gardening. It's very wholesome."
      "The curriculum is demanding, with a lot of fieldwork, but it's incredibly rewarding."
    `,
    imageId: 'college-5',
  },
  {
    id: '6',
    name: 'Metropolis Business School',
    location: 'New York, NY',
    latitude: 40.7128,
    longitude: -74.0060,
    description: 'Located in the heart of the financial world, MBS is the ultimate training ground for future leaders in finance, consulting, and entrepreneurship.',
    courses: ['Finance', 'Management Consulting', 'Entrepreneurship', 'International Business', 'Economics'],
    faculty: [
      { name: 'Dr. Harrison Wells', department: 'Finance' },
      { name: 'Prof. Chloe Sullivan', department: 'Entrepreneurship' },
    ],
    campusLife: 'A fast-paced, competitive, and professional environment. The city is your campus, with endless opportunities for internships and networking.',
    reviews: `
      "The admission interviews are tough, like a real job interview. They want to see your ambition."
      "The culture is very 'work hard, play hard'. It's all about networking and building connections."
      "It's incredibly competitive to get in. A high GPA and internship experience are a must."
      "Social life is centered around professional clubs and events in the city. It's not a traditional campus feel."
      "You have to be a self-starter to succeed here. The school provides opportunities, but you have to chase them."
    `,
    imageId: 'college-6',
  },
  {
    id: '7',
    name: 'Vellore Institute of Technology',
    location: 'Vellore, Tamil Nadu, India',
    latitude: 12.9165,
    longitude: 79.1325,
    description: 'A premier private engineering institute in India, known for its rigorous academics, research focus, and diverse student body.',
    courses: ['Computer Science', 'Electronics & Communication', 'Mechanical Engineering', 'Biotechnology', 'Information Technology'],
    faculty: [
      { name: 'Dr. Anand A. Samuel', department: 'Vice Chancellor' },
      { name: 'Dr. S. Narayanan', department: 'Pro-Vice Chancellor' },
    ],
    campusLife: 'A sprawling, vibrant campus with numerous tech fests, cultural festivals like Riviera, and a wide array of student-led clubs.',
    reviews: `
      "VITEEE is a very competitive entrance exam. Admission is tough."
      "The campus culture is very diverse with students from all over India and abroad."
      "Getting into Computer Science is the hardest. The curriculum is demanding but rewarding."
      "The 'FFCS' (Fully Flexible Credit System) is great for choosing your own subjects and teachers."
    `,
    imageId: 'college-7',
  },
  {
    id: '8',
    name: 'Manipal Academy of Higher Education',
    location: 'Manipal, Karnataka, India',
    latitude: 13.3525,
    longitude: 74.783,
    description: 'A leading private university in India, offering a wide range of programs and known for its beautiful campus and international collaborations.',
    courses: ['Medicine (MBBS)', 'Engineering', 'Management (MBA)', 'Communication', 'Hotel Management'],
    faculty: [
      { name: 'Dr. H.S. Ballal', department: 'Pro Chancellor' },
      { name: 'Lt. Gen. (Dr.) M. D. Venkatesh', department: 'Vice Chancellor' },
    ],
    campusLife: 'Often described as a mini-city, the campus is very student-friendly. The culture is cosmopolitan and there is a lot of freedom.',
    reviews: `
      "The MET entrance exam is required for engineering. The competition is high for top branches."
      "Manipal has a very relaxed and open campus culture. It's a great place for overall development."
      "The medical school is one of the best in India."
      "Social life is amazing, with many places to hang out and a famous fest called 'Revels'."
    `,
    imageId: 'college-8',
  },
  {
    id: '9',
    name: 'Birla Institute of Technology and Science, Pilani',
    location: 'Pilani, Rajasthan, India',
    latitude: 28.3588,
    longitude: 75.5873,
    description: 'An all-India institute for higher education, BITS Pilani is renowned for its flexible academic structure and strong entrepreneurial culture.',
    courses: ['Engineering', 'Pharmacy', 'Economics', 'Physics', 'Biological Sciences'],
    faculty: [
      { name: 'Prof. V. Ramgopal Rao', department: 'Vice-Chancellor' },
      { name: 'Prof. Sudhirkumar Barai', department: 'Director, Pilani Campus' },
    ],
    campusLife: 'BITS has a very rigorous academic culture balanced with a vibrant student life. It has a zero-attendance policy, which gives students a lot of flexibility.',
    reviews: `
      "BITSAT is one of the toughest engineering entrance exams in India."
      "The culture is very focused on innovation and startups. Many successful founders are from BITS."
      "The dual degree program is a unique and excellent opportunity."
      "Campus life is what you make of it. The freedom can be overwhelming for some."
    `,
    imageId: 'college-9',
  },
  {
    id: '10',
    name: 'Ashoka University',
    location: 'Sonipat, Haryana, India',
    latitude: 28.9881,
    longitude: 77.1053,
    description: 'A private, non-profit university focused on liberal arts and sciences, aiming to provide a world-class interdisciplinary education.',
    courses: ['Economics', 'Political Science', 'History', 'Psychology', 'Computer Science'],
    faculty: [
        { name: 'Gopalkrishna Gandhi', department: 'History and Politics' },
        { name: 'Arvind Subramanian', department: 'Economics' },
    ],
    campusLife: 'A residential campus with a strong intellectual and socially-aware culture. The focus is on critical thinking and discussion-based learning.',
    reviews: `
      "The admissions process is holistic, looking beyond just exam scores. It includes essays and an interview."
      "The campus is very active with discussions on politics, society, and philosophy."
      "It is expensive, but the financial aid is generous for those who need it."
      "A great place for those interested in research and academia. The faculty is world-class."
    `,
    imageId: 'college-10',
  }
];
