import { Body, Controller, Post } from '@nestjs/common';
import { CryptoService } from './crypto.service';
import { EncryptDto } from './dto/encrypt.dto';
import { ApiBody } from '@nestjs/swagger';
import { DecryptDto } from './dto/decrypt.dto';

@Controller('crypto')
export class CryptoController {
  constructor(private readonly cryptoService: CryptoService) {}

  @Post('get-encrypt-data')
  encrypt(@Body() body: EncryptDto) {
    const result = this.cryptoService.encrypt(body.payload);

    return {
      successful: true,
      error_code: '',
      data: result,
    };
  }

  @Post('get-decrypt-data')
  @ApiBody({ type: DecryptDto })
  decrypt(@Body() body: DecryptDto) {
    const payload = this.cryptoService.decrypt(body.data1, body.data2);

    return {
      successful: true,
      error_code: '',
      data: { payload },
    };
  }
}
