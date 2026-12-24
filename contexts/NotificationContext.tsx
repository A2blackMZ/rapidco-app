"use client"

import type React from "react"

import { createContext, useContext, useState, useEffect, useCallback } from "react"
import { notificationService } from "@/lib/api"
import { useAuth } from "./AuthContext"

export interface Notification {
  id: number
  userId: number
  type: string
  title: string
  content: string
  read: boolean
  createdAt: string
  updatedAt: string
}

interface NotificationContextType {
  notifications: Notification[]
  unreadCount: number
  loading: boolean
  error: string | null
  fetchNotifications: () => Promise<void>
  fetchUnreadNotifications: () => Promise<void>
  markAsRead: (id: number) => Promise<void>
  markAllAsRead: () => Promise<void>
  deleteNotification: (id: number) => Promise<void>
}

const NotificationContext = createContext<NotificationContextType | undefined>(undefined)

export function NotificationProvider({ children }: { children: React.ReactNode }) {
  const [notifications, setNotifications] = useState<Notification[]>([])
  const [unreadCount, setUnreadCount] = useState(0)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const { isAuthenticated } = useAuth()

  const fetchNotifications = useCallback(async () => {
    if (!isAuthenticated) return

    try {
      setLoading(true)
      setError(null)
      const data = await notificationService.getAllNotifications()
      setNotifications(data)
      const unreadNotifications = data.filter((notification: Notification) => !notification.read)
      setUnreadCount(unreadNotifications.length)
    } catch (err: any) {
      console.error("Failed to fetch notifications:", err)
      setError(err.response?.data?.message || "Erreur lors de la récupération des notifications")
    } finally {
      setLoading(false)
    }
  }, [isAuthenticated])

  const fetchUnreadNotifications = useCallback(async () => {
    if (!isAuthenticated) return

    try {
      const data = await notificationService.getUnreadNotifications()
      setUnreadCount(data.length)
    } catch (err: any) {
      console.error("Failed to fetch unread notifications:", err)
    }
  }, [isAuthenticated])

  const markAsRead = async (id: number) => {
    try {
      await notificationService.markAsRead(id)
      setNotifications((prevNotifications) =>
        prevNotifications.map((notification) =>
          notification.id === id ? { ...notification, read: true } : notification,
        ),
      )
      setUnreadCount((prev) => Math.max(0, prev - 1))
    } catch (err: any) {
      console.error("Failed to mark notification as read:", err)
      throw err
    }
  }

  const markAllAsRead = async () => {
    try {
      await notificationService.markAllAsRead()
      setNotifications((prevNotifications) =>
        prevNotifications.map((notification) => ({ ...notification, read: true })),
      )
      setUnreadCount(0)
    } catch (err: any) {
      console.error("Failed to mark all notifications as read:", err)
      throw err
    }
  }

  const deleteNotification = async (id: number) => {
    try {
      await notificationService.deleteNotification(id)
      const updatedNotifications = notifications.filter((notification) => notification.id !== id)
      setNotifications(updatedNotifications)

      // Recalculate unread count
      const unreadNotifications = updatedNotifications.filter((notification) => !notification.read)
      setUnreadCount(unreadNotifications.length)
    } catch (err: any) {
      console.error("Failed to delete notification:", err)
      throw err
    }
  }

  // Fetch notifications on initial load and when auth state changes
  useEffect(() => {
    if (isAuthenticated) {
      fetchNotifications()
    }
  }, [isAuthenticated, fetchNotifications])

  // Set up polling for new notifications
  useEffect(() => {
    if (!isAuthenticated) return

    const intervalId = setInterval(() => {
      fetchUnreadNotifications()
    }, 30000) // Poll every 30 seconds

    return () => clearInterval(intervalId)
  }, [isAuthenticated, fetchUnreadNotifications])

  const value = {
    notifications,
    unreadCount,
    loading,
    error,
    fetchNotifications,
    fetchUnreadNotifications,
    markAsRead,
    markAllAsRead,
    deleteNotification,
  }

  return <NotificationContext.Provider value={value}>{children}</NotificationContext.Provider>
}

export function useNotifications() {
  const context = useContext(NotificationContext)
  if (context === undefined) {
    throw new Error("useNotifications doit être utilisé dans un NotificationProvider")
  }
  return context
}
