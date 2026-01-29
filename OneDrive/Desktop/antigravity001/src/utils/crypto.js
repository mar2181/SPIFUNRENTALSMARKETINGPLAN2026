/**
 * AES-256-GCM Encryption Utility using Web Crypto API
 * 
 * Provides secure encryption/decryption for sensitive financial data
 * stored in the local SQLite database.
 */

const ALGORITHM = 'AES-GCM';
const KEY_LEN = 256;

/**
 * Derives a cryptographic key from a master password and salt.
 * @param {string} password - The user's master password
 * @param {Uint8Array} salt - Salt for key derivation
 */
async function deriveKey(password, salt) {
  const enc = new TextEncoder();
  const keyMaterial = await crypto.subtle.importKey(
    'raw',
    enc.encode(password),
    'PBKDF2',
    false,
    ['deriveBits', 'deriveKey']
  );

  return crypto.subtle.deriveKey(
    {
      name: 'PBKDF2',
      salt: salt,
      iterations: 100000,
      hash: 'SHA-256',
    },
    keyMaterial,
    { name: ALGORITHM, length: KEY_LEN },
    false,
    ['encrypt', 'decrypt']
  );
}

/**
 * Encrypts a string using the provided password.
 * @param {string} text - Plaintext to encrypt
 * @param {string} password - Master password
 * @returns {Promise<string>} - Base64 encoded JSON string { iv, salt, ciphertext }
 */
export async function encrypt(text, password) {
  const enc = new TextEncoder();
  const salt = crypto.getRandomValues(new Uint8Array(16));
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const key = await deriveKey(password, salt);

  const encryptedContent = await crypto.subtle.encrypt(
    { name: ALGORITHM, iv },
    key,
    enc.encode(text)
  );

  const result = {
    iv: btoa(String.fromCharCode(...iv)),
    salt: btoa(String.fromCharCode(...salt)),
    ciphertext: btoa(String.fromCharCode(...new Uint8Array(encryptedContent))),
  };

  return JSON.stringify(result);
}

/**
 * Decrypts a previously encrypted string.
 * @param {string} encryptedData - The stringified JSON from encrypt()
 * @param {string} password - Master password
 * @returns {Promise<string>} - Original plaintext
 */
export async function decrypt(encryptedData, password) {
  const { iv, salt, ciphertext } = JSON.parse(encryptedData);
  const ivArr = Uint8Array.from(atob(iv), (c) => c.charCodeAt(0));
  const saltArr = Uint8Array.from(atob(salt), (c) => c.charCodeAt(0));
  const cipherArr = Uint8Array.from(atob(ciphertext), (c) => c.charCodeAt(0));

  const key = await deriveKey(password, saltArr);

  const decryptedContent = await crypto.subtle.decrypt(
    { name: ALGORITHM, iv: ivArr },
    key,
    cipherArr
  );

  return new TextDecoder().decode(decryptedContent);
}
