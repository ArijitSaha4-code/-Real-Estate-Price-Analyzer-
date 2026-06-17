from sqlalchemy import Column, Integer, String, Float, DateTime, ForeignKey
from sqlalchemy.orm import relationship
from database.db import Base
from datetime import datetime

class User(Base):
    __tablename__ = "users"
    
    id = Column(Integer, primary_key=True, index=True)
    name = Column(String(50))
    email = Column(String(100), unique=True, index=True)
    password = Column(String(255))
    created_at = Column(DateTime, default=datetime.utcnow)
    
    predictions = relationship("Prediction", back_populates="owner")
    favorites = relationship("Favorite", back_populates="owner")

class Prediction(Base):
    __tablename__ = "predictions"
    
    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"))
    city = Column(String(50))
    location = Column(String(100))
    bhk = Column(Integer)
    bath = Column(Integer)
    area = Column(Float)
    predicted_price = Column(Float)
    created_at = Column(DateTime, default=datetime.utcnow)
    
    owner = relationship("User", back_populates="predictions")

class Property(Base):
    __tablename__ = "properties"
    
    id = Column(Integer, primary_key=True, index=True)
    city = Column(String(50))
    location = Column(String(100))
    area = Column(Float)
    bhk = Column(Integer)
    bath = Column(Integer)
    price = Column(Float)
    latitude = Column(Float, nullable=True)
    longitude = Column(Float, nullable=True)

class Favorite(Base):
    __tablename__ = "favorites"
    
    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"))
    property_id = Column(Integer, ForeignKey("properties.id"))
    
    owner = relationship("User", back_populates="favorites")
    property = relationship("Property")
