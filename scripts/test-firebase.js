// Script untuk test koneksi Firebase
// Run: node scripts/test-firebase.js

const { initializeApp } = require('firebase/app');
const { getFirestore, collection, getDocs, doc, getDoc } = require('firebase/firestore');

const firebaseConfig = {
  apiKey: "AIzaSyDrBzerWsGYcOyx10NjrqpTlUH9x3VIEDk",
  authDomain: "rmc-system-8e7c6.firebaseapp.com",
  projectId: "rmc-system-8e7c6",
  storageBucket: "rmc-system-8e7c6.firebasestorage.app",
  messagingSenderId: "856348764131",
  appId: "1:856348764131:web:43b16b123e5ae91f0fa2d6"
};

console.log('\n' + '='.repeat(60));
console.log('🔥 FIREBASE CONNECTION TEST');
console.log('='.repeat(60) + '\n');

console.log('📋 Firebase Config:');
console.log(`   Project ID: ${firebaseConfig.projectId}`);
console.log(`   Auth Domain: ${firebaseConfig.authDomain}\n`);

try {
  console.log('🔄 Initializing Firebase...');
  const app = initializeApp(firebaseConfig);
  const db = getFirestore(app);
  console.log('✅ Firebase initialized successfully!\n');

  async function testFirestore() {
    console.log('🔍 Testing Firestore Database...\n');

    try {
      // Test 1: Read users collection
      console.log('📖 Reading users collection...');
      const usersSnapshot = await getDocs(collection(db, 'users'));
      console.log(`✅ Found ${usersSnapshot.size} users\n`);

      if (usersSnapshot.size > 0) {
        console.log('👥 Users List:');
        console.log('─'.repeat(60));
        usersSnapshot.forEach((doc) => {
          const user = doc.data();
          console.log(`   ID: ${doc.id}`);
          console.log(`   Name: ${user.name}`);
          console.log(`   Email: ${user.email}`);
          console.log(`   Role: ${user.role}`);
          console.log(`   NIDN: ${user.nidn}`);
          console.log(`   Active: ${user.isActive !== false ? '✓' : '✗'}`);
          console.log('   ' + '─'.repeat(58));
        });
      } else {
        console.log('\n⚠️  No users found in database');
        console.log('💡 Run seed script: node scripts/seed-firebase.js\n');
      }

      // Test 2: Count other collections
      console.log('\n📊 Database Statistics:');
      console.log('─'.repeat(60));

      const proposalsSnapshot = await getDocs(collection(db, 'proposals'));
      console.log(`   Proposals: ${proposalsSnapshot.size}`);

      const announcementsSnapshot = await getDocs(collection(db, 'announcements'));
      console.log(`   Announcements: ${announcementsSnapshot.size}`);

      console.log('─'.repeat(60));

      // Summary
      console.log('\n' + '='.repeat(60));
      console.log('✅ FIREBASE CONNECTION TEST PASSED!');
      console.log('='.repeat(60) + '\n');

      console.log('📌 Status:');
      console.log('   ✅ Firebase initialized');
      console.log('   ✅ Firestore connected');
      console.log('   ✅ Database readable');
      console.log(`   ${usersSnapshot.size > 0 ? '✅' : '⚠️ '} Users collection ${usersSnapshot.size > 0 ? 'populated' : 'empty'}\n`);

      if (usersSnapshot.size === 0) {
        console.log('⚠️  WARNING: No users in database!');
        console.log('   Run: node scripts/seed-firebase.js\n');
      } else {
        console.log('🎉 Your Firebase setup is working correctly!\n');
        console.log('📌 Next steps:');
        console.log('   1. Run: npm start');
        console.log('   2. Navigate to: http://localhost:4200/rmc/admin/users');
        console.log('   3. You should see all users listed\n');
      }

      process.exit(0);
    } catch (error) {
      console.error('\n❌ Firestore Error:', error.code || error.message);
      
      if (error.code === 'permission-denied') {
        console.error('\n💡 Permission Denied - Possible solutions:');
        console.error('   1. Check Firestore Security Rules');
        console.error('   2. For testing, set rules to: allow read, write: if true;');
        console.error('   3. Open: https://console.firebase.google.com/');
        console.error('   4. Go to: Firestore Database → Rules');
      } else if (error.code === 'unavailable') {
        console.error('\n💡 Service Unavailable - Check:');
        console.error('   1. Internet connection');
        console.error('   2. Firestore is enabled in Firebase Console');
        console.error('   3. Firebase project is active');
      } else {
        console.error('\n💡 Troubleshooting:');
        console.error('   1. Verify Firebase config is correct');
        console.error('   2. Check if Firestore Database is created');
        console.error('   3. Review Firestore Security Rules');
      }
      
      process.exit(1);
    }
  }

  testFirestore();

} catch (error) {
  console.error('❌ Firebase Initialization Error:', error.message);
  console.error('\n💡 Check:');
  console.error('   1. Firebase config is correct');
  console.error('   2. Internet connection');
  console.error('   3. Firebase project exists\n');
  process.exit(1);
}
