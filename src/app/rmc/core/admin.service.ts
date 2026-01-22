import { Injectable, inject } from '@angular/core';
import {
  Firestore,
  collection,
  collectionData,
  doc,
  docData,
  addDoc,
  updateDoc,
  deleteDoc,
  query,
  where,
  orderBy,
  Timestamp,
  setDoc,
  getDocs
} from '@angular/fire/firestore';
import { Observable, from, map, of } from 'rxjs';
import { User, Role, ROLE_PERMISSIONS, Permission, UserPermissions } from './types';

@Injectable({
  providedIn: 'root'
})
export class AdminService {
  private firestore = inject(Firestore);
  private usersCollection = collection(this.firestore, 'users');
  private rolesCollection = collection(this.firestore, 'roles');

  // Get all users
  getUsers(): Observable<User[]> {
    const q = query(this.usersCollection, orderBy('name'));
    return collectionData(q, { idField: 'id' }).pipe(
      map((users: any[]) =>
        users.map((user) => ({
          ...user,
          createdAt: user.createdAt?.toDate?.()?.toISOString() || user.createdAt,
          updatedAt: user.updatedAt?.toDate?.()?.toISOString() || user.updatedAt,
          lastLogin: user.lastLogin?.toDate?.()?.toISOString() || user.lastLogin
        }))
      )
    ) as Observable<User[]>;
  }

  // Get users by role
  getUsersByRole(role: Role): Observable<User[]> {
    const q = query(this.usersCollection, where('role', '==', role), orderBy('name'));
    return collectionData(q, { idField: 'id' }) as Observable<User[]>;
  }

  // Get single user
  getUser(id: string): Observable<User | undefined> {
    const docRef = doc(this.firestore, 'users', id);
    return docData(docRef, { idField: 'id' }).pipe(
      map((user: any) => {
        if (!user) return undefined;
        return {
          ...user,
          createdAt: user.createdAt?.toDate?.()?.toISOString() || user.createdAt,
          updatedAt: user.updatedAt?.toDate?.()?.toISOString() || user.updatedAt,
          lastLogin: user.lastLogin?.toDate?.()?.toISOString() || user.lastLogin
        } as User;
      })
    );
  }

  // Create new user
  async createUser(userData: Partial<User>, createdBy: string): Promise<string> {
    const permissions = this.getDefaultPermissions(userData.role!);

    const newUser = {
      ...userData,
      permissions,
      isActive: userData.isActive !== undefined ? userData.isActive : true,
      createdAt: Timestamp.now(),
      updatedAt: Timestamp.now(),
      createdBy
    };

    if (userData.id) {
      const docRef = doc(this.firestore, 'users', userData.id);
      await setDoc(docRef, newUser);
      return userData.id;
    } else {
      const docRef = await addDoc(this.usersCollection, newUser);
      return docRef.id;
    }
  }

  // Update user
  async updateUser(id: string, userData: Partial<User>): Promise<void> {
    const docRef = doc(this.firestore, 'users', id);
    const updateData: any = {
      ...userData,
      updatedAt: Timestamp.now()
    };

    // If role is changed, update permissions
    if (userData.role) {
      updateData.permissions = this.getDefaultPermissions(userData.role);
    }

    await updateDoc(docRef, updateData);
  }

  // Update user permissions
  async updateUserPermissions(id: string, permissions: UserPermissions): Promise<void> {
    const docRef = doc(this.firestore, 'users', id);
    await updateDoc(docRef, {
      permissions,
      updatedAt: Timestamp.now()
    });
  }

  // Delete user
  async deleteUser(id: string): Promise<void> {
    const docRef = doc(this.firestore, 'users', id);
    await deleteDoc(docRef);
  }

  // Activate/Deactivate user
  async toggleUserStatus(id: string, isActive: boolean): Promise<void> {
    const docRef = doc(this.firestore, 'users', id);
    await updateDoc(docRef, {
      isActive,
      updatedAt: Timestamp.now()
    });
  }

  // Batch operations
  async batchDeleteUsers(userIds: string[]): Promise<void> {
    const deletePromises = userIds.map((id) => this.deleteUser(id));
    await Promise.all(deletePromises);
  }

  async batchUpdateUserRole(userIds: string[], role: Role): Promise<void> {
    const permissions = this.getDefaultPermissions(role);
    const updatePromises = userIds.map((id) => {
      const docRef = doc(this.firestore, 'users', id);
      return updateDoc(docRef, {
        role,
        permissions,
        updatedAt: Timestamp.now()
      });
    });
    await Promise.all(updatePromises);
  }

  // Check if user exists by email or NIDN
  async checkUserExists(email: string, nidn: string, excludeId?: string): Promise<boolean> {
    const emailQuery = query(this.usersCollection, where('email', '==', email));
    const nidnQuery = query(this.usersCollection, where('nidn', '==', nidn));

    const [emailSnapshot, nidnSnapshot] = await Promise.all([
      getDocs(emailQuery),
      getDocs(nidnQuery)
    ]);

    const existingUsers = [
      ...emailSnapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() })),
      ...nidnSnapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }))
    ];

    if (excludeId) {
      return existingUsers.some((user: any) => user.id !== excludeId);
    }

    return existingUsers.length > 0;
  }

  // Get default permissions for a role
  getDefaultPermissions(role: Role): UserPermissions {
    const permissions: UserPermissions = {};
    const rolePerms = ROLE_PERMISSIONS[role] || [];

    rolePerms.forEach((perm) => {
      permissions[perm] = true;
    });

    return permissions;
  }

  // Check if user has specific permission
  hasPermission(user: User, permission: Permission): boolean {
    if (user.role === 'ADMIN') return true;
    return user.permissions?.[permission] === true;
  }

  // Get statistics
  async getUserStatistics(): Promise<{
    total: number;
    active: number;
    inactive: number;
    byRole: Record<Role, number>;
  }> {
    const usersSnapshot = await getDocs(this.usersCollection);
    const users = usersSnapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() } as User));

    const stats = {
      total: users.length,
      active: users.filter((u) => u.isActive !== false).length,
      inactive: users.filter((u) => u.isActive === false).length,
      byRole: {
        ADMIN: users.filter((u) => u.role === 'ADMIN').length,
        DOSEN: users.filter((u) => u.role === 'DOSEN').length,
        REVIEWER: users.filter((u) => u.role === 'REVIEWER').length,
        WAREK1: users.filter((u) => u.role === 'WAREK1').length,
        WAREK2: users.filter((u) => u.role === 'WAREK2').length
      }
    };

    return stats;
  }
}
