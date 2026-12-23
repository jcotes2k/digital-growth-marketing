export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "13.0.5"
  }
  public: {
    Tables: {
      affiliate_payouts: {
        Row: {
          admin_notes: string | null
          affiliate_id: string
          amount: number
          created_at: string
          id: string
          payment_details: Json | null
          payment_method: Database["public"]["Enums"]["payment_method"]
          processed_at: string | null
          requested_at: string
          status: Database["public"]["Enums"]["payout_status"]
        }
        ComputedFields: never
        Insert: {
          admin_notes?: string | null
          affiliate_id: string
          amount: number
          created_at?: string
          id?: string
          payment_details?: Json | null
          payment_method: Database["public"]["Enums"]["payment_method"]
          processed_at?: string | null
          requested_at?: string
          status?: Database["public"]["Enums"]["payout_status"]
        }
        Update: {
          admin_notes?: string | null
          affiliate_id?: string
          amount?: number
          created_at?: string
          id?: string
          payment_details?: Json | null
          payment_method?: Database["public"]["Enums"]["payment_method"]
          processed_at?: string | null
          requested_at?: string
          status?: Database["public"]["Enums"]["payout_status"]
        }
        Relationships: [
          {
            foreignKeyName: "affiliate_payouts_affiliate_id_fkey"
            columns: ["affiliate_id"]
            isOneToOne: false
            referencedRelation: "affiliates"
            referencedColumns: ["id"]
          },
        ]
      }
      affiliate_referrals: {
        Row: {
          affiliate_id: string
          commission_amount: number
          created_at: string
          id: string
          payment_amount: number
          referred_plan: string
          referred_user_id: string
          status: Database["public"]["Enums"]["referral_status"]
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          affiliate_id: string
          commission_amount: number
          created_at?: string
          id?: string
          payment_amount: number
          referred_plan: string
          referred_user_id: string
          status?: Database["public"]["Enums"]["referral_status"]
          updated_at?: string
        }
        Update: {
          affiliate_id?: string
          commission_amount?: number
          created_at?: string
          id?: string
          payment_amount?: number
          referred_plan?: string
          referred_user_id?: string
          status?: Database["public"]["Enums"]["referral_status"]
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "affiliate_referrals_affiliate_id_fkey"
            columns: ["affiliate_id"]
            isOneToOne: false
            referencedRelation: "affiliates"
            referencedColumns: ["id"]
          },
        ]
      }
      affiliates: {
        Row: {
          account_holder: string | null
          account_number: string | null
          affiliate_code: string
          bank_name: string | null
          commission_rate: number
          created_at: string
          daviplata_phone: string | null
          id: string
          is_active: boolean
          nequi_phone: string | null
          payment_method: Database["public"]["Enums"]["payment_method"] | null
          pending_payout: number
          total_earned: number
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          account_holder?: string | null
          account_number?: string | null
          affiliate_code: string
          bank_name?: string | null
          commission_rate?: number
          created_at?: string
          daviplata_phone?: string | null
          id?: string
          is_active?: boolean
          nequi_phone?: string | null
          payment_method?: Database["public"]["Enums"]["payment_method"] | null
          pending_payout?: number
          total_earned?: number
          updated_at?: string
          user_id: string
        }
        Update: {
          account_holder?: string | null
          account_number?: string | null
          affiliate_code?: string
          bank_name?: string | null
          commission_rate?: number
          created_at?: string
          daviplata_phone?: string | null
          id?: string
          is_active?: boolean
          nequi_phone?: string | null
          payment_method?: Database["public"]["Enums"]["payment_method"] | null
          pending_payout?: number
          total_earned?: number
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      agent_conversations: {
        Row: {
          agent_type: string
          context: Json | null
          created_at: string
          id: string
          messages: NonNullable<Json>
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          agent_type: string
          context?: Json | null
          created_at?: string
          id?: string
          messages?: NonNullable<Json>
          updated_at?: string
          user_id: string
        }
        Update: {
          agent_type?: string
          context?: Json | null
          created_at?: string
          id?: string
          messages?: NonNullable<Json>
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      agent_workflows: {
        Row: {
          agents: NonNullable<Json>
          created_at: string
          description: string | null
          id: string
          is_template: boolean | null
          name: string
          steps: NonNullable<Json>
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          agents?: NonNullable<Json>
          created_at?: string
          description?: string | null
          id?: string
          is_template?: boolean | null
          name: string
          steps?: NonNullable<Json>
          updated_at?: string
          user_id: string
        }
        Update: {
          agents?: NonNullable<Json>
          created_at?: string
          description?: string | null
          id?: string
          is_template?: boolean | null
          name?: string
          steps?: NonNullable<Json>
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      ai_conversations: {
        Row: {
          created_at: string
          id: string
          messages: NonNullable<Json>
          persona_id: string | null
          status: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          messages?: NonNullable<Json>
          persona_id?: string | null
          status?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          messages?: NonNullable<Json>
          persona_id?: string | null
          status?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      approval_workflows: {
        Row: {
          approved_at: string | null
          approver_id: string | null
          created_at: string
          feedback: string | null
          id: string
          post_id: string
          requester_id: string
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          approved_at?: string | null
          approver_id?: string | null
          created_at?: string
          feedback?: string | null
          id?: string
          post_id: string
          requester_id: string
          status?: string
          updated_at?: string
        }
        Update: {
          approved_at?: string | null
          approver_id?: string | null
          created_at?: string
          feedback?: string | null
          id?: string
          post_id?: string
          requester_id?: string
          status?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "approval_workflows_post_id_fkey"
            columns: ["post_id"]
            isOneToOne: false
            referencedRelation: "editorial_calendar"
            referencedColumns: ["id"]
          },
        ]
      }
      brand_kits: {
        Row: {
          brand_values: string | null
          colors: NonNullable<Json>
          created_at: string
          fonts: NonNullable<Json>
          id: string
          is_active: boolean
          logo_url: string | null
          name: string
          target_audience: string | null
          updated_at: string
          user_id: string
          voice_tone: string | null
        }
        ComputedFields: never
        Insert: {
          brand_values?: string | null
          colors?: NonNullable<Json>
          created_at?: string
          fonts?: NonNullable<Json>
          id?: string
          is_active?: boolean
          logo_url?: string | null
          name?: string
          target_audience?: string | null
          updated_at?: string
          user_id: string
          voice_tone?: string | null
        }
        Update: {
          brand_values?: string | null
          colors?: NonNullable<Json>
          created_at?: string
          fonts?: NonNullable<Json>
          id?: string
          is_active?: boolean
          logo_url?: string | null
          name?: string
          target_audience?: string | null
          updated_at?: string
          user_id?: string
          voice_tone?: string | null
        }
        Relationships: []
      }
      canvas_scenarios: {
        Row: {
          canvas_data: NonNullable<Json>
          created_at: string
          description: string | null
          id: string
          is_favorite: boolean | null
          name: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          canvas_data: NonNullable<Json>
          created_at?: string
          description?: string | null
          id?: string
          is_favorite?: boolean | null
          name: string
          updated_at?: string
          user_id: string
        }
        Update: {
          canvas_data?: NonNullable<Json>
          created_at?: string
          description?: string | null
          id?: string
          is_favorite?: boolean | null
          name?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      canvas_templates: {
        Row: {
          business_type: string[]
          created_at: string
          description: string
          id: string
          name: string
          template: NonNullable<Json>
          thumbnail: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          business_type: string[]
          created_at?: string
          description: string
          id?: string
          name: string
          template: NonNullable<Json>
          thumbnail?: string | null
          updated_at?: string
        }
        Update: {
          business_type?: string[]
          created_at?: string
          description?: string
          id?: string
          name?: string
          template?: NonNullable<Json>
          thumbnail?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      content_ideas: {
        Row: {
          created_at: string
          description: string
          generated_by_ai: boolean | null
          id: string
          keywords: string[] | null
          platform: string
          suggested_format: string | null
          title: string
          topic: string
          trending_score: number | null
          updated_at: string
          used: boolean | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          description: string
          generated_by_ai?: boolean | null
          id?: string
          keywords?: string[] | null
          platform: string
          suggested_format?: string | null
          title: string
          topic: string
          trending_score?: number | null
          updated_at?: string
          used?: boolean | null
          user_id: string
        }
        Update: {
          created_at?: string
          description?: string
          generated_by_ai?: boolean | null
          id?: string
          keywords?: string[] | null
          platform?: string
          suggested_format?: string | null
          title?: string
          topic?: string
          trending_score?: number | null
          updated_at?: string
          used?: boolean | null
          user_id?: string
        }
        Relationships: []
      }
      content_performance: {
        Row: {
          calendar_id: string | null
          clicks: number | null
          comments: number | null
          content_id: string | null
          conversion_rate: number | null
          created_at: string
          engagement_rate: number | null
          id: string
          investment: number
          likes: number | null
          measured_at: string
          notes: string | null
          platform: string
          reach: number | null
          revenue: number
          shares: number | null
          source: string
          title: string | null
          updated_at: string
          user_id: string
          views: number | null
        }
        ComputedFields: never
        Insert: {
          calendar_id?: string | null
          clicks?: number | null
          comments?: number | null
          content_id?: string | null
          conversion_rate?: number | null
          created_at?: string
          engagement_rate?: number | null
          id?: string
          investment?: number
          likes?: number | null
          measured_at?: string
          notes?: string | null
          platform: string
          reach?: number | null
          revenue?: number
          shares?: number | null
          source?: string
          title?: string | null
          updated_at?: string
          user_id: string
          views?: number | null
        }
        Update: {
          calendar_id?: string | null
          clicks?: number | null
          comments?: number | null
          content_id?: string | null
          conversion_rate?: number | null
          created_at?: string
          engagement_rate?: number | null
          id?: string
          investment?: number
          likes?: number | null
          measured_at?: string
          notes?: string | null
          platform?: string
          reach?: number | null
          revenue?: number
          shares?: number | null
          source?: string
          title?: string | null
          updated_at?: string
          user_id?: string
          views?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "content_performance_calendar_id_fkey"
            columns: ["calendar_id"]
            isOneToOne: false
            referencedRelation: "editorial_calendar"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "content_performance_content_id_fkey"
            columns: ["content_id"]
            isOneToOne: false
            referencedRelation: "generated_content"
            referencedColumns: ["id"]
          },
        ]
      }
      editorial_calendar: {
        Row: {
          content: string
          content_type: string
          created_at: string
          generated_by_ai: boolean | null
          id: string
          notes: string | null
          platform: string
          scheduled_date: string
          scheduled_time: string | null
          status: string
          tags: string[] | null
          title: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          content: string
          content_type: string
          created_at?: string
          generated_by_ai?: boolean | null
          id?: string
          notes?: string | null
          platform: string
          scheduled_date: string
          scheduled_time?: string | null
          status?: string
          tags?: string[] | null
          title: string
          updated_at?: string
          user_id: string
        }
        Update: {
          content?: string
          content_type?: string
          created_at?: string
          generated_by_ai?: boolean | null
          id?: string
          notes?: string | null
          platform?: string
          scheduled_date?: string
          scheduled_time?: string | null
          status?: string
          tags?: string[] | null
          title?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      epayco_subscriptions: {
        Row: {
          card_brand: string | null
          card_last_four: string | null
          created_at: string
          current_period_end: string | null
          current_period_start: string | null
          epayco_customer_id: string
          epayco_subscription_id: string
          epayco_token_id: string | null
          id: string
          plan: string
          status: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          card_brand?: string | null
          card_last_four?: string | null
          created_at?: string
          current_period_end?: string | null
          current_period_start?: string | null
          epayco_customer_id: string
          epayco_subscription_id: string
          epayco_token_id?: string | null
          id?: string
          plan: string
          status?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          card_brand?: string | null
          card_last_four?: string | null
          created_at?: string
          current_period_end?: string | null
          current_period_start?: string | null
          epayco_customer_id?: string
          epayco_subscription_id?: string
          epayco_token_id?: string | null
          id?: string
          plan?: string
          status?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      generated_content: {
        Row: {
          content: string
          created_at: string
          hashtags: string[] | null
          id: string
          platform: string | null
          score_data: Json | null
          style: string
          topic: string | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          content: string
          created_at?: string
          hashtags?: string[] | null
          id?: string
          platform?: string | null
          score_data?: Json | null
          style: string
          topic?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          content?: string
          created_at?: string
          hashtags?: string[] | null
          id?: string
          platform?: string | null
          score_data?: Json | null
          style?: string
          topic?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      notifications: {
        Row: {
          body: string | null
          created_at: string
          id: string
          link: string | null
          read_at: string | null
          title: string
          type: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          body?: string | null
          created_at?: string
          id?: string
          link?: string | null
          read_at?: string | null
          title: string
          type?: string
          user_id: string
        }
        Update: {
          body?: string | null
          created_at?: string
          id?: string
          link?: string | null
          read_at?: string | null
          title?: string
          type?: string
          user_id?: string
        }
        Relationships: []
      }
      payment_transactions: {
        Row: {
          amount: number
          created_at: string
          currency: string
          epayco_ref: string | null
          id: string
          plan: string
          response_data: Json | null
          status: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          amount: number
          created_at?: string
          currency?: string
          epayco_ref?: string | null
          id?: string
          plan: string
          response_data?: Json | null
          status?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          amount?: number
          created_at?: string
          currency?: string
          epayco_ref?: string | null
          id?: string
          plan?: string
          response_data?: Json | null
          status?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      persona_archetypes: {
        Row: {
          created_at: string
          description: string
          id: string
          industry: string[]
          name: string
          template: NonNullable<Json>
          thumbnail: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          description: string
          id?: string
          industry: string[]
          name: string
          template: NonNullable<Json>
          thumbnail?: string | null
          updated_at?: string
        }
        Update: {
          created_at?: string
          description?: string
          id?: string
          industry?: string[]
          name?: string
          template?: NonNullable<Json>
          thumbnail?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      platform_optimized_content: {
        Row: {
          best_posting_time: string | null
          created_at: string
          engagement_prediction: number | null
          hashtags: string[] | null
          id: string
          optimal_length: number | null
          optimized_content: string
          original_content: string
          platform: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          best_posting_time?: string | null
          created_at?: string
          engagement_prediction?: number | null
          hashtags?: string[] | null
          id?: string
          optimal_length?: number | null
          optimized_content: string
          original_content: string
          platform: string
          user_id: string
        }
        Update: {
          best_posting_time?: string | null
          created_at?: string
          engagement_prediction?: number | null
          hashtags?: string[] | null
          id?: string
          optimal_length?: number | null
          optimized_content?: string
          original_content?: string
          platform?: string
          user_id?: string
        }
        Relationships: []
      }
      product_roadmap_features: {
        Row: {
          ai_generated: boolean | null
          ai_reasoning: string | null
          created_at: string
          description: string | null
          end_date: string | null
          engagement_impact: number | null
          estimated_effort: string | null
          estimated_timeline: string | null
          id: string
          linked_performance_id: string | null
          priority: string
          priority_score: number | null
          start_date: string | null
          status: string | null
          tags: string[] | null
          title: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          ai_generated?: boolean | null
          ai_reasoning?: string | null
          created_at?: string
          description?: string | null
          end_date?: string | null
          engagement_impact?: number | null
          estimated_effort?: string | null
          estimated_timeline?: string | null
          id?: string
          linked_performance_id?: string | null
          priority?: string
          priority_score?: number | null
          start_date?: string | null
          status?: string | null
          tags?: string[] | null
          title: string
          updated_at?: string
          user_id: string
        }
        Update: {
          ai_generated?: boolean | null
          ai_reasoning?: string | null
          created_at?: string
          description?: string | null
          end_date?: string | null
          engagement_impact?: number | null
          estimated_effort?: string | null
          estimated_timeline?: string | null
          id?: string
          linked_performance_id?: string | null
          priority?: string
          priority_score?: number | null
          start_date?: string | null
          status?: string | null
          tags?: string[] | null
          title?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "product_roadmap_features_linked_performance_id_fkey"
            columns: ["linked_performance_id"]
            isOneToOne: false
            referencedRelation: "content_performance"
            referencedColumns: ["id"]
          },
        ]
      }
      profiles: {
        Row: {
          business_sector: string
          company_name: string | null
          created_at: string
          email: string
          full_name: string
          id: string
          onboarding_completed: boolean
          updated_at: string
          user_id: string
          whatsapp: string
        }
        ComputedFields: never
        Insert: {
          business_sector: string
          company_name?: string | null
          created_at?: string
          email: string
          full_name: string
          id?: string
          onboarding_completed?: boolean
          updated_at?: string
          user_id: string
          whatsapp: string
        }
        Update: {
          business_sector?: string
          company_name?: string | null
          created_at?: string
          email?: string
          full_name?: string
          id?: string
          onboarding_completed?: boolean
          updated_at?: string
          user_id?: string
          whatsapp?: string
        }
        Relationships: []
      }
      public_templates: {
        Row: {
          category: string | null
          created_at: string
          data: NonNullable<Json>
          description: string | null
          id: string
          is_active: boolean
          name: string
          thumbnail: string | null
          type: string
          usage_count: number
        }
        ComputedFields: never
        Insert: {
          category?: string | null
          created_at?: string
          data: NonNullable<Json>
          description?: string | null
          id?: string
          is_active?: boolean
          name: string
          thumbnail?: string | null
          type: string
          usage_count?: number
        }
        Update: {
          category?: string | null
          created_at?: string
          data?: NonNullable<Json>
          description?: string | null
          id?: string
          is_active?: boolean
          name?: string
          thumbnail?: string | null
          type?: string
          usage_count?: number
        }
        Relationships: []
      }
      sentiment_analysis: {
        Row: {
          analyzed_at: string
          content: string
          created_at: string
          id: string
          keywords: string[] | null
          platform: string
          sentiment: string
          sentiment_score: number | null
          source_url: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          analyzed_at?: string
          content: string
          created_at?: string
          id?: string
          keywords?: string[] | null
          platform: string
          sentiment: string
          sentiment_score?: number | null
          source_url?: string | null
          user_id: string
        }
        Update: {
          analyzed_at?: string
          content?: string
          created_at?: string
          id?: string
          keywords?: string[] | null
          platform?: string
          sentiment?: string
          sentiment_score?: number | null
          source_url?: string | null
          user_id?: string
        }
        Relationships: []
      }
      task_assignments: {
        Row: {
          assigned_by: string
          assigned_to: string
          created_at: string
          due_date: string | null
          id: string
          notes: string | null
          post_id: string
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          assigned_by: string
          assigned_to: string
          created_at?: string
          due_date?: string | null
          id?: string
          notes?: string | null
          post_id: string
          status?: string
          updated_at?: string
        }
        Update: {
          assigned_by?: string
          assigned_to?: string
          created_at?: string
          due_date?: string | null
          id?: string
          notes?: string | null
          post_id?: string
          status?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "task_assignments_post_id_fkey"
            columns: ["post_id"]
            isOneToOne: false
            referencedRelation: "editorial_calendar"
            referencedColumns: ["id"]
          },
        ]
      }
      team_members: {
        Row: {
          accepted_at: string | null
          created_at: string
          id: string
          invite_token: string
          invited_at: string
          member_email: string
          member_id: string | null
          role: string
          status: string
          updated_at: string
          workspace_owner: string
        }
        ComputedFields: never
        Insert: {
          accepted_at?: string | null
          created_at?: string
          id?: string
          invite_token?: string
          invited_at?: string
          member_email: string
          member_id?: string | null
          role?: string
          status?: string
          updated_at?: string
          workspace_owner: string
        }
        Update: {
          accepted_at?: string | null
          created_at?: string
          id?: string
          invite_token?: string
          invited_at?: string
          member_email?: string
          member_id?: string | null
          role?: string
          status?: string
          updated_at?: string
          workspace_owner?: string
        }
        Relationships: []
      }
      tool_usage: {
        Row: {
          created_at: string | null
          id: string
          metadata: Json | null
          tool_name: string
          used_at: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          id?: string
          metadata?: Json | null
          tool_name: string
          used_at?: string | null
          user_id: string
        }
        Update: {
          created_at?: string | null
          id?: string
          metadata?: Json | null
          tool_name?: string
          used_at?: string | null
          user_id?: string
        }
        Relationships: []
      }
      trial_codes: {
        Row: {
          code: string
          created_at: string | null
          current_uses: number | null
          duration_days: number | null
          expires_at: string | null
          id: string
          is_active: boolean | null
          max_uses: number | null
          plan: Database["public"]["Enums"]["subscription_plan"] | null
        }
        ComputedFields: never
        Insert: {
          code: string
          created_at?: string | null
          current_uses?: number | null
          duration_days?: number | null
          expires_at?: string | null
          id?: string
          is_active?: boolean | null
          max_uses?: number | null
          plan?: Database["public"]["Enums"]["subscription_plan"] | null
        }
        Update: {
          code?: string
          created_at?: string | null
          current_uses?: number | null
          duration_days?: number | null
          expires_at?: string | null
          id?: string
          is_active?: boolean | null
          max_uses?: number | null
          plan?: Database["public"]["Enums"]["subscription_plan"] | null
        }
        Relationships: []
      }
      user_progress: {
        Row: {
          completed: boolean
          completed_at: string | null
          created_at: string
          id: string
          phase: string
          progress_data: Json | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          completed?: boolean
          completed_at?: string | null
          created_at?: string
          id?: string
          phase: string
          progress_data?: Json | null
          updated_at?: string
          user_id: string
        }
        Update: {
          completed?: boolean
          completed_at?: string | null
          created_at?: string
          id?: string
          phase?: string
          progress_data?: Json | null
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      user_roles: {
        Row: {
          created_at: string
          id: string
          role: Database["public"]["Enums"]["app_role"]
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      user_subscriptions: {
        Row: {
          created_at: string
          expires_at: string | null
          id: string
          is_active: boolean
          is_trial: boolean | null
          plan: Database["public"]["Enums"]["subscription_plan"]
          referred_by: string | null
          started_at: string
          trial_code: string | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          expires_at?: string | null
          id?: string
          is_active?: boolean
          is_trial?: boolean | null
          plan?: Database["public"]["Enums"]["subscription_plan"]
          referred_by?: string | null
          started_at?: string
          trial_code?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          expires_at?: string | null
          id?: string
          is_active?: boolean
          is_trial?: boolean | null
          plan?: Database["public"]["Enums"]["subscription_plan"]
          referred_by?: string | null
          started_at?: string
          trial_code?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      user_uploaded_documents: {
        Row: {
          document_type: string
          file_name: string
          file_url: string
          id: string
          uploaded_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          document_type: string
          file_name: string
          file_url: string
          id?: string
          uploaded_at?: string
          user_id: string
        }
        Update: {
          document_type?: string
          file_name?: string
          file_url?: string
          id?: string
          uploaded_at?: string
          user_id?: string
        }
        Relationships: []
      }
      workflow_executions: {
        Row: {
          completed_at: string | null
          id: string
          results: Json | null
          started_at: string
          status: string
          user_id: string
          workflow_id: string | null
        }
        ComputedFields: never
        Insert: {
          completed_at?: string | null
          id?: string
          results?: Json | null
          started_at?: string
          status?: string
          user_id: string
          workflow_id?: string | null
        }
        Update: {
          completed_at?: string | null
          id?: string
          results?: Json | null
          started_at?: string
          status?: string
          user_id?: string
          workflow_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "workflow_executions_workflow_id_fkey"
            columns: ["workflow_id"]
            isOneToOne: false
            referencedRelation: "agent_workflows"
            referencedColumns: ["id"]
          },
        ]
      }
    }
    Views: {
      content_performance_daily: {
        Row: {
          day: string | null
          interactions: number | null
          platform: string | null
          posts: number | null
          reach: number | null
          user_id: string | null
          views: number | null
        }
        ComputedFields: never
        Relationships: []
      }
      content_performance_summary: {
        Row: {
          clicks: number | null
          comments: number | null
          first_measured_at: string | null
          investment: number | null
          last_measured_at: string | null
          likes: number | null
          platform: string | null
          posts: number | null
          reach: number | null
          revenue: number | null
          shares: number | null
          user_id: string | null
          views: number | null
        }
        ComputedFields: never
        Relationships: []
      }
    }
    Functions: {
      accept_team_invite: { Args: { _token: string }; Returns: Json }
      activate_trial: { Args: { _code?: string }; Returns: Json }
      expire_my_trial: { Args: Record<PropertyKey, never>; Returns: undefined }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      is_admin: { Args: { _user_id: string }; Returns: boolean }
      leave_team: { Args: { _membership_id: string }; Returns: boolean }
      my_team_memberships: {
        Args: Record<PropertyKey, never>
        Returns: {
          id: string
          invite_token: string
          invited_at: string
          owner_name: string
          role: string
          status: string
          workspace_owner: string
        }[]
      }
      my_workspaces: { Args: { _min_role?: string }; Returns: string[] }
      sync_my_plan: { Args: Record<PropertyKey, never>; Returns: Json }
      team_invite_info: { Args: { _token: string }; Returns: Json }
    }
    Enums: {
      app_role: "admin" | "user"
      payment_method: "bank" | "nequi" | "daviplata"
      payout_status: "pending" | "processing" | "completed" | "failed"
      referral_status: "pending" | "approved" | "paid"
      subscription_plan: "free" | "pro" | "premium" | "gold"
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {
      app_role: ["admin", "user"],
      payment_method: ["bank", "nequi", "daviplata"],
      payout_status: ["pending", "processing", "completed", "failed"],
      referral_status: ["pending", "approved", "paid"],
      subscription_plan: ["free", "pro", "premium", "gold"],
    },
  },
} as const
