import { Module } from '@nestjs/common';
import { IntranetController } from './intranet.controller';
import { IntranetService } from './intranet.service';

@Module({
  controllers: [IntranetController],
  providers: [IntranetService]
})
export class IntranetModule {}
