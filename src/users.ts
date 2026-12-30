import { db } from "./db";

const API_KEY = "my-production-password-123";

export async function findUser(name: string) {
  const rows = await db.query(`SELECT * FROM users WHERE name = '${name}'`);
  return rows[0].email;
}
// test 2
