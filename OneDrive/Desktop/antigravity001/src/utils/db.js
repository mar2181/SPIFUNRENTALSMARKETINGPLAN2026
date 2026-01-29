import initSqlJs from 'sql.js';

let dbInstance = null;

/**
 * Initializes the SQLite database and creates the schema if it doesn't exist.
 */
export async function initDB() {
    if (dbInstance) return dbInstance;

    try {
        const SQL = await initSqlJs({
            // locateFile: file => `https://sql.js.org/dist/${file}`
            locateFile: filename => `/node_modules/sql.js/dist/${filename}`
        });

        // Try to load from localStorage first
        const savedDB = localStorage.getItem('mes_budget_db');
        if (savedDB) {
            const u8array = Uint8Array.from(atob(savedDB), (c) => c.charCodeAt(0));
            dbInstance = new SQL.Database(u8array);
        } else {
            dbInstance = new SQL.Database();
            createSchema();
        }

        return dbInstance;
    } catch (error) {
        console.error('Failed to initialize SQLite:', error);
        throw error;
    }
}

/**
 * Creates the initial database tables.
 */
function createSchema() {
    if (!dbInstance) return;

    const schema = `
    CREATE TABLE IF NOT EXISTS transactions (
      id TEXT PRIMARY KEY,
      date TEXT NOT NULL,
      merchant TEXT NOT NULL,
      amount REAL NOT NULL,
      category TEXT,
      notes TEXT,
      is_manual INTEGER DEFAULT 1,
      is_deleted INTEGER DEFAULT 0
    );

    CREATE TABLE IF NOT EXISTS categories (
      id TEXT PRIMARY KEY,
      name TEXT UNIQUE NOT NULL,
      type TEXT CHECK(type IN ('INCOME', 'EXPENSE')) NOT NULL,
      budget_limit REAL,
      icon TEXT
    );

    CREATE TABLE IF NOT EXISTS goals (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      target_amount REAL NOT NULL,
      current_amount REAL DEFAULT 0,
      deadline TEXT,
      status TEXT DEFAULT 'ACTIVE'
    );

    CREATE TABLE IF NOT EXISTS settings (
      key TEXT PRIMARY KEY,
      value TEXT
    );
  `;

    dbInstance.run(schema);
    saveDB();
}

/**
 * Saves the current database state to localStorage (as a base64 string).
 * In a real production app, this would be a file or indexedDB, but
 * for this MVP, localStorage is a quick reliable starting point for WASM.
 */
export function saveDB() {
    if (!dbInstance) return;
    const data = dbInstance.export();
    const base64 = btoa(String.fromCharCode(...data));
    localStorage.setItem('mes_budget_db', base64);
}

/**
 * Standard query wrapper.
 */
export function query(sql, params = []) {
    if (!dbInstance) throw new Error('DB not initialized');
    const stmt = dbInstance.prepare(sql);
    stmt.bind(params);

    const results = [];
    while (stmt.step()) {
        results.push(stmt.getAsObject());
    }

    stmt.free();
    return results;
}

/**
 * Standard execution wrapper.
 */
export function execute(sql, params = []) {
    if (!dbInstance) throw new Error('DB not initialized');
    dbInstance.run(sql, params);
    saveDB();
}
