const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

export const apiCall = async (endpoint: string, options: RequestInit = {}) => {
    const token = localStorage.getItem('token');

    const defaultHeaders: Record<string, string> = {
        'Content-Type': 'application/json',
        ...(token ? { 'Authorization': `Bearer ${token}` } : {})
    };

    // Safely handle extra headers
    const extraHeaders = (options.headers || {}) as Record<string, string>;

    try {
        const response = await fetch(`${API_URL}${endpoint}`, {
            ...options,
            headers: {
                ...defaultHeaders,
                ...extraHeaders
            }
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message || 'Something went wrong');
        }

        return data;
    } catch (error) {
        console.error('API Error:', error);
        throw error;
    }
};

export const authApi = {
    login: (credentials) => apiCall('/auth/login', {
        method: 'POST',
        body: JSON.stringify(credentials)
    }),
    logout: () => {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        return apiCall('/auth/logout', { method: 'POST' });
    }
};

export const userApi = {
    getUsers: () => apiCall('/users'),
    addUser: (userData: any) => apiCall('/users', { method: 'POST', body: JSON.stringify(userData) }),
    updateUser: (id: string, userData: any) => apiCall(`/users/${id}`, { method: 'PUT', body: JSON.stringify(userData) }),
    updateStatus: (id: string, status: string) => apiCall(`/users/${id}/status`, { method: 'PATCH', body: JSON.stringify({ status }) }),
    deleteUser: (id) => apiCall(`/users/${id}`, {
        method: 'DELETE'
    })
};

