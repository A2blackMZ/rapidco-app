export interface Document {
  id: number
  name: string
  path: string
  size: number
  mimeType: string
  directoryId: number
  userId: number
  createdAt: string
  updatedAt: string
}
export interface Directory {
  id: number
  name: string
  ownerId: number
  parentId: number | null
  createdAt: string
  updatedAt: string
  documents?: Document[]
  children?: Directory[]
  shares?: DirectoryShare[]
}

export interface DirectoryShare {
  id: number
  directoryId: number
  userId: number
  accessLevel: "READ" | "WRITE" | "ADMIN"
  user?: {
    userId: number
    username: string
    email: string
  }
}

export interface ExtractedData {
  metadata: any
  id: number
  content: string
  documentId: number
  createdAt: string
  updatedAt: string
}
