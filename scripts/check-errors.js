#!/usr/bin/env node

/**
 * Error Check Script
 * Comprehensive error checking for the Citizen Hub project
 */

const fs = require('fs');
const path = require('path');

console.log('🔍 Checking Citizen Hub for errors...\n');

const errors = [];
const warnings = [];

// Check for common issues
function checkFile(filePath, checks) {
  if (!fs.existsSync(filePath)) {
    errors.push(`❌ File not found: ${filePath}`);
    return;
  }

  const content = fs.readFileSync(filePath, 'utf8');
  
  checks.forEach(check => {
    if (check.test(content)) {
      if (check.type === 'error') {
        errors.push(`❌ ${check.message} in ${filePath}`);
      } else {
        warnings.push(`⚠️  ${check.message} in ${filePath}`);
      }
    }
  });
}

// Define checks
const commonChecks = [
  {
    test: (content) => content.includes('console.log('),
    message: 'Console.log found (should be removed in production)',
    type: 'warning'
  },
  {
    test: (content) => content.includes('debugger;'),
    message: 'Debugger statement found',
    type: 'error'
  },
  {
    test: (content) => content.includes('TODO:') || content.includes('FIXME:'),
    message: 'TODO/FIXME comment found',
    type: 'warning'
  },
  {
    test: (content) => content.includes('import.*from.*react-icons/fi.*FiUser'),
    message: 'Potentially unused FiUser import',
    type: 'warning'
  }
];

const jsxChecks = [
  {
    test: (content) => content.includes('href="#"') && content.includes('<a '),
    message: 'Empty href attribute in anchor tag',
    type: 'error'
  },
  {
    test: (content) => content.includes('onClick') && !content.includes('onKeyDown'),
    message: 'onClick without onKeyDown (accessibility issue)',
    type: 'warning'
  }
];

// Check all source files
const srcDir = path.join(__dirname, '..', 'src');
const componentsDir = path.join(srcDir, 'components');

if (fs.existsSync(srcDir)) {
  // Check main files
  checkFile(path.join(srcDir, 'App.js'), commonChecks);
  checkFile(path.join(srcDir, 'index.js'), commonChecks);
  
  // Check components
  if (fs.existsSync(componentsDir)) {
    const componentFiles = fs.readdirSync(componentsDir).filter(file => file.endsWith('.js'));
    componentFiles.forEach(file => {
      const filePath = path.join(componentsDir, file);
      checkFile(filePath, [...commonChecks, ...jsxChecks]);
    });
  }
}

// Check package.json
checkFile(path.join(__dirname, '..', 'package.json'), [
  {
    test: (content) => !content.includes('"react":'),
    message: 'React dependency not found',
    type: 'error'
  },
  {
    test: (content) => !content.includes('"tailwindcss":'),
    message: 'Tailwind CSS dependency not found',
    type: 'error'
  }
]);

// Check Tailwind config
checkFile(path.join(__dirname, '..', 'tailwind.config.js'), [
  {
    test: (content) => !content.includes('content:'),
    message: 'Tailwind content configuration missing',
    type: 'error'
  }
]);

// Report results
console.log('📊 Error Check Results:\n');

if (errors.length === 0 && warnings.length === 0) {
  console.log('✅ No errors or warnings found!');
  console.log('🎉 The codebase is clean and ready for production.');
} else {
  if (errors.length > 0) {
    console.log('🚨 ERRORS FOUND:');
    errors.forEach(error => console.log(`   ${error}`));
    console.log('');
  }
  
  if (warnings.length > 0) {
    console.log('⚠️  WARNINGS FOUND:');
    warnings.forEach(warning => console.log(`   ${warning}`));
    console.log('');
  }
}

// Summary
console.log(`📈 Summary:`);
console.log(`   • Errors: ${errors.length}`);
console.log(`   • Warnings: ${warnings.length}`);
console.log(`   • Status: ${errors.length === 0 ? '✅ PASS' : '❌ FAIL'}`);

if (errors.length > 0) {
  process.exit(1);
}

