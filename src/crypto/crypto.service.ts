import { Injectable } from '@nestjs/common';
import * as CryptoJS from 'crypto-js';
import NodeRSA from 'node-rsa';
import * as fs from 'fs';

@Injectable()
export class CryptoService {
  private privateKey = fs.readFileSync(process.env.PRIVATE_KEY_PATH!, 'utf8');
  private publicKey = fs.readFileSync(process.env.PUBLIC_KEY_PATH!, 'utf8');

  encrypt(payload: string) {
    const aesKey = CryptoJS.lib.WordArray.random(16).toString();
    const encryptedData = CryptoJS.AES.encrypt(payload, aesKey).toString();
    const rsa = new NodeRSA(this.privateKey, 'pkcs8-private');
    const encryptedKey = rsa.encryptPrivate(aesKey, 'base64');

    return {
      data1: encryptedKey,
      data2: encryptedData,
    };
  }

  decrypt(data1: string, data2: string) {
    const rsa = new NodeRSA(this.publicKey, 'pkcs8-public');
    const aesKey = rsa.decryptPublic(data1, 'utf8');

    const bytes = CryptoJS.AES.decrypt(data2, aesKey);
    const payload = bytes.toString(CryptoJS.enc.Utf8);

    return payload;
  }
}
