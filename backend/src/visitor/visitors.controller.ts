import { Controller, Get, Post, Put, Delete, Body, Param, UseGuards } from '@nestjs/common';
import { ApiTags, ApiBearerAuth } from '@nestjs/swagger';
import { VisitorsService } from './visitors.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { RolesGuard } from '../common/roles.guard';
import { Roles } from '../common/roles.decorator';

@ApiTags('Visitors')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard, RolesGuard)
@Controller('visitors')
export class VisitorsController {
  constructor(private visitorsService: VisitorsService) {}

  @Get()
  @Roles('super_admin', 'receptionist', 'security_head', 'watchman')
  findAll() { return this.visitorsService.findAll(); }

  @Get('active')
  @Roles('super_admin', 'receptionist', 'security_head', 'watchman')
  findActive() { return this.visitorsService.findActive(); }

  @Get(':id')
  @Roles('super_admin', 'receptionist', 'security_head')
  findOne(@Param('id') id: string) { return this.visitorsService.findOne(id); }

  @Post()
  @Roles('super_admin', 'receptionist')
  create(@Body() body: any) { return this.visitorsService.create(body); }

  @Put(':id')
  @Roles('super_admin', 'receptionist')
  update(@Param('id') id: string, @Body() body: any) { return this.visitorsService.update(id, body); }

  @Put(':id/checkout')
  @Roles('super_admin', 'receptionist', 'watchman')
  checkOut(@Param('id') id: string) { return this.visitorsService.checkOut(id); }

  @Delete(':id')
  @Roles('super_admin')
  remove(@Param('id') id: string) { return this.visitorsService.remove(id); }
}