import React from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const Chart = ({ratings}) => {
    console.log(ratings);
    return (
        <div className='my-10 p-3 '>
            <div className="w-full h-[400px]">
      <h2 className="text-xl font-bold mb-3 text-blue-900">Ratings</h2>
      <ResponsiveContainer width="100%" height="100%">
        <BarChart
          data={ratings}
          layout='vertical'
          
        >
          <XAxis type="number" ></XAxis>
          <YAxis type="category" dataKey="name"></YAxis>
          <Tooltip />
          <Bar dataKey="count" fill="#FF8C00" barSize={40} radius={[0, 10, 10, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
        </div>
    );
};

export default Chart;