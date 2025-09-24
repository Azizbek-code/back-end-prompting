import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { OAuthService } from './o-auth.service';
import { CreateOAuthDto } from './dto/create-o-auth.dto';
import { UpdateOAuthDto } from './dto/update-o-auth.dto';

@Controller('o-auth')
export class OAuthController {
  constructor(private readonly oAuthService: OAuthService) {}

  @Post()
  create(@Body() createOAuthDto: CreateOAuthDto) {
    return this.oAuthService.create(createOAuthDto);
  }

  @Get()
  findAll() {
    return this.oAuthService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.oAuthService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateOAuthDto: UpdateOAuthDto) {
    return this.oAuthService.update(+id, updateOAuthDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.oAuthService.remove(+id);
  }
}
