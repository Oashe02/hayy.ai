// next.config.js

import createNextIntlPlugin from "next-intl/plugin";
const withNextIntl = createNextIntlPlugin();
const nextConfig = {
	trailingSlash: true,
	experimental: {
		staleTimes: {
			dynamic: 10,
		},
	},
	images: {
		loader: "default", // Use Next.js default image loader
		unoptimized: true, // Disable built-in image optimization
		remotePatterns: [
			{
				protocol: "https",
				hostname: "mypubblicbucket.s3.ap-south-1.amazonaws.com",
			},
			{
				protocol: "https",
				hostname: "d33609liqwio9r.cloudfront.net",
			},
			{
				protocol: "https",
				hostname: "images.unsplash.com",
			},
		],
	},
};

export default withNextIntl(nextConfig);
