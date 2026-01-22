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
  setDoc
} from '@angular/fire/firestore';
import { Observable, from, map } from 'rxjs';
import { Proposal, ProposalStatusCode, Role, User } from './types';

@Injectable({
  providedIn: 'root'
})
export class FirestoreService {
  private firestore = inject(Firestore);
  private proposalsCollection = collection(this.firestore, 'proposals');
  private usersCollection = collection(this.firestore, 'users');

  // Convert Timestamp to Date/string helper
  private convertDates(proposal: any): Proposal { // Using any for raw data
    return {
      ...proposal,
      createdAt: proposal.createdAt?.toDate?.()?.toISOString() || proposal.createdAt,
      updatedAt: proposal.updatedAt?.toDate?.()?.toISOString() || proposal.updatedAt,
      // Handle nested dates if necessary (e.g. funds.disbursedAt)
    } as Proposal;
  }

  getProposals(): Observable<Proposal[]> {
    const q = query(this.proposalsCollection, orderBy('updatedAt', 'desc'));
    return collectionData(q, { idField: 'id' }).pipe(
      map(proposals => proposals.map(p => this.convertDates(p)))
    );
  }

  getProposalsByRole(role: Role, userId: string): Observable<Proposal[]> {
    // SIMPLIFIED VERSION: Get all proposals and filter client-side
    // This avoids Firestore composite index requirements
    // Good for small-medium datasets (< 1000 proposals)
    
    return collectionData(this.proposalsCollection, { idField: 'id' }).pipe(
      map(proposals => proposals.map(p => this.convertDates(p))),
      map(proposals => {
        // Filter based on role
        let filtered = proposals;
        
        if (role === 'ADMIN') {
          // Admin sees all
          filtered = proposals;
        } else if (role === 'WAREK1' || role === 'WAREK2') {
          // Warek sees submitted proposals (not drafts)
          filtered = proposals.filter(p => p.statusCode !== 'S01');
        } else if (role === 'REVIEWER') {
          // Reviewer sees assigned proposals
          filtered = proposals.filter(p => p.reviewerId === userId);
        } else { // DOSEN
          // Dosen sees own proposals only
          filtered = proposals.filter(p => p.userId === userId);
        }
        
        // Sort by updatedAt descending (newest first)
        return filtered.sort((a, b) => {
          const dateA = new Date(a.updatedAt || a.createdAt).getTime();
          const dateB = new Date(b.updatedAt || b.createdAt).getTime();
          return dateB - dateA; // Descending
        });
      })
    );
  }
  
  // Alternative: Server-side filtering with indexes (for large datasets)
  // Uncomment and use this if you create Firestore indexes
  /*
  getProposalsByRoleWithIndex(role: Role, userId: string): Observable<Proposal[]> {
    let q;

    if (role === 'ADMIN') {
      q = query(this.proposalsCollection, orderBy('updatedAt', 'desc'));
    } else if (role === 'WAREK1' || role === 'WAREK2') {
      // NOTE: Requires composite index on (statusCode, updatedAt)
      q = query(this.proposalsCollection, where('statusCode', '!=', 'S01'), orderBy('updatedAt', 'desc'));
    } else if (role === 'REVIEWER') {
      // NOTE: Requires composite index on (reviewerId, updatedAt)
      q = query(this.proposalsCollection, where('reviewerId', '==', userId), orderBy('updatedAt', 'desc'));
    } else { // DOSEN
      // NOTE: Requires composite index on (userId, updatedAt)
      q = query(this.proposalsCollection, where('userId', '==', userId), orderBy('updatedAt', 'desc'));
    }
    
    return collectionData(q, { idField: 'id' }).pipe(
      map(proposals => proposals.map(p => this.convertDates(p)))
    );
  }
  */
  
  // Alternative: Get all and filter client side (easier for small datasets initially)
  getAllProposalsRaw(): Observable<Proposal[]> {
     return collectionData(this.proposalsCollection, { idField: 'id' }).pipe(
      map(proposals => proposals.map(p => this.convertDates(p)))
    );
  }

  getProposal(id: string): Observable<Proposal | undefined> {
    const docRef = doc(this.firestore, 'proposals', id);
    return docData(docRef, { idField: 'id' }).pipe(
      map(p => p ? this.convertDates(p) : undefined)
    );
  }

  async addProposal(proposal: Omit<Proposal, 'id'>): Promise<string> {
    const docRef = await addDoc(this.proposalsCollection, {
      ...proposal,
      createdAt: Timestamp.now(),
      updatedAt: Timestamp.now()
    });
    return docRef.id;
  }

  async updateProposal(id: string, data: Partial<Proposal>): Promise<void> {
    const docRef = doc(this.firestore, 'proposals', id);
    await updateDoc(docRef, {
      ...data,
      updatedAt: Timestamp.now()
    });
  }

  async deleteProposal(id: string): Promise<void> {
    const docRef = doc(this.firestore, 'proposals', id);
    await deleteDoc(docRef);
  }

  // --- User Management ---

  getUsers(): Observable<User[]> {
    const q = query(this.usersCollection, orderBy('name'));
    return collectionData(q, { idField: 'id' }) as Observable<User[]>;
  }

  getUser(id: string): Observable<User | undefined> {
    const docRef = doc(this.firestore, 'users', id);
    return docData(docRef, { idField: 'id' }) as Observable<User | undefined>;
  }

  async createUser(user: User): Promise<void> {
    // Use setDoc to specify ID if provided, or addDoc if not
    if (user.id) {
      const docRef = doc(this.firestore, 'users', user.id);
      await setDoc(docRef, user);
    } else {
      await addDoc(this.usersCollection, user);
    }
  }

