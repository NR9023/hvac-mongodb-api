import { MongoClient } from 'mongodb';
import { NextResponse } from 'next/server';

const uri = process.env.MONGODB_URI!;
const client = new MongoClient(uri);

export async function GET() {
  try {
    await client.connect();
    const db = client.db('lorawan-development'); // Use your actual DB name
    const collection = db.collection('chart_datas'); // Use your actual collection name

    // Optional: Only get specific fields to reduce payload
    const data = await collection.find({}, {
      projection: { _id: 0 }, // exclude _id (or choose fields you need)
      limit: 50 // limit to 50 documents
    }).toArray();

    return NextResponse.json(data);
  } catch (error: any) {
    console.error('Error fetching data:', error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  } finally {
    await client.close();
  }
}
