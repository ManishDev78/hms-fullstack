from fastapi import FastAPI
from fastapi.exceptions import RequestValidationError
from fastapi.responses import JSONResponse
from fastapi import Request
from fastapi.encoders import jsonable_encoder
from fastapi.middleware.cors import CORSMiddleware


from src.mangement.api import router as admin_routes


app=FastAPI(
    description="HRM's backend api"
)





origins = [
    "*"    
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,          
    allow_credentials=True,
    allow_methods=["*"],            
    allow_headers=["*"],            
)


app.include_router(admin_routes,prefix="/admin")





@app.get("/test")
def get_home():
    return {"hello":"manish"}






@app.exception_handler(RequestValidationError)
async def validation_exception_handler(request: Request, exc: RequestValidationError):
    return JSONResponse(
        status_code=422,
        content={
            "status": "error",
            "message": "Invalid request body",
            "details": jsonable_encoder(exc.errors())
        },
    )
