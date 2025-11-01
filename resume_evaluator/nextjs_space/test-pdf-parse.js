// Test script to verify pdf-parse import behavior
console.log("=== Testing pdf-parse module ===\n");

// Test 1: Check module structure
console.log("1. Module structure:");
const pdfParseModule = require("pdf-parse");
console.log("Type of module:", typeof pdfParseModule);
console.log("Is function?", typeof pdfParseModule === 'function');
console.log("Available keys:", Object.keys(pdfParseModule));

// Test 2: Check PDFParse export
console.log("\n2. PDFParse export:");
if (pdfParseModule.PDFParse) {
  console.log("PDFParse exists:", typeof pdfParseModule.PDFParse);
} else {
  console.log("PDFParse does NOT exist");
}

// Test 3: Check default export
console.log("\n3. Default export:");
console.log("Has default?", pdfParseModule.default !== undefined);
if (pdfParseModule.default) {
  console.log("Default type:", typeof pdfParseModule.default);
}

// Test 4: Check if module itself is callable
console.log("\n4. Module callable:");
console.log("Module is function?", typeof pdfParseModule === 'function');

console.log("\n=== Recommended usage ===");
if (typeof pdfParseModule === 'function') {
  console.log("Use: const pdfParse = require('pdf-parse'); pdfParse(buffer);");
} else if (pdfParseModule.PDFParse) {
  console.log("Use: const { PDFParse } = require('pdf-parse'); PDFParse(buffer);");
} else if (pdfParseModule.default) {
  console.log("Use: const pdfParse = require('pdf-parse').default; pdfParse(buffer);");
}
