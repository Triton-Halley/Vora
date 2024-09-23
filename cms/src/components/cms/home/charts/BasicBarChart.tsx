"use client";
import React, { useRef } from 'react'
import * as Highcharts from 'highcharts';
import HighchartsReact from 'highcharts-react-official';
import { useScopedI18n } from '@/lib/i18n/client';
export default function BasicBarChart() {
    const chartLinRef = useRef<HighchartsReact.RefObject>(null);
    const scopedT = useScopedI18n("dashboard")
    const basicBarChartOptions: Highcharts.Options = {
        chart: {
            type: "column"
        },
        title: {
            text: scopedT("home.charts.applicationViews.title")
        },
        // this will get from server 
        xAxis: {
            categories: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
        },
        yAxis: {
            min: 0,
            title: {
                text: scopedT("home.charts.applicationViews.yAxis.text")
            }
        },
        plotOptions: {
            column: {
                pointPadding: 0.2,
                borderWidth: 0
            }
        },
        series: [
            {
                name: 'Users',
                data: [406292, 260000, 107000, 68300, 27500, 14500]
            } as Highcharts.SeriesOptionsType

        ]

    }


    return (
        <HighchartsReact
            highcharts={Highcharts}
            options={basicBarChartOptions}
            ref={chartLinRef}
        />
    )
}
