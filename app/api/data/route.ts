// app/api/hvac-data/route.ts
import { NextRequest, NextResponse } from "next/server";
import { MongoClient } from "mongodb";

const uri = process.env.MONGODB_URI!;
const client = new MongoClient(uri);

export async function GET(req: NextRequest) {
  try {
    await client.connect();
    const db = client.db("dump_prod_lorawan");
    const collection = db.collection("chart_datas");

    const data = await collection.find({}, {
      sort: { _id: -1 },
      limit: 10,
    }).toArray();

    // Convert _id to string
    const cleaned = data.map(item => ({
      ...item,
      _id: item._id.toString(),
    }));

    return NextResponse.json(cleaned, { status: 200 });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  } finally {
    await client.close();
  }
}
