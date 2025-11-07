Deno.serve(async (req) => {
    const corsHeaders = {
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
        'Access-Control-Allow-Methods': 'POST, GET, OPTIONS, PUT, DELETE, PATCH',
        'Access-Control-Max-Age': '86400',
        'Access-Control-Allow-Credentials': 'false'
    };

    if (req.method === 'OPTIONS') {
        return new Response(null, { status: 200, headers: corsHeaders });
    }

    try {
        const { imageData, propertyId, watermarkText, isPrimary } = await req.json();

        if (!imageData) {
            throw new Error('Image data is required');
        }

        const serviceRoleKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY');
        const supabaseUrl = Deno.env.get('SUPABASE_URL');

        if (!serviceRoleKey || !supabaseUrl) {
            throw new Error('Supabase configuration missing');
        }

        // Extract base64 data
        const base64Data = imageData.includes(',') ? imageData.split(',')[1] : imageData;
        const mimeType = imageData.includes(',') 
            ? imageData.split(';')[0].split(':')[1] 
            : 'image/jpeg';

        // Convert base64 to binary
        const binaryData = Uint8Array.from(atob(base64Data), c => c.charCodeAt(0));

        // Generate unique filename
        const timestamp = Date.now();
        const randomString = Math.random().toString(36).substring(7);
        const extension = mimeType.split('/')[1] || 'jpg';
        const fileName = `${timestamp}-${randomString}.${extension}`;
        
        // Upload original to storage
        const storagePath = propertyId ? `${propertyId}/${fileName}` : `temp/${fileName}`;
        
        const uploadResponse = await fetch(
            `${supabaseUrl}/storage/v1/object/property-images/${storagePath}`,
            {
                method: 'POST',
                headers: {
                    'Authorization': `Bearer ${serviceRoleKey}`,
                    'Content-Type': mimeType,
                    'x-upsert': 'true'
                },
                body: binaryData
            }
        );

        if (!uploadResponse.ok) {
            const errorText = await uploadResponse.text();
            throw new Error(`Upload failed: ${errorText}`);
        }

        // Get public URL
        const publicUrl = `${supabaseUrl}/storage/v1/object/public/property-images/${storagePath}`;

        // Note: For watermark implementation, we would need a more complex solution
        // Canvas API is not available in Deno Deploy, so watermarks would need to be
        // added client-side before upload or using a separate image processing service
        const watermarkedUrl = publicUrl; // Placeholder - same as original for now

        // Get user from auth header
        const authHeader = req.headers.get('authorization');
        let userId = null;

        if (authHeader) {
            const token = authHeader.replace('Bearer ', '');
            const userResponse = await fetch(`${supabaseUrl}/auth/v1/user`, {
                headers: {
                    'Authorization': `Bearer ${token}`,
                    'apikey': serviceRoleKey
                }
            });

            if (userResponse.ok) {
                const userData = await userResponse.json();
                userId = userData.id;
            }
        }

        // Save metadata to database if property_id provided
        let imageRecord = null;
        if (propertyId && userId) {
            const insertResponse = await fetch(`${supabaseUrl}/rest/v1/property_images`, {
                method: 'POST',
                headers: {
                    'Authorization': `Bearer ${serviceRoleKey}`,
                    'apikey': serviceRoleKey,
                    'Content-Type': 'application/json',
                    'Prefer': 'return=representation'
                },
                body: JSON.stringify({
                    property_id: propertyId,
                    image_url: publicUrl,
                    watermarked_url: watermarkedUrl,
                    is_primary: isPrimary || false,
                    uploaded_by: userId
                })
            });

            if (insertResponse.ok) {
                const data = await insertResponse.json();
                imageRecord = data[0];
            }
        }

        return new Response(JSON.stringify({
            data: {
                publicUrl,
                watermarkedUrl,
                storagePath,
                imageRecord
            }
        }), {
            headers: { ...corsHeaders, 'Content-Type': 'application/json' }
        });

    } catch (error) {
        console.error('Image upload error:', error);

        const errorResponse = {
            error: {
                code: 'IMAGE_UPLOAD_FAILED',
                message: error.message
            }
        };

        return new Response(JSON.stringify(errorResponse), {
            status: 500,
            headers: { ...corsHeaders, 'Content-Type': 'application/json' }
        });
    }
});
