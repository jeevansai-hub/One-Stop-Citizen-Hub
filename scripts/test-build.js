#!/usr/bin/env node

/**
 * Test Build Script
 * Runs a quick build test to ensure everything compiles correctly
 */

const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

console.log('🔍 Testing Citizen Hub Build...\n');

try {
  // Check if package.json exists
  if (!fs.existsSync('package.json')) {
    throw new Error('package.json not found. Are you in the correct directory?');
  }

  // Check if node_modules exists
  if (!fs.existsSync('node_modules')) {
    console.log('📦 Installing dependencies...');
    execSync('npm install', { stdio: 'inherit' });
  }

  // Run build
  console.log('🏗️  Building project...');
  execSync('npm run build', { stdio: 'inherit' });

  // Check if build directory exists
  if (fs.existsSync('build')) {
    console.log('✅ Build successful!');
    console.log('📁 Build files created in ./build directory');
    
    // Check build size
    const buildPath = path.join(__dirname, '..', 'build');
    const stats = fs.statSync(buildPath);
    console.log(`📊 Build directory size: ${(stats.size / 1024 / 1024).toFixed(2)} MB`);
  } else {
    throw new Error('Build directory not created');
  }

  console.log('\n🎉 All tests passed! The application is ready for deployment.');
  console.log('\n📋 Next steps:');
  console.log('   • Run "npm start" to start development server');
  console.log('   • Run "npm run build" to create production build');
  console.log('   • Deploy the build folder to your hosting service');

} catch (error) {
  console.error('❌ Build test failed:', error.message);
  process.exit(1);
}

