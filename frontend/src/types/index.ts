export type WidgetType = 'bar' | 'line' | 'pie' | 'heatmap' | 'stat';

export interface WidgetConfig {
  xKey: string;
  yKeys: string[];
  colors?: string[];
}

export interface DataSource {
  id: string;
  name: string;
  type: 'api' | 'file';
  data: any[];
  uploadedAt: string;
  url?: string;
}

export interface Widget {
  id: string;
  type: WidgetType;
  title: string;
  config: WidgetConfig;
  sourceId?: string;
}

export interface LayoutItem {
  id: string;
  x: number;
  y: number;
  w: number;
  h: number;
}

export interface DashboardConfig {
  dashboardId: string;
  name: string;
  layout: LayoutItem[];
  widgets: Widget[];
}
