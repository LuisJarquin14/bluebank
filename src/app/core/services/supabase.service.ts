import { Injectable } from '@angular/core';
import { createClient } from '@supabase/supabase-js';
import type { SupabaseClient } from '@supabase/supabase-js';

import { environment } from '../../../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class SupabaseService {
  private supabaseClient?: SupabaseClient;

  get isConfigured(): boolean {
    return (
      environment.supabaseUrl.startsWith('https://') && environment.supabasePublishableKey.startsWith('sb_publishable_')
    );
  }

  get client(): SupabaseClient {
    if (!this.isConfigured) {
      throw new Error('Supabase configuration is missing or invalid.');
    }

    this.supabaseClient ??= createClient(environment.supabaseUrl, environment.supabasePublishableKey, {
      auth: {
        autoRefreshToken: true,
        persistSession: true,
        detectSessionInUrl: true,
        flowType: 'pkce',
      },
    });

    return this.supabaseClient;
  }
}
