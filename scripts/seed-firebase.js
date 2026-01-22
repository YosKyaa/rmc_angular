// Script untuk seed initial data ke Firestore
// Run: node scripts/seed-firebase.js

const { initializeApp } = require('firebase/app');
const { getFirestore, collection, doc, setDoc, Timestamp } = require('firebase/firestore');

// Firebase config - sesuaikan dengan environment.ts
const firebaseConfig = {
  apiKey: "AIzaSyDrBzerWsGYcOyx10NjrqpTlUH9x3VIEDk",
  authDomain: "rmc-system-8e7c6.firebaseapp.com",
  projectId: "rmc-system-8e7c6",
  storageBucket: "rmc-system-8e7c6.firebasestorage.app",
  messagingSenderId: "856348764131",
  appId: "1:856348764131:web:43b16b123e5ae91f0fa2d6"
};

console.log('🔥 Initializing Firebase...');
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

// Data users untuk seed
const users = [
  {
    id: 'admin001',
    name: 'Administrator',
    email: 'admin@rmc.ac.id',
    nidn: '0123456789',
    phone: '081234567890',
    prodi: 'Administrasi',
    role: 'ADMIN',
    isActive: true,
    permissions: {
      view_proposals: true,
      create_proposals: true,
      edit_proposals: true,
      delete_proposals: true,
      review_proposals: true,
      approve_proposals: true,
      manage_users: true,
      manage_roles: true,
      view_reports: true,
      manage_announcements: true,
      manage_disbursement: true
    },
    createdBy: 'system'
  },
  {
    id: 'dosen001',
    name: 'Dr. Budi Santoso, M.Kom',
    email: 'budi.santoso@rmc.ac.id',
    nidn: '0987654321',
    phone: '081234567891',
    prodi: 'Teknik Informatika',
    role: 'DOSEN',
    isActive: true,
    permissions: {
      view_proposals: true,
      create_proposals: true,
      edit_proposals: true,
      view_reports: true
    },
    createdBy: 'system'
  },
  {
    id: 'dosen002',
    name: 'Prof. Dr. Siti Nurhaliza, M.T',
    email: 'siti.nurhaliza@rmc.ac.id',
    nidn: '1122334455',
    phone: '081234567892',
    prodi: 'Teknik Elektro',
    role: 'DOSEN',
    isActive: true,
    permissions: {
      view_proposals: true,
      create_proposals: true,
      edit_proposals: true,
      view_reports: true
    },
    createdBy: 'system'
  },
  {
    id: 'reviewer001',
    name: 'Dr. Ahmad Dahlan, M.Sc',
    email: 'ahmad.dahlan@rmc.ac.id',
    nidn: '2233445566',
    phone: '081234567893',
    prodi: 'Teknik Kimia',
    role: 'REVIEWER',
    isActive: true,
    permissions: {
      view_proposals: true,
      review_proposals: true,
      view_reports: true
    },
    createdBy: 'system'
  },
  {
    id: 'warek1_001',
    name: 'Prof. Dr. Ir. Bambang Susilo, M.T',
    email: 'warek1@rmc.ac.id',
    nidn: '3344556677',
    phone: '081234567894',
    prodi: 'Rektorat',
    role: 'WAREK1',
    isActive: true,
    permissions: {
      view_proposals: true,
      review_proposals: true,
      approve_proposals: true,
      view_reports: true
    },
    createdBy: 'system'
  },
  {
    id: 'warek2_001',
    name: 'Dr. Ir. Dewi Kusuma, M.M',
    email: 'warek2@rmc.ac.id',
    nidn: '4455667788',
    phone: '081234567895',
    prodi: 'Rektorat',
    role: 'WAREK2',
    isActive: true,
    permissions: {
      view_proposals: true,
      approve_proposals: true,
      view_reports: true,
      manage_disbursement: true
    },
    createdBy: 'system'
  }
];

