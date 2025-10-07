'use client';

interface PDFViewerProps {
    pdfUrl: string;
}

function PDFViewer({ pdfUrl }: PDFViewerProps) {
    const openPDF = () => {
        window.open(pdfUrl, '_blank');
    };

    return (
        <div className="flex flex-col items-center p-4 space-y-4">
            <button
                onClick={openPDF}
                className="px-6 py-3 bg-blue-500 text-white rounded-lg hover:bg-blue-600"
            >
                View PDF
            </button>
            <embed
                src={pdfUrl}
                type="application/pdf"
                width="100%"
                height="600px"
                className="border border-gray-300 rounded-lg"
            />
        </div>
    );
}

export default PDFViewer;
