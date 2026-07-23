import axios, { AxiosError, InternalAxiosRequestConfig } from 'axios';
import { API_BASE_URL } from './apiConfig';
import { mockDB, generateMockToken, verifyMockToken } from '../mock/db';

// Custom adapter to intercept requests for our mock backend
const mockAdapter = async (config: InternalAxiosRequestConfig) => {
  const url = config.url || '';
  const method = (config.method || 'get').toLowerCase();
  
  // Helper to create response
  const respond = (status: number, data: any) => {
    return Promise.resolve({
      data,
      status,
      statusText: status === 200 ? 'OK' : 'Error',
      headers: {},
      config,
      request: {}
    });
  };

  const reject = (status: number, message: string, errors?: any) => {
    const error: any = new Error(message);
    error.response = {
      status,
      data: { message, errors }
    };
    return Promise.reject(error);
  };

  try {
    // delay to simulate network
    await new Promise(resolve => setTimeout(resolve, 500));

    // LOGIN
    if (url.includes('/login') && method === 'post') {
      const { email, password } = JSON.parse(config.data);
      const users = mockDB.users;
      const user = users.find((u: any) => u.email === email && u.password === password);
      
      if (user) {
        return respond(200, {
          token: generateMockToken(user.id),
          user: { id: user.id, name: user.name, email: user.email, role: user.role, phone: user.phone }
        });
      }
      return reject(401, 'Email atau password salah');
    }

    // USERS (Get Profile / List / Filter)
    if (url.match(/\/(users|user|me)(\?|$|\/)/) && !url.includes('/admin')) {
      if (method === 'get') {
        const users = mockDB.users;
        
        // If query param email exists
        if (config.params?.email) {
          const found = users.filter((u: any) => u.email.toLowerCase() === config.params.email.toLowerCase());
          return respond(200, { data: found });
        }

        // If it looks like /users/{id}
        const match = url.match(/\/users\/([^/?]+)/);
        if (match) {
          const user = users.find((u: any) => u.id === match[1]);
          if (user) return respond(200, { data: user });
          return reject(404, 'User not found');
        }

        // Check if token is present for /me or /user
        if (url.endsWith('/me') || url.endsWith('/user')) {
          const auth = config.headers?.Authorization as string;
          if (auth) {
            const token = auth.replace('Bearer ', '');
            const userId = verifyMockToken(token);
            if (userId) {
              const user = users.find((u: any) => u.id === userId);
              if (user) return respond(200, { data: user });
            }
          }
          return reject(401, 'Unauthorized');
        }
        
        return respond(200, { data: users });
      }
    }

    // ARTICLES
    if (url.includes('/articles')) {
      if (method === 'get') return respond(200, { data: mockDB.articles });
    }

    // SYMPTOMS
    if (url.includes('/symptoms')) {
      if (method === 'get') return respond(200, mockDB.symptoms); // AppContext expects raw array here based on old fetch
    }

    // RECOMMENDATIONS
    if (url.includes('/recommendations')) {
      if (method === 'get') return respond(200, { data: mockDB.recommendations });
    }

    // INTERVENTION PACKAGES
    if (url.includes('/intervention-packages') && method === 'post') {
      const payload = JSON.parse(config.data);
      const requestedCategories = payload?.results?.map((r: any) => r.category) || [];
      
      const packages = requestedCategories.map((cat: string, i: number) => {
        const recs = mockDB.recommendations.filter((r: any) => r.category === cat);
        if (recs.length === 0) return null;
        
        return {
          id: `pkg-${i}`,
          package_name: `Paket Pemulihan ${cat}`,
          category_tag: cat,
          risk_level: 'Sedang',
          system_message: `Rekomendasi khusus untuk keluhan ${cat}`,
          articles: recs.filter((r: any) => r.type === 'Article'),
          videos: recs.filter((r: any) => r.type === 'Video')
        };
      }).filter(Boolean);

      return respond(200, { packages });
    }

    // ADMIN STATS
    if (url.includes('/admin/stats')) {
      const totalUsers = mockDB.users.filter((u: any) => u.role !== 'admin').length;
      const totalDiagnoses = mockDB.diagnosisResults.length;
      const totalArticles = mockDB.articles.length;
      const totalSymptoms = mockDB.symptoms.length;
      
      const recentDiagnoses = mockDB.diagnosisResults.slice(-5).map((d: any) => {
        return {
          id: d.id,
          created_at: d.date,
          user_id: d.userId,
          diagnosis: d.dominantCategory,
          overallRisk: d.overallRisk,
          total_score: d.results?.[0]?.percentage ?? 0
        };
      });

      return respond(200, {
        total_users: totalUsers,
        total_diagnosis: totalDiagnoses,
        total_articles: totalArticles,
        total_symptoms: totalSymptoms,
        recent_diagnoses: recentDiagnoses
      });
    }

    // ADMIN USER HISTORY
    if (url.includes('/admin/user-history')) {
      const users = mockDB.users.filter((u: any) => u.role !== 'admin').map((u: any) => {
        const userDiags = mockDB.diagnosisResults.filter((d: any) => String(d.userId) === String(u.id));
        const latestDiag = userDiags.length > 0 ? userDiags[userDiags.length - 1] : null;
        return {
          ...u,
          latestDiagnosis: latestDiag ? { date: latestDiag.date, overallRisk: latestDiag.overallRisk } : null
        };
      });
      return respond(200, users);
    }

    // ADMIN USER DIAGNOSES
    const diagMatch = url.match(/\/admin\/user-diagnoses\/([^/?]+)/);
    if (diagMatch) {
      const userId = diagMatch[1];
      const diagnoses = mockDB.diagnosisResults.filter((d: any) => String(d.userId) === String(userId));
      return respond(200, diagnoses);
    }

    // ADMIN DIAGNOSIS TREND
    if (url.includes('/admin/diagnosis-trend')) {
       return respond(200, [
         { month: 'Jan', total: 1 },
         { month: 'Feb', total: 2 },
         { month: 'Mar', total: 1 },
         { month: 'Apr', total: 3 },
         { month: 'May', total: 5 },
         { month: 'Jun', total: 2 },
         { month: 'Jul', total: 10 },
       ]);
    }

    // DIAGNOSIS
    if (url.includes('/diagnosis') || url.includes('/history')) {
      if (method === 'post') {
        const results = mockDB.diagnosisResults;
        const newRes = { id: Date.now().toString(), date: new Date().toISOString(), ...JSON.parse(config.data) };
        mockDB.diagnosisResults = [...results, newRes];
        return respond(200, { data: newRes });
      }
      if (method === 'get') {
        return respond(200, { data: mockDB.diagnosisResults });
      }
    }

    console.warn(`[Mock API] Unhandled route: ${method.toUpperCase()} ${url}`);
    return respond(200, { data: [] });
  } catch (err: any) {
    return reject(500, err.message || 'Server error');
  }
};

