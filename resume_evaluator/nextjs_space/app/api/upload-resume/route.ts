
import { NextRequest, NextResponse } from "next/server";
import { uploadFile } from "@/lib/s3";

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

// Helper function to parse PDF
async function parsePdf(buffer: Buffer) {
  // Use pdf-parse library directly from lib to avoid debug mode issues
  const pdf = require("pdf-parse/lib/pdf-parse.js");
  // Call the function directly with the buffer
  const result = await pdf(buffer);
  return result;
}

// Helper function to extract text from DOCX
async function extractDocx(buffer: Buffer) {
  const mammothModule = require("mammoth");
  const mammoth = mammothModule.default || mammothModule;
  return await mammoth.extractRawText({ buffer });
}

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();
    const file = formData.get("file") as File;

    if (!file) {
      return NextResponse.json(
        { error: "No file provided" },
        { status: 400 }
      );
    }

    // Validate file type
    const allowedTypes = [
      "application/pdf",
      "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
      "application/msword",
      "text/plain",
    ];

    if (!allowedTypes.includes(file.type)) {
      return NextResponse.json(
        { error: "Invalid file type. Please upload PDF, DOCX, DOC, or TXT files." },
        { status: 400 }
      );
    }

    // Validate file size (max 5MB)
    const maxSize = 5 * 1024 * 1024; // 5MB
    if (file.size > maxSize) {
      return NextResponse.json(
        { error: "File size exceeds 5MB limit" },
        { status: 400 }
      );
    }

    // Convert file to buffer
    const arrayBuffer = await file.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);

    // Extract text based on file type
    let extractedText = "";

    try {
      if (file.type === "application/pdf") {
        // Extract text from PDF
        const pdfData = await parsePdf(buffer);
        extractedText = pdfData.text;
      } else if (
        file.type === "application/vnd.openxmlformats-officedocument.wordprocessingml.document" ||
        file.type === "application/msword"
      ) {
        // Extract text from DOCX
        const result = await extractDocx(buffer);
        extractedText = result.value;
      } else if (file.type === "text/plain") {
        // Plain text
        extractedText = buffer.toString("utf-8");
      }
    } catch (extractError) {
      console.error("Error extracting text from file:", extractError);
      return NextResponse.json(
        { error: `Failed to extract text from ${file.type} file. ${extractError instanceof Error ? extractError.message : 'Unknown error'}` },
        { status: 400 }
      );
    }

    if (!extractedText || extractedText.trim().length === 0) {
      return NextResponse.json(
        { error: "Could not extract text from the file. The file may be empty or corrupted." },
        { status: 400 }
      );
    }

    // Upload file to S3
    let cloud_storage_path;
    try {
      cloud_storage_path = await uploadFile(buffer, file.name);
    } catch (uploadError) {
      console.error("Error uploading to S3:", uploadError);
      // Continue even if upload fails, since we have the extracted text
      cloud_storage_path = null;
    }

    return NextResponse.json({
      success: true,
      text: extractedText,
      fileName: file.name,
      cloud_storage_path,
    });
  } catch (error) {
    console.error("Error processing file:", error);
    const errorMessage = error instanceof Error ? error.message : 'Unknown error occurred';
    return NextResponse.json(
      { error: `Failed to process file: ${errorMessage}` },
      { status: 500 }
    );
  }
}
