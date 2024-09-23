"use client";
import React, { useRef } from 'react'
import * as Highcharts from 'highcharts';
import HighchartsReact from 'highcharts-react-official';
import { useScopedI18n } from '@/lib/i18n/client';

export default function LineChart() {
    const chartLinRef = useRef<HighchartsReact.RefObject>(null);
    const scopedT = useScopedI18n("dashboard")
    const LineChartOptions: Highcharts.Options = {
        chart: {
            type: "line"
        },
        title: {
            text: scopedT("home.charts.applicationViews.title")
        },
        xAxis: {
            categories: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
        },
        yAxis: {
            title: {
                text: scopedT("home.charts.applicationViews.yAxis.text")
            }
        },
        plotOptions: {
            line: {
                dataLabels: {
                    enabled: true
                },
                enableMouseTracking: false
            }
        },
        series: [
            {
                name: 'Users',
                data: [16.0, 18.2, 23.1, 27.9, 32.2, 36.4, 39.8, 38.4, 35.5, 29.2,
                    22.0, 17.8]
            } as Highcharts.SeriesOptionsType
        ]

    }


    return (
        <>
            <HighchartsReact
                highcharts={Highcharts}
                options={LineChartOptions}
                ref={chartLinRef}
            />
        </>
    )
}
