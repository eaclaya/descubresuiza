/**
 * CDN Configuration for DigitalOcean Spaces
 *
 * All static assets (images, logos, etc.) are served from DigitalOcean Spaces CDN
 * for improved performance and reliability.
 */

export const CDN_BASE_URL = 'https://descubresuiza.lon1.cdn.digitaloceanspaces.com/assets';

/**
 * Helper function to get CDN URL for an asset
 * @param path - Path to the asset (e.g., '0db22e42-9034-4237-a8ea-53a451aa9785.png')
 * @returns Full CDN URL
 */
export const getCDNUrl = (path: string): string => {
  // Remove leading slash if present
  const cleanPath = path.startsWith('/') ? path.slice(1) : path;

  return `${CDN_BASE_URL}/${cleanPath}`;
};

/**
 * Common asset paths for easy reference
 */
export const CDN_ASSETS = {
  logo: getCDNUrl('071af0a1-0e47-49c0-93a1-7e8f09842d70.png'),
  favicon: getCDNUrl('0db22e42-9034-4237-a8ea-53a451aa9785.png'),
  ogImage: getCDNUrl('0db22e42-9034-4237-a8ea-53a451aa9785.png')
} as const;
