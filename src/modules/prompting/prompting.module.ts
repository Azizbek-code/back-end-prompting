import { Module } from '@nestjs/common';
import { PromptingService } from './prompting.service';
import { PromptingController } from './prompting.controller';

@Module({
  controllers: [PromptingController],
  providers: [PromptingService],
})
export class PromptingModule {}
