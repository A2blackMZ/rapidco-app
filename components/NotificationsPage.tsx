"use client"

import { useEffect, useState } from "react"
import { Bell, CheckCircle2, Clock, AlertCircle, Trash2, Check } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { useNotifications } from "@/contexts/NotificationContext"
import { formatDistanceToNow } from "date-fns"
import { fr } from "date-fns/locale"
import { Skeleton } from "@/components/ui/skeleton"
import { useToast } from "@/components/ui/use-toast"
import Layout from "@/components/Layout"

const NotificationsPage = () => {
  const {
    notifications,
    loading,
    error,
    fetchNotifications,
    markAsRead,
    markAllAsRead,
    deleteNotification,
  } = useNotifications()
  const [activeTab, setActiveTab] = useState("all")
  const { toast } = useToast()

  useEffect(() => {
    fetchNotifications()
  }, [fetchNotifications])

  const handleMarkAllAsRead = async () => {
    try {
      await markAllAsRead()
      toast({
        title: "Notifications marquées comme lues",
        description: "Toutes vos notifications ont été marquées comme lues.",
        variant: "default",
      })
    } catch {
      toast({
        title: "Erreur",
        description: "Impossible de marquer les notifications comme lues.",
        variant: "destructive",
      })
    }
  }

  const handleMarkAsRead = async (id: number) => {
    try {
      await markAsRead(id)
    } catch {
      toast({
        title: "Erreur",
        description: "Impossible de marquer la notification comme lue.",
        variant: "destructive",
      })
    }
  }

  const handleDeleteNotification = async (id: number) => {
    try {
      await deleteNotification(id)
      toast({
        title: "Notification supprimée",
        description: "La notification a été supprimée avec succès.",
        variant: "default",
      })
    } catch {
      toast({
        title: "Erreur",
        description: "Impossible de supprimer la notification.",
        variant: "destructive",
      })
    }
  }

  const getNotificationIcon = (type: string) => {
    switch (type) {
      case "COLLABORATION_REQUEST":
      case "COLLABORATION_RESPONSE":
        return <CheckCircle2 className="h-5 w-5 text-blue-500" />
      case "AFFILIATION_REQUEST":
      case "AFFILIATION_RESPONSE":
        return <CheckCircle2 className="h-5 w-5 text-green-500" />
      case "MESSAGE_RECEIVED":
        return <Clock className="h-5 w-5 text-orange-500" />
      default:
        return <AlertCircle className="h-5 w-5 text-gray-500" />
    }
  }

  const filteredNotifications = () => {
    if (activeTab === "all") return notifications
    if (activeTab === "unread") return notifications.filter((n) => !n.read)
    if (activeTab === "collaboration")
      return notifications.filter(
        (n) => n.type === "COLLABORATION_REQUEST" || n.type === "COLLABORATION_RESPONSE",
      )
    if (activeTab === "affiliation")
      return notifications.filter(
        (n) => n.type === "AFFILIATION_REQUEST" || n.type === "AFFILIATION_RESPONSE",
      )
    if (activeTab === "messages") return notifications.filter((n) => n.type === "MESSAGE_RECEIVED")
    return notifications
  }

  const unreadCount = notifications.filter((n) => !n.read).length

  return (
    <Layout>
      <div className="container mx-auto px-4 py-6">
        <div className="space-y-6">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-3xl font-bold tracking-tight">Notifications</h1>
              <p className="text-muted-foreground">
                {unreadCount > 0 ? `Vous avez ${unreadCount} nouvelle(s) notification(s)` : "Vous êtes à jour"}
              </p>
            </div>
            <div className="flex gap-2">
              <Button variant="outline" size="sm" onClick={handleMarkAllAsRead} disabled={unreadCount === 0}>
                <Check className="mr-2 h-4 w-4" />
                Tout marquer comme lu
              </Button>
            </div>
          </div>

          {error && <div className="p-4 mb-4 text-sm text-red-700 bg-red-100 rounded-lg">{error}</div>}

          <Tabs defaultValue="all" className="w-full" onValueChange={setActiveTab}>
            <TabsList>
              <TabsTrigger value="all">Toutes</TabsTrigger>
              <TabsTrigger value="unread">Non lues {unreadCount > 0 && `(${unreadCount})`}</TabsTrigger>
              <TabsTrigger value="collaboration">Collaborations</TabsTrigger>
              <TabsTrigger value="affiliation">Affiliations</TabsTrigger>
              <TabsTrigger value="messages">Messages</TabsTrigger>
            </TabsList>

            <TabsContent value={activeTab} className="space-y-4 mt-4">
              {loading ? (
                Array.from({ length: 3 }).map((_, index) => (
                  <Card key={index}>
                    <CardHeader className="flex flex-row items-start space-y-0 space-x-4">
                      <Skeleton className="h-10 w-10 rounded-full" />
                      <div className="space-y-2 flex-1">
                        <Skeleton className="h-4 w-1/3" />
                        <Skeleton className="h-3 w-1/4" />
                      </div>
                    </CardHeader>
                    <CardContent>
                      <Skeleton className="h-4 w-full mb-2" />
                      <Skeleton className="h-4 w-2/3" />
                    </CardContent>
                  </Card>
                ))
              ) : filteredNotifications().length > 0 ? (
                filteredNotifications().map((notification) => (
                  <Card key={notification.id} className={!notification.read ? "border-l-4 border-l-primary" : ""}>
                    <CardHeader className="flex flex-row items-start space-y-0 space-x-4">
                      <div className="mt-1">{getNotificationIcon(notification.type)}</div>
                      <div className="space-y-1 flex-1">
                        <CardTitle className="flex items-center gap-2">
                          {notification.title}
                          {!notification.read && <Badge variant="secondary">Nouveau</Badge>}
                        </CardTitle>
                        <p className="text-sm text-muted-foreground">
                          {formatDistanceToNow(new Date(notification.createdAt), {
                            addSuffix: true,
                            locale: fr,
                          })}
                        </p>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <p>{notification.content}</p>
                    </CardContent>
                    <CardFooter className="flex justify-end gap-2">
                      {!notification.read && (
                        <Button variant="ghost" size="sm" onClick={() => handleMarkAsRead(notification.id)}>
                          <Check className="h-4 w-4 mr-2" />
                          Marquer comme lu
                        </Button>
                      )}
                      <Button variant="ghost" size="sm" onClick={() => handleDeleteNotification(notification.id)}>
                        <Trash2 className="h-4 w-4 mr-2" />
                        Supprimer
                      </Button>
                    </CardFooter>
                  </Card>
                ))
              ) : (
                <div className="flex flex-col items-center justify-center py-12 space-y-4">
                  <Bell className="h-12 w-12 text-gray-400" />
                  <p className="text-lg text-gray-500">Aucune notification à afficher</p>
                  <p className="text-sm text-muted-foreground">
                    Nous vous informerons quand de nouvelles notifications arriveront
                  </p>
                </div>
              )}
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </Layout>
  )
}

export default NotificationsPage