"use client";

import { useEffect } from "react";
import Script from "next/script";
import { useConsentStore, useHasConsent } from "@/store/consentStore";
import CookieConsent from "@/app/[locale]/(main)/cookie-consent";

export function ClientProviders() {
	const { initialize } = useConsentStore();

	// Initialize the store on component mount (client-side only)
	useEffect(() => {
		initialize();
	}, [initialize]);

	// Get individual consent states
	const hasAnalyticsConsent = useHasConsent("analytics");
	const hasMarketingConsent = useHasConsent("marketing");
	const hasAdvertisingConsent = useHasConsent("advertising");
	const hasFunctionalConsent = useHasConsent("functional");

	return (
		<>
			<CookieConsent />

			{hasAnalyticsConsent && (
				<>
					{/* Google Analytics */}
					<Script
						id="google-analytics"
						strategy="afterInteractive"
						src={`https://www.googletagmanager.com/gtag/js?id=${process.env.NEXT_PUBLIC_GA_ID}`}
					/>
					<Script
						id="google-analytics-config"
						strategy="afterInteractive"
						dangerouslySetInnerHTML={{
							__html: `
                window.dataLayer = window.dataLayer || [];
                function gtag(){dataLayer.push(arguments);}
                gtag('js', new Date());
                gtag('config', '${process.env.NEXT_PUBLIC_GA_ID}', {
                  page_title: document.title,
                  page_location: window.location.href,
                  anonymize_ip: true,
                  allow_google_signals: false,
                  allow_ad_personalization_signals: false
                });
              `,
						}}
					/>

					{/* Microsoft Clarity */}
					<Script
						id="microsoft-clarity"
						strategy="afterInteractive"
						dangerouslySetInnerHTML={{
							__html: `
                (function(c,l,a,r,i,t,y){
                    c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
                    t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
                    y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
                })(window, document, "clarity", "script", "${process.env.NEXT_PUBLIC_CLARITY_ID}");
              `,
						}}
					/>

					{/* Hotjar */}
					<Script
						id="hotjar"
						strategy="afterInteractive"
						dangerouslySetInnerHTML={{
							__html: `
                (function(h,o,t,j,a,r){
                    h.hj=h.hj||function(){(h.hj.q=h.hj.q||[]).push(arguments)};
                    h._hjSettings={hjid:${process.env.NEXT_PUBLIC_HOTJAR_ID},hjsv:6};
                    a=o.getElementsByTagName('head')[0];
                    r=o.createElement('script');r.async=1;
                    r.src=t+h._hjSettings.hjid+j+h._hjSettings.hjsv;
                    a.appendChild(r);
                })(window,document,'https://static.hotjar.com/c/hotjar-','.js?sv=');
              `,
						}}
					/>
				</>
			)}

			{/* Marketing/Advertising Scripts */}
			{hasMarketingConsent && (
				<>
					{/* Facebook Pixel */}
					<Script
						id="facebook-pixel"
						strategy="afterInteractive"
						dangerouslySetInnerHTML={{
							__html: `
                !function(f,b,e,v,n,t,s)
                {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
                n.callMethod.apply(n,arguments):n.queue.push(arguments)};
                if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
                n.queue=[];t=b.createElement(e);t.async=!0;
                t.src=v;s=b.getElementsByTagName(e)[0];
                s.parentNode.insertBefore(t,s)}(window, document,'script',
                'https://connect.facebook.net/en_US/fbevents.js');
                fbq('init', '${process.env.NEXT_PUBLIC_FB_PIXEL_ID}');
                fbq('track', 'PageView');
              `,
						}}
					/>

					{/* LinkedIn Insight Tag */}
					<Script
						id="linkedin-insight"
						strategy="afterInteractive"
						dangerouslySetInnerHTML={{
							__html: `
                _linkedin_partner_id = "${process.env.NEXT_PUBLIC_LINKEDIN_PARTNER_ID}";
                window._linkedin_data_partner_ids = window._linkedin_data_partner_ids || [];
                window._linkedin_data_partner_ids.push(_linkedin_partner_id);
                (function(l) {
                if (!l){window.lintrk = function(a,b){window.lintrk.q.push([a,b])};
                window.lintrk.q=[]}
                var s = document.getElementsByTagName("script")[0];
                var b = document.createElement("script");
                b.type = "text/javascript";b.async = true;
                b.src = "https://snap.licdn.com/li.lms-analytics/insight.min.js";
                s.parentNode.insertBefore(b, s);})(window.lintrk);
              `,
						}}
					/>
				</>
			)}

			{/* Advertising Scripts */}
			{hasAdvertisingConsent && (
				<>
					{/* Google Ads */}
					<Script
						id="google-ads"
						strategy="afterInteractive"
						src={`https://www.googletagmanager.com/gtag/js?id=${process.env.NEXT_PUBLIC_GOOGLE_ADS_ID}`}
					/>
					<Script
						id="google-ads-config"
						strategy="afterInteractive"
						dangerouslySetInnerHTML={{
							__html: `
                window.dataLayer = window.dataLayer || [];
                function gtag(){dataLayer.push(arguments);}
                gtag('js', new Date());
                gtag('config', '${process.env.NEXT_PUBLIC_GOOGLE_ADS_ID}');
              `,
						}}
					/>
				</>
			)}

			{/* Functional Scripts */}
			{hasFunctionalConsent && (
				<Script
					id="chatbase"
					strategy="afterInteractive"
					dangerouslySetInnerHTML={{
						__html: `
              (function(){if(!window.chatbase||window.chatbase("getState")!=="initialized"){window.chatbase=(...arguments)=>{if(!window.chatbase.q){window.chatbase.q=[]}window.chatbase.q.push(arguments)};window.chatbase=new Proxy(window.chatbase,{get(target,prop){if(prop==="q"){return target.q}return(...args)=>target(prop,...args)}})}const onLoad=function(){const script=document.createElement("script");script.src="https://www.chatbase.co/embed.min.js";script.id="m5IOvm6PHd4SKF71DW6V_";script.domain="www.chatbase.co";document.body.appendChild(script)};if(document.readyState==="complete"){onLoad()}else{window.addEventListener("load",onLoad)}})();
            `,
					}}
				/>
			)}

			{/* Necessary scripts that always load */}
			{/* These scripts are essential for the website to function */}
			<Script
				id="essential-scripts"
				strategy="afterInteractive"
				dangerouslySetInnerHTML={{
					__html: `
            // Essential functionality that doesn't track users
            // For example, error monitoring without personal data
            console.log('Essential scripts loaded');
          `,
				}}
			/>
		</>
	);
}
