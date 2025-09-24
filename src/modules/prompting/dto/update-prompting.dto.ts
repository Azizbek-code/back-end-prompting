import { PartialType } from '@nestjs/mapped-types';
import { CreatePromptingDto } from './create-prompting.dto';

export class UpdatePromptingDto extends PartialType(CreatePromptingDto) {}
