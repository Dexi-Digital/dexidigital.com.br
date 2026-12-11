import Script from 'next/script';

export default function GoogleAnalytics() {
    const measurementId = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID;

    if (!measurementId) return null;

    return (
        <>
            {/* A biblioteca do Google Tag carrega depois da página (handoff
                mobile, 4.8: 77 KiB de JS sem uso no carregamento). A fila
                abaixo já existe antes dela: eventos disparados antes do
                carregamento ficam em dataLayer e são enviados quando ela
                chega. */}
            <Script
                src={`https://www.googletagmanager.com/gtag/js?id=${measurementId}`}
                strategy="lazyOnload"
            />
            <Script id="google-analytics-init" strategy="afterInteractive">
                {`
                    window.dataLayer = window.dataLayer || [];
                    function gtag(){dataLayer.push(arguments);}
                    gtag('js', new Date());
                    gtag('config', '${measurementId}');
                `}
            </Script>
        </>
    );
}
