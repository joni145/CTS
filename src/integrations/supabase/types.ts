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
      applications: {
        Row: {
          application_status: string | null
          application_type: string
          challan_number: string | null
          created_at: string
          id: string
          obtained_marks: number | null
          payment_status: string | null
          percentage: number | null
          rank: number | null
          result: string | null
          result_status: string | null
          roll_number: string | null
          submitted_at: string
          test_id: string
          total_marks: number | null
          user_id: string
        }
        Insert: {
          application_status?: string | null
          application_type: string
          challan_number?: string | null
          created_at?: string
          id?: string
          obtained_marks?: number | null
          payment_status?: string | null
          percentage?: number | null
          rank?: number | null
          result?: string | null
          result_status?: string | null
          roll_number?: string | null
          submitted_at?: string
          test_id: string
          total_marks?: number | null
          user_id: string
        }
        Update: {
          application_status?: string | null
          application_type?: string
          challan_number?: string | null
          created_at?: string
          id?: string
          obtained_marks?: number | null
          payment_status?: string | null
          percentage?: number | null
          rank?: number | null
          result?: string | null
          result_status?: string | null
          roll_number?: string | null
          submitted_at?: string
          test_id?: string
          total_marks?: number | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "applications_test_id_fkey"
            columns: ["test_id"]
            isOneToOne: false
            referencedRelation: "tests"
            referencedColumns: ["id"]
          },
        ]
      }
      profiles: {
        Row: {
          academic_records: Json | null
          address: string | null
          city: string | null
          cnic: string | null
          created_at: string | null
          date_of_birth: string | null
          disability_nature: string | null
          domicile_province: string | null
          email: string | null
          father_name: string | null
          fluent_in_english: boolean | null
          full_name: string | null
          gender: string | null
          government_service_years: number | null
          id: string
          institution: string | null
          is_disabled: boolean | null
          is_government_servant: boolean | null
          mobile_phone: string | null
          office_phone: string | null
          permanent_address: string | null
          permanent_city: string | null
          permanent_district: string | null
          phone: string | null
          postal_code: string | null
          postal_district: string | null
          profile_completed: boolean | null
          profile_picture_url: string | null
          province: string | null
          qualification: string | null
          religion: string | null
          residence_phone: string | null
          test_center_location: string | null
          updated_at: string | null
        }
        Insert: {
          academic_records?: Json | null
          address?: string | null
          city?: string | null
          cnic?: string | null
          created_at?: string | null
          date_of_birth?: string | null
          disability_nature?: string | null
          domicile_province?: string | null
          email?: string | null
          father_name?: string | null
          fluent_in_english?: boolean | null
          full_name?: string | null
          gender?: string | null
          government_service_years?: number | null
          id: string
          institution?: string | null
          is_disabled?: boolean | null
          is_government_servant?: boolean | null
          mobile_phone?: string | null
          office_phone?: string | null
          permanent_address?: string | null
          permanent_city?: string | null
          permanent_district?: string | null
          phone?: string | null
          postal_code?: string | null
          postal_district?: string | null
          profile_completed?: boolean | null
          profile_picture_url?: string | null
          province?: string | null
          qualification?: string | null
          religion?: string | null
          residence_phone?: string | null
          test_center_location?: string | null
          updated_at?: string | null
        }
        Update: {
          academic_records?: Json | null
          address?: string | null
          city?: string | null
          cnic?: string | null
          created_at?: string | null
          date_of_birth?: string | null
          disability_nature?: string | null
          domicile_province?: string | null
          email?: string | null
          father_name?: string | null
          fluent_in_english?: boolean | null
          full_name?: string | null
          gender?: string | null
          government_service_years?: number | null
          id?: string
          institution?: string | null
          is_disabled?: boolean | null
          is_government_servant?: boolean | null
          mobile_phone?: string | null
          office_phone?: string | null
          permanent_address?: string | null
          permanent_city?: string | null
          permanent_district?: string | null
          phone?: string | null
          postal_code?: string | null
          postal_district?: string | null
          profile_completed?: boolean | null
          profile_picture_url?: string | null
          province?: string | null
          qualification?: string | null
          religion?: string | null
          residence_phone?: string | null
          test_center_location?: string | null
          updated_at?: string | null
        }
        Relationships: []
      }
      tests: {
        Row: {
          application_fee: number
          category: string
          created_at: string
          department: string
          description: string | null
          id: string
          last_date: string
          status: string | null
          title: string
          total_posts: number
        }
        Insert: {
          application_fee: number
          category: string
          created_at?: string
          department: string
          description?: string | null
          id?: string
          last_date: string
          status?: string | null
          title: string
          total_posts: number
        }
        Update: {
          application_fee?: number
          category?: string
          created_at?: string
          department?: string
          description?: string | null
          id?: string
          last_date?: string
          status?: string | null
          title?: string
          total_posts?: number
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      generate_challan_number: { Args: never; Returns: string }
      generate_roll_number: { Args: never; Returns: string }
    }
    Enums: {
      [_ in never]: never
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
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never = never,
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
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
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
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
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
  EnumName extends DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never = never,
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
  CompositeTypeName extends PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {},
  },
} as const
