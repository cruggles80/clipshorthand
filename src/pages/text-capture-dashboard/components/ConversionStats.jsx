import React from 'react';
import Icon from '../../../components/AppIcon';

const ConversionStats = ({ stats }) => {
  const statItems = [
  {
    label: 'Total Conversions',
    value: stats?.totalConversions,
    icon: 'Zap',
    color: 'var(--color-primary)',
    bgColor: 'bg-primary/10'
  },
  {
    label: 'Characters Saved',
    value: stats?.charactersSaved?.toLocaleString(),
    icon: 'TrendingDown',
    color: 'var(--color-success)',
    bgColor: 'bg-success/10'
  },
  {
    label: 'Active Rules',
    value: stats?.activeRules,
    icon: 'BookOpen',
    color: 'var(--color-accent)',
    bgColor: 'bg-accent/10'
  },
  {
    label: 'Avg. Reduction',
    value: `${stats?.avgReduction}%`,
    icon: 'BarChart',
    color: 'var(--color-warning)',
    bgColor: 'bg-warning/10'
  }];


  return;























};

export default ConversionStats;