// Data proposals untuk seed (sesuai MockDbService)
const proposals = [
  {
    id: 'PRP-001',
    title: 'Sistem Monitoring Udara Kampus Berbasis IoT',
    userId: 'dosen001',
    prodi: 'Teknik Informatika',
    researchType: 'Penelitian Terapan',
    topic: 'Pemanfaatan IoT untuk kualitas udara',
    category: 'Teknologi Informasi dan Komunikasi',
    tkt: 'TKT2',
    mainTarget: 'Prototype sensor dan dashboard',
    statusCode: 'S07',
    reviewerId: 'reviewer001',
    reviewNotes: 'Validasi kalibrasi sensor sebelum demo.',
    funds: {
      requested: 120000000,
      approved: 100000000,
      bank: { bankName: 'BCA', accountName: 'Dr. Budi Santoso', accountNumber: '1234567890' }
    },
    approvalReviewer: true,
    approvalViceRector1: true,
    approvalViceRector2: false,
    markAsRevised1: false,
    markAsRevised2: false,
    documents: {
      Proposal: {
        type: 'Proposal',
        fileName: 'proposal_iot_udara.pdf',
        uploadedAt: new Date().toISOString()
      }
    },
    monev: { fileName: '', comment: '', verified: false },
    finalReport: { fileName: '', approved: false },
    notes: 'Menunggu konfirmasi Warek II.',
    flags: []
  },
  {
    id: 'PRP-002',
    title: 'Optimasi Turbin Angin Skala Mikro',
    userId: 'dosen002',
    prodi: 'Teknik Elektro',
    researchType: 'Penelitian Dasar',
    topic: 'Energi terbarukan kampus',
    category: 'Energi',
    tkt: 'TKT1',
    mainTarget: 'Model konseptual turbin',
    statusCode: 'S02',
    reviewerId: 'reviewer001',
    reviewNotes: '',
    funds: { requested: 95000000 },
    approvalReviewer: false,
    approvalViceRector1: false,
    approvalViceRector2: false,
    markAsRevised1: false,
    markAsRevised2: false,
    documents: {
      Proposal: {
        type: 'Proposal',
        fileName: 'proposal_turbin_angin.pdf',
        uploadedAt: new Date().toISOString()
      }
    },
    monev: {},
    finalReport: {},
    flags: []
  },
  {
    id: 'PRP-003',
    title: 'Beton Ringan untuk Infrastruktur Hijau',
    userId: 'dosen001',
    prodi: 'Teknik Informatika',
    researchType: 'Penelitian Terapan',
    topic: 'Material konstruksi ramah lingkungan',
    category: 'Material Maju',
    tkt: 'TKT3',
    mainTarget: 'Uji beban laboratorium',
    statusCode: 'S03',
    reviewerId: 'reviewer001',
    reviewNotes: 'Lengkapi data uji tekan sampel B.',
    funds: { requested: 150000000 },
    approvalReviewer: false,
    approvalViceRector1: false,
    approvalViceRector2: false,
    markAsRevised1: true,
    markAsRevised2: false,
    documents: {
      Proposal: {
        type: 'Proposal',
        fileName: 'proposal_beton_ringan.pdf',
        uploadedAt: new Date().toISOString()
      }
    },
    monev: {},
    finalReport: {},
    notes: 'Revisi tahap 1 sedang disiapkan.',
    flags: []
  }
];

async function seedProposals() {
  console.log('\n📝 Seeding proposals...\n');
  
  let successCount = 0;
  let errorCount = 0;

  for (const proposal of proposals) {
    try {
      const { id, ...proposalData } = proposal;
      const proposalDoc = {
        ...proposalData,
        createdAt: Timestamp.now(),
        updatedAt: Timestamp.now()
      };
      
      await setDoc(doc(db, 'proposals', id), proposalDoc);
      console.log(`✅ Proposal created: ${proposal.title} - ID: ${id}`);
      successCount++;
    } catch (error) {
      console.error(`❌ Error creating proposal ${proposal.title}:`, error.message);
      errorCount++;
    }
  }

  console.log('\n' + '='.repeat(60));
  console.log(`✅ Successfully created: ${successCount} proposals`);
  if (errorCount > 0) {
    console.log(`❌ Failed: ${errorCount} proposals`);
  }
  console.log('='.repeat(60) + '\n');
}

async function seedUsers() {
  console.log('\n📝 Seeding users...\n');
  
  let successCount = 0;
  let errorCount = 0;

  for (const user of users) {
    try {
      const { id, ...userData } = user;
      const userDoc = {
        ...userData,
        createdAt: Timestamp.now(),
        updatedAt: Timestamp.now()
      };
      
      await setDoc(doc(db, 'users', id), userDoc);
      console.log(`✅ User created: ${user.name} (${user.role}) - ID: ${id}`);
      successCount++;
    } catch (error) {
      console.error(`❌ Error creating user ${user.name}:`, error.message);
      errorCount++;
    }
  }

  console.log('\n' + '='.repeat(60));
  console.log(`✅ Successfully created: ${successCount} users`);
  if (errorCount > 0) {
    console.log(`❌ Failed: ${errorCount} users`);
  }
  console.log('='.repeat(60) + '\n');
}

async function testConnection() {
  console.log('\n🔍 Testing Firestore connection...\n');
  
  try {
    const testDoc = doc(db, '_test_', 'connection');
    await setDoc(testDoc, { 
      test: true, 
      timestamp: Timestamp.now() 
    });
    console.log('✅ Firestore connection successful!\n');
    return true;
  } catch (error) {
    console.error('❌ Firestore connection failed:', error.message);
    console.error('\n💡 Tips:');
    console.error('1. Check your internet connection');
    console.error('2. Verify Firebase config in firebaseConfig');
    console.error('3. Make sure Firestore is enabled in Firebase Console');
    console.error('4. Check Firestore security rules\n');
    return false;
  }
}

// Main execution
async function main() {
  console.log('\n' + '='.repeat(60));
  console.log('🔥 FIREBASE SEEDING SCRIPT');
  console.log('='.repeat(60));

  const connected = await testConnection();
  
  if (!connected) {
    console.log('❌ Aborting due to connection error\n');
    process.exit(1);
  }

  await seedUsers();
  await seedProposals();

  console.log('🎉 Seeding completed!\n');
  console.log('📌 Next steps:');
  console.log('1. Open Firebase Console: https://console.firebase.google.com/');
  console.log('2. Navigate to Firestore Database');
  console.log('3. Verify users collection has data');
  console.log('4. Run your app: npm start');
  console.log('5. Navigate to: http://localhost:4200/rmc/admin/users\n');

  process.exit(0);
}

main().catch((error) => {
  console.error('\n❌ Fatal error:', error);
  process.exit(1);
});
