const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:3001/api";

interface AuthResponse {
  user: {
    id: number;
    email: string;
    full_name: string;
  };
  token: string;
}

interface BusinessData {
  business_name: string;
  business_type: string;
  mpesa_till_number?: string;
  mpesa_paybill_number?: string;
  address?: string;
  city?: string;
  country: string;
}

class ApiClient {
  private getHeaders(includeAuth = true): HeadersInit {
    const headers: HeadersInit = {
      "Content-Type": "application/json",
    };

    if (includeAuth) {
      const token = localStorage.getItem("token");
      if (token) {
        headers["Authorization"] = `Bearer ${token}`;
      }
    }

    return headers;
  }

  async register(
    email: string,
    password: string,
    full_name: string,
    phone_number: string
  ): Promise<AuthResponse> {
    const response = await fetch(`${API_BASE_URL}/auth/register`, {
      method: "POST",
      headers: this.getHeaders(false),
      body: JSON.stringify({ email, password, full_name, phone_number }),
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.error || "Registration failed");
    }

    return response.json();
  }

  async login(email: string, password: string): Promise<AuthResponse> {
    const response = await fetch(`${API_BASE_URL}/auth/login`, {
      method: "POST",
      headers: this.getHeaders(false),
      body: JSON.stringify({ email, password }),
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.error || "Login failed");
    }

    return response.json();
  }

  async createBusiness(businessData: BusinessData) {
    const response = await fetch(`${API_BASE_URL}/business`, {
      method: "POST",
      headers: this.getHeaders(),
      body: JSON.stringify(businessData),
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.error || "Failed to create business");
    }

    return response.json();
  }

  async getBusiness() {
    const response = await fetch(`${API_BASE_URL}/business`, {
      method: "GET",
      headers: this.getHeaders(),
    });

    if (!response.ok) {
      if (response.status === 404) {
        return null;
      }
      const error = await response.json();
      throw new Error(error.error || "Failed to fetch business");
    }

    return response.json();
  }

  async getDashboardStats() {
    const response = await fetch(`${API_BASE_URL}/dashboard/stats`, {
      method: "GET",
      headers: this.getHeaders(),
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.error || "Failed to fetch dashboard stats");
    }

    return response.json();
  }

  async getRecentTransactions(limit = 10) {
    const response = await fetch(
      `${API_BASE_URL}/dashboard/recent-transactions?limit=${limit}`,
      {
        method: "GET",
        headers: this.getHeaders(),
      }
    );

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.error || "Failed to fetch recent transactions");
    }

    return response.json();
  }

  async getDashboardFraudAlerts(limit = 5) {
    const response = await fetch(
      `${API_BASE_URL}/dashboard/fraud-alerts?limit=${limit}`,
      {
        method: "GET",
        headers: this.getHeaders(),
      }
    );

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.error || "Failed to fetch fraud alerts");
    }

    return response.json();
  }

  async getTransactions(page = 1, limit = 10) {
    const response = await fetch(
      `${API_BASE_URL}/transactions?page=${page}&limit=${limit}`,
      {
        method: "GET",
        headers: this.getHeaders(),
      }
    );

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.error || "Failed to fetch transactions");
    }

    return response.json();
  }

  async getFraudAlerts(page = 1, limit = 10) {
    const response = await fetch(
      `${API_BASE_URL}/fraud/alerts?page=${page}&limit=${limit}`,
      {
        method: "GET",
        headers: this.getHeaders(),
      }
    );

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.error || "Failed to fetch fraud alerts");
    }

    return response.json();
  }

  async getUserProfile() {
    const response = await fetch(`${API_BASE_URL}/user/profile`, {
      method: "GET",
      headers: this.getHeaders(),
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.error || "Failed to fetch user profile");
    }

    return response.json();
  }

  async getNotifications(limit = 10) {
    const response = await fetch(
      `${API_BASE_URL}/user/notifications?limit=${limit}`,
      {
        method: "GET",
        headers: this.getHeaders(),
      }
    );

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.error || "Failed to fetch notifications");
    }

    return response.json();
  }

  async markNotificationAsRead(notificationId: number) {
    const response = await fetch(
      `${API_BASE_URL}/user/notifications/${notificationId}/read`,
      {
        method: "POST",
        headers: this.getHeaders(),
      }
    );

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.error || "Failed to mark notification as read");
    }

    return response.json();
  }

  async searchTransactions(query: string) {
    const response = await fetch(
      `${API_BASE_URL}/transactions/search?q=${encodeURIComponent(query)}`,
      {
        method: "GET",
        headers: this.getHeaders(),
      }
    );

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.error || "Failed to search transactions");
    }

    return response.json();
  }
}

export const api = new ApiClient();
