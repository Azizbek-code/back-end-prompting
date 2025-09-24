import { PartialType } from '@nestjs/mapped-types';
import { CreateOAuthDto } from './create-o-auth.dto';

export class UpdateOAuthDto extends PartialType(CreateOAuthDto) {}
