import { Controller, Get } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { DashboardService } from './dashboard.service';

@ApiTags('Dashboard')
@Controller('dashboard')
export class DashboardController {
  constructor(private readonly dashboardService: DashboardService) {}

  @Get('metrics')
  @ApiOperation({ summary: 'Get dashboard metrics' })
  @ApiResponse({ status: 200, description: 'Dashboard metrics retrieved' })
  getMetrics() {
    return {
      success: true,
      data: this.dashboardService.getMetrics(),
    };
  }

  @Get('prescription-count')
  @ApiOperation({ summary: 'Get prescription metrics' })
  @ApiResponse({ status: 200, description: 'Prescription count retrieved' })
  getPrescriptionCount() {
    return {
      success: true,
      data: this.dashboardService.getPrescriptionMetrics(),
    };
  }

  @Get('overview')
  @ApiOperation({ summary: 'Get dashboard overview' })
  @ApiResponse({ status: 200, description: 'Dashboard overview retrieved' })
  getDashboardOverview() {
    return {
      success: true,
      data: this.dashboardService.getDashboardOverview(),
    };
  }
}
