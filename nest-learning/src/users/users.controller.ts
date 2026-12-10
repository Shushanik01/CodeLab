import { Body, Controller, Post } from '@nestjs/common';
import { CreateUserDto } from './create-user.dto.js';

@Controller('users')
export class UsersController {
  @Post()
  create(@Body() dto: CreateUserDto) {
    return dto;
  }
}
