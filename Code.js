/**
 * Generates a 6-digit Time-based One-Time Password (TOTP).
 *
 * This function follows the RFC 6238 standard and uses HMAC-SHA1
 * to generate authentication codes compatible with Google Authenticator.
 *
 * @param {string} secret Base32-encoded secret key
 * @return {string} 6-digit TOTP code
 */
function generateTOTP(secret) {
  const key = base32Decode(secret);

  const epoch = Math.floor(Date.now() / 1000);
  let counter = Math.floor(epoch / 30);

  const buffer = new ArrayBuffer(8);
  const view = new DataView(buffer);

  for (let i = 7; i >= 0; i--) {
    view.setUint8(i, counter & 0xff);
    counter >>= 8;
  }

  const msgBytes = Array.from(new Uint8Array(buffer));

  const hmac = Utilities.computeHmacSignature(
    Utilities.MacAlgorithm.HMAC_SHA_1,
    msgBytes,
    key
  );

  const offset = hmac[hmac.length - 1] & 0xf;

  const code =
    ((hmac[offset] & 0x7f) << 24) |
    ((hmac[offset + 1] & 0xff) << 16) |
    ((hmac[offset + 2] & 0xff) << 8) |
    (hmac[offset + 3] & 0xff);

  return (code % 1000000).toString().padStart(6, "0");
}


/**
 * Decodes a Base32-encoded string into a byte array.
 *
 * Used internally for decoding TOTP secret keys.
 *
 * @param {string} str Base32-encoded string
 * @return {number[]} Decoded byte array
 */
function base32Decode(str) {
  const alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZ234567";
  let bits = "";
  let result = [];

  str = str.replace(/=+$/, "");

  for (let i = 0; i < str.length; i++) {
    const val = alphabet.indexOf(str.charAt(i).toUpperCase());

    if (val === -1) {
      throw new Error("Invalid base32 character");
    }

    bits += val.toString(2).padStart(5, "0");
  }

  for (let i = 0; i + 8 <= bits.length; i += 8) {
    result.push(parseInt(bits.substr(i, 8), 2));
  }

  return result;
}
