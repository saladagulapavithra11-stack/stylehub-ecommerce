'use client'

import { createContext, useContext, useEffect, useState, useCallback } from 'react'
import { User, Address, Order } from '@/lib/types'

interface AuthContextType {
  user: User | null
  isAuthenticated: boolean
  isLoading: boolean
  login: (email: string, password: string) => Promise<boolean>
  register: (email: string, password: string, firstName: string, lastName: string) => Promise<boolean>
  logout: () => void
  updateProfile: (data: Partial<User>) => void
  addresses: Address[]
  addAddress: (address: Omit<Address, 'id'>) => void
  updateAddress: (id: string, address: Partial<Address>) => void
  deleteAddress: (id: string) => void
  setDefaultAddress: (id: string) => void
  orders: Order[]
  addOrder: (order: Omit<Order, 'id' | 'orderNumber' | 'createdAt' | 'updatedAt'>) => Order
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

// Mock user data
const MOCK_USER: User = {
  id: 'user-1',
  email: 'demo@stylehub.com',
  firstName: 'Sarah',
  lastName: 'Johnson',
  phone: '+1 (555) 123-4567',
  createdAt: '2024-01-01',
}

// Mock orders
const MOCK_ORDERS: Order[] = [
  {
    id: 'order-1',
    orderNumber: 'SH-2024-001',
    items: [
      {
        id: 'item-1',
        productId: 'w-dress-1',
        productName: 'Silk Midi Dress',
        productImage: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=800&q=80',
        price: 289,
        quantity: 1,
        size: 'M',
        color: { name: 'Black', hex: '#000000' },
      },
    ],
    status: 'delivered',
    shippingAddress: {
      id: 'addr-1',
      firstName: 'Sarah',
      lastName: 'Johnson',
      address1: '123 Fashion Ave',
      city: 'New York',
      state: 'NY',
      zipCode: '10001',
      country: 'United States',
      phone: '+1 (555) 123-4567',
      isDefault: true,
    },
    billingAddress: {
      id: 'addr-1',
      firstName: 'Sarah',
      lastName: 'Johnson',
      address1: '123 Fashion Ave',
      city: 'New York',
      state: 'NY',
      zipCode: '10001',
      country: 'United States',
      phone: '+1 (555) 123-4567',
      isDefault: true,
    },
    paymentMethod: 'Visa ending in 4242',
    subtotal: 289,
    shipping: 0,
    tax: 23.12,
    discount: 0,
    total: 312.12,
    trackingNumber: '1Z999AA10123456784',
    createdAt: '2024-02-15T10:30:00Z',
    updatedAt: '2024-02-18T14:20:00Z',
  },
]

// Mock addresses
const MOCK_ADDRESSES: Address[] = [
  {
    id: 'addr-1',
    firstName: 'Sarah',
    lastName: 'Johnson',
    address1: '123 Fashion Ave',
    city: 'New York',
    state: 'NY',
    zipCode: '10001',
    country: 'United States',
    phone: '+1 (555) 123-4567',
    isDefault: true,
  },
]

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [addresses, setAddresses] = useState<Address[]>([])
  const [orders, setOrders] = useState<Order[]>([])
  const [isLoading, setIsLoading] = useState(true)

  // Load auth state from localStorage on mount
  useEffect(() => {
    const savedUser = localStorage.getItem('stylehub-user')
    const savedAddresses = localStorage.getItem('stylehub-addresses')
    const savedOrders = localStorage.getItem('stylehub-orders')

    if (savedUser) {
      try {
        setUser(JSON.parse(savedUser))
        setAddresses(savedAddresses ? JSON.parse(savedAddresses) : MOCK_ADDRESSES)
        setOrders(savedOrders ? JSON.parse(savedOrders) : MOCK_ORDERS)
      } catch (e) {
        console.error('Failed to parse auth from localStorage', e)
      }
    }
    setIsLoading(false)
  }, [])

  // Save state to localStorage
  useEffect(() => {
    if (user) {
      localStorage.setItem('stylehub-user', JSON.stringify(user))
      localStorage.setItem('stylehub-addresses', JSON.stringify(addresses))
      localStorage.setItem('stylehub-orders', JSON.stringify(orders))
    } else {
      localStorage.removeItem('stylehub-user')
      localStorage.removeItem('stylehub-addresses')
      localStorage.removeItem('stylehub-orders')
    }
  }, [user, addresses, orders])

  const login = useCallback(async (email: string, _password: string): Promise<boolean> => {
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000))
    
    // Mock login - accept any email/password
    const mockUser: User = {
      ...MOCK_USER,
      email,
    }
    setUser(mockUser)
    setAddresses(MOCK_ADDRESSES)
    setOrders(MOCK_ORDERS)
    return true
  }, [])

  const register = useCallback(async (
    email: string,
    _password: string,
    firstName: string,
    lastName: string
  ): Promise<boolean> => {
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000))
    
    const newUser: User = {
      id: `user-${Date.now()}`,
      email,
      firstName,
      lastName,
      createdAt: new Date().toISOString(),
    }
    setUser(newUser)
    setAddresses([])
    setOrders([])
    return true
  }, [])

  const logout = useCallback(() => {
    setUser(null)
    setAddresses([])
    setOrders([])
  }, [])

  const updateProfile = useCallback((data: Partial<User>) => {
    setUser((prev) => (prev ? { ...prev, ...data } : null))
  }, [])

  const addAddress = useCallback((address: Omit<Address, 'id'>) => {
    const newAddress: Address = {
      ...address,
      id: `addr-${Date.now()}`,
    }
    setAddresses((prev) => {
      // If this is the first address or marked as default, update others
      if (newAddress.isDefault || prev.length === 0) {
        return [...prev.map((a) => ({ ...a, isDefault: false })), { ...newAddress, isDefault: true }]
      }
      return [...prev, newAddress]
    })
  }, [])

  const updateAddress = useCallback((id: string, data: Partial<Address>) => {
    setAddresses((prev) =>
      prev.map((addr) => (addr.id === id ? { ...addr, ...data } : addr))
    )
  }, [])

  const deleteAddress = useCallback((id: string) => {
    setAddresses((prev) => prev.filter((addr) => addr.id !== id))
  }, [])

  const setDefaultAddress = useCallback((id: string) => {
    setAddresses((prev) =>
      prev.map((addr) => ({
        ...addr,
        isDefault: addr.id === id,
      }))
    )
  }, [])

  const addOrder = useCallback((orderData: Omit<Order, 'id' | 'orderNumber' | 'createdAt' | 'updatedAt'>): Order => {
    const now = new Date().toISOString()
    const newOrder: Order = {
      ...orderData,
      id: `order-${Date.now()}`,
      orderNumber: `SH-${new Date().getFullYear()}-${String(orders.length + 2).padStart(3, '0')}`,
      createdAt: now,
      updatedAt: now,
    }
    setOrders((prev) => [newOrder, ...prev])
    return newOrder
  }, [orders.length])

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: !!user,
        isLoading,
        login,
        register,
        logout,
        updateProfile,
        addresses,
        addAddress,
        updateAddress,
        deleteAddress,
        setDefaultAddress,
        orders,
        addOrder,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}
