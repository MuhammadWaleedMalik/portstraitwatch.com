const fs = require('fs');
const path = require('path');

const pages = [
  { path: 'about-us', title: 'About Us' },
  { path: 'featured', title: 'Featured' },
  { path: 'sign-up-for-alerts', title: 'Sign up for Alerts' },
  { path: 'access-data', title: 'Access Data' },
  { path: 'imf', title: 'IMF' },
  { path: 'port-monitor', title: 'Port Monitor' },
  { path: 'economy-monitor', title: 'Economy Monitor' },
  { path: 'trade-nowcast', title: 'Trade Nowcast' },
  { path: 'recent-disruptions', title: 'Recent Disruptions' },
  { path: 'spillover-simulator', title: 'Spillover Simulator' },
  { path: 'climate-scenarios', title: 'Climate Scenarios' },
  { path: 'explore-feeds', title: 'Explore Feeds' },
  { path: 'manage-privacy', title: 'Manage Privacy' },
];

const basePath = path.join(__dirname, 'src', 'app');

pages.forEach(page => {
  const dirPath = path.join(basePath, page.path);
  if (!fs.existsSync(dirPath)) {
    fs.mkdirSync(dirPath, { recursive: true });
  }
  
  const content = `export default function Page() {
  return (
    <div className="flex-grow flex items-center justify-center p-8 bg-gray-50">
      <div className="text-center max-w-lg mx-auto bg-white p-10 rounded-xl shadow-sm border border-gray-100">
        <h1 className="text-3xl font-bold text-[#0b1d35] mb-4">${page.title}</h1>
        <p className="text-gray-500">This section of Portstraitwatch is currently being built. Check back soon for updates.</p>
      </div>
    </div>
  );
}
`;

  fs.writeFileSync(path.join(dirPath, 'page.tsx'), content);
});
console.log("All pages created successfully.");
