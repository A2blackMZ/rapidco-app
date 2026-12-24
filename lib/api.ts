import axios from "axios";

const API_URL = "http://localhost:8000";

// Create axios instance with base URL and default headers
const api = axios.create({
  baseURL: API_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

// Type pour les données de profil utilisateur
export interface UserProfile {
  username?: string
  address?: string
  phone?: string
  profileImage?: string
  certification?: string
  specialisation?: string
  disponibilite?: string
  responsable?: string
  descriptionCabinet?: string
  secteurActivite?: string
  descriptionClient?: string
}

// Add request interceptor to include auth token in protected requests
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Auth services
export const authService = {
  signup: async (
    username: string,
    email: string,
    password: string,
    role: string,
    status: string,
    address: string,
    phone: string,
  ) => {
    const response = await api.post("/auth/signup", {
      username,
      email,
      password,
      role,
      status,
      address,
      phone,
    })
    return response.data
  },

  signin: async (email: string, password: string) => {
    const response = await api.post("/auth/signin", { email, password })
    console.log("Réponse backend après login :", response.data)
    if (response.data.token) {
      // Modifié de access_token à token
      localStorage.setItem("token", response.data.token)
      localStorage.setItem("user", JSON.stringify(response.data.user))
      // Ajoutez aussi le token dans les cookies pour le middleware
      document.cookie = `token=${response.data.token}; path=/; max-age=${60 * 60 * 24}; SameSite=Lax`
    }
    return response.data
  },

  logout: () => {
    localStorage.removeItem("token")
    localStorage.removeItem("user")
    document.cookie = "token=; path=/; max-age=0; SameSite=Lax"

    window.location.reload() // Force une mise à jour des cookies
  },

  resetPasswordDemand: async (email: string) => {
    const response = await api.post("/auth/reset-password", { email })
    return response.data
  },

  resetPasswordConfirmation: async (email: string, password: string, code: string) => {
    const response = await api.post("/auth/reset-password-confirmation", {
      email,
      password,
      code,
    })
    return response.data
  },

  deleteAccount: async (password: string) => {
    const response = await api.delete("/auth/delete", {
      data: { password },
    })
    return response.data
  },

  getCurrentUser: () => {
    const userStr = localStorage.getItem("user")
    if (userStr) {
      return JSON.parse(userStr)
    }
    return null
  },

  isAuthenticated: () => {
    return !!localStorage.getItem("token")
  },

  searchUsers: async (query: string) => {
    try {
      const response = await api.get(`/auth/search`, {
        params: { query },
      })
      return response.data
    } catch (error) {
      console.error("Search error:", error)
      throw error
    }
  },

  getFeaturedUsers: async () => {
    try {
      const response = await api.get("/auth/featured-users")
      return response.data
    } catch (error) {
      console.error("Failed to fetch featured users:", error)
      throw error
    }
  },

  // Nouvelle méthode pour mettre à jour le profil utilisateur
  updateProfile: async (profileData: Partial<UserProfile>) => {
    try {
      const response = await api.put("/auth/update-profile", profileData)

      // Mettre à jour les informations utilisateur dans le localStorage
      if (response.data.user) {
        const currentUser = authService.getCurrentUser()
        const updatedUser = { ...currentUser, ...response.data.user }
        localStorage.setItem("user", JSON.stringify(updatedUser))
      }

      return response.data
    } catch (error) {
      console.error("Failed to update profile:", error)
      throw error
    }
  },

  // Nouvelle méthode pour télécharger une image de profil
  uploadProfileImage: async (imageFile: File) => {
    try {
      const formData = new FormData()
      formData.append("profileImage", imageFile)

      const response = await api.post("/auth/upload-profile-image", formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      })

      // Mettre à jour l'image de profil dans le localStorage
      if (response.data.profileImage) {
        const currentUser = authService.getCurrentUser()
        const updatedUser = { ...currentUser, profileImage: response.data.profileImage }
        localStorage.setItem("user", JSON.stringify(updatedUser))
      }

      return response.data
    } catch (error) {
      console.error("Failed to upload profile image:", error)
      throw error
    }
  },
}

// Post services
export const postService = {
  getAllPosts: async () => {
    const response = await api.get("/posts");
    return response.data;
  },

  createPost: async (title: string, body: string) => {
    const response = await api.post("/posts/create", { title, body });
    return response.data;
  },

  updatePost: async (id: number, title: string, body: string) => {
    const response = await api.put(`/posts/update/${id}`, { title, body });
    return response.data;
  },

  deletePost: async (id: number) => {
    const response = await api.delete(`/posts/delete/${id}`);
    return response.data;
  },
};

// Comment services
export const commentService = {
  createComment: async (content: string, postId: number) => {
    const response = await api.post("/comments/create", { content, postId });
    return response.data;
  },

  updateComment: async (id: number, content: string, postId: number) => {
    const response = await api.put(`/comments/update/${id}`, {
      content,
      postId,
    });
    return response.data;
  },

  deleteComment: async (id: number) => {
    const response = await api.delete(`/comments/delete/${id}`);
    return response.data;
  },
};

// Directory services
export const directoryService = {
  getAllDirectories: async () => {
    const response = await api.get("/directories")
    return response.data
  },

  createDirectory: async (name: string, parentId?: number) => {
    const response = await api.post("/directories", { name, parentId })
    return response.data
  },

  getDirectory: async (id: number) => {
    const response = await api.get(`/directories/${id}`)
    return response.data
  },

  updateDirectory: async (id: number, name: string) => {
    const response = await api.patch(`/directories/${id}`, { name })
    return response.data
  },

  deleteDirectory: async (id: number) => {
    const response = await api.delete(`/directories/${id}`)
    return response.data
  },

  shareDirectory: async (id: number, userId: number, accessLevel: string) => {
    const response = await api.post(`/directories/${id}/share`, { userId, accessLevel })
    return response.data
  },

  removeShare: async (id: number, targetUserId: number) => {
    const response = await api.delete(`/directories/${id}/share/${targetUserId}`)
    return response.data
  },
}

// Document services
export const documentService = {
  getDocumentsInDirectory: async (directoryId: number) => {
    const response = await api.get(`/documents/directory/${directoryId}`)
    return response.data
  },

  uploadDocument: async (file: File, directoryId: number) => {
    const formData = new FormData()
    formData.append("file", file)
  
    const response = await api.post(`/documents/upload/${directoryId}`, formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    })
  
    return response.data // contient document, extractedData, parsedData
  },
  
  getDocument: async (id: number) => {
    const response = await api.get(`/documents/${id}`)
    return response.data
  },

  deleteDocument: async (id: number) => {
    const response = await api.delete(`/documents/${id}`)
    return response.data
  },
}

