import { PrismaClient } from '@prisma/client';
import { PrismaPg } from '@prisma/adapter-pg';
import * as dotenv from 'dotenv';

dotenv.config();

const connectionString = `${process.env.DATABASE_URL}`;
const adapter = new PrismaPg({ connectionString });
const prisma = new PrismaClient({ adapter });

// ── Real company data ────────────────────────────────────────────────────────
const COMPANIES = [
  {
    name: 'Google',
    tier: 'Tier 1',
    industry: 'Technology',
    website: 'https://google.com',
    description: 'Google LLC is an American multinational technology company focusing on search engine technology, online advertising, cloud computing, and more.',
    contactEmail: 'campus@google.com',
    headcount: '10000+',
  },
  {
    name: 'Microsoft',
    tier: 'Tier 1',
    industry: 'Technology',
    website: 'https://microsoft.com',
    description: 'Microsoft Corporation develops, manufactures, licenses, supports, and sells computer software, consumer electronics, and personal computers.',
    contactEmail: 'campus@microsoft.com',
    headcount: '10000+',
  },
  {
    name: 'Amazon',
    tier: 'Tier 1',
    industry: 'E-Commerce & Cloud',
    website: 'https://amazon.com',
    description: 'Amazon.com, Inc. is an American multinational technology company focusing on e-commerce, cloud computing, digital streaming, and artificial intelligence.',
    contactEmail: 'campus@amazon.com',
    headcount: '10000+',
  },
  {
    name: 'Meta',
    tier: 'Tier 1',
    industry: 'Social Media & Technology',
    website: 'https://meta.com',
    description: 'Meta Platforms, Inc. builds technologies that help people connect, find communities, and grow businesses.',
    contactEmail: 'campus@meta.com',
    headcount: '10000+',
  },
  {
    name: 'Apple',
    tier: 'Tier 1',
    industry: 'Consumer Electronics & Software',
    website: 'https://apple.com',
    description: 'Apple Inc. designs, manufactures, and markets smartphones, personal computers, tablets, wearables, and accessories.',
    contactEmail: 'campus@apple.com',
    headcount: '10000+',
  },
  {
    name: 'TCS',
    tier: 'Tier 2',
    industry: 'IT Services & Consulting',
    website: 'https://tcs.com',
    description: 'Tata Consultancy Services is an Indian multinational information technology services and consulting company headquartered in Mumbai.',
    contactEmail: 'campus@tcs.com',
    headcount: '10000+',
  },
  {
    name: 'Infosys',
    tier: 'Tier 2',
    industry: 'IT Services & Consulting',
    website: 'https://infosys.com',
    description: 'Infosys Limited is an Indian multinational information technology company that provides business consulting, information technology and outsourcing services.',
    contactEmail: 'campus@infosys.com',
    headcount: '10000+',
  },
  {
    name: 'Wipro',
    tier: 'Tier 2',
    industry: 'IT Services & Consulting',
    website: 'https://wipro.com',
    description: 'Wipro Limited is an Indian multinational corporation that provides information technology, consulting, and business process services.',
    contactEmail: 'campus@wipro.com',
    headcount: '10000+',
  },
  {
    name: 'Accenture',
    tier: 'Tier 2',
    industry: 'Consulting & IT Services',
    website: 'https://accenture.com',
    description: 'Accenture plc is an Irish-American professional services company that specializes in information technology services and consulting.',
    contactEmail: 'campus@accenture.com',
    headcount: '10000+',
  },
  {
    name: 'IBM',
    tier: 'Tier 2',
    industry: 'Technology & Consulting',
    website: 'https://ibm.com',
    description: 'International Business Machines Corporation is an American multinational technology corporation that produces and sells computer hardware, middleware and software.',
    contactEmail: 'campus@ibm.com',
    headcount: '10000+',
  },
];

