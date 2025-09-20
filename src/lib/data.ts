export type College = {
  id: string;
  name: string;
  location: string;
  description: string;
  courses: string[];
  faculty: { name: string; department: string }[];
  campusLife: string;
  reviews: string;
  imageId: string;
};

export const colleges: College[] = [
  {
    id: "1",
    name: "Northwood University",
    location: "Cedar Hill, TX",
    description: "A leading university in business and technology, offering innovative programs and a vibrant campus life. Known for its strong industry connections and high graduate employment rate.",
    courses: ["Computer Science", "Business Administration", "Marketing", "Data Science", "Cybersecurity"],
    faculty: [
      { name: "Dr. Evelyn Reed", department: "Computer Science" },
      { name: "Prof. Samuel Chen", department: "Business" },
    ],
    campusLife: "Vibrant campus with over 100 student clubs, a state-of-the-art sports complex, and regular cultural events.",
    reviews: `
      "The admission process was rigorous but fair. I felt challenged to present my best self."
      "Campus is very modern and the community is welcoming. It's competitive but not cutthroat."
      "Getting into the Data Science program is tough. You need a strong math background and some projects."
      "Social life is amazing! There's always something happening on campus. People are friendly."
      "I wish the admissions office was more responsive. It took them a while to get back to me."
    `,
    imageId: "college-1",
  },
  {
    id: "2",
    name: "Westbrook College",
    location: "Oak Brook, IL",
    description: "A liberal arts college renowned for its programs in humanities and social sciences. Fosters a close-knit community and critical thinking skills.",
    courses: ["History", "Political Science", "English Literature", "Sociology", "Fine Arts"],
    faculty: [
      { name: "Dr. Alistair Blackwood", department: "History" },
      { name: "Prof. Clara Evans", department: "Fine Arts" },
    ],
    campusLife: "A picturesque campus with a strong focus on arts and culture. The student-faculty ratio is low, allowing for personalized mentorship.",
    reviews: `
      "The essays for admission were the hardest part. They really want to know who you are."
      "Westbrook has a very intellectual and politically active campus culture. Great for debates."
      "It's a small college, so everyone knows each other. It feels like a big family."
      "Admission is competitive, especially for the Political Science track."
      "The social scene is a bit quiet, focused more on academic clubs and small gatherings."
    `,
    imageId: "college-2",
  },
  {
    id: "3",
    name: "Summit Institute of Technology",
    location: "Golden, CO",
    description: "A premier institution for engineering and applied sciences. Summit Tech is at the forefront of research and innovation.",
    courses: ["Mechanical Engineering", "Aerospace Engineering", "Chemical Engineering", "Physics", "Robotics"],
    faculty: [
      { name: "Dr. Kenji Tanaka", department: "Robotics" },
      { name: "Prof. Maria Rodriguez", department: "Aerospace" },
    ],
    campusLife: "A campus for innovators and builders. The culture is very hands-on, with access to advanced labs and workshops 24/7.",
    reviews: `
      "The technical interview for admission was intense. You need to know your stuff."
      "Campus culture is nerdy in the best way possible. Everyone is passionate about what they're building."
      "It's a tough environment academically, but you learn so much. Not a party school."
      "Getting admitted requires high test scores and a portfolio of projects."
      "The social life revolves around hackathons and project teams. It's collaborative and inspiring."
    `,
    imageId: "college-3",
  },
  {
    id: "4",
    name: "Lakeside Arts Academy",
    location: "Portland, OR",
    description: "A specialized college for the performing and visual arts. Lakeside offers conservatory-style training with a focus on creative expression.",
    courses: ["Graphic Design", "Film Production", "Theater", "Music Composition", "Photography"],
    faculty: [
      { name: "Mx. Kai Miller", department: "Graphic Design" },
      { name: "Prof. Lena Petrova", department: "Theater" },
    ],
    campusLife: "A creative and bohemian atmosphere. The campus itself is a work of art, inspiring students to push their creative boundaries.",
    reviews: `
      "Your portfolio is everything for admission. Mine was reviewed by three different faculty members."
      "The campus is incredibly inspiring and the people are very expressive and open-minded."
      "It's not about grades here, it's about your creative voice. The admission process reflects that."
      "Social life is all about collaboration on projects, gallery openings, and performances."
      "If you're not deeply into art, you might feel like an outsider. It's a very specific culture."
    `,
    imageId: "college-4",
  },
    {
    id: "5",
    name: "Bayview Environmental College",
    location: "San Rafael, CA",
    description: "Dedicated to environmental science and sustainability, Bayview offers unique hands-on learning experiences in a stunning natural setting.",
    courses: ["Environmental Science", "Marine Biology", "Sustainable Agriculture", "Conservation", "Climate Studies"],
    faculty: [
      { name: "Dr. Anya Sharma", department: "Marine Biology" },
      { name: "Prof. Leo Green", department: "Sustainability" },
    ],
    campusLife: "An outdoor-focused campus with a passionate community dedicated to making a difference. Learning often happens in the field, not just in classrooms.",
    reviews: `
      "The admission essay on environmentalism was key. They want to see your passion."
      "Everyone here is an activist in some way. The culture is very mission-driven."
      "Getting in wasn't just about grades; they looked at my volunteer work with a local conservancy."
      "Social life involves hiking, beach cleanups, and community gardening. It's very wholesome."
      "The curriculum is demanding, with a lot of fieldwork, but it's incredibly rewarding."
    `,
    imageId: "college-5",
  },
  {
    id: "6",
    name: "Metropolis Business School",
    location: "New York, NY",
    description: "Located in the heart of the financial world, MBS is the ultimate training ground for future leaders in finance, consulting, and entrepreneurship.",
    courses: ["Finance", "Management Consulting", "Entrepreneurship", "International Business", "Economics"],
    faculty: [
      { name: "Dr. Harrison Wells", department: "Finance" },
      { name: "Prof. Chloe Sullivan", department: "Entrepreneurship" },
    ],
    campusLife: "A fast-paced, competitive, and professional environment. The city is your campus, with endless opportunities for internships and networking.",
    reviews: `
      "The admission interviews are tough, like a real job interview. They want to see your ambition."
      "The culture is very 'work hard, play hard'. It's all about networking and building connections."
      "It's incredibly competitive to get in. A high GPA and internship experience are a must."
      "Social life is centered around professional clubs and events in the city. It's not a traditional campus feel."
      "You have to be a self-starter to succeed here. The school provides opportunities, but you have to chase them."
    `,
    imageId: "college-6",
  },
];
