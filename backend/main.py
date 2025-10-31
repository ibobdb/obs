from fastapi import FastAPI, Depends, Query
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session
from config.database import get_db
from models.stocks import get_stock, calculate_var
from datetime import date
from schema.stocks import StockDataItemResponse, VaRResponse

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "http://obs-frontend:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get(
  '/api/returns/{symbol}',
  response_model=StockDataItemResponse,
)
def read_stock(
    symbol: str, 
    start_date: date = Query(None),
    end_date: date = Query(None),
    sort: str = Query(None, pattern="^(asc|desc)$"),
    db: Session = Depends(get_db)
  ) -> StockDataItemResponse:
    return get_stock(db,symbol, start_date, end_date, sort)

@app.get(
  '/api/var/{symbol}', response_model=VaRResponse
)
def get_calculate_var(
    symbol: str, 
    level: int = Query(95, ge=1, le=99),
    start_date: date = Query(None),
    end_date: date = Query(None),
    db: Session = Depends(get_db)
  ) -> VaRResponse:
    return calculate_var(db,symbol, level,start_date, end_date)
