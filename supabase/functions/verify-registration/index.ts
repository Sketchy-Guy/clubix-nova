import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { registrationId } = await req.json();
    
    console.log(`AI verifying registration ${registrationId}`);

    const { createClient } = await import("https://esm.sh/@supabase/supabase-js@2");
    const supabaseUrl = Deno.env.get("SUPABASE_URL")!;
    const supabaseKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
    const supabase = createClient(supabaseUrl, supabaseKey);

    // Get registration details
    const { data: registration, error: fetchError } = await supabase
      .from("student_registrations")
      .select("*")
      .eq("id", registrationId)
      .single();

    if (fetchError || !registration) {
      throw new Error("Registration not found");
    }

    // Use Lovable AI to verify the documents
    const LOVABLE_API_KEY = Deno.env.get("LOVABLE_API_KEY");
    if (!LOVABLE_API_KEY) {
      throw new Error("LOVABLE_API_KEY not configured");
    }

    // Verify screenshot (if online payment)
    let screenshotVerified = true;
    let utrVerified = true;

    if (registration.payment_method === "online") {
      // Download and analyze screenshot
      const { data: screenshotBlob } = await supabase.storage
        .from("registration-screenshots")
        .download(registration.screenshot_url);

      if (screenshotBlob) {
        const screenshotBase64 = await blobToBase64(screenshotBlob);
        
        const aiResponse = await fetch("https://ai.gateway.lovable.dev/v1/chat/completions", {
          method: "POST",
          headers: {
            Authorization: `Bearer ${LOVABLE_API_KEY}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            model: "google/gemini-2.5-flash",
            messages: [
              {
                role: "user",
                content: [
                  {
                    type: "text",
                    text: `Analyze this payment screenshot. Verify if it shows a successful payment transaction. Check if the UTR number "${registration.utr_number}" is visible in the screenshot. Respond with JSON: {"is_valid": boolean, "confidence": number, "reason": string}`
                  },
                  {
                    type: "image_url",
                    image_url: {
                      url: `data:image/jpeg;base64,${screenshotBase64}`
                    }
                  }
                ]
              }
            ],
          }),
        });

        if (!aiResponse.ok) {
          console.error("AI verification failed:", await aiResponse.text());
          screenshotVerified = false;
        } else {
          const aiResult = await aiResponse.json();
          const verification = JSON.parse(aiResult.choices[0].message.content);
          screenshotVerified = verification.is_valid;
          utrVerified = verification.is_valid;
          console.log("AI verification result:", verification);
        }
      }
    }

    // Verify ID photo
    const { data: idPhotoBlob } = await supabase.storage
      .from("student-photos")
      .download(registration.id_photo_url);

    let idPhotoVerified = true;
    if (idPhotoBlob) {
      const idPhotoBase64 = await blobToBase64(idPhotoBlob);
      
      const aiResponse = await fetch("https://ai.gateway.lovable.dev/v1/chat/completions", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${LOVABLE_API_KEY}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          model: "google/gemini-2.5-flash",
          messages: [
            {
              role: "user",
              content: [
                {
                  type: "text",
                  text: `Analyze this student ID photo. Verify if it's a clear photo of a person's face suitable for identification purposes. Respond with JSON: {"is_valid": boolean, "confidence": number, "reason": string}`
                },
                {
                  type: "image_url",
                  image_url: {
                    url: `data:image/jpeg;base64,${idPhotoBase64}`
                  }
                }
              ]
            }
          ],
        }),
      });

      if (!aiResponse.ok) {
        console.error("ID photo AI verification failed:", await aiResponse.text());
        idPhotoVerified = false;
      } else {
        const aiResult = await aiResponse.json();
        const verification = JSON.parse(aiResult.choices[0].message.content);
        idPhotoVerified = verification.is_valid;
        console.log("ID photo verification result:", verification);
      }
    }

    // Update registration status
    const allVerified = screenshotVerified && utrVerified && idPhotoVerified;
    const { error: updateError } = await supabase
      .from("student_registrations")
      .update({
        email_verified: true,
        utr_verified: registration.payment_method === "cash" ? false : utrVerified,
        registration_status: allVerified ? "approved" : "pending",
      })
      .eq("id", registrationId);

    if (updateError) {
      throw updateError;
    }

    console.log("Registration verified successfully");

    return new Response(
      JSON.stringify({
        success: true,
        verified: allVerified,
        details: {
          screenshotVerified,
          utrVerified,
          idPhotoVerified,
        },
      }),
      {
        status: 200,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      }
    );
  } catch (error: any) {
    console.error("Error in verify-registration function:", error);
    return new Response(
      JSON.stringify({ error: error.message }),
      {
        status: 500,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      }
    );
  }
});

async function blobToBase64(blob: Blob): Promise<string> {
  const buffer = await blob.arrayBuffer();
  const bytes = new Uint8Array(buffer);
  let binary = '';
  for (let i = 0; i < bytes.length; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary);
}
