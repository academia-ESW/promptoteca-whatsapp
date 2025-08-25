
import React, { useRef, useState } from 'react';
import { Infographic } from './components/Infographic';
import { DownloadIcon, JpgIcon, PdfIcon, ShareIcon } from './components/icons';

// Declare third-party libraries loaded via CDN for TypeScript
declare const html2canvas: any;
declare const jspdf: any;

const App: React.FC = () => {
  const infographicRef = useRef<HTMLDivElement>(null);
  const [isDownloading, setIsDownloading] = useState<boolean>(false);
  const [shareFeedback, setShareFeedback] = useState<string>('');

  const handleDownload = async (format: 'jpg' | 'pdf') => {
    if (!infographicRef.current) return;

    setIsDownloading(true);
    try {
      const canvas = await html2canvas(infographicRef.current, {
        scale: 2, // Higher scale for better resolution
        useCORS: true,
        backgroundColor: '#ffffff',
      });
      
      const imgData = canvas.toDataURL('image/jpeg', 1.0);

      if (format === 'jpg') {
        const link = document.createElement('a');
        link.href = imgData;
        link.download = 'infografia-whatsapp-prompts.jpg';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
      } else if (format === 'pdf') {
        const { jsPDF } = jspdf;
        const pdf = new jsPDF('p', 'mm', 'a4');
        const pdfWidth = pdf.internal.pageSize.getWidth();
        const pdfHeight = pdf.internal.pageSize.getHeight();
        const canvasWidth = canvas.width;
        const canvasHeight = canvas.height;
        const ratio = canvasWidth / canvasHeight;
        
        const imgWidth = pdfWidth;
        const imgHeight = imgWidth / ratio;
        
        let position = 0;
        let heightLeft = imgHeight;

        if (heightLeft < pdfHeight) {
            pdf.addImage(imgData, 'JPEG', 0, 0, imgWidth, imgHeight);
        } else {
             // Basic multi-page support for very long infographics
             while(heightLeft > 0) {
                pdf.addImage(imgData, 'JPEG', 0, position, imgWidth, imgHeight);
                heightLeft -= pdfHeight;
                position -= pdfHeight;
                if (heightLeft > 0) {
                    pdf.addPage();
                }
            }
        }
        
        pdf.save('infografia-whatsapp-prompts.pdf');
      }
    } catch (error) {
      console.error('Error generating file:', error);
      alert('Hubo un error al generar el archivo. Por favor, inténtelo de nuevo.');
    } finally {
      setIsDownloading(false);
    }
  };

  const handleShare = async () => {
    const shareData = {
      title: 'Infografía: Tu Promptoteca de WhatsApp',
      text: 'Un recurso visual para agentes, por Evaluando Software.',
      url: window.location.href,
    };
    try {
      if (navigator.share) {
        await navigator.share(shareData);
      } else {
        // Fallback for browsers that do not support Web Share API
        await navigator.clipboard.writeText(window.location.href);
        setShareFeedback('¡Enlace copiado!');
        setTimeout(() => setShareFeedback(''), 2000);
      }
    } catch (error) {
      console.error('Error sharing:', error);
      // Fallback for when sharing fails
      await navigator.clipboard.writeText(window.location.href);
      setShareFeedback('¡Enlace copiado!');
      setTimeout(() => setShareFeedback(''), 2000);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 font-sans p-4 sm:p-8 flex flex-col items-center">
      <header className="w-full max-w-5xl mx-auto mb-6 text-center">
        <h1 className="text-3xl sm:text-4xl font-bold text-gray-800">Infografía: Tu Promptoteca de WhatsApp</h1>
        <p className="text-gray-600 mt-2">Un recurso visual para agentes. Descárgalo para compartirlo con tu equipo.</p>
      </header>
      
      <div className="w-full max-w-5xl mx-auto bg-white p-4 rounded-lg shadow-lg sticky top-4 z-10 mb-8">
        <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
            <span className="font-semibold text-gray-700 flex items-center gap-2">
                <DownloadIcon />
                Opciones:
            </span>
            <button
                onClick={() => handleDownload('jpg')}
                disabled={isDownloading}
                className="w-full sm:w-auto flex items-center justify-center gap-2 bg-amber-500 hover:bg-amber-600 text-white font-bold py-2 px-4 rounded-lg transition-all duration-300 disabled:bg-gray-400 disabled:cursor-not-allowed"
            >
                <JpgIcon />
                {isDownloading ? 'Generando...' : 'Descargar JPG'}
            </button>
            <button
                onClick={() => handleDownload('pdf')}
                disabled={isDownloading}
                className="w-full sm:w-auto flex items-center justify-center gap-2 bg-red-500 hover:bg-red-600 text-white font-bold py-2 px-4 rounded-lg transition-all duration-300 disabled:bg-gray-400 disabled:cursor-not-allowed"
            >
                <PdfIcon />
                {isDownloading ? 'Generando...' : 'Descargar PDF'}
            </button>
             <button
                onClick={handleShare}
                disabled={isDownloading}
                className="w-full sm:w-auto flex items-center justify-center gap-2 bg-blue-500 hover:bg-blue-600 text-white font-bold py-2 px-4 rounded-lg transition-all duration-300 disabled:bg-gray-400"
            >
                <ShareIcon />
                {shareFeedback || 'Compartir'}
            </button>
        </div>
      </div>

      <main className="w-full flex justify-center">
        <Infographic ref={infographicRef} />
      </main>

       <footer className="w-full max-w-5xl mx-auto mt-8 text-center text-gray-500 text-sm">
        <p>
            Creada por Evaluando Software. 
            <a 
                href="https://calendly.com/daisemberg/reunion-exploratoria" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-blue-600 hover:underline ml-1"
            >
                Puedes agendar una reunión con nuestros consultores desde aquí
            </a>.
        </p>
      </footer>
    </div>
  );
};

export default App;
