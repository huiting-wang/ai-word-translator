export interface Database {
  public: {
    Tables: {
      users: {
        Row: {
          id: string;
          email: string;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          email: string;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          email?: string;
          created_at?: string;
          updated_at?: string;
        };
      };
      words: {
        Row: {
          id: string;
          english: string;
          chinese: string;
          phonetic: string | null;
          part_of_speech: string | null;
          definition: string | null;
          example: string | null;
          created_at: string;
        };
        Insert: {
          id?: string;
          english: string;
          chinese: string;
          phonetic?: string | null;
          part_of_speech?: string | null;
          definition?: string | null;
          example?: string | null;
          created_at?: string;
        };
        Update: {
          id?: string;
          english?: string;
          chinese?: string;
          phonetic?: string | null;
          part_of_speech?: string | null;
          definition?: string | null;
          example?: string | null;
          created_at?: string;
        };
      };
      translation_history: {
        Row: {
          id: string;
          user_id: string;
          word_id: string;
          translated_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          word_id: string;
          translated_at?: string;
        };
        Update: {
          id?: string;
          user_id?: string;
          word_id?: string;
          translated_at?: string;
        };
      };
      favorites: {
        Row: {
          id: string;
          user_id: string;
          word_id: string;
          created_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          word_id: string;
          created_at?: string;
        };
        Update: {
          id?: string;
          user_id?: string;
          word_id?: string;
          created_at?: string;
        };
      };
    };
  };
}
