import CryptoJS from "crypto-js";

export interface EncryptionPayload {
  body: object;
  query: object;
}

export const encryptPayload = (payload: EncryptionPayload, secretKey: string) => {
  return CryptoJS.AES.encrypt(JSON.stringify(payload), secretKey).toString();
};

export const decryptPayload = (data: string, secretKey: string) => {
  const bytes = CryptoJS.AES.decrypt(data, secretKey);
  return bytes.toString(CryptoJS.enc.Utf8);
};
