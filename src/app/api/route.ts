import { NextRequest, NextResponse } from "next/server";
import OpenAI from "openai";

const apikey = process.env.API_KEY;

export async function POST(req: NextRequest) {

    const body = await req.json();
    const { name, expreines, isStudent, education } = body;

    const client = new OpenAI({
        apiKey: apikey
    });

    const response = await client.chat.completions.create({
        model: "gpt-4o",
        messages: [
            { role: "system", content: "You are a helpful assistant that helps people find jobs." },
            {
                role: "user", content: `I am a person named ${name}. I have ${expreines} of work experience. 
                My highest level of education is ${education}. 
                ${isStudent ? 'I am also a student.' : ''} 
                Based on this information, make the my resume content in text format where show the name expreines and education also add some dema expreines and education details for me.`
            }
        ],
    });

    return NextResponse.json(response.choices[0].message);

}