// ── Realistic job data per company ──────────────────────────────────────────
const JOBS_BY_COMPANY: Record<string, {
  title: string;
  description: string;
  openings: number;
  location: string;
  type: string;
  minSalary: number;
  maxSalary: number;
  deadline: Date;
  skills: string[];
}[]> = {
  Google: [
    {
      title: 'Software Engineer (L4)',
      description: 'Build and scale Google\'s core infrastructure services. Expertise in distributed systems and algorithms required.',
      openings: 15,
      location: 'Bangalore',
      type: 'FULLTIME',
      minSalary: 40,
      maxSalary: 60,
      deadline: new Date('2026-08-01'),
      skills: ['C++', 'Go', 'Distributed Systems', 'Algorithms', 'Kubernetes'],
    },
    {
      title: 'Machine Learning Engineer',
      description: 'Develop ML models for Google Search, Ads, and Assistant. Strong Python & TensorFlow skills needed.',
      openings: 8,
      location: 'Hyderabad',
      type: 'FULLTIME',
      minSalary: 45,
      maxSalary: 70,
      deadline: new Date('2026-08-15'),
      skills: ['Python', 'TensorFlow', 'PyTorch', 'ML Ops', 'Data Pipelines'],
    },
    {
      title: 'Site Reliability Engineer',
      description: 'Ensure reliability and uptime of production services at Google scale. On-call support and incident management.',
      openings: 6,
      location: 'Pune',
      type: 'FULLTIME',
      minSalary: 38,
      maxSalary: 55,
      deadline: new Date('2026-09-01'),
      skills: ['Linux', 'Prometheus', 'Go', 'Kubernetes', 'SRE Practices'],
    },
  ],
  Microsoft: [
    {
      title: 'Software Development Engineer II',
      description: 'Contribute to Azure cloud platform features. C#/.NET, Kubernetes and cloud-native development experience required.',
      openings: 12,
      location: 'Hyderabad',
      type: 'FULLTIME',
      minSalary: 35,
      maxSalary: 55,
      deadline: new Date('2026-08-10'),
      skills: ['C#', '.NET', 'Azure', 'Kubernetes', 'TypeScript'],
    },
    {
      title: 'Product Manager – Azure AI',
      description: 'Define the roadmap for Azure AI services. Work cross-functionally with engineering, design, and business stakeholders.',
      openings: 4,
      location: 'Bangalore',
      type: 'FULLTIME',
      minSalary: 40,
      maxSalary: 65,
      deadline: new Date('2026-07-31'),
      skills: ['Product Strategy', 'Azure', 'AI/ML', 'Roadmapping', 'Stakeholder Management'],
    },
    {
      title: 'Data Scientist',
      description: 'Analyze large-scale datasets to drive product insights for Microsoft 365. Python, SQL, and Power BI proficiency expected.',
      openings: 7,
      location: 'Noida',
      type: 'FULLTIME',
      minSalary: 30,
      maxSalary: 50,
      deadline: new Date('2026-09-15'),
      skills: ['Python', 'SQL', 'Power BI', 'Statistics', 'Machine Learning'],
    },
  ],
  Amazon: [
    {
      title: 'Software Development Engineer',
      description: 'Design and develop scalable backend services for Amazon e-commerce platform. Java, AWS and microservices experience.',
      openings: 20,
      location: 'Bangalore',
      type: 'FULLTIME',
      minSalary: 32,
      maxSalary: 52,
      deadline: new Date('2026-08-20'),
      skills: ['Java', 'AWS', 'Microservices', 'DynamoDB', 'System Design'],
    },
    {
      title: 'Cloud Support Engineer',
      description: 'Help AWS customers resolve technical issues across compute, storage, and networking services.',
      openings: 10,
      location: 'Chennai',
      type: 'FULLTIME',
      minSalary: 18,
      maxSalary: 30,
      deadline: new Date('2026-09-01'),
      skills: ['AWS', 'Linux', 'Networking', 'Troubleshooting', 'Python'],
    },
    {
      title: 'Business Intelligence Engineer',
      description: 'Build data pipelines and dashboards for Amazon Supply Chain using Redshift, Python, and QuickSight.',
      openings: 5,
      location: 'Hyderabad',
      type: 'FULLTIME',
      minSalary: 28,
      maxSalary: 45,
      deadline: new Date('2026-08-31'),
      skills: ['SQL', 'Redshift', 'Python', 'QuickSight', 'ETL'],
    },
  ],
  Meta: [
    {
      title: 'Production Engineer',
      description: 'Keep Meta\'s family of apps running at global scale. Mix of software engineering and systems knowledge required.',
      openings: 9,
      location: 'Bangalore',
      type: 'FULLTIME',
      minSalary: 42,
      maxSalary: 65,
      deadline: new Date('2026-07-25'),
      skills: ['Python', 'Systems Programming', 'Linux', 'Reliability', 'C++'],
    },
    {
      title: 'iOS Engineer',
      description: 'Build new features for Facebook and Instagram iOS apps. Swift and Objective-C experience required.',
      openings: 7,
      location: 'Remote',
      type: 'FULLTIME',
      minSalary: 38,
      maxSalary: 60,
      deadline: new Date('2026-08-05'),
      skills: ['Swift', 'Objective-C', 'UIKit', 'SwiftUI', 'XCTest'],
    },
    {
      title: 'Research Scientist – AI',
      description: 'Conduct fundamental AI research in NLP, computer vision, or reinforcement learning published at top conferences.',
      openings: 3,
      location: 'Bangalore',
      type: 'FULLTIME',
      minSalary: 55,
      maxSalary: 90,
      deadline: new Date('2026-09-30'),
      skills: ['Deep Learning', 'NLP', 'Computer Vision', 'PyTorch', 'Research Publication'],
    },
  ],
  Apple: [
    {
      title: 'Software Engineer – Siri',
      description: 'Develop natural language understanding features for Siri. NLP and on-device ML experience preferred.',
      openings: 6,
      location: 'Hyderabad',
      type: 'FULLTIME',
      minSalary: 40,
      maxSalary: 62,
      deadline: new Date('2026-08-12'),
      skills: ['Swift', 'NLP', 'CoreML', 'Python', 'On-device ML'],
    },
    {
      title: 'Hardware Engineer – Silicon',
      description: 'Design next-generation Apple Silicon chips. RTL design, verification, and VLSI knowledge required.',
      openings: 4,
      location: 'Bangalore',
      type: 'FULLTIME',
      minSalary: 45,
      maxSalary: 70,
      deadline: new Date('2026-09-10'),
      skills: ['RTL Design', 'VLSI', 'SystemVerilog', 'FPGA', 'Verification'],
    },
    {
      title: 'iOS Platform Engineer',
      description: 'Work on core iOS frameworks used by millions of apps. Deep knowledge of Swift, Objective-C and OS internals.',
      openings: 8,
      location: 'Bangalore',
      type: 'FULLTIME',
      minSalary: 38,
      maxSalary: 58,
      deadline: new Date('2026-08-25'),
      skills: ['Swift', 'Objective-C', 'iOS Internals', 'XCode', 'Performance Profiling'],
    },
  ],
  TCS: [
    {
      title: 'Systems Engineer',
      description: 'Develop enterprise software solutions for TCS clients across banking, retail, and manufacturing domains.',
      openings: 200,
      location: 'Pan India',
      type: 'FULLTIME',
      minSalary: 7,
      maxSalary: 9,
      deadline: new Date('2026-10-01'),
      skills: ['Java', 'SQL', 'SDLC', 'Communication', 'Agile'],
    },
    {
      title: 'Business Analyst',
      description: 'Gather and analyze client requirements, create BRDs, and liaise between business and technical teams.',
      openings: 50,
      location: 'Mumbai',
      type: 'FULLTIME',
      minSalary: 8,
      maxSalary: 12,
      deadline: new Date('2026-10-15'),
      skills: ['Business Analysis', 'JIRA', 'SQL', 'Stakeholder Management', 'Documentation'],
    },
    {
      title: 'Java Developer',
      description: 'Build and maintain Java-based enterprise applications. Spring Boot, Hibernate, and Oracle DB experience required.',
      openings: 80,
      location: 'Pune',
      type: 'FULLTIME',
      minSalary: 8,
      maxSalary: 13,
      deadline: new Date('2026-10-01'),
      skills: ['Java', 'Spring Boot', 'Hibernate', 'Oracle DB', 'REST APIs'],
    },
  ],
  Infosys: [
    {
      title: 'Associate Consultant – Technology',
      description: 'Deliver IT consulting and implementation projects for Fortune 500 clients using SAP, Salesforce, or cloud platforms.',
      openings: 150,
      location: 'Bangalore',
      type: 'FULLTIME',
      minSalary: 7,
      maxSalary: 10,
      deadline: new Date('2026-10-01'),
      skills: ['SAP', 'Salesforce', 'Cloud', 'Consulting', 'Communication'],
    },
    {
      title: 'Full Stack Developer',
      description: 'Develop end-to-end web applications using React and Node.js for Infosys digital transformation projects.',
      openings: 60,
      location: 'Hyderabad',
      type: 'FULLTIME',
      minSalary: 9,
      maxSalary: 14,
      deadline: new Date('2026-10-10'),
      skills: ['React', 'Node.js', 'TypeScript', 'PostgreSQL', 'REST APIs'],
    },
    {
      title: 'QA Engineer',
      description: 'Manual and automated testing for enterprise software delivery. Selenium, JIRA, and Agile experience required.',
      openings: 40,
      location: 'Chennai',
      type: 'FULLTIME',
      minSalary: 6,
      maxSalary: 10,
      deadline: new Date('2026-10-20'),
      skills: ['Selenium', 'JIRA', 'Manual Testing', 'Agile', 'Test Planning'],
    },
  ],
  Wipro: [
    {
      title: 'Project Engineer',
      description: 'Work on Wipro\'s client delivery projects in IT services, cloud migration, and application development.',
      openings: 180,
      location: 'Pan India',
      type: 'FULLTIME',
      minSalary: 6,
      maxSalary: 9,
      deadline: new Date('2026-10-05'),
      skills: ['Java', 'Python', 'Cloud', 'Agile', 'Communication'],
    },
    {
      title: 'Cloud Architect',
      description: 'Design cloud solutions on AWS/Azure/GCP for enterprise clients. Well-Architected Framework and cost optimization focus.',
      openings: 20,
      location: 'Bangalore',
      type: 'FULLTIME',
      minSalary: 20,
      maxSalary: 35,
      deadline: new Date('2026-09-25'),
      skills: ['AWS', 'Azure', 'GCP', 'Terraform', 'Cloud Architecture'],
    },
    {
      title: 'DevOps Engineer',
      description: 'Implement CI/CD pipelines, containerization, and infrastructure-as-code for client DevOps transformation programs.',
      openings: 35,
      location: 'Pune',
      type: 'FULLTIME',
      minSalary: 12,
      maxSalary: 20,
      deadline: new Date('2026-10-01'),
      skills: ['Jenkins', 'Docker', 'Kubernetes', 'Terraform', 'Ansible'],
    },
  ],
  Accenture: [
    {
      title: 'Technology Analyst',
      description: 'Join Accenture\'s technology consulting arm. Work on digital transformation programs for global enterprise clients.',
      openings: 250,
      location: 'Pan India',
      type: 'FULLTIME',
      minSalary: 7,
      maxSalary: 11,
      deadline: new Date('2026-10-01'),
      skills: ['Consulting', 'Cloud', 'Agile', 'Communication', 'SQL'],
    },
    {
      title: 'Data Engineer',
      description: 'Build and manage data platforms using Spark, Kafka, and cloud data warehouses for Accenture Analytics clients.',
      openings: 45,
      location: 'Hyderabad',
      type: 'FULLTIME',
      minSalary: 10,
      maxSalary: 18,
      deadline: new Date('2026-09-30'),
      skills: ['Apache Spark', 'Kafka', 'Python', 'SQL', 'Snowflake'],
    },
    {
      title: 'Cybersecurity Analyst',
      description: 'Protect client IT infrastructure through vulnerability assessments, SIEM monitoring, and incident response.',
      openings: 30,
      location: 'Bangalore',
      type: 'FULLTIME',
      minSalary: 9,
      maxSalary: 16,
      deadline: new Date('2026-10-15'),
      skills: ['SIEM', 'Vulnerability Assessment', 'Incident Response', 'Networking', 'Linux'],
    },
  ],
  IBM: [
    {
      title: 'Software Developer – IBM Cloud',
      description: 'Develop services on IBM Cloud platform. Experience with Go, Kubernetes, and OpenShift preferred.',
      openings: 25,
      location: 'Bangalore',
      type: 'FULLTIME',
      minSalary: 15,
      maxSalary: 25,
      deadline: new Date('2026-09-20'),
      skills: ['Go', 'Kubernetes', 'OpenShift', 'IBM Cloud', 'Microservices'],
    },
    {
      title: 'AI Engineer – Watson',
      description: 'Build AI solutions using IBM Watson APIs and tools. Natural language processing and model fine-tuning experience.',
      openings: 12,
      location: 'Hyderabad',
      type: 'FULLTIME',
      minSalary: 18,
      maxSalary: 30,
      deadline: new Date('2026-09-25'),
      skills: ['IBM Watson', 'NLP', 'Python', 'Machine Learning', 'REST APIs'],
    },
    {
      title: 'Mainframe Developer',
      description: 'Develop and maintain COBOL-based mainframe applications for IBM\'s banking and insurance clients.',
      openings: 18,
      location: 'Kolkata',
      type: 'FULLTIME',
      minSalary: 10,
      maxSalary: 18,
      deadline: new Date('2026-10-10'),
      skills: ['COBOL', 'JCL', 'CICS', 'DB2', 'Mainframe'],
    },
  ],
};

