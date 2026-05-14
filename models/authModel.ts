import client from "../utility/pgManager";
import { Investor } from "../types";
import { QueryResult } from "pg";

export const findUserByEmail = (email: string): Promise<Investor | null> => {
  return new Promise((resolve, reject) => {
    client.query(
      "SELECT * FROM investor WHERE email = $1",
      [email],
      (err: Error | null, result: QueryResult) => {
        if (err) reject(err);
        else resolve(result.rows[0] || null);
      }
    );
  });
};
