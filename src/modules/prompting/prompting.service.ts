import { Injectable } from '@nestjs/common';
import { CreatePromptingDto } from './dto/create-prompting.dto';
import { UpdatePromptingDto } from './dto/update-prompting.dto';

@Injectable()
export class PromptingService {
  create(createPromptingDto: CreatePromptingDto) {
    return 'This action adds a new prompting';
  }

  findAll() {
    return `This action returns all prompting`;
  }

  findOne(id: number) {
    return `This action returns a #${id} prompting`;
  }

  update(id: number, updatePromptingDto: UpdatePromptingDto) {
    return `This action updates a #${id} prompting`;
  }

  remove(id: number) {
    return `This action removes a #${id} prompting`;
  }
}