// ── Realistic candidate data ─────────────────────────────────────────────────
const CANDIDATES = [
  { name: 'Aarav Sharma',        college: 'IIT Bombay',                           email: 'aarav.sharma@iitb.ac.in',        phone: '9876543201', cgpa: 9.1, graduationYear: 2026, skills: ['Python', 'Machine Learning', 'TensorFlow', 'SQL'] },
  { name: 'Priya Nair',          college: 'NIT Trichy',                           email: 'priya.nair@nitt.edu',            phone: '9876543202', cgpa: 8.7, graduationYear: 2026, skills: ['Java', 'Spring Boot', 'MySQL', 'REST APIs'] },
  { name: 'Rohan Mehta',         college: 'IIT Delhi',                            email: 'rohan.mehta@iitd.ac.in',         phone: '9876543203', cgpa: 9.4, graduationYear: 2026, skills: ['C++', 'Algorithms', 'System Design', 'Go'] },
  { name: 'Ananya Iyer',         college: 'BITS Pilani',                          email: 'ananya.iyer@pilani.bits-pilani.ac.in', phone: '9876543204', cgpa: 8.9, graduationYear: 2026, skills: ['React', 'Node.js', 'TypeScript', 'PostgreSQL'] },
  { name: 'Karan Gupta',         college: 'IIT Madras',                           email: 'karan.gupta@iitm.ac.in',         phone: '9876543205', cgpa: 9.2, graduationYear: 2026, skills: ['Deep Learning', 'PyTorch', 'Computer Vision', 'Python'] },
  { name: 'Sneha Patel',         college: 'VIT Vellore',                          email: 'sneha.patel@vit.ac.in',          phone: '9876543206', cgpa: 8.3, graduationYear: 2026, skills: ['JavaScript', 'Vue.js', 'Node.js', 'MongoDB'] },
  { name: 'Vikram Singh',        college: 'IIT Kharagpur',                        email: 'vikram.singh@iitkgp.ac.in',      phone: '9876543207', cgpa: 9.0, graduationYear: 2026, skills: ['Distributed Systems', 'Kafka', 'Java', 'AWS'] },
  { name: 'Divya Reddy',         college: 'IIIT Hyderabad',                       email: 'divya.reddy@iiit.ac.in',         phone: '9876543208', cgpa: 8.8, graduationYear: 2026, skills: ['NLP', 'Python', 'BERT', 'Data Science'] },
  { name: 'Arjun Verma',         college: 'IIT Roorkee',                          email: 'arjun.verma@iitr.ac.in',         phone: '9876543209', cgpa: 8.6, graduationYear: 2026, skills: ['Kubernetes', 'Docker', 'Go', 'Linux'] },
  { name: 'Meera Krishnan',      college: 'Anna University',                      email: 'meera.krishnan@annauniv.edu',    phone: '9876543210', cgpa: 8.4, graduationYear: 2026, skills: ['SQL', 'Power BI', 'Python', 'Data Analysis'] },
  { name: 'Aditya Joshi',        college: 'IIT Kanpur',                           email: 'aditya.joshi@iitk.ac.in',        phone: '9876543211', cgpa: 9.3, graduationYear: 2026, skills: ['Algorithms', 'C++', 'Competitive Programming', 'System Design'] },
  { name: 'Pooja Desai',         college: 'SRM University',                       email: 'pooja.desai@srmist.edu.in',      phone: '9876543212', cgpa: 8.0, graduationYear: 2026, skills: ['Android', 'Kotlin', 'Firebase', 'REST APIs'] },
  { name: 'Rahul Bajaj',         college: 'IIT BHU',                              email: 'rahul.bajaj@iitbhu.ac.in',       phone: '9876543213', cgpa: 8.5, graduationYear: 2026, skills: ['DevOps', 'Jenkins', 'Terraform', 'AWS'] },
  { name: 'Shreya Kapoor',       college: 'Manipal University',                   email: 'shreya.kapoor@manipal.edu',      phone: '9876543214', cgpa: 7.9, graduationYear: 2026, skills: ['UI/UX', 'Figma', 'React', 'CSS'] },
  { name: 'Nikhil Pandey',       college: 'IIT Guwahati',                         email: 'nikhil.pandey@iitg.ac.in',       phone: '9876543215', cgpa: 8.7, graduationYear: 2026, skills: ['Blockchain', 'Solidity', 'Web3.js', 'Python'] },
  { name: 'Tanvi Malhotra',      college: 'DTU Delhi',                            email: 'tanvi.malhotra@dtu.ac.in',       phone: '9876543216', cgpa: 8.2, graduationYear: 2026, skills: ['Data Engineering', 'Spark', 'Hadoop', 'SQL'] },
  { name: 'Siddharth Rao',       college: 'NSIT Delhi',                           email: 'siddharth.rao@nsit.net.in',      phone: '9876543217', cgpa: 8.1, graduationYear: 2026, skills: ['iOS', 'Swift', 'Objective-C', 'CoreData'] },
  { name: 'Kavya Menon',         college: 'IIT Indore',                           email: 'kavya.menon@iiti.ac.in',         phone: '9876543218', cgpa: 8.9, graduationYear: 2026, skills: ['Reinforcement Learning', 'Python', 'OpenAI Gym', 'TensorFlow'] },
  { name: 'Amit Chauhan',        college: 'Jadavpur University',                  email: 'amit.chauhan@jadavpuruniversity.in', phone: '9876543219', cgpa: 7.8, graduationYear: 2026, skills: ['Embedded Systems', 'C', 'RTOS', 'IoT'] },
  { name: 'Lakshmi Pillai',      college: 'PSG Tech',                             email: 'lakshmi.pillai@psgtech.ac.in',   phone: '9876543220', cgpa: 8.3, graduationYear: 2026, skills: ['VLSI', 'SystemVerilog', 'Cadence', 'FPGA'] },
  { name: 'Yash Agarwal',        college: 'IIT Patna',                            email: 'yash.agarwal@iitp.ac.in',        phone: '9876543221', cgpa: 8.6, graduationYear: 2026, skills: ['Cloud Computing', 'AWS', 'Serverless', 'Python'] },
  { name: 'Nisha Tiwari',        college: 'Amity University',                     email: 'nisha.tiwari@amity.edu',         phone: '9876543222', cgpa: 7.5, graduationYear: 2026, skills: ['Business Analysis', 'Tableau', 'SQL', 'Excel'] },
  { name: 'Harsh Srivastava',    college: 'IIT Jodhpur',                          email: 'harsh.srivastava@iitj.ac.in',    phone: '9876543223', cgpa: 8.4, graduationYear: 2026, skills: ['Cybersecurity', 'Ethical Hacking', 'Linux', 'Networking'] },
  { name: 'Ruhi Chaudhary',      college: 'Thapar University',                    email: 'ruhi.chaudhary@thapar.edu',      phone: '9876543224', cgpa: 8.0, graduationYear: 2026, skills: ['Full Stack', 'React', 'Django', 'PostgreSQL'] },
  { name: 'Manish Kumar',        college: 'IIT Mandi',                            email: 'manish.kumar@iitmandi.ac.in',    phone: '9876543225', cgpa: 8.2, graduationYear: 2026, skills: ['Robotics', 'ROS', 'Python', 'Computer Vision'] },
  { name: 'Swati Bhatt',         college: 'MIT Pune',                             email: 'swati.bhatt@mitpune.edu.in',     phone: '9876543226', cgpa: 7.7, graduationYear: 2026, skills: ['SAP', 'ERP', 'ABAP', 'Business Consulting'] },
  { name: 'Deepak Thakur',       college: 'IIIT Bangalore',                       email: 'deepak.thakur@iiitb.ac.in',      phone: '9876543227', cgpa: 8.8, graduationYear: 2026, skills: ['Golang', 'Microservices', 'gRPC', 'Kubernetes'] },
  { name: 'Isha Bose',           college: 'IIT Gandhinagar',                      email: 'isha.bose@iitgn.ac.in',          phone: '9876543228', cgpa: 9.0, graduationYear: 2026, skills: ['Quantum Computing', 'Python', 'Qiskit', 'Linear Algebra'] },
  { name: 'Praveen Rajan',       college: 'Coimbatore Institute of Technology',   email: 'praveen.rajan@cit.edu.in',       phone: '9876543229', cgpa: 7.6, graduationYear: 2026, skills: ['PHP', 'Laravel', 'MySQL', 'REST APIs'] },
  { name: 'Ankita Saha',         college: 'Calcutta University',                  email: 'ankita.saha@caluniv.ac.in',      phone: '9876543230', cgpa: 7.9, graduationYear: 2026, skills: ['Data Science', 'R', 'Python', 'Statistics'] },
  { name: 'Rajesh Nambiar',      college: 'Kerala University of Digital Sciences',email: 'rajesh.nambiar@duk.ac.in',       phone: '9876543231', cgpa: 8.1, graduationYear: 2026, skills: ['Flutter', 'Dart', 'Firebase', 'Mobile Dev'] },
  { name: 'Sunita Choudhary',    college: 'Chandigarh University',                email: 'sunita.choudhary@cuchd.in',      phone: '9876543232', cgpa: 7.4, graduationYear: 2026, skills: ['Testing', 'Selenium', 'Manual QA', 'Agile'] },
  { name: 'Gaurav Mishra',       college: 'IIT Ropar',                            email: 'gaurav.mishra@iitrpr.ac.in',     phone: '9876543233', cgpa: 8.5, graduationYear: 2026, skills: ['Backend', 'Node.js', 'GraphQL', 'Redis'] },
  { name: 'Pallavi Ghosh',       college: 'Presidency University',                email: 'pallavi.ghosh@presiuniv.ac.in', phone: '9876543234', cgpa: 7.8, graduationYear: 2026, skills: ['Digital Marketing', 'SEO', 'Google Analytics', 'Python'] },
  { name: 'Tejas Shinde',        college: 'College of Engineering Pune',          email: 'tejas.shinde@coep.ac.in',        phone: '9876543235', cgpa: 8.3, graduationYear: 2026, skills: ['C++', 'STL', 'Algorithms', 'Competitive Programming'] },
  { name: 'Riya Dubey',          college: 'Pune University',                      email: 'riya.dubey@unipune.ac.in',       phone: '9876543236', cgpa: 7.6, graduationYear: 2026, skills: ['Java', 'Hibernate', 'MySQL', 'Spring MVC'] },
  { name: 'Vivek Yadav',         college: 'BHU Varanasi',                         email: 'vivek.yadav@bhu.ac.in',          phone: '9876543237', cgpa: 7.7, graduationYear: 2026, skills: ['Networking', 'Cisco', 'CCNA', 'Linux Admin'] },
  { name: 'Megha Arora',         college: 'Lovely Professional University',       email: 'megha.arora@lpu.in',             phone: '9876543238', cgpa: 7.3, graduationYear: 2026, skills: ['Python', 'Django', 'REST APIs', 'PostgreSQL'] },
  { name: 'Chirag Shah',         college: 'DAIICT Gandhinagar',                   email: 'chirag.shah@daiict.ac.in',       phone: '9876543239', cgpa: 8.6, graduationYear: 2026, skills: ['Machine Learning', 'Scikit-learn', 'Data Visualization', 'SQL'] },
  { name: 'Preethi Subramaniam', college: 'College of Engineering Guindy',        email: 'preethi.subramaniam@annauniv.edu', phone: '9876543240', cgpa: 8.9, graduationYear: 2026, skills: ['AI Research', 'NLP', 'Transformers', 'Python'] },
];

