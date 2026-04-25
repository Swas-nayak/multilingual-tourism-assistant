from fastapi import FastAPI, Depends, HTTPException, Query
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session
from typing import List, Optional
import os
from dotenv import load_dotenv

from database import get_db, init_db, Destination, Tour, Hotel, UserQuery
import schemas
from rag_system import TourismRAG, MultilingualTranslator
from mcp_manager import MCPServerManager

load_dotenv()

app = FastAPI(
    title="Tourism Explorer with RAG & MCP",
    description="Multilingual tourism exploration platform with RAG and Model Context Protocol",
    version="1.0.0"
)

# Add CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Initialize services
rag_system = TourismRAG()
mcp_manager = MCPServerManager()
translator = MultilingualTranslator()

@app.on_event("startup")
def startup_event():
    """Initialize database on startup"""
    init_db()
    mcp_manager.start_server("tourism_tools")

@app.get("/")
def read_root():
    return {
        "message": "Welcome to Tourism Explorer API",
        "version": "1.0.0",
        "docs": "/docs"
    }

# ==================== DESTINATION ENDPOINTS ====================

@app.post("/destinations", response_model=schemas.Destination)
def create_destination(destination: schemas.DestinationCreate, db: Session = Depends(get_db)):
    """Create a new destination"""
    db_destination = Destination(**destination.dict())
    db.add(db_destination)
    db.commit()
    db.refresh(db_destination)
    return db_destination

@app.get("/destinations", response_model=List[schemas.Destination])
def list_destinations(
    skip: int = Query(0),
    limit: int = Query(10),
    country: Optional[str] = None,
    db: Session = Depends(get_db)
):
    """List all destinations with optional filtering"""
    query = db.query(Destination)
    if country:
        query = query.filter(Destination.country.ilike(f"%{country}%"))
    return query.offset(skip).limit(limit).all()

@app.get("/destinations/{destination_id}", response_model=schemas.Destination)
def get_destination(destination_id: int, db: Session = Depends(get_db)):
    """Get a specific destination"""
    destination = db.query(Destination).filter(Destination.id == destination_id).first()
    if not destination:
        raise HTTPException(status_code=404, detail="Destination not found")
    return destination

@app.put("/destinations/{destination_id}", response_model=schemas.Destination)
def update_destination(
    destination_id: int,
    destination_update: schemas.DestinationUpdate,
    db: Session = Depends(get_db)
):
    """Update a destination"""
    db_destination = db.query(Destination).filter(Destination.id == destination_id).first()
    if not db_destination:
        raise HTTPException(status_code=404, detail="Destination not found")
    
    update_data = destination_update.dict(exclude_unset=True)
    for field, value in update_data.items():
        setattr(db_destination, field, value)
    
    db.add(db_destination)
    db.commit()
    db.refresh(db_destination)
    return db_destination

@app.delete("/destinations/{destination_id}")
def delete_destination(destination_id: int, db: Session = Depends(get_db)):
    """Delete a destination"""
    db_destination = db.query(Destination).filter(Destination.id == destination_id).first()
    if not db_destination:
        raise HTTPException(status_code=404, detail="Destination not found")
    
    db.delete(db_destination)
    db.commit()
    return {"message": "Destination deleted successfully"}

# ==================== TOUR ENDPOINTS ====================

@app.post("/tours", response_model=schemas.Tour)
def create_tour(tour: schemas.TourCreate, db: Session = Depends(get_db)):
    """Create a new tour"""
    db_tour = Tour(**tour.dict())
    db.add(db_tour)
    db.commit()
    db.refresh(db_tour)
    return db_tour

@app.get("/tours", response_model=List[schemas.Tour])
def list_tours(
    skip: int = Query(0),
    limit: int = Query(10),
    destination_id: Optional[int] = None,
    difficulty_level: Optional[str] = None,
    db: Session = Depends(get_db)
):
    """List all tours with optional filtering"""
    query = db.query(Tour)
    if destination_id:
        query = query.filter(Tour.destination_id == destination_id)
    if difficulty_level:
        query = query.filter(Tour.difficulty_level.ilike(f"%{difficulty_level}%"))
    return query.offset(skip).limit(limit).all()

@app.get("/tours/{tour_id}", response_model=schemas.Tour)
def get_tour(tour_id: int, db: Session = Depends(get_db)):
    """Get a specific tour"""
    tour = db.query(Tour).filter(Tour.id == tour_id).first()
    if not tour:
        raise HTTPException(status_code=404, detail="Tour not found")
    return tour

@app.put("/tours/{tour_id}", response_model=schemas.Tour)
def update_tour(
    tour_id: int,
    tour_update: schemas.TourUpdate,
    db: Session = Depends(get_db)
):
    """Update a tour"""
    db_tour = db.query(Tour).filter(Tour.id == tour_id).first()
    if not db_tour:
        raise HTTPException(status_code=404, detail="Tour not found")
    
    update_data = tour_update.dict(exclude_unset=True)
    for field, value in update_data.items():
        setattr(db_tour, field, value)
    
    db.add(db_tour)
    db.commit()
    db.refresh(db_tour)
    return db_tour