export const sidebarApi = {
    getAll: () => apiCall('/sidebar'),
    getTree: () => apiCall('/sidebar/tree'),
    create: (data: any) => apiCall('/sidebar', { method: 'POST', body: JSON.stringify(data) }),
    update: (id: string, data: any) => apiCall(`/sidebar/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
    delete: (id: string) => apiCall(`/sidebar/${id}`, { method: 'DELETE' })
};

export const roleApi = {
    getRoles: () => apiCall('/roles'),
    create: (data: any) => apiCall('/roles', { method: 'POST', body: JSON.stringify(data) }),
    update: (id: string, data: any) => apiCall(`/roles/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
    delete: (id: string) => apiCall(`/roles/${id}`, { method: 'DELETE' })
};

export const interviewApi = {
    getAll: () => apiCall('/interview-evaluations'),
    getById: (id: string) => apiCall(`/interview-evaluations/${id}`),
    create: (data: any) => apiCall('/interview-evaluations', { method: 'POST', body: JSON.stringify(data) }),
    update: (id: string, data: any) => apiCall(`/interview-evaluations/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
    delete: (id: string) => apiCall(`/interview-evaluations/${id}`, { method: 'DELETE' })
};

export const selectionApi = {
    getAll: () => apiCall('/selection-approvals'),
    getById: (id: string) => apiCall(`/selection-approvals/${id}`),
    create: (data: any) => apiCall('/selection-approvals', { method: 'POST', body: JSON.stringify(data) }),
    update: (id: string, data: any) => apiCall(`/selection-approvals/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
    delete: (id: string) => apiCall(`/selection-approvals/${id}`, { method: 'DELETE' })
};

export const loiApi = {
    getAll: () => apiCall('/loi'),
    getById: (id: string) => apiCall(`/loi/${id}`),
    create: (data: any) => apiCall('/loi', { method: 'POST', body: JSON.stringify(data) }),
    update: (id: string, data: any) => apiCall(`/loi/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
    delete: (id: string) => apiCall(`/loi/${id}`, { method: 'DELETE' })
};

export const documentChecklistApi = {
    getAll: () => apiCall('/document-checklists'),
    getById: (id: string) => apiCall(`/document-checklists/${id}`),
    create: (data: any) => apiCall('/document-checklists', { method: 'POST', body: JSON.stringify(data) }),
    update: (id: string, data: any) => apiCall(`/document-checklists/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
    delete: (id: string) => apiCall(`/document-checklists/${id}`, { method: 'DELETE' })
};

export const bgvApi = {
    getAll: () => apiCall('/bgv'),
    getById: (id: string) => apiCall(`/bgv/${id}`),
    create: (data: any) => apiCall('/bgv', { method: 'POST', body: JSON.stringify(data) }),
    update: (id: string, data: any) => apiCall(`/bgv/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
    delete: (id: string) => apiCall(`/bgv/${id}`, { method: 'DELETE' })
};

export const joiningApi = {
    getAll: () => apiCall('/joining-forms'),
    getById: (id: string) => apiCall(`/joining-forms/${id}`),
    create: (data: any) => apiCall('/joining-forms', { method: 'POST', body: JSON.stringify(data) }),
    update: (id: string, data: any) => apiCall(`/joining-forms/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
    delete: (id: string) => apiCall(`/joining-forms/${id}`, { method: 'DELETE' })
};

export const nominationApi = {
    getAll: () => apiCall('/nomination-forms'),
    getById: (id: string) => apiCall(`/nomination-forms/${id}`),
    create: (data: any) => apiCall('/nomination-forms', { method: 'POST', body: JSON.stringify(data) }),
    update: (id: string, data: any) => apiCall(`/nomination-forms/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
    delete: (id: string) => apiCall(`/nomination-forms/${id}`, { method: 'DELETE' })
};


export const bankDetailsApi = {
    getAll: () => apiCall('/bank-details'),
    getById: (id: string) => apiCall(`/bank-details/${id}`),
    create: (data: any) => apiCall('/bank-details', { method: 'POST', body: JSON.stringify(data) }),
    update: (id: string, data: any) => apiCall(`/bank-details/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
    delete: (id: string) => apiCall(`/bank-details/${id}`, { method: 'DELETE' })
};

export const emergencyContactApi = {
    getAll: () => apiCall('/emergency-contacts'),
    getById: (id: string) => apiCall(`/emergency-contacts/${id}`),
    create: (data: any) => apiCall('/emergency-contacts', { method: 'POST', body: JSON.stringify(data) }),
    update: (id: string, data: any) => apiCall(`/emergency-contacts/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
    delete: (id: string) => apiCall(`/emergency-contacts/${id}`, { method: 'DELETE' })
};

export const offerLetterApi = {
    getAll: () => apiCall('/offer-letters'),
    getById: (id: string) => apiCall(`/offer-letters/${id}`),
    create: (data: any) => apiCall('/offer-letters', { method: 'POST', body: JSON.stringify(data) }),
    update: (id: string, data: any) => apiCall(`/offer-letters/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
    delete: (id: string) => apiCall(`/offer-letters/${id}`, { method: 'DELETE' })
};

export const itPolicyApi = {
    getAll: () => apiCall('/it-policies'),
    getById: (id: string) => apiCall(`/it-policies/${id}`),
    create: (data: any) => apiCall('/it-policies', { method: 'POST', body: JSON.stringify(data) }),
    update: (id: string, data: any) => apiCall(`/it-policies/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
    delete: (id: string) => apiCall(`/it-policies/${id}`, { method: 'DELETE' })
};

export const codeOfConductApi = {
    getAll: () => apiCall('/code-of-conducts'),
    getById: (id: string) => apiCall(`/code-of-conducts/${id}`),
    create: (data: any) => apiCall('/code-of-conducts', { method: 'POST', body: JSON.stringify(data) }),
    update: (id: string, data: any) => apiCall(`/code-of-conducts/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
    delete: (id: string) => apiCall(`/code-of-conducts/${id}`, { method: 'DELETE' })
};

export const itAssetsApi = {
    getAll: () => apiCall('/it-assets'),
    getById: (id: string) => apiCall(`/it-assets/${id}`),
    create: (data: any) => apiCall('/it-assets', { method: 'POST', body: JSON.stringify(data) }),
    update: (id: string, data: any) => apiCall(`/it-assets/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
    updateStatus: (id: string, status: string) => apiCall(`/it-assets/${id}/status`, { method: 'PATCH', body: JSON.stringify({ status }) }),
    delete: (id: string) => apiCall(`/it-assets/${id}`, { method: 'DELETE' })
};

export const smEngagementApi = {
    getAll: () => apiCall('/sm-engagement'),
    getById: (id: string) => apiCall(`/sm-engagement/${id}`),
    create: (data: any) => apiCall('/sm-engagement', { method: 'POST', body: JSON.stringify(data) }),
    update: (id: string, data: any) => apiCall(`/sm-engagement/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
    delete: (id: string) => apiCall(`/sm-engagement/${id}`, { method: 'DELETE' })
};

export const probationReviewApi = {
    getAll: () => apiCall('/probation-reviews'),
    getById: (id: string) => apiCall(`/probation-reviews/${id}`),
    create: (data: any) => apiCall('/probation-reviews', { method: 'POST', body: JSON.stringify(data) }),
    update: (id: string, data: any) => apiCall(`/probation-reviews/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
    delete: (id: string) => apiCall(`/probation-reviews/${id}`, { method: 'DELETE' })
};

export const performanceEvaluationApi = {
    getAll: () => apiCall('/performance-evaluations'),
    getById: (id: string) => apiCall(`/performance-evaluations/${id}`),
    create: (data: any) => apiCall('/performance-evaluations', { method: 'POST', body: JSON.stringify(data) }),
    update: (id: string, data: any) => apiCall(`/performance-evaluations/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
    delete: (id: string) => apiCall(`/performance-evaluations/${id}`, { method: 'DELETE' })
};
