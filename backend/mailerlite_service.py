"""
MailerLite service for email marketing integration
"""
import httpx
import logging
from typing import Optional, Dict
import os

logger = logging.getLogger(__name__)

class MailerLiteService:
    """Service for managing MailerLite API operations."""
    
    def __init__(self):
        self.api_key = os.getenv('MAILERLITE_API_KEY')
        self.base_url = "https://connect.mailerlite.com/api"
        self.headers = {
            "Authorization": f"Bearer {self.api_key}",
            "Content-Type": "application/json",
            "Accept": "application/json"
        }
    
    async def create_subscriber(
        self,
        email: str,
        name: str,
        phone: Optional[str] = None,
        professional_background: Optional[str] = None
    ) -> Optional[Dict]:
        """
        Create or update subscriber in MailerLite.
        
        Args:
            email: Subscriber email
            name: Full name
            phone: Phone number (optional)
            professional_background: Professional category (optional)
            
        Returns:
            Subscriber data from MailerLite or None if failed
        """
        try:
            # Split name into first and last
            name_parts = name.split(' ', 1)
            first_name = name_parts[0] if name_parts else name
            last_name = name_parts[1] if len(name_parts) > 1 else ''
            
            # Prepare subscriber data
            subscriber_data = {
                "email": email,
                "fields": {
                    "name": first_name,
                    "last_name": last_name,
                }
            }
            
            # Add optional fields
            if phone:
                subscriber_data["fields"]["phone"] = phone
            
            if professional_background:
                subscriber_data["fields"]["professional_background"] = professional_background
            
            async with httpx.AsyncClient(timeout=30.0) as client:
                response = await client.post(
                    f"{self.base_url}/subscribers",
                    json=subscriber_data,
                    headers=self.headers
                )
                
                if response.status_code in [200, 201]:
                    result = response.json()
                    logger.info(f"✅ Subscriber created in MailerLite: {email}")
                    return result.get('data', {})
                elif response.status_code == 422:
                    # Subscriber already exists - update instead
                    logger.info(f"Subscriber exists, updating: {email}")
                    return await self.update_subscriber(email, subscriber_data)
                else:
                    logger.error(f"MailerLite API error: {response.status_code} - {response.text}")
                    return None
                    
        except Exception as e:
            logger.error(f"Failed to create subscriber in MailerLite: {str(e)}")
            return None
    
    async def update_subscriber(self, email: str, data: Dict) -> Optional[Dict]:
        """Update existing subscriber."""
        try:
            async with httpx.AsyncClient(timeout=30.0) as client:
                response = await client.put(
                    f"{self.base_url}/subscribers/{email}",
                    json=data,
                    headers=self.headers
                )
                
                if response.status_code == 200:
                    logger.info(f"✅ Subscriber updated in MailerLite: {email}")
                    return response.json().get('data', {})
                else:
                    logger.error(f"Failed to update subscriber: {response.status_code}")
                    return None
        except Exception as e:
            logger.error(f"Error updating subscriber: {str(e)}")
            return None
    
    async def add_to_group(self, subscriber_id: str, group_id: str) -> bool:
        """Add subscriber to a group for segmentation."""
        try:
            async with httpx.AsyncClient(timeout=30.0) as client:
                response = await client.post(
                    f"{self.base_url}/subscribers/{subscriber_id}/groups/{group_id}",
                    headers=self.headers
                )
                
                if response.status_code in [200, 201]:
                    logger.info(f"✅ Subscriber added to group: {group_id}")
                    return True
                else:
                    logger.warning(f"Failed to add to group: {response.status_code}")
                    return False
        except Exception as e:
            logger.error(f"Error adding to group: {str(e)}")
            return False
    
    async def get_groups(self) -> list:
        """Fetch all groups from MailerLite."""
        try:
            async with httpx.AsyncClient(timeout=30.0) as client:
                response = await client.get(
                    f"{self.base_url}/groups",
                    headers=self.headers
                )
                
                if response.status_code == 200:
                    result = response.json()
                    return result.get('data', [])
                else:
                    logger.error(f"Failed to fetch groups: {response.status_code}")
                    return []
        except Exception as e:
            logger.error(f"Error fetching groups: {str(e)}")
            return []
