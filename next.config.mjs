/** @type {import('next').NextConfig} */
const nextConfig = {
  // Xuất bản standalone để chạy trên Node.js runtime trong AI Studio.
  output: 'standalone',
  reactStrictMode: true,
  // Không công khai "X-Powered-By: Next.js".
  poweredByHeader: false,
  images: {
    // Site tĩnh không có Image Optimizer; ảnh bìa dùng thẻ <img> trỏ thẳng tới URL.
    unoptimized: true,
  },
};

export default nextConfig;