// --- GLOBAL FETCH MOCK INTERCEPTOR ---
const originalFetch = window.fetch;
window.fetch = async (input: RequestInfo | URL, init?: RequestInit) => {
  const url = typeof input === 'string' ? input : ('url' in input ? input.url : input.toString());
  
  if (!url.startsWith(API_BASE_URL)) {
    return originalFetch(input, init);
  }

  const config = {
    url: url.replace(API_BASE_URL, ''),
    method: init?.method || 'get',
    data: init?.body ? String(init.body) : undefined,
    headers: new axios.AxiosHeaders(init?.headers as any || {})
  } as InternalAxiosRequestConfig;

  try {
    const result = await mockAdapter(config);
    return new Response(JSON.stringify(result.data), {
      status: result.status,
      statusText: result.statusText,
      headers: { 'Content-Type': 'application/json' }
    });
  } catch (error: any) {
    if (error.response) {
      return new Response(JSON.stringify(error.response.data), {
        status: error.response.status,
        headers: { 'Content-Type': 'application/json' }
      });
    }
    throw error;
  }
};
// ------------------------------------

export const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    Accept: 'application/json',
  },
  adapter: mockAdapter // Apply the custom mock adapter
});

apiClient.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers = config.headers ?? {};
    (config.headers as any).Authorization = `Bearer ${token}`;
  }
  return config;
});

export const getApiErrorMessage = (error: unknown): string | null => {
  const err = error as AxiosError<any>;
  const data = err?.response?.data;

  if (data && typeof data === 'object') {
    const message = (data as any).message;
    if (typeof message === 'string' && message.trim()) return message;
  }

  if (typeof err?.message === 'string' && err.message.trim()) return err.message;
  return null;
};
