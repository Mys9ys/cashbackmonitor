from fastapi import APIRouter, UploadFile, File, HTTPException, Depends
from sqlalchemy.orm import Session
import os

from app.db.session import SessionLocal
from app.api.v1.endpoints.utils.file_upload import save_upload_file

router = APIRouter()

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

# Base directory for static files
STATIC_DIR = "L:/OSPanel/home/cashbackmonitor/backend/static"

@router.post("/upload-logo/")
async def upload_bank_logo(
    file: UploadFile = File(...),
    db: Session = Depends(get_db)
):
    """
    Upload a bank logo image.
    """
    try:
        filename = await save_upload_file(file, os.path.join(STATIC_DIR, "logos"))
        
        # Return the URL path for the uploaded file
        file_url = f"/static/logos/{filename}"
        
        return {
            "filename": filename,
            "url": file_url,
            "message": "Bank logo uploaded successfully"
        }
    except HTTPException as e:
        raise e
    except Exception as e:
        raise HTTPException(
            status_code=500,
            detail=f"Error uploading file: {str(e)}"
        )

@router.post("/upload-icon/")
async def upload_category_icon(
    file: UploadFile = File(...),
    db: Session = Depends(get_db)
):
    """
    Upload a cashback category icon image.
    """
    try:
        filename = await save_upload_file(file, os.path.join(STATIC_DIR, "icons"))
        
        # Return the URL path for the uploaded file
        file_url = f"/static/icons/{filename}"
        
        return {
            "filename": filename,
            "url": file_url,
            "message": "Category icon uploaded successfully"
        }
    except HTTPException as e:
        raise e
    except Exception as e:
        raise HTTPException(
            status_code=500,
            detail=f"Error uploading file: {str(e)}"
        )