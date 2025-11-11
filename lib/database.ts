import fs from 'fs';
import path from 'path';

// Database file paths
const DB_DIR = path.join(process.cwd(), 'data');
const USERS_FILE = path.join(DB_DIR, 'users.json');
const ORDERS_FILE = path.join(DB_DIR, 'orders.json');
const ADDRESSES_FILE = path.join(DB_DIR, 'addresses.json');

// Ensure database directory exists
if (!fs.existsSync(DB_DIR)) {
  fs.mkdirSync(DB_DIR, { recursive: true });
}

// Initialize empty database files if they don't exist
const initializeDatabase = () => {
  if (!fs.existsSync(USERS_FILE)) {
    fs.writeFileSync(USERS_FILE, JSON.stringify([], null, 2));
  }
  if (!fs.existsSync(ORDERS_FILE)) {
    fs.writeFileSync(ORDERS_FILE, JSON.stringify([], null, 2));
  }
  if (!fs.existsSync(ADDRESSES_FILE)) {
    fs.writeFileSync(ADDRESSES_FILE, JSON.stringify([], null, 2));
  }
};

// Initialize database on module load
initializeDatabase();

// Database types
export interface User {
  id: string;
  email: string;
  name: string;
  password: string; // In production, this should be hashed
  createdAt: string;
  updatedAt: string;
}

export interface Address {
  id: string;
  userId: string;
  name: string;
  address: string;
  city: string;
  state: string;
  zip: string;
  country: string;
  phone: string;
  isDefault: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface OrderItem {
  productId: string;
  name: string;
  price: number;
  quantity: number;
  size: string;
  color: string;
  image: string;
  discount?: number;
}

export interface Order {
  id: string;
  userId: string;
  items: OrderItem[];
  subtotal: number;
  shipping: number;
  tax: number;
  total: number;
  status: 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled';
  paymentStatus: 'pending' | 'paid' | 'failed' | 'refunded';
  shippingAddress: Address;
  billingAddress: Address;
  paymentIntentId?: string;
  trackingNumber?: string;
  notes?: string;
  createdAt: string;
  updatedAt: string;
}

// Database operations
export class Database {
  // User operations
  static async getUsers(): Promise<User[]> {
    const data = fs.readFileSync(USERS_FILE, 'utf-8');
    return JSON.parse(data);
  }

  static async getUserById(id: string): Promise<User | null> {
    const users = await this.getUsers();
    return users.find(user => user.id === id) || null;
  }

  static async getUserByEmail(email: string): Promise<User | null> {
    const users = await this.getUsers();
    return users.find(user => user.email === email) || null;
  }

