export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[];

export interface Database {
  public: {
    Tables: {
      users: {
        Row: {
          id: string;
          username: string;
          display_name: string | null;
          avatar_url: string | null;
          karma: number;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          username: string;
          display_name?: string | null;
          avatar_url?: string | null;
          karma?: number;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          username?: string;
          display_name?: string | null;
          avatar_url?: string | null;
          karma?: number;
          created_at?: string;
          updated_at?: string;
        };
      };
      user_preferences: {
        Row: {
          user_id: string;
          languages: string[];
          max_difficulty: string;
          updated_at: string;
        };
        Insert: {
          user_id: string;
          languages?: string[];
          max_difficulty?: string;
          updated_at?: string;
        };
        Update: {
          user_id?: string;
          languages?: string[];
          max_difficulty?: string;
          updated_at?: string;
        };
      };
      reviews: {
        Row: {
          id: string;
          user_id: string;
          repo_id: string;
          repo_name: string;
          repo_lang: string;
          feedback: string;
          checklist: Json;
          karma_earned: number;
          created_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          repo_id: string;
          repo_name: string;
          repo_lang: string;
          feedback: string;
          checklist?: Json;
          karma_earned?: number;
          created_at?: string;
        };
        Update: {
          id?: string;
          user_id?: string;
          repo_id?: string;
          repo_name?: string;
          repo_lang?: string;
          feedback?: string;
          checklist?: Json;
          karma_earned?: number;
          created_at?: string;
        };
      };
      karma_transactions: {
        Row: {
          id: string;
          user_id: string;
          amount: number;
          reason: string;
          review_id: string | null;
          created_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          amount: number;
          reason: string;
          review_id?: string | null;
          created_at?: string;
        };
        Update: {
          id?: string;
          user_id?: string;
          amount?: number;
          reason?: string;
          review_id?: string | null;
          created_at?: string;
        };
      };
    };
  };
}
