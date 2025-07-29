import { MongoClient } from "mongodb";
import { NextRequest, NextResponse } from "next/server";

const uri = process.env.MONGODB_URI!;
const client = new MongoClient(uri);

// CORS headers
const corsHeaders = {
  "Access-Control-Allow-Origin": "*", // Change to your frontend URL in production
  "Access-Control-Allow-Methods": "GET, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type",
};

export async function OPTIONS() {
  return new NextResponse(null, {
    status: 204,
    headers: corsHeaders,
  });
}

export async function GET(req: NextRequest) {
  try {
    await client.connect();
    const db = client.db("lorawan-development");
    const collection = db.collection("chart_datas");

    const data = await collection.find({}, {
      projection: { _id: 0 },
      limit: 50,
    }).toArray();

    return new NextResponse(JSON.stringify(data), {
      status: 200,
      headers: {
        "Content-Type": "application/json",
        ...corsHeaders,
      },
    });
  } catch (error: any) {
    return new NextResponse(JSON.stringify({ error: error.message }), {
      status: 500,
      headers: corsHeaders,
    });
  } finally {
    await client.close();
  }
}
// Added to trigger redeploy

