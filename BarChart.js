import React, { useEffect, useState } from 'react';
import ReactECharts from 'echarts-for-react';

function BarChart() {//柱状图
  const [option, setOption] = useState(null);

  useEffect(() => {//页面加载后，执行以下的内容
    fetch('http://localhost:5000/api/chart-data')
      .then(res => res.json()) //响应的数据提取出来后，变成可直接使用的JAVASCRIPT对象
      .then(data => {
        setOption({
          title: { text: '柱状图 - 后端数据' },
          tooltip: {},//鼠标悬停时，会显示数据点的详细信息
          xAxis: { data: data.xAxis },//后端返回的横坐标标数组
          yAxis: {},
          series: [{ name: '数量', type: 'bar', data: data.series }]
        });
      });
  }, []);

  return (
    <div style={{ padding: '20px' }}>
      <h2>柱状图页面</h2>
      {option && <ReactECharts option={option} />}
    </div>
  );
}

export default BarChart;
