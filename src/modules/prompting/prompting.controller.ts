import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { PromptingService } from './prompting.service';
import { CreatePromptingDto } from './dto/create-prompting.dto';
import { UpdatePromptingDto } from './dto/update-prompting.dto';

@Controller('prompting')
export class PromptingController {
  constructor(private readonly promptingService: PromptingService) {}

  @Post()
  create(@Body() createPromptingDto: CreatePromptingDto) {
    return this.promptingService.create(createPromptingDto);
  }

  @Get()
  findAll() {
    return this.promptingService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.promptingService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updatePromptingDto: UpdatePromptingDto) {
    return this.promptingService.update(+id, updatePromptingDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.promptingService.remove(+id);
  }
}
