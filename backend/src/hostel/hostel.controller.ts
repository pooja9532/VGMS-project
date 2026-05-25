import { Controller, Get, Post, Put, Body, Param, UseGuards } from '@nestjs/common';
import { ApiTags, ApiBearerAuth } from '@nestjs/swagger';
import { HostelService } from './hostel.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { RolesGuard } from '../common/roles.guard';
import { Roles } from '../common/roles.decorator';
import { CurrentUser } from '../common/current-user.decorator';

@ApiTags('Hostel')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard, RolesGuard)
@Controller('hostel')
export class HostelController {
  constructor(private hostelService: HostelService) {}

  @Get()
  @Roles('super_admin', 'warden', 'hod', 'principal')
  findAll() { return this.hostelService.findAll(); }

  @Post()
  @Roles('student')
  create(@Body() body: any) { return this.hostelService.create(body); }

  @Put(':id/warden')
  @Roles('warden')
  wardenApprove(@Param('id') id: string, @Body() body: any, @CurrentUser() user: any) {
    return this.hostelService.wardenApprove(id, user.id, body.status);
  }

  @Put(':id/hod')
  @Roles('hod')
  hodApprove(@Param('id') id: string, @Body() body: any, @CurrentUser() user: any) {
    return this.hostelService.hodApprove(id, user.id, body.status);
  }

  @Put(':id/principal')
  @Roles('principal')
  principalApprove(@Param('id') id: string, @Body() body: any, @CurrentUser() user: any) {
    return this.hostelService.principalApprove(id, user.id, body.status);
  }
}