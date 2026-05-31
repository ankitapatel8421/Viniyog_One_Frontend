const fs = require('fs');
const path = require('path');

// Map of light theme values to dark theme values
const themeMap = {
  // Backgrounds
  'bg-gray-50': 'bg-[#0a0a0f]',
  'bg-white': 'bg-[#0a0a0f]',
  'bg-gray-100': 'bg-[#0a0a0f]',
  'bg-gray-50/30': 'bg-gray-800/30',
  'bg-white/95': 'bg-[#0a0a0f]/95',
  'bg-white/90': 'bg-[#0a0a0f]/90',
  'bg-gray-200': 'bg-gray-800',
  'bg-gray-300': 'bg-gray-700',
  
  // Text colors
  'text-gray-900': 'text-white',
  'text-gray-800': 'text-white',
  'text-gray-700': 'text-gray-300',
  'text-gray-600': 'text-gray-400',
  
  // Borders
  'border-gray-200': 'border-white/10',
  'border-gray-300': 'border-white/10',
  'border-gray-400': 'border-white/20',
};

function convertThemeConditionals(content) {
  // Pattern: ${theme === 'dark' ? 'dark-value' : 'light-value'}
  const pattern = /\$\{theme === ['"]dark['"] \? ['"]([^'"]+)['"] : ['"]([^'"]+)['"]\}/g;
  
  let result = content.replace(pattern, (match, darkValue, lightValue) => {
    // Simply use the dark value
    return darkValue;
  });
  
  // Pattern: className={`... ${theme === 'dark' ? 'dark' : 'light'}`}
  const classNamePattern = /className=\{`([^`]*)\$\{theme === ['"]dark['"] \? ['"]([^'"]+)['"] : ['"]([^'"]+)['"]\}([^`]*)`\}/g;
  
  result = result.replace(classNamePattern, (match, before, darkValue, lightValue, after) => {
    return `className="${before}${darkValue}${after}"`;
  });

  // Pattern: className={theme === 'dark' ? 'dark' : 'light'}
  const simpleClassNamePattern = /className=\{theme === ['"]dark['"] \? ['"]([^'"]+)['"] : ['"]([^'"]+)['"]\}/g;
  
  result = result.replace(simpleClassNamePattern, (match, darkValue, lightValue) => {
    return `className="${darkValue}"`;
  });

  // Pattern: style={theme === 'dark' ? {...} : {...}}
  const stylePattern = /style=\{theme === ['"]dark['"] \? \{([^}]+)\} : \{[^}]*\}\}/g;
  
  result = result.replace(stylePattern, (match, darkStyle) => {
    return `style={{${darkStyle}}}`;
  });

  // Pattern: style={theme === 'dark' ? {...} : {}}
  const stylePattern2 = /style=\{theme === ['"]dark['"] \? \{([^}]+)\} : \{\}\}/g;
  
  result = result.replace(stylePattern2, (match, darkStyle) => {
    return `style={{${darkStyle}}}`;
  });

  // Pattern: {theme === 'dark' ? darkValue : lightValue} (for image src, etc.)
  const ternaryPattern = /\{theme === ['"]dark['"] \? (['"][^'"]+['"]|[a-zA-Z0-9_]+) : (['"][^'"]+['"]|[a-zA-Z0-9_]+)\}/g;
  
  result = result.replace(ternaryPattern, (match, darkValue, lightValue) => {
    return darkValue;
  });

  return result;
}

function processFile(filePath) {
  console.log(`Processing: ${filePath}`);
  
  try {
    let content = fs.readFileSync(filePath, 'utf8');
    const originalContent = content;
    
    content = convertThemeConditionals(content);
    
    if (content !== originalContent) {
      fs.writeFileSync(filePath, content, 'utf8');
      console.log(`✓ Updated: ${filePath}`);
      return true;
    } else {
      console.log(`  No changes needed: ${filePath}`);
      return false;
    }
  } catch (error) {
    console.error(`✗ Error processing ${filePath}:`, error.message);
    return false;
  }
}

function processDirectory(dir) {
  const files = fs.readdirSync(dir);
  let updatedCount = 0;
  
  for (const file of files) {
    const filePath = path.join(dir, file);
    const stat = fs.statSync(filePath);
    
    if (stat.isDirectory()) {
      updatedCount += processDirectory(filePath);
    } else if (file.endsWith('.tsx') || file.endsWith('.ts')) {
      // Skip node_modules and .next directories
      if (!filePath.includes('node_modules') && !filePath.includes('.next')) {
        if (processFile(filePath)) {
          updatedCount++;
        }
      }
    }
  }
  
  return updatedCount;
}

// Main execution
const targetDir = path.join(__dirname, 'app');

console.log('Starting theme conditional removal...\n');
console.log(`Target directory: ${targetDir}\n`);

const updatedCount = processDirectory(targetDir);

console.log(`\nCompleted! Updated ${updatedCount} files.`);
