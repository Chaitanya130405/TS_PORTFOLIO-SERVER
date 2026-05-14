import client from '../utility/pgManager';
import { QueryResult } from 'pg';

export const createFund = (data: any): Promise<{ fund_id: number }> => {
    const { amc_id, fund_name, fund_type, risk_level } = data;

    return new Promise((resolve, reject) => {
        const sql = `
            INSERT INTO mutual_fund (amc_id, fund_name, fund_type, risk_level, created_at)
            VALUES ($1, $2, $3, $4, CURRENT_DATE)
            RETURNING fund_id
        `;

        client.query(sql, [amc_id, fund_name, fund_type, risk_level], (err: Error | null, result: QueryResult) => {
            if (err) reject(err);
            else resolve({ fund_id: result.rows[0].fund_id });
        });
    });
};

export const getAllFunds = (): Promise<any[]> => {
    return new Promise((resolve, reject) => {
        const sql = `
            SELECT f.*, a.amc_name
            FROM mutual_fund f
            JOIN amc a ON f.amc_id = a.amc_id
        `;

        client.query(sql, [], (err: Error | null, result: QueryResult) => {
            if (err) reject(err);
            else resolve(result.rows);
        });
    });
};

export const updateNAV = (fundId: number, nav: number): Promise<{ nav_id: number }> => {
    return new Promise((resolve, reject) => {
        const sql = `
            INSERT INTO nav_history (fund_id, nav, nav_date)
            VALUES ($1, $2, CURRENT_DATE)
            RETURNING nav_id
        `;

        client.query(sql, [fundId, nav], (err: Error | null, result: QueryResult) => {
            if (err) reject(err);
            else resolve({ nav_id: result.rows[0].nav_id });
        });
    });
};
