import { Injectable } from '@nestjs/common';

@Injectable()
export class DashboardService {
  getMetrics() {
    return {
      totalPatients: 0,
      totalAppointments: 0,
      totalDoctors: 0,
      totalRevenue: 0,
    };
  }

  getPrescriptionMetrics() {
    return {
      tongDonThuoc: 20,
      donThuocHomNay: 5,
      donThuocChuaCapThuoc: 3,
    };
  }

  getDashboardOverview() {
    return {
      todayAppointments: 0,
      pendingPrescriptions: 3,
      totalPatients: 0,
      systemStatus: 'operational',
      lastUpdated: new Date().toISOString(),
    };
  }
}
