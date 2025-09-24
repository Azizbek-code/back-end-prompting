import { Module } from '@nestjs/common';
import { OAuthService } from './o-auth.service';
import { OAuthController } from './o-auth.controller';

@Module({
  controllers: [OAuthController],
  providers: [OAuthService],
})
export class OAuthModule {}
