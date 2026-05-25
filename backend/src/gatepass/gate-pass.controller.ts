import { Controller, Get, Post, Put, Body, Param, UseGuards } from '@nestjs/common';
import { ApiTags, ApiBearerAuth } from '@nestjs/swagger';
import { GatePassService } from './gate-pass.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { RolesGuard } from '../common/roles.guard';
import { Roles } from '../common/roles.decorator';
import { CurrentUser } from '../common/current-user.decorator';

@ApiTags('Gate Pass')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard, RolesGuard)
@Controller('gatepass')
export class GatePassController {
  constructor(private gatePassService: GatePassService) {}

  @Get()
  @Roles('super_admin', 'security_head', 'watchman', 'receptionist')
  findAll() { return this.gatePassService.findAll(); }

  @Get(':id')
  @Roles('super_admin', 'security_head', 'receptionist')
  findOne(@Param('id') id: string) { return this.gatePassService.findOne(id); }

  @Post()
  @Roles('super_admin', 'receptionist')
  create(@Body() body: any) { return this.gatePassService.create(body); }

  @Put(':id/approve')
  @Roles('super_admin', 'security_head')
  approve(@Param('id') id: string, @CurrentUser() user: any) {
    return this.gatePassService.approve(id, user.id);
  }

  @Put(':id/reject')
  @Roles('super_admin', 'security_head')
  reject(@Param('id') id: string, @Body() body: { remarks: string }) {
    return this.gatePassService.reject(id, body.remarks);
  }

  @Post('scan')
  @Roles('super_admin', 'watchman', 'security_head')
  scan(@Body() body: { token: string; entryType: 'entry' | 'exit' }, @CurrentUser() user: any) {
    return this.gatePassService.scan(body.token, user.id, body.entryType);
  }
}