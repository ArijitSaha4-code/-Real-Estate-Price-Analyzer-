from sqlalchemy import Column, Integer, String, Float, Boolean, ForeignKey, DateTime
from sqlalchemy.sql import func
from sqlalchemy.orm import relationship
from database import Base

class User(Base):
    __tablename__ = "users"
    
    id = Column(Integer, primary_key=True, index=True)
    email = Column(String, unique=True, index=True)
    hashed_password = Column(String)
    is_admin = Column(Boolean, default=False)
    created_at = Column(DateTime(timezone=True), server_default=func.now())

class Property(Base):
    __tablename__ = "properties"

    id = Column(Integer, primary_key=True, index=True)
    source = Column(String, index=True) # 99acres, magicbricks, etc.
    url = Column(String, unique=True, index=True)
    title = Column(String)
    description = Column(String)
    
    price = Column(Float)
    city = Column(String, index=True)
    locality = Column(String, index=True)
    latitude = Column(Float, nullable=True)
    longitude = Column(Float, nullable=True)
    
    sqft = Column(Float)
    bhk = Column(Integer)
    bath = Column(Integer)
    parking = Column(Integer)
    age = Column(Integer)
    floor = Column(Integer)
    total_floors = Column(Integer)
    furnished = Column(String)
    
    # Amenities (Binary 0/1)
    hospital = Column(Integer, default=0)
    school = Column(Integer, default=0)
    metro = Column(Integer, default=0)
    mall = Column(Integer, default=0)
    airport = Column(Integer, default=0)
    gym = Column(Integer, default=0)
    pool = Column(Integer, default=0)
    garden = Column(Integer, default=0)
    lift = Column(Integer, default=0)
    security = Column(Integer, default=0)
    cctv = Column(Integer, default=0)
    powerbackup = Column(Integer, default=0)
    clubhouse = Column(Integer, default=0)
    
    scraped_at = Column(DateTime(timezone=True), server_default=func.now())

class PredictionHistory(Base):
    __tablename__ = "prediction_history"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"))
    inputs = Column(String) # JSON string of features
    predicted_price = Column(Float)
    confidence = Column(Float)
    created_at = Column(DateTime(timezone=True), server_default=func.now())
    
    user = relationship("User")

class Favorite(Base):
    __tablename__ = "favorites"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"))
    property_id = Column(Integer, ForeignKey("properties.id"))
    
    user = relationship("User")
    property = relationship("Property")
