import { Controller, Get } from '@nestjs/common';
import { ApiOperation, ApiResponse } from '@nestjs/swagger';

@Controller()
export class AppController {
  @Get()
  @ApiOperation({ summary: 'API Root - Get API Information' })
  @ApiResponse({
    status: 200,
    description: 'API information and available endpoints',
    schema: {
      properties: {
        message: { type: 'string' },
        version: { type: 'string' },
        status: { type: 'string' },
        endpoints: { type: 'object' },
        description: { type: 'string' },
      },
    },
  })
  getApiInfo() {
    return {
      message: 'Healthcare Clinic Management System API',
      version: '1.0.0',
      status: 'running',
      endpoints: {
        docs: '/api/v1/docs',
        dashboard: '/api/v1/dashboard/metrics',
        prescription_count: '/api/v1/dashboard/prescription-count',
        overview: '/api/v1/dashboard/overview',
      },
      description: 'Hệ thống quản lý phòng khám đa khoa',
    };
  }
}
