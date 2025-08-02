import React, { useEffect, useState } from 'react';
import ReactECharts from 'echarts-for-react';

function LineChart() {
  const [option, setOption] = useState(null);

  useEffect(() => {
    fetch('http://localhost:5000/api/chart-data')
      .then(res => res.json())
      .then(data => {
        setOption({
          title: { text: '折线图 - 后端数据' },
          tooltip: {},
          xAxis: { data: data.xAxis },
          yAxis: {},
          series: [{ name: '数量', type: 'line', data: data.series }]
        });
      });
  }, []);

  return (
    <div style={{ padding: '20px' }}>
      <h2>折线图页面</h2>
      {option && <ReactECharts option={option} />}
    </div>
  );
}

export default LineChart;
