export type PetType = 'Dog' | 'Cat' | 'Bird' | 'Rabbit' | 'Other'

export interface User {
  id: string
  name: string
  email: string
  phone: string
  city: string
  avatar?: string
  savedAlerts?: string[]
  createdAt: string
}

export interface EmergencyInfo {
  altPhone: string
  address: string
  vetName: string
  vetPhone: string
  bloodGroup: string
  medical: string
}

export interface Pet {
  id: string
  name: string
  type: PetType
  breed: string
  gender: 'Male' | 'Female'
  birthDate: string
  emergency?: EmergencyInfo
  publicId?: string
  isLost?: boolean
}

export interface PublicPet {
  name: string
  type: PetType
  breed: string
  ownerName: string
  ownerPhone: string
  isLost: boolean
  emergency: EmergencyInfo
  updatedAt: number
}

export interface Vaccine {
  id: string
  petId: string
  name: string
  dueDate: string
  givenDate?: string
}

export interface PostComment {
  id: string
  author: string
  text: string
}

export interface Post {
  id: string
  author: string
  authorId?: string
  text: string
  tag: string
  time: string
  likedBy: string[]
  comments: PostComment[]
}

export interface LitterAlert {
  id: string
  petType: PetType
  breed: string
  count: number
  city: string
  date: string
  author: string
}

export type ProductCategory = 'Food' | 'Toys' | 'Care' | 'Beds' | 'Wear'

export interface Product {
  id: string
  name: string
  category: ProductCategory
  price: number
  icon: 'bone' | 'fish' | 'bed' | 'shirt' | 'pill' | 'cookie' | 'bath' | 'gift' | 'heart' | 'dog'
  tone: string
  blurb: string
  rating: number
}
