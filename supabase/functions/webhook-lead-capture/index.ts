Deno.serve(async (req) => {
    const corsHeaders = {
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
        'Access-Control-Allow-Methods': 'POST, GET, OPTIONS',
        'Access-Control-Max-Age': '86400',
        'Access-Control-Allow-Credentials': 'false'
    };

    if (req.method === 'OPTIONS') {
        return new Response(null, { status: 200, headers: corsHeaders });
    }

    try {
        const payload = await req.json();
        
        const serviceRoleKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY');
        const supabaseUrl = Deno.env.get('SUPABASE_URL');

        if (!serviceRoleKey || !supabaseUrl) {
            throw new Error('Supabase configuration missing');
        }

        // Extract lead data from payload (supports different webhook formats)
        const leadData = {
            name: payload.name || payload.full_name || payload.contact_name || 'Lead sem nome',
            email: payload.email || null,
            phone: payload.phone || payload.telephone || payload.whatsapp || null,
            source: payload.source || 'whatsapp',
            notes: payload.message || payload.notes || null,
            status: 'novo'
        };

        // Optional: Extract property interest if provided
        if (payload.property_id) {
            leadData.interested_property_id = payload.property_id;
        }

        if (payload.budget_min) {
            leadData.budget_min = parseFloat(payload.budget_min);
        }

        if (payload.budget_max) {
            leadData.budget_max = parseFloat(payload.budget_max);
        }

        // Insert lead into database
        const insertResponse = await fetch(`${supabaseUrl}/rest/v1/leads`, {
            method: 'POST',
            headers: {
                'Authorization': `Bearer ${serviceRoleKey}`,
                'apikey': serviceRoleKey,
                'Content-Type': 'application/json',
                'Prefer': 'return=representation'
            },
            body: JSON.stringify(leadData)
        });

        if (!insertResponse.ok) {
            const errorText = await insertResponse.text();
            throw new Error(`Database insert failed: ${errorText}`);
        }

        const leadResult = await insertResponse.json();
        const newLead = leadResult[0];

        // Create initial activity log
        if (newLead && newLead.id) {
            const activityData = {
                lead_id: newLead.id,
                activity_type: 'nota',
                description: `Lead capturado via ${leadData.source}`,
                metadata: payload
            };

            await fetch(`${supabaseUrl}/rest/v1/lead_activities`, {
                method: 'POST',
                headers: {
                    'Authorization': `Bearer ${serviceRoleKey}`,
                    'apikey': serviceRoleKey,
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(activityData)
            });
        }

        return new Response(JSON.stringify({
            success: true,
            data: {
                lead: newLead,
                message: 'Lead captured successfully'
            }
        }), {
            headers: { ...corsHeaders, 'Content-Type': 'application/json' }
        });

    } catch (error) {
        console.error('Lead capture error:', error);

        const errorResponse = {
            success: false,
            error: {
                code: 'LEAD_CAPTURE_FAILED',
                message: error.message
            }
        };

        return new Response(JSON.stringify(errorResponse), {
            status: 500,
            headers: { ...corsHeaders, 'Content-Type': 'application/json' }
        });
    }
});
