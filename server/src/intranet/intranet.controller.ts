import { Controller, Get, Param, Post, Req, UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { IntranetService, IRequestUser } from './intranet.service';

@UseGuards(JwtAuthGuard)
@Controller('intranet')
export class IntranetController {
  constructor(private readonly intranetService: IntranetService) {}

  @Get('bootstrap')
  public async getBootstrap(@Req() req: { user: IRequestUser }) {
    return this.intranetService.getBootstrap(req.user);
  }

  @Post('favorites/:appId/toggle')
  public async toggleFavorite(
    @Req() req: { user: IRequestUser },
    @Param('appId') appId: string
  ) {
    return this.intranetService.toggleFavorite(req.user.id, appId);
  }

  @Get('documents/:center')
  public async getDocuments(
    @Req() req: { user: IRequestUser },
    @Param('center') center: string
  ) {
    return this.intranetService.getDocuments(req.user, center);
  }
}
