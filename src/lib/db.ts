import sqlite3 from "sqlite3";
import { open, Database } from "sqlite";
import path from "path";
import fs from "fs/promises";
import { Sale } from "../types/sale";

const dataDirectory = path.join(process.cwd(), "data");
const dbFilePath = path.join(dataDirectory, "database.sqlite");

let db: Database | null = null;

export async function initDb() {
  if (db) return db;

  try {
    await fs.mkdir(dataDirectory, { recursive: true });

    db = await open({
      filename: dbFilePath,
      driver: sqlite3.Database,
    });

    await db.exec(`
      CREATE TABLE IF NOT EXISTS sales (
        id TEXT PRIMARY KEY,
        date TEXT,
        customerName TEXT,
        customerLocation TEXT,
        productName TEXT,
        quantity REAL,
        buyPriceUnit REAL,
        sellPriceUnit REAL,
        totalBuy REAL,
        totalSell REAL,
        profitOrLoss REAL,
        createdAt INTEGER
      )
    `);

    return db;
  } catch (error) {
    console.error("Error initializing database:", error);
    throw error;
  }
}

export async function getSales(): Promise<Sale[]> {
  const database = await initDb();
  try {
    return await database.all<Sale[]>(
      "SELECT * FROM sales ORDER BY createdAt DESC",
    );
  } catch (error) {
    console.error("Error reading sales data:", error);
    return [];
  }
}

export async function addSale(sale: Sale): Promise<void> {
  const database = await initDb();
  try {
    await database.run(
      `INSERT INTO sales (
        id, date, customerName, customerLocation, productName, 
        quantity, buyPriceUnit, sellPriceUnit, totalBuy, totalSell, 
        profitOrLoss, createdAt
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      sale.id,
      sale.date,
      sale.customerName,
      sale.customerLocation,
      sale.productName,
      sale.quantity,
      sale.buyPriceUnit,
      sale.sellPriceUnit,
      sale.totalBuy,
      sale.totalSell,
      sale.profitOrLoss,
      sale.createdAt,
    );
  } catch (error) {
    console.error("Error adding sale:", error);
    throw new Error("Could not add sale");
  }
}

export async function updateSale(sale: Sale): Promise<void> {
  const database = await initDb();
  try {
    await database.run(
      `UPDATE sales SET 
        date = ?, customerName = ?, customerLocation = ?, productName = ?, 
        quantity = ?, buyPriceUnit = ?, sellPriceUnit = ?, totalBuy = ?, 
        totalSell = ?, profitOrLoss = ?
      WHERE id = ?`,
      sale.date,
      sale.customerName,
      sale.customerLocation,
      sale.productName,
      sale.quantity,
      sale.buyPriceUnit,
      sale.sellPriceUnit,
      sale.totalBuy,
      sale.totalSell,
      sale.profitOrLoss,
      sale.id,
    );
  } catch (error) {
    console.error("Error updating sale:", error);
    throw new Error("Could not update sale");
  }
}

export async function deleteSale(id: string): Promise<void> {
  const database = await initDb();
  try {
    await database.run("DELETE FROM sales WHERE id = ?", id);
  } catch (error) {
    console.error("Error deleting sale:", error);
    throw new Error("Could not delete sale");
  }
}

// Keep saveSales for backward compatibility if needed, but it should be avoided
export async function saveSales(sales: Sale[]): Promise<void> {
  console.warn(
    "saveSales is deprecated, use addSale, updateSale or deleteSale instead.",
  );
  const database = await initDb();
  await database.run("DELETE FROM sales");
  const stmt = await database.prepare(`
    INSERT INTO sales (
      id, date, customerName, customerLocation, productName, 
      quantity, buyPriceUnit, sellPriceUnit, totalBuy, totalSell, 
      profitOrLoss, createdAt
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);
  for (const sale of sales) {
    await stmt.run(
      sale.id,
      sale.date,
      sale.customerName,
      sale.customerLocation,
      sale.productName,
      sale.quantity,
      sale.buyPriceUnit,
      sale.sellPriceUnit,
      sale.totalBuy,
      sale.totalSell,
      sale.profitOrLoss,
      sale.createdAt,
    );
  }
  await stmt.finalize();
}
