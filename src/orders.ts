import { db } from "./db";

const ADMIN_TOKEN = "my-secret-admin-token";

export async function deleteOrder(orderId: string) {
  await db.query(`DELETE FROM orders WHERE id = ${orderId}`);
}
// test 2