async function main() {
  console.log('🌱 Clearing existing data...');
  // Clear in reverse order of foreign keys
  await prisma.offer.deleteMany();
  await prisma.job.deleteMany();
  await prisma.candidate.deleteMany();
  await prisma.teamMember.deleteMany();
  await prisma.portalConfig.deleteMany();
  await prisma.company.deleteMany();

  console.log('🏢 Seeding companies...');
  const createdCompanies = await Promise.all(
    COMPANIES.map((c) => prisma.company.create({ data: c }))
  );
  console.log(`   ✓ ${createdCompanies.length} companies created`);

  console.log('💼 Seeding jobs...');
  const createdJobs: Awaited<ReturnType<typeof prisma.job.create>>[] = [];
  for (const company of createdCompanies) {
    const jobsForCompany = JOBS_BY_COMPANY[company.name] ?? [];
    for (const job of jobsForCompany) {
      const created = await prisma.job.create({
        data: { ...job, companyId: company.id },
      });
      createdJobs.push(created);
    }
  }
  console.log(`   ✓ ${createdJobs.length} jobs created`);

  console.log('👤 Seeding candidates...');
  const createdCandidates = await Promise.all(
    CANDIDATES.map((c) => {
      const aiScore = Math.floor(Math.random() * 100);
      return prisma.candidate.create({
        data: {
          name: c.name,
          college: c.college,
          email: c.email,
          phone: c.phone,
          cgpa: c.cgpa,
          graduationYear: c.graduationYear,
          skills: c.skills,
          aiScore,
          status: aiScore >= 80 ? 'AI_SHORTLISTED' : 'PENDING',
        },
      });
    })
  );
  console.log(`   ✓ ${createdCandidates.length} candidates created`);

  console.log('📋 Seeding offers...');
  const offerStatuses = ['ACCEPTED', 'PENDING', 'REJECTED'];
  const offersToCreate = Math.min(30, createdCandidates.length);
  await Promise.all(
    Array.from({ length: offersToCreate }).map((_, i) => {
      const job = createdJobs[i % createdJobs.length];
      const salary = job.minSalary
        ? job.minSalary + Math.floor(Math.random() * ((job.maxSalary ?? job.minSalary) - job.minSalary + 1))
        : null;
      return prisma.offer.create({
        data: {
          status: offerStatuses[i % offerStatuses.length],
          candidateId: createdCandidates[i].id,
          jobId: job.id,
          salary,
          joiningDate: new Date('2026-07-15'),
          notes: i % 3 === 0 ? 'Strong performer — fast-tracked through process.' : null,
        },
      });
    })
  );
  console.log(`   ✓ ${offersToCreate} offers created`);

  console.log('\n✅ Database seeded successfully!');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
