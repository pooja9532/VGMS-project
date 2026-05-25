import { ApiProperty } from '@nestjs/swagger';

export class CreateUserDto {

  @ApiProperty({
    example: 'admin@vgms.com',
  })
  email: string;

  @ApiProperty({
    example: 'Password123!',
  })
  password: string;
}