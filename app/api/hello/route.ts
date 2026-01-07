import { NextResponse } from "next/server";
export async function GET(){
    return NextResponse.json({message: "Hello from Next.js API!"}); // Returns a JSON response with a greeting message
} 