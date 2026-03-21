/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  // Setting basePath because your repository is named 'myportfolio'
  // and the GitHub pages URL will be pavanpsanu.github.io/myportfolio
  basePath: '/myportfolio',
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