  async updateUserRole(id: string, role: Role): Promise<void> {
    const docRef = doc(this.firestore, 'users', id);
    await updateDoc(docRef, { role });
  }
  
  async deleteUser(id: string): Promise<void> {
    const docRef = doc(this.firestore, 'users', id);
    await deleteDoc(docRef);
  }

  // --- WORKFLOW OPERATIONS ---

  /**
   * Submit proposal (change status from Draft S01 to Submitted S02)
   */
  async submitProposal(id: string): Promise<void> {
    await this.updateProposal(id, {
      statusCode: 'S02'
    });
  }

  /**
   * Reviewer updates - approve or request revision
   */
  async updateReview(id: string, payload: {
    action: 'approve' | 'revision';
    notes?: string;
    markAsRevised1?: boolean;
    markAsRevised2?: boolean;
  }): Promise<void> {
    const docRef = doc(this.firestore, 'proposals', id);
    
    if (payload.action === 'approve') {
      await updateDoc(docRef, {
        reviewNotes: payload.notes || '',
        approvalReviewer: true,
        markAsRevised1: false,
        markAsRevised2: false,
        statusCode: 'S03', // Reviewed & Approved
        updatedAt: Timestamp.now()
      });
    } else {
      // Request revision
      await updateDoc(docRef, {
        reviewNotes: payload.notes || '',
        markAsRevised1: payload.markAsRevised1 || false,
        markAsRevised2: payload.markAsRevised2 || false,
        statusCode: 'S04', // Revision Requested
        updatedAt: Timestamp.now()
      });
    }
  }

  /**
   * Warek approval (Warek 1 or Warek 2)
   */
  async updateApproval(id: string, payload: {
    approvalField: 'approvalViceRector1' | 'approvalViceRector2';
    approved: boolean;
    statusCode?: ProposalStatusCode;
  }): Promise<void> {
    const docRef = doc(this.firestore, 'proposals', id);
    
    const updateData: any = {
      [payload.approvalField]: payload.approved,
      updatedAt: Timestamp.now()
    };

    // Set status based on approval
    if (payload.statusCode) {
      updateData.statusCode = payload.statusCode;
    } else {
      // Auto-determine status
      if (payload.approvalField === 'approvalViceRector1') {
        updateData.statusCode = payload.approved ? 'S06' : 'S03'; // Approved or back to review
      } else {
        updateData.statusCode = payload.approved ? 'S07' : 'S03'; // Approved for disbursement or back
      }
    }

    await updateDoc(docRef, updateData);
  }

  /**
   * Disbursement - update bank info and mark as disbursed
   */
  async updateDisbursement(id: string, payload: {
    bank: {
      bankName: string;
      accountName: string;
      accountNumber: string;
    };
    statusCode?: ProposalStatusCode;
  }): Promise<void> {
    const docRef = doc(this.firestore, 'proposals', id);
    
    await updateDoc(docRef, {
      'funds.bank': payload.bank,
      'funds.disbursedAt': Timestamp.now().toDate().toISOString(),
      statusCode: payload.statusCode || 'S08', // Disbursed
      updatedAt: Timestamp.now()
    });
  }

  /**
   * Upload Monev (Monitoring & Evaluation) document
   */
  async uploadMonev(id: string, payload: {
    fileName: string;
    comment?: string;
  }): Promise<void> {
    const docRef = doc(this.firestore, 'proposals', id);
    
    await updateDoc(docRef, {
      'documents.Monev': {
        type: 'Monev',
        fileName: payload.fileName,
        uploadedAt: Timestamp.now().toDate().toISOString(),
        description: payload.comment || 'Laporan Monitoring & Evaluasi'
      },
      statusCode: 'S09', // Monev Uploaded
      updatedAt: Timestamp.now()
    });
  }

  /**
   * Verify Monev document
   */
  async verifyMonev(id: string, comment: string): Promise<void> {
    const docRef = doc(this.firestore, 'proposals', id);
    
    await updateDoc(docRef, {
      'monev.comment': comment,
      'monev.verified': true,
      statusCode: 'S10', // Monev Verified
      updatedAt: Timestamp.now()
    });
  }

  /**
   * Upload Final Report
   */
  async uploadFinalReport(id: string, payload: {
    fileName: string;
  }): Promise<void> {
    const docRef = doc(this.firestore, 'proposals', id);
    
    await updateDoc(docRef, {
      'documents.FinalReport': {
        type: 'FinalReport',
        fileName: payload.fileName,
        uploadedAt: Timestamp.now().toDate().toISOString(),
        description: 'Laporan Akhir Penelitian'
      },
      statusCode: 'S11', // Final Report Uploaded
      updatedAt: Timestamp.now()
    });
  }

  /**
   * Complete proposal (final approval of final report)
   */
  async completeProposal(id: string): Promise<void> {
    const docRef = doc(this.firestore, 'proposals', id);
    
    await updateDoc(docRef, {
      'finalReport.approved': true,
      statusCode: 'S13', // Completed
      updatedAt: Timestamp.now()
    });
  }

  /**
   * Assign reviewer to proposal
   */
  async assignReviewer(id: string, reviewerId: string): Promise<void> {
    const docRef = doc(this.firestore, 'proposals', id);
    
    await updateDoc(docRef, {
      reviewerId,
      statusCode: 'S02', // Keep as submitted, now has reviewer
      updatedAt: Timestamp.now()
    });
  }
}
