/** @type {import('next').NextConfig} */
const nextConfig = {
	output: 'standalone',
	reactStrictMode: false,
	eslint: {
		ignoreDuringBuilds: true,
	},
	images: { 
		unoptimized: true 
	},
	experimental: {
		serverActions: true,
	},
};

module.exports = nextConfig;