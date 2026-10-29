import { ReportItem } from '@app/report/report-item';

export interface Report {
  ID: number;
  employeeId: number;
  items: ReportItem[];
  date: string
}
