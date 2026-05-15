export type WidgetType = 'bar' | 'line' | 'pie' | 'heatmap' | 'stat';

export interface WidgetConfig {
  xKey: string;
  yKeys: string[];
  colors?: string[];
}

export interface Widget {
  id: string;
  type: WidgetType;
  title: string;
  config: WidgetConfig;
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
  datasource: {
    type: 'api' | 'file';
    url?: string;
    fileName?: string;
  };
  layout: LayoutItem[];
  widgets: Widget[];
}
