import { ReactNode } from 'react';
import { Box } from '@mui/material';
import { ResponsiveContainer } from 'recharts';

interface IProps {
  children: ReactNode;
}

// ResponsiveContainer takes its size from the parent, so the parent needs a real height.
const ChartContainer = ({ children }: IProps) => (
  <Box sx={{ width: '100%', minWidth: 0, height: { xs: 260, md: 300 } }}>
    <ResponsiveContainer width="100%" height="100%">
      {children}
    </ResponsiveContainer>
  </Box>
);

export default ChartContainer;
