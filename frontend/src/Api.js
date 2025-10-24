const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8080';

class ApiService {
  async request(endpoint, options = {}) {
    const url = `${API_BASE_URL}${endpoint}`;
    const config = {
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      },
      ...options,
    };

    try {
      const response = await fetch(url, config);
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      return await response.json();
    } catch (error) {
      console.error('API request failed:', error);
      throw error;
    }
  }

  async parse(code) {
    try {
      return await this.request('/api/parse', {
        method: 'POST',
        body: JSON.stringify({ code }),
      });
    } catch (error) {
      return { 
        success: false, 
        error: `Failed to connect to server: ${error.message}` 
      };
    }
  }

  async evaluate(code) {
    try {
      return await this.request('/api/evaluate', {
        method: 'POST',
        body: JSON.stringify({ code }),
      });
    } catch (error) {
      return { 
        success: false, 
        error: `Failed to connect to server: ${error.message}` 
      };
    }
  }

  async healthCheck() {
    try {
      return await this.request('/api/health');
    } catch (error) {
      return { 
        status: 'error', 
        message: `Server unavailable: ${error.message}` 
      };
    }
  }
}

export default new ApiService();

