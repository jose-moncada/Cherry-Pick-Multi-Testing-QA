// src/utils/cloudEngine.js
const { createClient } = require('@supabase/supabase-js');

const SUPABASE_URL = 'https://cnsxhnurkqhzjkvvzbpt.supabase.co';
const SUPABASE_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImNuc3hobnVya3FoemprdnZ6YnB0Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODIyMzY2MDYsImV4cCI6MjA5NzgxMjYwNn0.Lvp_kILWuXJ32zgzojEvlv-1DGY37BswJA-V7hNQV1M';

const supabase = createClient(SUPABASE_URL, SUPABASE_KEY);

const syncData = async (supabaseClient = supabase) => {
    try {
        const { data, error } = await supabaseClient
            .from('telemetry_logs')
            .insert([
                {
                    device_os: 'Android 14',
                    payload: { bateria: 80, red: '4G' },
                    status_code: 201
                }
            ])
            .select();

        if (error) throw error;
        return data;
    } catch (error) {
        if (error.status === 401 || error.code === 'PGRST301') {
            return [];
        }
        throw error;
    }
};

module.exports = { supabase, syncData };