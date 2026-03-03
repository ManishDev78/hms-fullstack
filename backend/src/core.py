from pydantic import Field,BaseModel,ValidationError
from pydantic_settings  import SettingsConfigDict,BaseSettings

class Settings(BaseSettings):
    APP_NAME: str = "HMS Backend"
    APP_VERSION: str = "1.0.0"
    DEBUG: bool = True
    MONGO_URI: str 
    ADMIN_SECRET_KEY: str = Field("supersecretkey123", env="ADMIN_SECRET_KEY")  
    model_config = SettingsConfigDict(env_file=".env")



settings = Settings()



__all__=["settings"]