import { CanActivate, ExecutionContext, ForbiddenException, Injectable } from '@nestjs/common';

@Injectable()
export class AdminGuard implements CanActivate {
  public canActivate(context: ExecutionContext): boolean {
    const request = context.switchToHttp().getRequest();
    const user = request.user as { role?: { isAdminRole?: boolean } } | undefined;

    if (!user?.role?.isAdminRole) {
      throw new ForbiddenException('Administrator role (Management or IT) is required.');
    }

    return true;
  }
}
