// API Utils - 统一 API 调用封装
const API_BASE = '/api';

/**
 * 统一 API 调用方法
 * 处理 Result<T> 格式的响应
 */
async function apiCall(endpoint, options = {}) {
    try {
        const response = await fetch(`${API_BASE}${endpoint}`, {
            ...options,
            headers: {
                'Content-Type': 'application/json;charset=UTF-8',
                ...options.headers
            }
        });
        
        if (!response.ok) {
            throw new Error(`HTTP ${response.status}: ${response.statusText}`);
        }
        
        const result = await response.json();
        
        // 检查 Result 格式
        if (result.code !== 200) {
            throw new Error(result.message || '请求失败');
        }
        
        return result.data;
    } catch (error) {
        console.error('API Error:', error);
        throw error;
    }
}

/**
 * GET 请求
 */
export async function get(endpoint) {
    return apiCall(endpoint, { method: 'GET' });
}

/**
 * DELETE 请求
 */
export async function del(endpoint) {
    return apiCall(endpoint, { method: 'DELETE' });
}

/**
 * POST 请求
 */
export async function post(endpoint, data) {
    return apiCall(endpoint, {
        method: 'POST',
        body: JSON.stringify(data)
    });
}

/**
 * 业务API封装
 */
export const BooksAPI = {
    getAll: () => get('/books'),
    getById: (id) => get(`/books/${id}`),
    delete: (id) => del(`/books/${id}`)
};

export const SpacesAPI = {
    getAll: () => get('/spaces'),
    getById: (id) => get(`/spaces/${id}`),
    delete: (id) => del(`/spaces/${id}`)
};

export const VideosAPI = {
    getAll: () => get('/videos'),
    getById: (id) => get(`/videos/${id}`),
    delete: (id) => del(`/videos/${id}`)
};
