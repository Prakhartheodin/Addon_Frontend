// Use localhost when running locally, production URL otherwise
// Backend runs on 3003 (check your backend .env PORT), frontend on 3000
const isLocalhost = typeof window !== 'undefined' && (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1');
export const API_BASE_URL = isLocalhost ? 'http://localhost:3003/v1' : 'https://addon-api.theodin.in/v1';
export const RService_BASE_URL = 'https://addons.theodin.in/api/v1';

// Manual override: Uncomment the line below to force localhost
// export const API_BASE_URL = 'http://localhost:3000/v1';
