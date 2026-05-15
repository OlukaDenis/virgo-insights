import React from 'react';
import { useDashboardStore } from '../store/useDashboardStore';
import { DashboardLayout } from '../components/templates/DashboardLayout';
import { DashboardGrid } from '../components/organisms/DashboardGrid';
import { CustomizationPanel } from '../components/organisms/CustomizationPanel';

const DashboardPage: React.FC = () => {
  const { config, updateLayout, isCustomizing } = useDashboardStore();

  return (
    <DashboardLayout 
      rightPanel={config && isCustomizing ? <CustomizationPanel /> : null}
    >
      <DashboardGrid
        config={config || { dashboardId: '', name: '', layout: [], widgets: [] }}
        onLayoutChange={updateLayout}
      />
    </DashboardLayout>
  );
};

export default DashboardPage;
