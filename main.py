from fastapi import FastAPI, HTTPException
from pydantic import BaseModel
from pymongo import MongoClient
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI()

# ✅ CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# ✅ DB
client = MongoClient("mongodb://localhost:27017")
db = client["mydb"]
users_collection = db["users"]

# ✅ Model
class User(BaseModel):
    name: str
    email: str
    password: str
class UserLogin(BaseModel):
    email: str
    password: str

# ✅ Routes
@app.get("/")
def index():
    return {"message": "Hello World"}

@app.get("/users")
def get_users():
    return list(users_collection.find({}, {"_id": 0}))

@app.get("/users/{email}")
def get_user(email: str):
    user = users_collection.find_one({"email": email}, {"_id": 0})
    if not user:
        raise HTTPException(status_code=404, detail="User not found")
    return user

# ✅ Signup
@app.post("/signup", status_code=201)
def signup(user: User):
    if users_collection.find_one({"email": user.email}):
        raise HTTPException(status_code=400, detail="Email already exists")

    users_collection.insert_one(user.dict())
    return {"message": "User created"}

# ✅ Login
@app.post("/login")
def login(user: UserLogin):
    existing = users_collection.find_one({
        "email": user.email,
        "password": user.password
    })

    if not existing:
        raise HTTPException(status_code=401, detail="Invalid credentials")

    # return {"message": "Valid user"}
    
    return {
        "message": "Valid user",
        "user": {
            "name": existing["name"],
            "email": existing["email"]
        }
    }





    