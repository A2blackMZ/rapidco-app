"use client"

import type React from "react"

import { useState, useEffect, useRef } from "react"
import Layout from "@/components/Layout"
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { messageService, authService } from "@/lib/api"
import { useToast } from "@/components/ui/use-toast"
import { Send, Search, MessageSquare, Check } from "lucide-react"
import { formatDistanceToNow } from "date-fns"
import { fr } from "date-fns/locale"
import { Skeleton } from "@/components/ui/skeleton"
import { useAuth } from "@/contexts/AuthContext"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"

interface Message {
  id: number
  content: string
  senderId: number
  receiverId: number
  read: boolean
  createdAt: string
  sender?: {
    userId: number
    username: string
  }
  receiver?: {
    userId: number
    username: string
  }
}

interface Conversation {
  user: {
    userId: number
    username: string
    email: string
  } | null
  lastMessage: {
    id: number
    content: string
    senderId: number
    receiverId: number
    read: boolean
    createdAt: Date
  } | null
  unreadCount: number
}

export default function MessagesPage() {
  const [conversations, setConversations] = useState<Conversation[]>([])
  const [messages, setMessages] = useState<Message[]>([])
  const [newMessage, setNewMessage] = useState("")
  const [searchQuery, setSearchQuery] = useState("")
  const [searchResults, setSearchResults] = useState<any[]>([])
  const [selectedUser, setSelectedUser] = useState<any | null>(null)
  const [loadingConversations, setLoadingConversations] = useState(true)
  const [loadingMessages, setLoadingMessages] = useState(false)
  const [loadingSearch, setLoadingSearch] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [sending, setSending] = useState(false)
  const { toast } = useToast()
  const { user } = useAuth()
  const messagesEndRef = useRef<HTMLDivElement>(null)
  const searchTimeoutRef = useRef<NodeJS.Timeout | null>(null)

  const fetchConversations = async () => {
    try {
      setLoadingConversations(true)
      setError(null)
      const data = await messageService.getAllConversations()
      setConversations(data)
    } catch (err: any) {
      console.error("Failed to fetch conversations:", err)
      setError(err.response?.data?.message || "Erreur lors de la récupération des conversations")
    } finally {
      setLoadingConversations(false)
    }
  }

  const fetchMessages = async (userId: number) => {
    try {
      setLoadingMessages(true)
      setError(null)
      const data = await messageService.getConversation(userId)
      setMessages(data)

      // Mark all unread messages as read
      if (data.some((message: Message) => !message.read && message.senderId === userId)) {
        await messageService.markAllAsRead(userId)
        // Update conversations to reflect read status
        fetchConversations()
      }
    } catch (err: any) {
      console.error("Failed to fetch messages:", err)
      setError(err.response?.data?.message || "Erreur lors de la récupération des messages")
    } finally {
      setLoadingMessages(false)
    }
  }

  const handleSearch = async () => {
    if (!searchQuery.trim()) {
      setSearchResults([])
      return
    }

    try {
      setLoadingSearch(true)
      setError(null)
      const data = await authService.searchUsers(searchQuery)
      // Filter out current user and users already in conversations
      const filteredResults = data.filter(
        (result: any) =>
          result.userId !== user?.userId && !conversations.some((conv) => conv.user?.userId === result.userId),
      )
      setSearchResults(filteredResults)
    } catch (err: any) {
      console.error("Search failed:", err)
      setError(err.response?.data?.message || "Erreur lors de la recherche")
      setSearchResults([])
    } finally {
      setLoadingSearch(false)
    }
  }

  const handleSearchInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value
    setSearchQuery(value)

    // Debounce search
    if (searchTimeoutRef.current) {
      clearTimeout(searchTimeoutRef.current)
    }

    searchTimeoutRef.current = setTimeout(() => {
      handleSearch()
    }, 500)
  }

  const handleSelectUser = (user: any) => {
    setSelectedUser(user)
    fetchMessages(user.userId)
    setSearchResults([])
    setSearchQuery("")
  }

  const handleSelectConversation = (conversation: Conversation) => {
    if (conversation.user) {
      setSelectedUser(conversation.user)
      fetchMessages(conversation.user.userId)
    }
  }

  const handleSendMessage = async () => {
    if (!newMessage.trim() || !selectedUser) return

    try {
      setSending(true)
      await messageService.sendMessage(newMessage, selectedUser.userId)
      setNewMessage("")
      // Refresh messages and conversations
      fetchMessages(selectedUser.userId)
      fetchConversations()
    } catch (err: any) {
      console.error("Failed to send message:", err)
      toast({
        title: "Erreur",
        description: err.response?.data?.message || "Impossible d'envoyer le message.",
        variant: "destructive",
      })
    } finally {
      setSending(false)
    }
  }

  useEffect(() => {
    fetchConversations()
  }, [])

  useEffect(() => {
    // Scroll to bottom when messages change
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: "smooth" })
    }
  }, [messages])

  // Set up polling for new messages
  useEffect(() => {
    if (!selectedUser) return

    const intervalId = setInterval(() => {
      fetchMessages(selectedUser.userId)
    }, 10000) // Poll every 10 seconds

    return () => clearInterval(intervalId)
  }, [selectedUser])

  // Set up polling for new conversations
  useEffect(() => {
    const intervalId = setInterval(() => {
      fetchConversations()
    }, 15000) // Poll every 15 seconds

    return () => clearInterval(intervalId)
  }, [])

  const getInitials = (name: string) => {
    return name
      .split(" ")
      .map((part) => part[0])
      .join("")
      .toUpperCase()
  }

  return (
    <Layout>
      <div className="container mx-auto px-4 py-6">
        <div className="space-y-6">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Messages</h1>
            <p className="text-muted-foreground">Communiquez avec vos collaborateurs et partenaires</p>
          </div>

          {error && <div className="p-4 mb-4 text-sm text-red-700 bg-red-100 rounded-lg">{error}</div>}

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Conversations List */}
            <div className="md:col-span-1">
              <Card className="h-[600px] flex flex-col">
                <CardHeader className="pb-2">
                  <CardTitle>Conversations</CardTitle>
                  <div className="relative mt-2">
                    <Input
                      placeholder="Rechercher un utilisateur..."
                      value={searchQuery}
                      onChange={handleSearchInputChange}
                      className="pr-8"
                    />
                    <Search className="absolute right-2 top-2.5 h-4 w-4 text-muted-foreground" />
                  </div>
                </CardHeader>
                <CardContent className="flex-1 overflow-hidden p-0">
                  {searchResults.length > 0 ? (
                    <ScrollArea className="h-full">
                      <div className="p-4 space-y-2">
                        <p className="text-sm font-medium text-muted-foreground mb-2">Résultats de recherche</p>
                        {searchResults.map((result) => (
                          <div
                            key={result.userId}
                            className="flex items-center gap-3 p-2 rounded-md hover:bg-muted cursor-pointer"
                            onClick={() => handleSelectUser(result)}
                          >
                            <Avatar>
                              <AvatarFallback>{getInitials(result.username)}</AvatarFallback>
                            </Avatar>
                            <div>
                              <p className="font-medium">{result.username}</p>
                              <p className="text-xs text-muted-foreground">{result.email}</p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </ScrollArea>
                  ) : loadingConversations ? (
                    <div className="p-4 space-y-4">
                      {Array.from({ length: 5 }).map((_, index) => (
                        <div key={index} className="flex items-center gap-3">
                          <Skeleton className="h-10 w-10 rounded-full" />
                          <div className="space-y-2 flex-1">
                            <Skeleton className="h-4 w-24" />
                            <Skeleton className="h-3 w-32" />
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : conversations.length > 0 ? (
                    <ScrollArea className="h-full">
                      <div className="p-4 space-y-1">
                        {conversations.map((conversation) => (
                          <div
                            key={conversation.user?.userId}
                            className={`flex items-center gap-3 p-2 rounded-md hover:bg-muted cursor-pointer ${
                              selectedUser?.userId === conversation.user?.userId ? "bg-muted" : ""
                            }`}
                            onClick={() => handleSelectConversation(conversation)}
                          >
                            <div className="relative">
                              <Avatar>
                                <AvatarFallback>{getInitials(conversation.user?.username || "")}</AvatarFallback>
                              </Avatar>
                              {conversation.unreadCount > 0 && (
                                <span className="absolute -top-1 -right-1 h-5 w-5 rounded-full bg-red-500 text-[10px] font-medium text-white flex items-center justify-center">
                                  {conversation.unreadCount}
                                </span>
                              )}
                            </div>
                            <div className="flex-1 min-w-0">
                              <p className="font-medium truncate">{conversation.user?.username}</p>
                              <p className="text-xs text-muted-foreground truncate">
                                {conversation.lastMessage?.content}
                              </p>
                            </div>
                            {conversation.lastMessage && (
                              <p className="text-xs text-muted-foreground whitespace-nowrap">
                                {formatDistanceToNow(new Date(conversation.lastMessage.createdAt), {
                                  addSuffix: true,
                                  locale: fr,
                                })}
                              </p>
                            )}
                          </div>
                        ))}
                      </div>
                    </ScrollArea>
                  ) : (
                    <div className="flex flex-col items-center justify-center h-full p-4 space-y-4">
                      <MessageSquare className="h-12 w-12 text-gray-400" />
                      <p className="text-lg text-gray-500">Aucune conversation</p>
                      <p className="text-sm text-muted-foreground text-center">
                        Recherchez un utilisateur pour commencer une conversation
                      </p>
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>

            {/* Messages */}
            <div className="md:col-span-2">
              <Card className="h-[600px] flex flex-col">
                {selectedUser ? (
                  <>
                    <CardHeader className="pb-2 border-b">
                      <div className="flex items-center gap-3">
                        <Avatar>
                          <AvatarFallback>{getInitials(selectedUser.username)}</AvatarFallback>
                        </Avatar>
                        <div>
                          <CardTitle>{selectedUser.username}</CardTitle>
                          <p className="text-sm text-muted-foreground">{selectedUser.email}</p>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent className="flex-1 overflow-hidden p-0">
                      <ScrollArea className="h-full">
                        <div className="p-4 space-y-4">
                          {loadingMessages
                            ? Array.from({ length: 5 }).map((_, index) => (
                                <div
                                  key={index}
                                  className={`flex items-end gap-2 mb-4 ${index % 2 === 0 ? "justify-end" : "justify-start"}`}
                                >
                                  {index % 2 !== 0 && <Skeleton className="h-8 w-8 rounded-full flex-shrink-0" />}
                                  <div
                                    className={`max-w-[70%] ${
                                      index % 2 === 0
                                        ? "bg-primary text-primary-foreground rounded-tr-none"
                                        : "bg-muted rounded-tl-none"
                                    } rounded-2xl p-3`}
                                  >
                                    <Skeleton className="h-4 w-32 bg-current opacity-20" />
                                  </div>
                                </div>
                              ))
                            : messages.map((message) => (
                                <div
                                  key={message.id}
                                  className={`flex items-end gap-2 mb-4 ${message.senderId === user?.userId ? "justify-end" : "justify-start"}`}
                                >
                                  {/* Avatar uniquement pour les messages reçus */}
                                  {message.senderId !== user?.userId && (
                                    <Avatar className="h-8 w-8 flex-shrink-0">
                                      <AvatarFallback>{getInitials(selectedUser.username)}</AvatarFallback>
                                    </Avatar>
                                  )}

                                  <div
                                    className={`max-w-[70%] rounded-2xl p-3 ${
                                      message.senderId === user?.userId
                                        ? "bg-primary text-primary-foreground rounded-tr-none"
                                        : "bg-muted rounded-tl-none"
                                    }`}
                                  >
                                    <p>{message.content}</p>
                                    <div
                                      className={`flex items-center gap-1 mt-1 text-xs ${
                                        message.senderId === user?.userId ? "justify-end" : "justify-start"
                                      }`}
                                    >
                                      <p className="opacity-70">
                                        {formatDistanceToNow(new Date(message.createdAt), {
                                          addSuffix: true,
                                          locale: fr,
                                        })}
                                      </p>
                                      {message.senderId === user?.userId && (
                                        <Check className={`h-3 w-3 ${message.read ? "opacity-70" : "opacity-40"}`} />
                                      )}
                                    </div>
                                  </div>
                                </div>
                              ))}
                          <div ref={messagesEndRef} />
                        </div>
                      </ScrollArea>
                    </CardContent>
                    <CardFooter className="border-t p-3">
                      <div className="flex w-full gap-2">
                        <Input
                          placeholder="Tapez votre message..."
                          value={newMessage}
                          onChange={(e) => setNewMessage(e.target.value)}
                          onKeyDown={(e) => {
                            if (e.key === "Enter" && !e.shiftKey) {
                              e.preventDefault()
                              handleSendMessage()
                            }
                          }}
                        />
                        <Button onClick={handleSendMessage} disabled={!newMessage.trim() || sending}>
                          {sending ? (
                            <div className="animate-spin h-4 w-4 border-2 border-current border-t-transparent rounded-full mr-2"></div>
                          ) : (
                            <Send className="h-4 w-4 mr-2" />
                          )}
                          Envoyer
                        </Button>
                      </div>
                    </CardFooter>
                  </>
                ) : (
                  <div className="flex flex-col items-center justify-center h-full p-4 space-y-4">
                    <MessageSquare className="h-16 w-16 text-gray-400" />
                    <p className="text-xl text-gray-500">Sélectionnez une conversation</p>
                    <p className="text-sm text-muted-foreground text-center">
                      Choisissez une conversation existante ou recherchez un utilisateur pour commencer
                    </p>
                  </div>
                )}
              </Card>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  )
}