@app.delete("/tours/{tour_id}")
def delete_tour(tour_id: int, db: Session = Depends(get_db)):
    """Delete a tour"""
    db_tour = db.query(Tour).filter(Tour.id == tour_id).first()
    if not db_tour:
        raise HTTPException(status_code=404, detail="Tour not found")
    
    db.delete(db_tour)
    db.commit()
    return {"message": "Tour deleted successfully"}

# ==================== HOTEL ENDPOINTS ====================

@app.post("/hotels", response_model=schemas.Hotel)
def create_hotel(hotel: schemas.HotelCreate, db: Session = Depends(get_db)):
    """Create a new hotel"""
    db_hotel = Hotel(**hotel.dict())
    db.add(db_hotel)
    db.commit()
    db.refresh(db_hotel)
    return db_hotel

@app.get("/hotels", response_model=List[schemas.Hotel])
def list_hotels(
    skip: int = Query(0),
    limit: int = Query(10),
    destination_id: Optional[int] = None,
    min_rating: Optional[float] = None,
    db: Session = Depends(get_db)
):
    """List all hotels with optional filtering"""
    query = db.query(Hotel)
    if destination_id:
        query = query.filter(Hotel.destination_id == destination_id)
    if min_rating:
        query = query.filter(Hotel.rating >= min_rating)
    return query.offset(skip).limit(limit).all()

@app.get("/hotels/{hotel_id}", response_model=schemas.Hotel)
def get_hotel(hotel_id: int, db: Session = Depends(get_db)):
    """Get a specific hotel"""
    hotel = db.query(Hotel).filter(Hotel.id == hotel_id).first()
    if not hotel:
        raise HTTPException(status_code=404, detail="Hotel not found")
    return hotel

@app.put("/hotels/{hotel_id}", response_model=schemas.Hotel)
def update_hotel(
    hotel_id: int,
    hotel_update: schemas.HotelUpdate,
    db: Session = Depends(get_db)
):
    """Update a hotel"""
    db_hotel = db.query(Hotel).filter(Hotel.id == hotel_id).first()
    if not db_hotel:
        raise HTTPException(status_code=404, detail="Hotel not found")
    
    update_data = hotel_update.dict(exclude_unset=True)
    for field, value in update_data.items():
        setattr(db_hotel, field, value)
    
    db.add(db_hotel)
    db.commit()
    db.refresh(db_hotel)
    return db_hotel

@app.delete("/hotels/{hotel_id}")
def delete_hotel(hotel_id: int, db: Session = Depends(get_db)):
    """Delete a hotel"""
    db_hotel = db.query(Hotel).filter(Hotel.id == hotel_id).first()
    if not db_hotel:
        raise HTTPException(status_code=404, detail="Hotel not found")
    
    db.delete(db_hotel)
    db.commit()
    return {"message": "Hotel deleted successfully"}

# ==================== RAG ENDPOINTS ====================

@app.post("/query", response_model=schemas.QueryResponse)
def rag_query(request: schemas.QueryRequest, db: Session = Depends(get_db)):
    """Query tourism information using RAG"""
    language = request.language or "en"
    
    # Get context from RAG system
    context = rag_system.generate_context(request.query)
    
    # For now, return simple response. In production, integrate with LLM
    response = f"Information about: {request.query}. {context if context else 'No specific information found.'}"
    
    # Store query for analytics
    user_query = UserQuery(
        query=request.query,
        language=language,
        response=response
    )
    db.add(user_query)
    db.commit()
    
    return schemas.QueryResponse(
        query=request.query,
        response=response,
        language=language,
        sources=[]
    )

# ==================== LANGUAGE ENDPOINTS ====================

@app.get("/languages")
def get_supported_languages():
    """Get supported languages"""
    return MultilingualTranslator.get_supported_languages()

@app.post("/translate/{key}")
def translate_key(key: str, language: str = "en"):
    """Get translation for a key"""
    return {
        "key": key,
        "language": language,
        "translation": translator.get_translation(key, language)
    }

# ==================== MCP ENDPOINTS ====================

@app.get("/mcp/tools")
def get_mcp_tools():
    """Get available MCP tools"""
    return {"tools": mcp_manager.get_tourism_tools()}

@app.post("/mcp/tools/call/{tool_name}")
def call_mcp_tool(tool_name: str, params: dict):
    """Call an MCP tool"""
    result = mcp_manager.call_tool(tool_name, params)
    return result

@app.get("/mcp/status")
def get_mcp_status():
    """Get MCP server status"""
    return {
        "enabled": mcp_manager.is_enabled,
        "servers": mcp_manager.get_server_status()
    }

# ==================== HEALTH CHECK ====================

@app.get("/health")
def health_check():
    """Health check endpoint"""
    return {"status": "healthy"}
