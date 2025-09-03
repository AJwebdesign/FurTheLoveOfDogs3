#!/usr/bin/env node

/**
 * System Requirements Checker for Fur the Love of Dogs
 * Checks if all required software is installed and compatible
 */

const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

const REQUIREMENTS = {
  node: '20.0.0',
  python: '3.11.0',
  yarn: '1.22.0'
};

const colors = {
  green: '\x1b[32m',
  red: '\x1b[31m',
  yellow: '\x1b[33m',
  blue: '\x1b[34m',
  reset: '\x1b[0m',
  bold: '\x1b[1m'
};

function log(message, color = colors.reset) {
  console.log(`${color}${message}${colors.reset}`);
}

function compareVersions(version1, version2) {
  const parts1 = version1.split('.').map(Number);
  const parts2 = version2.split('.').map(Number);
  
  for (let i = 0; i < Math.max(parts1.length, parts2.length); i++) {
    const part1 = parts1[i] || 0;
    const part2 = parts2[i] || 0;
    
    if (part1 > part2) return 1;
    if (part1 < part2) return -1;
  }
  return 0;
}

function checkCommand(command, versionFlag = '--version', parser = null) {
  try {
    const output = execSync(`${command} ${versionFlag}`, { encoding: 'utf8', stdio: 'pipe' });
    if (parser) {
      return parser(output);
    }
    return output.trim();
  } catch (error) {
    return null;
  }
}

function checkNode() {
  log('📦 Checking Node.js...', colors.blue);
  
  const version = checkCommand('node', '--version', (output) => output.replace('v', ''));
  
  if (!version) {
    log('❌ Node.js not found', colors.red);
    log('   Please install Node.js 20+ from https://nodejs.org/', colors.yellow);
    return false;
  }
  
  if (compareVersions(version, REQUIREMENTS.node) >= 0) {
    log(`✅ Node.js ${version} (compatible)`, colors.green);
    return true;
  } else {
    log(`❌ Node.js ${version} found, but >= ${REQUIREMENTS.node} required`, colors.red);
    log('   Please upgrade Node.js from https://nodejs.org/', colors.yellow);
    return false;
  }
}

function checkPython() {
  log('🐍 Checking Python...', colors.blue);
  
  let version = checkCommand('python3', '--version', (output) => output.split(' ')[1]);
  
  if (!version) {
    version = checkCommand('python', '--version', (output) => output.split(' ')[1]);
  }
  
  if (!version) {
    log('❌ Python not found', colors.red);
    log('   Please install Python 3.11+ from https://python.org/', colors.yellow);
    return false;
  }
  
  if (compareVersions(version, REQUIREMENTS.python) >= 0) {
    log(`✅ Python ${version} (compatible)`, colors.green);
    return true;
  } else {
    log(`❌ Python ${version} found, but >= ${REQUIREMENTS.python} required`, colors.red);
    log('   Please upgrade Python from https://python.org/', colors.yellow);
    return false;
  }
}

function checkYarn() {
  log('🧶 Checking Yarn...', colors.blue);
  
  const version = checkCommand('yarn', '--version');
  
  if (!version) {
    log('❌ Yarn not found', colors.red);
    log('   Installing Yarn...', colors.yellow);
    try {
      execSync('npm install -g yarn', { stdio: 'inherit' });
      log('✅ Yarn installed successfully', colors.green);
      return true;
    } catch (error) {
      log('❌ Failed to install Yarn', colors.red);
      log('   Please install manually: npm install -g yarn', colors.yellow);
      return false;
    }
  }
  
  if (compareVersions(version, REQUIREMENTS.yarn) >= 0) {
    log(`✅ Yarn ${version} (compatible)`, colors.green);
    return true;
  } else {
    log(`❌ Yarn ${version} found, but >= ${REQUIREMENTS.yarn} required`, colors.red);
    return false;
  }
}

function checkMongoDB() {
  log('🍃 Checking MongoDB...', colors.blue);
  
  const version = checkCommand('mongod', '--version', (output) => {
    const match = output.match(/v(\d+\.\d+\.\d+)/);
    return match ? match[1] : null;
  });
  
  if (!version) {
    log('❌ MongoDB not found', colors.red);
    log('   Please install MongoDB from https://mongodb.com/try/download/community', colors.yellow);
    log('   Or use MongoDB Atlas (cloud) for easier setup', colors.yellow);
    return false;
  }
  
  log(`✅ MongoDB ${version} found`, colors.green);
  return true;
}

function checkProjectFiles() {
  log('📁 Checking project files...', colors.blue);
  
  const requiredFiles = [
    'package.json',
    'frontend/package.json',
    'backend/requirements.txt',
    'backend/server.py',
    'frontend/src/App.js'
  ];
  
  let allFilesExist = true;
  
  for (const file of requiredFiles) {
    if (fs.existsSync(path.join(process.cwd(), file))) {
      log(`✅ ${file}`, colors.green);
    } else {
      log(`❌ ${file} missing`, colors.red);
      allFilesExist = false;
    }
  }
  
  return allFilesExist;
}

function checkEnvironmentFiles() {
  log('⚙️ Checking environment configuration...', colors.blue);
  
  const envFiles = [
    { file: 'backend/.env', example: 'backend/.env.example' },
    { file: 'frontend/.env', example: 'frontend/.env.example' }
  ];
  
  for (const { file, example } of envFiles) {
    if (fs.existsSync(path.join(process.cwd(), file))) {
      log(`✅ ${file} exists`, colors.green);
    } else if (fs.existsSync(path.join(process.cwd(), example))) {
      log(`⚠️  ${file} missing (example available)`, colors.yellow);
      log(`   Run: cp ${example} ${file}`, colors.yellow);
    } else {
      log(`❌ ${file} and example missing`, colors.red);
    }
  }
}

function main() {
  log('🐕 Fur the Love of Dogs - System Requirements Check', colors.bold);
  log('='.repeat(50));
  
  const checks = [
    checkNode(),
    checkPython(),
    checkYarn(),
    checkMongoDB(),
    checkProjectFiles()
  ];
  
  log('');
  checkEnvironmentFiles();
  
  log('');
  log('='.repeat(50));
  
  const passedChecks = checks.filter(Boolean).length;
  const totalChecks = checks.length;
  
  if (passedChecks === totalChecks) {
    log('🎉 All requirements met! You\'re ready to run Fur the Love of Dogs', colors.green);
    log('');
    log('Next steps:', colors.bold);
    log('1. Configure backend/.env with your settings');
    log('2. Run: yarn install-all');
    log('3. Run: yarn dev');
    log('4. Visit: http://localhost:3000');
  } else {
    log(`❌ ${totalChecks - passedChecks} requirements not met`, colors.red);
    log('Please install the missing requirements and run this check again', colors.yellow);
    process.exit(1);
  }
}

if (require.main === module) {
  main();
}

module.exports = { checkNode, checkPython, checkYarn, checkMongoDB };