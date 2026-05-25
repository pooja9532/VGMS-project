import { Module } from '@nestjs/common';
import { GatePassService } from './gate-pass.service';
import { GatePassController } from './gate-pass.controller';

@Module({
  providers: [GatePassService],
  controllers: [GatePassController],
})
export class GatePassModule {}