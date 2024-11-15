import React from 'react'
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';
import { Button } from '@/components/ui/button';
import { TPCR } from '@/services/api/pcr-api';
import { useScopedI18n } from '@/lib/i18n/client';

export interface IGeneratePdfProps {
    data: TPCR
}

export default function GeneratePdf(props: IGeneratePdfProps) {
    const scopedT = useScopedI18n("dashboard.partnership")
    const doc_type = props.data.application.type;
    const printDocument = () => {
        const input = document.getElementById('application-detail');
        if (input) {
            html2canvas(input, {
                scale: 1, // Lower scale to reduce image size
                useCORS: true, // Use this to avoid cross-origin issues if loading images
            }).then((canvas) => {
                const imgData = canvas.toDataURL('image/jpeg', 0.75); // Use JPEG for smaller file size, set quality to 75%

                const pdf = new jsPDF('p', 'pt', 'a4'); // A4 size
                const imgWidth = doc_type === "همکاری" ? 600.28 : 590.28; // A4 width in points
                const pageHeight = doc_type === "همکاری" ? 895.89 : 841.89; // A4 height in points
                const imgHeight = ((canvas.height * imgWidth) / canvas.width) - 120; // Maintain aspect ratio of image
                let heightLeft = imgHeight;

                let position = 0;

                // Add image to the first page
                pdf.addImage(imgData, 'JPEG', 0, position, imgWidth, imgHeight, undefined, 'FAST'); // 'FAST' compression mode
                heightLeft -= pageHeight;

                // Add pages if necessary
                while (heightLeft > 0) {
                    position = heightLeft - imgHeight;
                    pdf.addPage();
                    pdf.addImage(imgData, 'JPEG', 0, position, imgWidth, imgHeight, undefined, 'FAST');
                    heightLeft -= pageHeight;
                }

                // Save the PDF
                pdf.save(`${props.data.application.firstName}_${props.data.application.lastName}_${props.data.application.type}.pdf`);
            });
        }
    };
    return (
        <div>
            <Button variant={"default"} className='bg-slate-900 text-white' onClick={printDocument}>{scopedT("header.ExportPDF")}</Button>
        </div>
    )
}
