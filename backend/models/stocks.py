from config.database import get_db, Base
from sqlalchemy import Column, String, text, Integer, DateTime
from sqlalchemy.orm import Session
from fastapi import HTTPException
from schema.stocks import StockDataItem, StockDataItemResponse, VaRResponse, VaRMethodResult, VaRResults
import pandas as pd
from datetime import date
import numpy as np

class Stock(Base):
    __tablename__ = "stocks"
    id = Column(Integer, primary_key=True, index=True)
    symbol = Column(String, nullable=False)
    date = Column(DateTime, nullable=False)
    price = Column(Integer, nullable=True)
    open = Column(Integer, nullable=True)
    high = Column(Integer, nullable=True)
    low = Column(Integer, nullable=True)
    vol = Column(String, nullable=True)

def get_stock(
  db: Session, 
  symbol: str, 
  start_date: date = None, 
  end_date: date = None,
  sort: str = None,
) ->StockDataItemResponse:
    stocks = db.query(Stock).filter(Stock.symbol == symbol)

    if sort == "asc":
        stocks = stocks.order_by(Stock.date.asc())
    elif sort == "desc":
        stocks = stocks.order_by(Stock.date.desc())

    if start_date:
        stocks = stocks.filter(Stock.date >= start_date)
    if end_date:
        stocks = stocks.filter(Stock.date <= end_date)

    stocks = stocks.all()
    if not stocks:
        raise HTTPException(status_code=404, detail="Stock not found")

    df = pd.DataFrame([{"date": s.date, "price": s.price} for s in stocks])

    df["return"] = df["price"].pct_change()
    df = df.dropna()
    result = [
        StockDataItem(date=row.date, symbol=symbol, value=round(row["return"], 6))
        for _, row in df.iterrows()
    ]
    return StockDataItemResponse(symbol=symbol, data=result)

def calculate_var(db: Session, symbol: str, level: float = 95, start_date: date = None, end_date: date = None) -> VaRResponse:
    stocks = db.query(Stock).filter(Stock.symbol == symbol).order_by(Stock.date.desc())
    if start_date:
        stocks = stocks.filter(Stock.date >= start_date)
    if end_date:
        stocks = stocks.filter(Stock.date <= end_date)

    stocks = stocks.all()

    if not stocks:
        return {"error": "Data not found"}

    df = pd.DataFrame([{"date": s.date, "price": float(str(s.price).replace(',', '.'))} for s in stocks])
    df["return"] = df["price"].pct_change()
    df = df.dropna()

    var_historical = np.percentile(df["return"], 100 - level)

    mean = df["return"].mean()
    std = df["return"].std()
    z_score = {95: 1.65, 99: 2.33}[level]
    var_parametric = mean - z_score * std
    # return {
    #     "symbol": symbol,
    #     "confidence_level": level,
    #     "var_results": {
    #         "historical": {
    #             "method": "historical",
    #             "value": round(var_historical, 6),
    #             "description": f"Historical VaR pada tingkat {level}% adalah {round(var_historical*100, 2)}%."
    #         },
    #         "parametric": {
    #             "method": "parametric",
    #             "value": round(var_parametric, 6),
    #             "description": f"Parametric VaR (normal) pada tingkat {level}% adalah {round(var_parametric*100, 2)}%."
    #         }
    #     }
    # }
    historical_result = VaRMethodResult(
        method="historical",
        value=round(var_historical, 6),
        description=f"Historical VaR at {level}% confidence level is {round(var_historical*100, 2)}%."
    )
    parametric_result = VaRMethodResult(
        method="parametric",
        value=round(var_parametric, 6),
        description=f"Parametric VaR (normal) at {level}% confidence level is {round(var_parametric*100, 2)}%."
    )
    var_results = VaRResults(
        historical=historical_result,
        parametric=parametric_result
    )
    return VaRResponse(
        symbol=symbol,
        confidence_level=level,
        var_results=var_results
    )