  static async createUser(userData: Omit<User, 'id' | 'createdAt' | 'updatedAt'>): Promise<User> {
    const users = await this.getUsers();
    const newUser: User = {
      ...userData,
      id: `user_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    
    users.push(newUser);
    fs.writeFileSync(USERS_FILE, JSON.stringify(users, null, 2));
    return newUser;
  }

  static async updateUser(id: string, updates: Partial<User>): Promise<User | null> {
    const users = await this.getUsers();
    const userIndex = users.findIndex(user => user.id === id);
    
    if (userIndex === -1) return null;
    
    users[userIndex] = {
      ...users[userIndex],
      ...updates,
      updatedAt: new Date().toISOString(),
    };
    
    fs.writeFileSync(USERS_FILE, JSON.stringify(users, null, 2));
    return users[userIndex];
  }

  // Address operations
  static async getAddressesByUserId(userId: string): Promise<Address[]> {
    const data = fs.readFileSync(ADDRESSES_FILE, 'utf-8');
    const addresses: Address[] = JSON.parse(data);
    return addresses.filter(addr => addr.userId === userId);
  }

  static async getAddressById(id: string): Promise<Address | null> {
    const data = fs.readFileSync(ADDRESSES_FILE, 'utf-8');
    const addresses: Address[] = JSON.parse(data);
    return addresses.find(addr => addr.id === id) || null;
  }

  static async createAddress(addressData: Omit<Address, 'id' | 'createdAt' | 'updatedAt'>): Promise<Address> {
    const data = fs.readFileSync(ADDRESSES_FILE, 'utf-8');
    const addresses: Address[] = JSON.parse(data);
    
    const newAddress: Address = {
      ...addressData,
      id: `addr_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    
    addresses.push(newAddress);
    fs.writeFileSync(ADDRESSES_FILE, JSON.stringify(addresses, null, 2));
    return newAddress;
  }

  static async updateAddress(id: string, updates: Partial<Address>): Promise<Address | null> {
    const data = fs.readFileSync(ADDRESSES_FILE, 'utf-8');
    const addresses: Address[] = JSON.parse(data);
    const addressIndex = addresses.findIndex(addr => addr.id === id);
    
    if (addressIndex === -1) return null;
    
    addresses[addressIndex] = {
      ...addresses[addressIndex],
      ...updates,
      updatedAt: new Date().toISOString(),
    };
    
    fs.writeFileSync(ADDRESSES_FILE, JSON.stringify(addresses, null, 2));
    return addresses[addressIndex];
  }

  static async deleteAddress(id: string): Promise<boolean> {
    const data = fs.readFileSync(ADDRESSES_FILE, 'utf-8');
    const addresses: Address[] = JSON.parse(data);
    const filteredAddresses = addresses.filter(addr => addr.id !== id);
    
    if (filteredAddresses.length === addresses.length) return false;
    
    fs.writeFileSync(ADDRESSES_FILE, JSON.stringify(filteredAddresses, null, 2));
    return true;
  }

  static async setDefaultAddress(userId: string, addressId: string): Promise<void> {
    const data = fs.readFileSync(ADDRESSES_FILE, 'utf-8');
    const addresses: Address[] = JSON.parse(data);
    
    addresses.forEach(addr => {
      addr.isDefault = addr.userId === userId && addr.id === addressId;
    });
    
    fs.writeFileSync(ADDRESSES_FILE, JSON.stringify(addresses, null, 2));
  }

  // Order operations
  static async getOrdersByUserId(userId: string): Promise<Order[]> {
    const data = fs.readFileSync(ORDERS_FILE, 'utf-8');
    const orders: Order[] = JSON.parse(data);
    return orders.filter(order => order.userId === userId);
  }

  static async getOrderById(id: string): Promise<Order | null> {
    const data = fs.readFileSync(ORDERS_FILE, 'utf-8');
    const orders: Order[] = JSON.parse(data);
    return orders.find(order => order.id === id) || null;
  }

  static async createOrder(orderData: Omit<Order, 'id' | 'createdAt' | 'updatedAt'>): Promise<Order> {
    const data = fs.readFileSync(ORDERS_FILE, 'utf-8');
    const orders: Order[] = JSON.parse(data);
    
    const newOrder: Order = {
      ...orderData,
      id: `ORD-${Date.now()}-${Math.random().toString(36).substr(2, 6).toUpperCase()}`,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    
    orders.push(newOrder);
    fs.writeFileSync(ORDERS_FILE, JSON.stringify(orders, null, 2));
    return newOrder;
  }

  static async updateOrder(id: string, updates: Partial<Order>): Promise<Order | null> {
    const data = fs.readFileSync(ORDERS_FILE, 'utf-8');
    const orders: Order[] = JSON.parse(data);
    const orderIndex = orders.findIndex(order => order.id === id);
    
    if (orderIndex === -1) return null;
    
    orders[orderIndex] = {
      ...orders[orderIndex],
      ...updates,
      updatedAt: new Date().toISOString(),
    };
    
    fs.writeFileSync(ORDERS_FILE, JSON.stringify(orders, null, 2));
    return orders[orderIndex];
  }

  static async updateOrderStatus(id: string, status: Order['status'], paymentStatus?: Order['paymentStatus']): Promise<Order | null> {
    const updates: Partial<Order> = { status };
    if (paymentStatus) updates.paymentStatus = paymentStatus;
    return this.updateOrder(id, updates);
  }
} 