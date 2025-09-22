
import { NextResponse } from 'next/server';
import clientPromise from '@/lib/mongodb';
import { z } from 'zod';

const jobSchema = z.object({
  title: z.string().min(1, 'Title is required'),
  description: z.string().min(1, 'Description is required'),
});

// GET all job descriptions
export async function GET() {
  try {
    const client = await clientPromise;
    const db = client.db();
    
    // FOR DEBUGGING: Add a sample job if the collection is empty
    await db.collection('job_descriptions').deleteMany({});
    await db.collection('job_descriptions').insertMany([
        {
          title: 'Software Engineer',
          description: 'We are looking for a talented Software Engineer to join our team.',
          createdAt: new Date(),
        },
        {
          title: 'Cloud Engineer',
          description: 'We are looking for a talented Cloud Engineer to join our team.',
          createdAt: new Date(),
        },
        {
          title: 'Fullstack Developer',
          description: 'We are looking for a talented Fullstack Developer to join our team.',
          createdAt: new Date(),
        },
        {
          title: 'Machine Learning Engineer',
          description: 'We are looking for a talented Machine Learning Engineer to join our team.',
          createdAt: new Date(),
        },
        {
          title: 'Deep Learning Engineer',
          description: 'We are looking for a talented Deep Learning Engineer to join our team.',
          createdAt: new Date(),
        },
      ]);

    const jobs = await db.collection('job_descriptions').find({}).sort({ title: 1 }).toArray();
    return NextResponse.json(jobs, { status: 200 });
  } catch (error) {
    console.error('Failed to fetch jobs:', error);
    return NextResponse.json({ message: 'Failed to fetch job descriptions' }, { status: 500 });
  }
}

// POST a new job description
export async function POST(request: Request) {
  try {
    const body = await request.json();
    const validation = jobSchema.safeParse(body);

    if (!validation.success) {
      return NextResponse.json({ message: 'Invalid input', errors: validation.error.errors }, { status: 400 });
    }

    const { title, description } = validation.data;

    const client = await clientPromise;
    const db = client.db();

    const result = await db.collection('job_descriptions').insertOne({
      title,
      description,
      createdAt: new Date(),
    });

    return NextResponse.json({ message: 'Job created successfully', id: result.insertedId }, { status: 201 });
  } catch (error) {
    console.error('Failed to create job:', error);
    return NextResponse.json({ message: 'Failed to create job description' }, { status: 500 });
  }
}