// Parsed Data
export const parsedDataService = {
  getParsedData: async (documentId: number) => {
    const response = await api.get(`/parsed-data/${documentId}`)
    return response.data
  },
}


// Collaboration services
export const collaborationService = {
  sendInvitation: async (requestedId: number) => {
    const response = await api.post("/collaborations", { requestedId })
    return response.data
  },

  // Get all collaborations for the current user
  getAllCollaborations: async () => {
    const response = await api.get("/collaborations")
    return response.data
  },

  getSentInvitations: async () => {
    const response = await api.get("/collaborations/sent")
    return response.data
  },

  getReceivedInvitations: async () => {
    const response = await api.get("/collaborations/received")
    return response.data
  },

  getCollaboration: async (id: number) => {
    const response = await api.get(`/collaborations/${id}`)
    return response.data
  },

  updateCollaborationStatus: async (id: number, status: "ACCEPTED" | "REJECTED") => {
    const response = await api.patch(`/collaborations/${id}`, { status })
    return response.data
  },

  // Nouveaux endpoints
  getCollaborativeWorkspaces: async () => {
    const response = await api.get("/collaborations/workspaces");
    return response.data;
  },

  getWorkspaceData: async (id: number) => {
    const response = await api.get(`/collaborations/${id}/workspace`);
    return response.data;
  },

  deleteCollaboration: async (id: number) => {
    const response = await api.delete(`/collaborations/${id}`)
    return response.data
  },
}

// Affiliation services
export const affiliationService = {
  requestAffiliation: async (accountantId: number) => {
    const response = await api.post("/affiliations", { accountantId })
    return response.data
  },

  getAllAffiliations: async () => {
    const response = await api.get("/affiliations")
    return response.data
  },

  getAffiliation: async (id: number) => {
    const response = await api.get(`/affiliations/${id}`)
    return response.data
  },

  updateAffiliationStatus: async (id: number, status: "ACCEPTED" | "REJECTED") => {
    const response = await api.patch(`/affiliations/${id}`, { status })
    return response.data
  },

  deleteAffiliation: async (id: number) => {
    const response = await api.delete(`/affiliations/${id}`)
    return response.data
  },
}

// Message services
export const messageService = {
  sendMessage: async (content: string, receiverId: number) => {
    const response = await api.post("/messages", { content, receiverId })
    return response.data
  },

  getConversation: async (userId: number) => {
    const response = await api.get(`/messages?userId=${userId}`)
    return response.data
  },

  getAllConversations: async () => {
    const response = await api.get("/messages/conversations")
    return response.data
  },

  getUnreadMessages: async () => {
    const response = await api.get("/messages/unread")
    return response.data
  },

  markAsRead: async (messageId: number) => {
    const response = await api.patch(`/messages/${messageId}/read`)
    return response.data
  },

  markAllAsRead: async (senderId: number) => {
    const response = await api.patch(`/messages/read-all?senderId=${senderId}`)
    return response.data
  },
}

// Notification services
export const notificationService = {
  getAllNotifications: async () => {
    const response = await api.get("/notifications")
    return response.data
  },

  getUnreadNotifications: async () => {
    const response = await api.get("/notifications/unread")
    return response.data
  },

  markAsRead: async (notificationId: number) => {
    const response = await api.patch(`/notifications/${notificationId}`, { read: true })
    return response.data
  },

  markAllAsRead: async () => {
    const response = await api.patch("/notifications/mark-all-read")
    return response.data
  },

  deleteNotification: async (notificationId: number) => {
    const response = await api.delete(`/notifications/${notificationId}`)
    return response.data
  },
}