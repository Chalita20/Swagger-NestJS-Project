import { Test, TestingModule } from '@nestjs/testing';
import { CryptoController } from './crypto.controller';
import { CryptoService } from './crypto.service';

describe('CryptoController', () => {
  let controller: CryptoController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [CryptoController],
      providers: [CryptoService],
    }).compile();

    controller = module.get<CryptoController>(CryptoController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  it('should encrypt data', () => {
    const result = controller.encrypt({ payload: 'test' });

    expect(result.successful).toBe(true);
    expect(result.data).toHaveProperty('data1');
    expect(result.data).toHaveProperty('data2');
  });
});
