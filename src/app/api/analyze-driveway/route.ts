import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  try {
    const GEMINI_API_KEY = process.env.GEMINI_API_KEY;
    
    if (!GEMINI_API_KEY) {
      console.error("GEMINI_API_KEY not configured");
      return NextResponse.json(
        { error: "AI service not configured. Please contact support." },
        { status: 500 }
      );
    }

    const { image } = await request.json();

    if (!image) {
      return NextResponse.json({ error: "No image provided" }, { status: 400 });
    }

    // Extract base64 data and mime type from data URL
    // Handle various formats including those with extra parameters
    let mimeType = "image/jpeg";
    let base64Data = "";
    
    try {
      if (typeof image !== "string") {
        return NextResponse.json({ error: "Invalid image data type" }, { status: 400 });
      }

      if (image.startsWith("data:")) {
        const commaIndex = image.indexOf(",");
        if (commaIndex === -1) {
          return NextResponse.json({ error: "Invalid image format" }, { status: 400 });
        }
        const header = image.substring(0, commaIndex);
        base64Data = image.substring(commaIndex + 1);
        
        // Extract mime type from header like "data:image/jpeg;base64"
        const mimeMatch = header.match(/data:([^;,]+)/);
        if (mimeMatch) {
          mimeType = mimeMatch[1];
        }
      } else {
        // Assume it's raw base64
        base64Data = image;
      }

      // Clean the base64 string - remove any whitespace, newlines, or invalid characters
      base64Data = base64Data.replace(/[\s\r\n]+/g, "");
      
      // Validate that it looks like base64
      if (!/^[A-Za-z0-9+/=]+$/.test(base64Data)) {
        console.error("Invalid base64 characters detected");
        return NextResponse.json({ error: "Invalid image encoding" }, { status: 400 });
      }

      if (!base64Data || base64Data.length < 100) {
        return NextResponse.json({ error: "Image data too small or empty" }, { status: 400 });
      }
    } catch (parseError) {
      console.error("Error parsing image data:", parseError);
      return NextResponse.json({ error: "Failed to process image" }, { status: 400 });
    }

    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${GEMINI_API_KEY}`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          contents: [
            {
              parts: [
                {
                  text: `You are an expert resin driveway specialist analyzing a customer's driveway photo. Provide a helpful assessment in JSON format with these exact fields:

{
  "estimatedSize": "estimated size in square metres (e.g., '40-50 m²')",
  "currentCondition": "brief description of current state (e.g., 'Block paving in fair condition with some weed growth')",
  "conditionScore": number from 1-10 where 10 is excellent,
  "preparationNeeded": "what prep work would be required (e.g., 'Minor repairs and weed removal before overlay')",
  "recommendedColours": ["array of 3 suggested resin colours that would suit the property"],
  "estimatedCost": "price range based on size and condition (e.g., '£4,500 - £6,000')",
  "notes": "any additional observations or recommendations"
}

Base pricing: £85-110 per m² for full installation including excavation, sub-base, and resin application.
Adjust based on condition - good base = lower cost, poor base = higher cost.
Only respond with valid JSON, no other text.`
                },
                {
                  inline_data: {
                    mime_type: mimeType,
                    data: base64Data,
                  },
                },
              ],
            },
          ],
          generationConfig: {
            temperature: 0.4,
            maxOutputTokens: 1024,
          },
        }),
      }
    );

    if (!response.ok) {
      const error = await response.text();
      console.error("Gemini API error:", error);
      return NextResponse.json(
        { error: "Failed to analyze image" },
        { status: 500 }
      );
    }

    const data = await response.json();
    
    // Extract the text response
    const textResponse = data.candidates?.[0]?.content?.parts?.[0]?.text;
    
    if (!textResponse) {
      return NextResponse.json(
        { error: "No response from AI" },
        { status: 500 }
      );
    }

    // Parse JSON from response (handle potential markdown code blocks)
    let analysis;
    try {
      const jsonMatch = textResponse.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        analysis = JSON.parse(jsonMatch[0]);
      } else {
        throw new Error("No JSON found in response");
      }
    } catch {
      console.error("Failed to parse AI response:", textResponse);
      return NextResponse.json(
        { error: "Failed to parse AI response" },
        { status: 500 }
      );
    }

    return NextResponse.json({ analysis });
  } catch (error) {
    console.error("Error analyzing driveway:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
