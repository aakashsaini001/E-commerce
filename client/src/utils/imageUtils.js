export const getFallbackImage = (name, width = 400, height = 533) => {
  const initial = typeof name === 'string' && name.trim().length > 0 
    ? name.trim().charAt(0).toUpperCase() 
    : 'P';
    
  // Use a data URI SVG so it never fails (no network request)
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">
    <rect width="100%" height="100%" fill="#f1f5f9"/>
    <text x="50%" y="50%" font-family="system-ui, -apple-system, sans-serif" font-size="${Math.max(24, Math.floor(width/4))}" font-weight="900" fill="#94a3b8" text-anchor="middle" dominant-baseline="central">${initial}</text>
  </svg>`;
  
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
};
