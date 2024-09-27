import React from 'react'
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';
import { Button } from '@/components/ui/button';
import { TPCR } from '@/services/api/pcr-api';

export interface IGeneratePdfProps {
    data: TPCR
}

export default function GeneratePdf(props: IGeneratePdfProps) {
    const printDocument = () => {
        const input = document.getElementById('application-detail');
        if (input) {
            html2canvas(input, { scale: 1 })
                .then((canvas) => {
                    const imgData = canvas.toDataURL('image/png');

                    const pdf = new jsPDF("portrait", "px", "a4");
                    const imgWidth = 2480; // Width of the image
                    const pageHeight = pdf.internal.pageSize.height; // Height of the page
                    const imgHeight = (canvas.height * imgWidth) / canvas.width; // Calculate the image height
                    let heightLeft = imgHeight;

                    let position = 0;

                    pdf.addImage(imgData, 'PNG', 10, position, imgWidth, imgHeight);
                    heightLeft -= pageHeight;

                    while (heightLeft >= 0) {
                        position = heightLeft - imgHeight;
                        pdf.addPage();
                        pdf.addImage(imgData, 'PNG', 10, position, imgWidth, imgHeight);
                        heightLeft -= pageHeight;
                    }

                    pdf.save(`${props.data.application.firstName}_${props.data.application.lastName}_${props.data.application.type}.pdf`);
                });
        }

    };


    return (
        <div>
            <Button onClick={printDocument}>Export PDF</Button>
        </div>
    )
}
