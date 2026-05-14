export interface Investor {
    investor_id?: number;
    first_name: string;
    middle_name?: string;
    last_name: string;
    email: string;
    phone: string;
    dob?: Date | string;
    gender?: string;
    pan: string;
    aadhaar?: string;
    occupation?: string;
    created_at?: Date | string;
    password_hash: string;
}

export interface Portfolio {
    portfolio_id?: number;
    investor_id: number;
    portfolio_name: string;
    created_at?: Date | string;
}

export interface AMC {
    amc_id?: number;
    amc_name: string;
    contact_email?: string;
    website?: string;
}

export interface MutualFund {
    fund_id?: number;
    amc_id: number;
    fund_name: string;
    fund_type?: string;
    risk_level?: string;
    created_at?: Date | string;
}

export interface NavHistory {
    nav_id?: number;
    fund_id: number;
    nav: number;
    nav_date: Date | string;
}

export interface SipRegistration {
    sip_id?: number;
    portfolio_id: number;
    fund_id: number;
    sip_amount: number;
    sip_date: number;
    start_date: Date | string;
    end_date?: Date | string;
    status?: string;
}

export interface InvestmentTransaction {
    transaction_id?: number;
    sip_id?: number;
    portfolio_id: number;
    fund_id: number;
    transaction_amount: number;
    nav_at_purchase: number;
    units_allocated: number;
    transaction_date?: Date | string;
    transaction_type?: string;
}
