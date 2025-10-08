import { useTranslation } from 'react-i18next';
import { useState, useEffect } from 'react';
import contentData from '../assets/image-text-data/content.json';

const loadImagesFromOnlyImagesFolder = async (): Promise<Array<{id: number, src: string, alt: string}>> => {
  try {
    const imageModules = import.meta.glob('../assets/only-images/*.{png,jpg,jpeg,gif,webp}', { eager: true });
    
    const loadedImages: Array<{id: number, src: string, alt: string}> = [];
    let imageId = 1;
    
    for (const [, module] of Object.entries(imageModules)) {
      const imageSrc = (module as any).default;
      
      loadedImages.push({
        id: imageId++,
        src: imageSrc,
        alt: `Image ${imageId - 1}`
      });
    }
    
    return loadedImages;
  } catch (error) {
    console.error('Error loading images from folder:', error);
    return [];
  }
};

function ImageAndText() {
  const { t } = useTranslation();
  const [images, setImages] = useState<Array<{id: number, src: string, alt: string}>>([]);
  const [isLoadingImages, setIsLoadingImages] = useState(true);
  const [isExportingToPDF, setIsExportingToPDF] = useState(false);

  useEffect(() => {
    const loadImages = async () => {
      try {
        const loadedImages = await loadImagesFromOnlyImagesFolder();
        setImages(loadedImages);
      } catch (error) {
        console.error('Error loading images:', error);
        setImages([]);
      } finally {
        setIsLoadingImages(false);
      }
    };

    loadImages();
  }, []);

  const groupImagesIntoA4Pages = (imageList: typeof images) => {
    const pagesWithTwoImages = [];
    const imagesPerPage = 2;
    
    for (let i = 0; i < imageList.length; i += imagesPerPage) {
      const twoImagesForPage = [
        imageList[i] || null,
        imageList[i + 1] || null
      ];
      pagesWithTwoImages.push({ 
        images: twoImagesForPage, 
        pageNumber: Math.floor(i / imagesPerPage) + 1 
      });
    }
    return pagesWithTwoImages;
  };

  const a4PagesWithImages = groupImagesIntoA4Pages(images);

  const getTextForImage = (imageIndex: number) => {
    const textData = contentData[imageIndex];
    return textData || { title: 'Title', text: 'Add your text content here.' };
  };

  const exportA4PagesToPDF = async () => {
    if (a4PagesWithImages.length === 0) return;
    
    setIsExportingToPDF(true);
    try {
      const printWindow = window.open('', '_blank');
      if (!printWindow) return;

      const htmlContentForPDF = `
        <!DOCTYPE html>
        <html>
        <head>
          <title>Image and Text - A4 Pages</title>
          <style>
            @page {
              size: A4;
              margin: 0;
            }
            body {
              margin: 0;
              padding: 0;
              background: white;
              font-family: Arial, sans-serif;
            }
            .a4-page {
              width: 210mm;
              height: 297mm;
              margin: 0;
              padding: 0;
              page-break-after: always;
              page-break-inside: avoid;
              position: relative;
            }
            .a4-page:last-child {
              page-break-after: auto;
            }
            .a4-half {
              height: 50%;
              overflow: hidden;
              display: flex;
              align-items: center;
              justify-content: space-between;
              gap: 1rem;
              padding: 1rem;
            }
            .image-container {
              width: 45%;
              height: 90%;
              border: 2px solid #d1d5db;
              border-radius: 0.5rem;
              overflow: hidden;
              box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
            }
            .image-container img {
              width: 100%;
              height: 100%;
              object-fit: cover;
            }
            .text-container {
              width: 50%;
              height: 90%;
              padding: 1rem;
              display: flex;
              flex-direction: column;
              justify-content: center;
              text-align: right;
              direction: rtl;
            }
            .text-title {
              font-size: 1.5rem;
              font-weight: bold;
              margin-bottom: 1rem;
              color: #1f2937;
            }
            .text-content {
              font-size: 1rem;
              line-height: 1.6;
              color: #4b5563;
            }
            .dashed-line {
              position: absolute;
              top: 50%;
              left: 0;
              right: 0;
              height: 2px;
              border-top: 2px dashed #666;
              transform: translateY(-50%);
            }
            .no-image {
              width: 100%;
              height: 100%;
              display: flex;
              align-items: center;
              justify-content: center;
              background: #f9fafb;
              color: #9ca3af;
            }
          </style>
        </head>
        <body>
          ${a4PagesWithImages.map((page, pageIndex) => `
            <div class="a4-page">
              <div class="a4-half">
                ${page.images[0] ? `
                  <div class="image-container">
                    <img src="${page.images[0].src}" alt="${page.images[0].alt}" />
                  </div>
                  <div class="text-container">
                    <div class="text-title">${getTextForImage(pageIndex * 2).title}</div>
                    <div class="text-content">${getTextForImage(pageIndex * 2).text}</div>
                  </div>
                ` : `
                  <div class="no-image">No content</div>
                `}
              </div>
              <div class="dashed-line"></div>
              <div class="a4-half">
                ${page.images[1] ? `
                  <div class="image-container">
                    <img src="${page.images[1].src}" alt="${page.images[1].alt}" />
                  </div>
                  <div class="text-container">
                    <div class="text-title">${getTextForImage(pageIndex * 2 + 1).title}</div>
                    <div class="text-content">${getTextForImage(pageIndex * 2 + 1).text}</div>
                  </div>
                ` : `
                  <div class="no-image">No content</div>
                `}
              </div>
            </div>
          `).join('')}
        </body>
        </html>
      `;

      printWindow.document.write(htmlContentForPDF);
      printWindow.document.close();
      
      printWindow.onload = () => {
        setTimeout(() => {
          printWindow.print();
          printWindow.close();
        }, 1000);
      };
    } catch (error) {
      console.error('Error exporting to PDF:', error);
    } finally {
      setIsExportingToPDF(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 py-4">
      <div className="max-w-4xl mx-auto px-4">
        <div className="text-center mb-8 print:hidden">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Image and Text Layout
          </h1>
          <p className="text-lg text-gray-600">
            A4 print-ready layout with images and text content
          </p>
        </div>

        {isLoadingImages ? (
          <div className="text-center py-12">
            <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-600"></div>
            <p className="mt-4 text-gray-600">Loading...</p>
          </div>
        ) : images.length > 0 ? (
          <div className="space-y-4">
            {a4PagesWithImages.map((page, pageIndex) => (
              <div
                key={page.pageNumber}
                className="a4-page bg-white shadow-2xl print:shadow-none mx-auto relative"
              >
                <div className="a4-half flex items-center justify-between gap-4 p-4 relative">
                  {page.images[0] ? (
                    <>
                      <div className="w-2/5 h-4/5 border-2 border-gray-300 rounded-lg overflow-hidden shadow-lg">
                        <img
                          src={page.images[0].src}
                          alt={page.images[0].alt}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="w-1/2 h-4/5 flex flex-col justify-center p-4 text-right" dir="rtl">
                        <h2 className="text-2xl font-bold text-gray-900 mb-4">
                          {getTextForImage(pageIndex * 2).title}
                        </h2>
                        <p className="text-gray-700 leading-relaxed">
                          {getTextForImage(pageIndex * 2).text}
                        </p>
                      </div>
                    </>
                  ) : (
                    <div className="w-full h-4/5 flex items-center justify-center bg-gray-50 border-2 border-gray-300 rounded-lg">
                      <span className="text-gray-400">No content</span>
                    </div>
                  )}
                </div>

                <div className="dashed-line absolute top-1/2 left-0 right-0 h-0.5 border-t-2 border-dashed border-gray-600 transform -translate-y-1/2"></div>

                <div className="a4-half flex items-center justify-between gap-4 p-4 relative">
                  {page.images[1] ? (
                    <>
                      <div className="w-2/5 h-4/5 border-2 border-gray-300 rounded-lg overflow-hidden shadow-lg">
                        <img
                          src={page.images[1].src}
                          alt={page.images[1].alt}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="w-1/2 h-4/5 flex flex-col justify-center p-4 text-right" dir="rtl">
                        <h2 className="text-2xl font-bold text-gray-900 mb-4">
                          {getTextForImage(pageIndex * 2 + 1).title}
                        </h2>
                        <p className="text-gray-700 leading-relaxed">
                          {getTextForImage(pageIndex * 2 + 1).text}
                        </p>
                      </div>
                    </>
                  ) : (
                    <div className="w-full h-4/5 flex items-center justify-center bg-gray-50 border-2 border-gray-300 rounded-lg">
                      <span className="text-gray-400">No content</span>
                    </div>
                  )}
                </div>

                <div className="print:hidden absolute bottom-2 right-2 text-xs text-gray-400">
                  Page {page.pageNumber}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <div className="bg-white rounded-lg shadow-md p-8 max-w-2xl mx-auto">
              <div className="text-gray-400 mb-4">
                <svg className="mx-auto h-16 w-16" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                No Images Available
              </h3>
              <p className="text-gray-600">
                Add images to src/assets/only-images/ folder to see them here.
              </p>
            </div>
          </div>
        )}

        {images.length > 0 && (
          <button
            onClick={exportA4PagesToPDF}
            disabled={isExportingToPDF}
            className="pdf-export-btn bg-indigo-600 hover:bg-indigo-700 disabled:bg-indigo-400 text-white p-4 rounded-full shadow-lg hover:shadow-xl print:hidden"
            title="Export to PDF"
          >
            {isExportingToPDF ? (
              <div className="w-6 h-6 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
            ) : (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
            )}
          </button>
        )}
      </div>
    </div>
  );
}

export default ImageAndText;
