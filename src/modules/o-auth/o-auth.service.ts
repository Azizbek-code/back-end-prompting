import { Injectable } from '@nestjs/common';
import { CreateOAuthDto } from './dto/create-o-auth.dto';
import { UpdateOAuthDto } from './dto/update-o-auth.dto';

@Injectable()
export class OAuthService {
  create(createOAuthDto: CreateOAuthDto) {
    return 'This action adds a new oAuth';
  }

  findAll() {
    return `This action returns all oAuth`;
  }

  findOne(id: number) {
    return `This action returns a #${id} oAuth`;
  }

  update(id: number, updateOAuthDto: UpdateOAuthDto) {
    return `This action updates a #${id} oAuth`;
  }

  remove(id: number) {
    return `This action removes a #${id} oAuth`;
  }
}
