import Box from '@mui/material/Box';
import Tab from '@mui/material/Tab';
import MuiTabs, { type TabsProps as MuiTabsProps } from '@mui/material/Tabs';
import { type ReactNode, useId, useState } from 'react';

export interface TabItem {
  value: string;
  label: string;
  content: ReactNode;
  disabled?: boolean;
}

export interface TabsProps {
  items: TabItem[];
  defaultValue?: string;
  color?: 'primary' | 'secondary';
  variant?: MuiTabsProps['variant'];
  'aria-label': string;
}

export function Tabs({
  items,
  defaultValue = items[0]?.value,
  color = 'primary',
  variant = 'standard',
  'aria-label': ariaLabel,
}: TabsProps) {
  const [value, setValue] = useState(defaultValue);
  const id = useId();

  return (
    <Box>
      <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
        <MuiTabs
          aria-label={ariaLabel}
          value={value}
          onChange={(_, next: string) => setValue(next)}
          indicatorColor={color}
          textColor={color}
          variant={variant}
          scrollButtons="auto"
        >
          {items.map((item) => (
            <Tab
              key={item.value}
              id={`${id}-tab-${item.value}`}
              aria-controls={`${id}-panel-${item.value}`}
              value={item.value}
              label={item.label}
              disabled={item.disabled}
            />
          ))}
        </MuiTabs>
      </Box>
      {items.map((item) => (
        <Box
          key={item.value}
          role="tabpanel"
          id={`${id}-panel-${item.value}`}
          aria-labelledby={`${id}-tab-${item.value}`}
          hidden={item.value !== value}
          sx={{ py: 2 }}
        >
          {item.value === value ? item.content : null}
        </Box>
      ))}
    </Box>
  );
}
