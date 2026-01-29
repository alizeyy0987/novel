import { supabase } from './supabase.js';

export async function signup(email, password, fullName) {
    const { data, error } = await supabase.auth.signUp({ email, password });
    if (error) return { error };
    
    // Insert into profiles table
    await supabase.from('profiles').insert({
        id: data.user.id,
        full_name: fullName,
        role: 'user'
    });
    return { data };
}

export async function login(email, password) {
    const { data, error } = await supabase.auth.signInWithPassword({ email, password });
    return { data, error };
}

export async function logout() {
    await supabase.auth.signOut();
}

export async function getSession() {
    const { data: { session } } = await supabase.auth.getSession();
    return session;
}

export async function getUserProfile() {
    const session = await getSession();
    if (!session) return null;

    const { data } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', session.user.id)
        .single();
    return data;
}