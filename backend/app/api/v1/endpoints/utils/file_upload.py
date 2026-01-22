import os
import uuid
from typing import Optional

from fastapi import UploadFile, HTTPException, status

# Allowed image extensions
ALLOWED_EXTENSIONS = {"png", "jpg", "jpeg", "gif", "webp"}

# Maximum file size in bytes (5MB)
MAX_FILE_SIZE = 5 * 1024 * 1024


def allowed_file(filename: str) -> bool:
    """
    Check if file extension is allowed.
    """
    return "." in filename and \
           filename.rsplit(".", 1)[1].lower() in ALLOWED_EXTENSIONS


def generate_filename(original_filename: str) -> str:
    """
    Generate a unique filename using UUID.
    """
    ext = original_filename.rsplit(".", 1)[1].lower()
    return f"{uuid.uuid4().hex}.{ext}"


def validate_image_file(file: UploadFile) -> None:
    """
    Validate uploaded image file.
    """
    # Check file type
    if not file.content_type.startswith("image/"):
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="File must be an image"
        )
    
    # Check file extension
    if not allowed_file(file.filename):
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=f"File extension not allowed. Allowed extensions: {', '.join(ALLOWED_EXTENSIONS)}"
        )
    
    # Check file size
    file.file.seek(0, 2)  # Seek to end of file
    file_size = file.file.tell()  # Get file size
    if file_size > MAX_FILE_SIZE:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=f"File too large. Maximum size is {MAX_FILE_SIZE // 1024 // 1024}MB"
        )
    
    # Reset file pointer to beginning
    file.file.seek(0)

async def save_upload_file(upload_file: UploadFile, destination_folder: str) -> str:
    """
    Save uploaded file to destination folder and return the filename.
    """
    # Validate file
    validate_image_file(upload_file)
    
    # Create destination folder if it doesn't exist
    os.makedirs(destination_folder, exist_ok=True)
    
    # Generate unique filename
    filename = generate_filename(upload_file.filename)
    
    # Save file
    file_path = os.path.join(destination_folder, filename)
    
    with open(file_path, "wb") as buffer:
        content = await upload_file.read()
        buffer.write(content)
    
    return filename