import { Body, Controller, Delete, Get, Param, Patch, Post, Put, Req, UseGuards } from '@nestjs/common';
import { AdminGuard } from '../auth/admin.guard';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { IRequestUser } from '../intranet/intranet.service';
import { AdminService } from './admin.service';

@UseGuards(JwtAuthGuard, AdminGuard)
@Controller('admin')
export class AdminController {
  constructor(private readonly adminService: AdminService) {}

  // Users
  @Get('users')
  public listUsers() {
    return this.adminService.listUsers();
  }

  @Post('users')
  public createUser(
    @Body() body: { email: string; fullName: string; password: string; roleId: string }
  ) {
    return this.adminService.createUser(body);
  }

  @Patch('users/:id')
  public updateUser(
    @Param('id') id: string,
    @Body() body: { fullName?: string; roleId?: string; isActive?: boolean; password?: string }
  ) {
    return this.adminService.updateUser(id, body);
  }

  @Delete('users/:id')
  public deleteUser(@Param('id') id: string) {
    return this.adminService.deleteUser(id);
  }

  // Roles
  @Get('roles')
  public listRoles() {
    return this.adminService.listRoles();
  }

  @Patch('roles/:id')
  public updateRole(
    @Param('id') id: string,
    @Body()
    body: {
      allowedCategoryKeys?: string[];
      allowedResourceKeys?: string[];
      canAccessClientOnboarding?: boolean;
      canAccessCaregiverOnboarding?: boolean;
      isAdminRole?: boolean;
    }
  ) {
    return this.adminService.updateRole(id, body);
  }

  // Categories
  @Get('categories')
  public listCategories() {
    return this.adminService.listCategories();
  }

  @Post('categories')
  public createCategory(@Body() body: { key: string; name: string; description?: string; iconName?: string; sortOrder?: number; isDefaultExpanded?: boolean; isEnabled?: boolean }) {
    return this.adminService.createCategory(body);
  }

  @Patch('categories/:id')
  public updateCategory(@Param('id') id: string, @Body() body: Record<string, unknown>) {
    return this.adminService.updateCategory(id, body);
  }

  @Delete('categories/:id')
  public deleteCategory(@Param('id') id: string) {
    return this.adminService.deleteCategory(id);
  }

  // Applications
  @Get('applications')
  public listApplications() {
    return this.adminService.listApplications();
  }

  @Post('applications')
  public createApplication(@Body() body: { key?: string; name: string; categoryKey: string; url?: string; isPendingUrl?: boolean; pendingNote?: string; description?: string; iconName?: string; logoUrl?: string; sortOrder?: number; isEnabled?: boolean; isExternal?: boolean }) {
    return this.adminService.createApplication(body);
  }

  @Patch('applications/:id')
  public updateApplication(@Param('id') id: string, @Body() body: Record<string, unknown>) {
    return this.adminService.updateApplication(id, body);
  }

  @Delete('applications/:id')
  public deleteApplication(@Param('id') id: string) {
    return this.adminService.deleteApplication(id);
  }

  // Culture
  @Put('culture')
  public updateCulture(
    @Req() req: { user: IRequestUser },
    @Body()
    body: {
      missionTitle?: string;
      missionText: string;
      visionTitle?: string;
      visionText: string;
      coreValuesTitle?: string;
      coreValuesJson: unknown;
      isPlaceholder?: boolean;
    }
  ) {
    return this.adminService.updateCulture(body, req.user.fullName);
  }

  // Announcements
  @Post('announcements')
  public createAnnouncement(@Body() body: { title: string; shortDescription: string; fullBody?: string; publishedDate: string; authorName: string; thumbnailUrl?: string; linkUrl?: string; isPinned?: boolean }) {
    return this.adminService.createAnnouncement(body);
  }

  @Patch('announcements/:id')
  public updateAnnouncement(@Param('id') id: string, @Body() body: Record<string, unknown>) {
    return this.adminService.updateAnnouncement(id, body);
  }

  @Delete('announcements/:id')
  public deleteAnnouncement(@Param('id') id: string) {
    return this.adminService.deleteAnnouncement(id);
  }

  // Employee Resources
  @Patch('resources/:id')
  public updateResource(@Param('id') id: string, @Body() body: Record<string, unknown>) {
    return this.adminService.updateResource(id, body);
  }

  // Documents
  @Get('documents')
  public listAllDocuments() {
    return this.adminService.listAllDocuments();
  }

  @Post('documents')
  public createDocument(@Body() body: { center: string; category: string; title: string; requiredStatus?: string; version?: string; owner?: string; approvalDate?: string; sortOrder?: number; fileUrl?: string; onlineFormUrl?: string; secureSendUrl?: string; eSignUrl?: string; notes?: string }) {
    return this.adminService.createDocument(body);
  }

  @Patch('documents/:id')
  public updateDocument(@Param('id') id: string, @Body() body: Record<string, unknown>) {
    return this.adminService.updateDocument(id, body);
  }

  @Delete('documents/:id')
  public deleteDocument(@Param('id') id: string) {
    return this.adminService.deleteDocument(id);
  }
}
