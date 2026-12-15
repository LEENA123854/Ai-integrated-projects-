import { PrismaClient } from '@prisma/client';
import { PrismaPg } from '@prisma/adapter-pg';
import * as dotenv from 'dotenv';

dotenv.config();

const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL! });
const prisma = new PrismaClient({ adapter });

async function main() {
  // Clear existing notifications
  await prisma.notification.deleteMany();

  await prisma.notification.createMany({
    data: [
      {
        title: 'AI shortlisted 47 candidates',
        message: 'Batch scoring complete for SDE-2 Drive · Infosys',
        type: 'ai',
        isRead: false,
      },
      {
        title: 'Bias flag detected',
        message: 'Gender imbalance >15% in Data Analyst shortlist',
        type: 'flag',
        isRead: false,
      },
      {
        title: 'New application received',
        message: 'Aarav Sharma applied for Software Engineer (L4) · Google',
        type: 'info',
        isRead: false,
      },
      {
        title: 'Offer accepted',
        message: 'Priya Sharma accepted ₹24 LPA offer · Wipro',
        type: 'offer',
        isRead: true,
      },
      {
        title: '4 interviews scheduled today',
        message: 'Next: Rahul Verma at 2:00 PM (Technical Round)',
        type: 'interview',
        isRead: true,
      },
    ],
  });

  console.log('✅ 5 notifications seeded');
  await prisma.$disconnect();
}

main().catch(console.error);
