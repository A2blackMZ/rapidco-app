"use client"

import { NotificationProvider } from "@/contexts/NotificationContext"
import NotificationsPage from "@/components/NotificationsPage"

export default function Page() {
  return (
    <NotificationProvider>
      <NotificationsPage />
    </NotificationProvider>
  )
}
