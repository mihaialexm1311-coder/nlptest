from fastapi import FastAPI, APIRouter
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
from pathlib import Path
from pydantic import BaseModel, Field, EmailStr, ConfigDict
from typing import List, Optional
import uuid
from datetime import datetime, timezone
from fastapi import HTTPException, BackgroundTasks
from mailerlite_service import MailerLiteService


ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# MongoDB connection
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

# MailerLite service
mailerlite_service = MailerLiteService()

# Create the main app without a prefix
app = FastAPI()

# Create a router with the /api prefix
api_router = APIRouter(prefix="/api")


# Define Models
class StatusCheck(BaseModel):
    model_config = ConfigDict(extra="ignore")
    
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    client_name: str
    timestamp: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

class StatusCheckCreate(BaseModel):
    client_name: str

class RegistrationRequest(BaseModel):
    name: str = Field(..., min_length=1, max_length=255)
    email: EmailStr
    phone: Optional[str] = None
    background: str  # Matches frontend field name
    message: Optional[str] = None
    gdpr_data_processing: bool = False
    gdpr_marketing: bool = False

class RegistrationResponse(BaseModel):
    id: str
    name: str
    email: str
    status: str
    mailerlite_synced: bool
    created_at: datetime


# Routes
@api_router.get("/")
async def root():
    return {"message": "Hello World"}

@api_router.post("/status", response_model=StatusCheck)
async def create_status_check(input: StatusCheckCreate):
    status_dict = input.model_dump()
    status_obj = StatusCheck(**status_dict)
    
    doc_to_insert = status_obj.model_dump()
    doc_to_insert["timestamp"] = status_obj.timestamp.isoformat()
    
    _ = await db.status_checks.insert_one(doc_to_insert)
    return status_obj

@api_router.get("/status", response_model=List[StatusCheck])
async def get_status_checks():
    status_checks = await db.status_checks.find().to_list(1000)
    
    result = []
    for check in status_checks:
        if "timestamp" in check and isinstance(check["timestamp"], str):
            check["timestamp"] = datetime.fromisoformat(check["timestamp"])
        result.append(StatusCheck(**check))
    
    return result

@api_router.post("/registrations", response_model=RegistrationResponse)
async def create_registration(
    registration: RegistrationRequest,
    background_tasks: BackgroundTasks
):
    """
    Handle course registration form submissions.
    Saves to MongoDB and syncs to MailerLite.
    """
    try:
        # Check for duplicate email
        existing = await db.registrations.find_one({"email": registration.email.lower()})
        if existing:
            raise HTTPException(status_code=409, detail="Email deja înregistrat")
        
        # Prepare registration document
        reg_doc = {
            "id": str(uuid.uuid4()),
            "name": registration.name,
            "email": registration.email.lower(),
            "phone": registration.phone,
            "professional_background": registration.background,
            "message": registration.message,
            "status": "pending",
            "mailerlite_synced": False,
            "mailerlite_subscriber_id": None,
            "created_at": datetime.now(timezone.utc),
            "updated_at": datetime.now(timezone.utc)
        }
        
        # Save to MongoDB
        result = await db.registrations.insert_one(reg_doc)
        logger.info(f"✅ Registration saved to MongoDB: {registration.email}")
        
        # Queue MailerLite sync as background task
        background_tasks.add_task(
            sync_to_mailerlite,
            reg_id=reg_doc["id"],
            email=registration.email,
            name=registration.name,
            phone=registration.phone,
            background=registration.background
        )
        
        return RegistrationResponse(
            id=reg_doc["id"],
            name=reg_doc["name"],
            email=reg_doc["email"],
            status="pending",
            mailerlite_synced=False,
            created_at=reg_doc["created_at"]
        )
    
    except HTTPException:
        raise
    except Exception as e:
        logger.error(f"Registration error: {str(e)}")
        raise HTTPException(status_code=500, detail="Înregistrare eșuată")


async def sync_to_mailerlite(
    reg_id: str,
    email: str,
    name: str,
    phone: Optional[str],
    background: str
):
    """Background task to sync registration to MailerLite."""
    try:
        # Create subscriber in MailerLite
        result = await mailerlite_service.create_subscriber(
            email=email,
            name=name,
            phone=phone,
            professional_background=background
        )
        
        if result:
            subscriber_id = result.get('id')
            
            # Add to specific group: NLP PRACTIONER-LANDING JAVA
            group_name = "NLP PRACTIONER-LANDING JAVA"
            groups = await mailerlite_service.get_groups()
            target_group = next((g for g in groups if g.get('name') == group_name), None)
            
            if target_group:
                await mailerlite_service.add_to_group(subscriber_id, target_group.get('id'))
                logger.info(f"✅ Added to group: {group_name}")
            else:
                logger.warning(f"⚠️ Group not found: {group_name}")
            
            # Update MongoDB with MailerLite subscriber ID
            await db.registrations.update_one(
                {"id": reg_id},
                {
                    "$set": {
                        "mailerlite_synced": True,
                        "mailerlite_subscriber_id": subscriber_id,
                        "mailerlite_group": group_name if target_group else None,
                        "status": "synced",
                        "updated_at": datetime.now(timezone.utc)
                    }
                }
            )
            logger.info(f"✅ MailerLite sync successful for: {email}")
        else:
            # Mark as sync failed
            await db.registrations.update_one(
                {"id": reg_id},
                {
                    "$set": {
                        "status": "sync_failed",
                        "updated_at": datetime.now(timezone.utc)
                    }
                }
            )
            logger.error(f"❌ MailerLite sync failed for: {email}")
    
    except Exception as e:
        logger.error(f"Background sync error: {str(e)}")


@api_router.get("/registrations/{email}", response_model=RegistrationResponse)
async def get_registration(email: str):
    """Get registration by email."""
    reg = await db.registrations.find_one({"email": email.lower()})
    if not reg:
        raise HTTPException(status_code=404, detail="Înregistrare negăsită")
    
    return RegistrationResponse(
        id=reg["id"],
        name=reg["name"],
        email=reg["email"],
        status=reg["status"],
        mailerlite_synced=reg.get("mailerlite_synced", False),
        created_at=reg["created_at"]
    )


# Include the router in the main app
app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)

@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()
