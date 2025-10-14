#!/usr/bin/env node

/**
 * Setup Demo Users for Feedback360
 *
 * This script creates demo admin and student accounts properly using Supabase Auth API.
 * Run this once to set up your demo accounts.
 *
 * Usage: node setup-demo-users.js
 */

import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://rqmdtlpepmwabmharvml.supabase.co';
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InJxbWR0bHBlcG13YWJtaGFydm1sIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjAwNzUwOTksImV4cCI6MjA3NTY1MTA5OX0.HUeVY-qrJDSCB4S8yesQSrg3gZDtlRA8AkTsQ_ouVoY';

const supabase = createClient(supabaseUrl, supabaseAnonKey);

async function createDemoUsers() {
  console.log('🚀 Setting up Feedback360 demo users...\n');

  // Admin User
  console.log('Creating admin user...');
  const { data: adminAuth, error: adminAuthError } = await supabase.auth.signUp({
    email: 'admin@feedback360.edu',
    password: 'admin123',
    options: {
      data: {
        name: 'Dr. Sarah Johnson',
        role: 'admin'
      }
    }
  });

  if (adminAuthError) {
    if (adminAuthError.message.includes('already registered')) {
      console.log('✓ Admin user already exists');
    } else {
      console.error('✗ Admin creation error:', adminAuthError.message);
    }
  } else {
    console.log('✓ Admin user created:', adminAuth.user.email);

    // Insert admin profile
    const { error: adminProfileError } = await supabase
      .from('users')
      .upsert({
        id: adminAuth.user.id,
        email: 'admin@feedback360.edu',
        name: 'Dr. Sarah Johnson',
        role: 'admin',
        department: 'Administration'
      });

    if (adminProfileError) {
      console.error('✗ Admin profile error:', adminProfileError.message);
    } else {
      console.log('✓ Admin profile created');
    }
  }

  // Student User
  console.log('\nCreating student user...');
  const { data: studentAuth, error: studentAuthError } = await supabase.auth.signUp({
    email: 'student@feedback360.edu',
    password: 'student123',
    options: {
      data: {
        name: 'John Smith',
        role: 'student'
      }
    }
  });

  if (studentAuthError) {
    if (studentAuthError.message.includes('already registered')) {
      console.log('✓ Student user already exists');
    } else {
      console.error('✗ Student creation error:', studentAuthError.message);
    }
  } else {
    console.log('✓ Student user created:', studentAuth.user.email);

    // Insert student profile
    const { error: studentProfileError } = await supabase
      .from('users')
      .upsert({
        id: studentAuth.user.id,
        email: 'student@feedback360.edu',
        name: 'John Smith',
        role: 'student',
        student_id: 'CS2025001',
        department: 'Computer Science'
      });

    if (studentProfileError) {
      console.error('✗ Student profile error:', studentProfileError.message);
    } else {
      console.log('✓ Student profile created');
    }
  }

  // Create sample mentors
  console.log('\n📚 Creating sample mentors...');
  const mentors = [
    { name: 'Dr. Emily Chen', department: 'Computer Science' },
    { name: 'Prof. Michael Brown', department: 'Computer Science' },
    { name: 'Dr. Lisa Anderson', department: 'Electrical Engineering' },
    { name: 'Prof. David Wilson', department: 'Mathematics' },
    { name: 'Dr. Jennifer Lee', department: 'Physics' }
  ];

  for (const mentor of mentors) {
    const { error } = await supabase
      .from('mentors')
      .upsert(mentor, { onConflict: 'name,department' });

    if (error) {
      console.error(`✗ Error creating ${mentor.name}:`, error.message);
    } else {
      console.log(`✓ Created mentor: ${mentor.name}`);
    }
  }

  console.log('\n✅ Demo setup complete!');
  console.log('\n📝 Login credentials:');
  console.log('   Admin:   admin@feedback360.edu / admin123');
  console.log('   Student: student@feedback360.edu / student123');
  console.log('\n🌐 Start the app with: npm run dev');

  process.exit(0);
}

createDemoUsers().catch((error) => {
  console.error('❌ Setup failed:', error);
  process.exit(1);
});
