export interface Bank {
  id: number;
  name: string;
  logo_url: string | null;
  is_active: boolean;
}

export interface Card {
  id: number;
  name: string;
  description: string | null;
  cashback_rate: string | null;
  bank_id: number;
  is_active: boolean;
  bank_name?: string;
}

export interface CashbackCategory {
  id: number;
  name: string;
  description: string | null;
  icon_url: string | null;
  is_active: boolean;
}

export interface UserSelection {
  id: number;
  user_id: string;
  card_id: number;
  category_id: number;
  month: number;
  year: number;
  card_name: string;
  bank_name: string;
  category_name: string;
}

export interface UserSelectionCreate {
  user_id: string;
  card_id: number;
  category_id: number;
  month: number;
  year: number;
}

export interface AvailableCategoriesResponse {
  card_id: number;
  card_name: string;
  bank_id: number;
  bank_name: string;
  bank_logo_url: string | null;
  year: number;
  month: month: number;
  total_categories: number;
  available_count: number;
  used_count: number;
  categories: {
    id: number;
    name: string;
    description: string | null;
    icon_url: string | null;
    is_available: boolean;
  }[];
  used_categories_info: {
    category_id: number;
    category_name: string;
    card_name: string;
    bank_name: string;
    bank_logo_url: string | null;
  }[];
  summary: string;
}