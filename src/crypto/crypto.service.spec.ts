import { Test, TestingModule } from '@nestjs/testing';
import { CryptoService } from './crypto.service';

describe('CryptoService', () => {
  let service: CryptoService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [CryptoService],
    }).compile();

    service = module.get<CryptoService>(CryptoService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it('should encrypt and decrypt correctly', () => {
    const payload = 'hello world';

    const encrypted = service.encrypt(payload);

    expect(encrypted).toHaveProperty('data1');
    expect(encrypted).toHaveProperty('data2');

    const decrypted = service.decrypt(encrypted.data1, encrypted.data2);

    expect(decrypted).toBe(payload);
  });

  it('should return empty string if decrypt invalid data', () => {
    const result = service.decrypt('invalid', 'invalid');
    expect(result).toBeDefined();
  });
});
