from pydantic import BaseModel
from datetime import date

class StockDataItem(BaseModel):
    date: date
    value: float

class StockDataItemResponse(BaseModel):
    symbol: str
    data: list[StockDataItem]

class VaRMethodResult(BaseModel):
    method: str
    value: float
    description: str

class VaRResults(BaseModel):
    historical: VaRMethodResult
    parametric: VaRMethodResult

class VaRResponse(BaseModel):
    symbol: str
    confidence_level: float
    var_results: VaRResults

    class Config:
        from_attributes = True