/**
 * ChartLabor Whitelabel - API Client
 */

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'https://chartlabor.com/api/wl';
const API_KEY = process.env.API_KEY || '';

interface ApiOptions {
  method?: 'GET' | 'POST' | 'PUT' | 'DELETE';
  body?: any;
  token?: string;
}

export async function api(endpoint: string, options: ApiOptions = {}) {
  const { method = 'GET', body, token } = options;
  
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    'X-Partner-Key': API_KEY,
  };
  
  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }
  
  const res = await fetch(`${API_URL}${endpoint}`, {
    method,
    headers,
    body: body ? JSON.stringify(body) : undefined,
  });
  
  return res.json();
}

// Partner Auth
export const partnerAuth = {
  login: (email: string, password: string) => 
    api('/partner-auth.php/login', { method: 'POST', body: { email, password } }),
  
  logout: (token: string) => 
    api('/partner-auth.php/logout', { method: 'POST', token }),
  
  me: (token: string) => 
    api('/partner-auth.php/me', { token }),
};

// Partner Settings
export const partnerSettings = {
  get: (token: string) => 
    api('/partner-settings.php', { token }),
  
  updateBranding: (token: string, branding: any) => 
    api('/partner-settings.php/branding', { method: 'PUT', token, body: branding }),
  
  updateStripe: (token: string, keys: any) => 
    api('/partner-settings.php/stripe', { method: 'PUT', token, body: keys }),
  
  updateDomain: (token: string, domain: string) => 
    api('/partner-settings.php/domain', { method: 'PUT', token, body: { domain } }),
};

// Partner Users
export const partnerUsers = {
  list: (token: string, params?: { page?: number; search?: string }) => 
    api(`/partner-users.php?${new URLSearchParams(params as any)}`, { token }),
  
  get: (token: string, id: number) => 
    api(`/partner-users.php/${id}`, { token }),
  
  stats: (token: string) => 
    api('/partner-users.php/stats', { token }),
};

// User Auth (for end users of the whitelabel platform)
export const userAuth = {
  register: (email: string, password: string, firstName?: string, lastName?: string) =>
    api('/app/auth.php/register', { method: 'POST', body: { email, password, firstName, lastName } }),
  
  login: (email: string, password: string) =>
    api('/app/auth.php/login', { method: 'POST', body: { email, password } }),
  
  me: (token: string) =>
    api('/app/auth.php/me', { token }),
};

// User Trades
export const userTrades = {
  list: (token: string, params?: any) =>
    api(`/app/trades.php?${new URLSearchParams(params)}`, { token }),
  
  create: (token: string, trade: any) =>
    api('/app/trades.php', { method: 'POST', token, body: trade }),
  
  update: (token: string, id: number, trade: any) =>
    api(`/app/trades.php/${id}`, { method: 'PUT', token, body: trade }),
  
  delete: (token: string, id: number) =>
    api(`/app/trades.php/${id}`, { method: 'DELETE', token }),
};
