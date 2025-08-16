export interface PieChartDatum {
  id?: string | number;
  value: number;
  color?: string;
  label?: string;
  tooltipText?: string;
}
export interface PieChartData {
  data: PieChartDatum[];
  header?: string;
  body?: string;
  lables?: string[];
}
export interface PieChartSettings {
  width?: number; //in em;
  height?: number; //in em;
}
