# Shaxsiy Blog - Personal Blog

Bu loyiha React (frontend) va FastAPI (backend) yordamida yaratilgan zamonaviy shaxsiy blog platformasi.

## Xususiyatlar

- ✅ 3 tilda qo'llab-quvvatlash (O'zbek, Rus, Ingliz)
- ✅ Responsive dizayn
- ✅ Blog postlar
- ✅ Loyihalar bo'limi
- ✅ Ko'nikmalar (Skills)
- ✅ Aloqa formasi
- ✅ Admin panel orqali boshqarish (API)

## Texnologiyalar

### Frontend
- React 18
- Vite
- React Router DOM
- Axios
- CSS3

### Backend
- FastAPI
- SQLAlchemy
- SQLite
- Pydantic
- Uvicorn

## O'rnatish

### Backend (Python API)

```bash
cd backend
python -m venv venv
source venv/bin/activate  # Windows: venv\Scripts\activate
pip install -r requirements.txt
python main.py
```

Backend http://localhost:8000 da ishga tushadi.

### Frontend (React)

```bash
cd frontend
npm install
npm run dev
```

Frontend http://localhost:5173 da ishga tushadi.

## API Endpoints

- `GET /posts` - Barcha blog postlarni olish
- `POST /posts` - Yangi post yaratish
- `GET /projects` - Loyihalarni olish
- `POST /projects` - Yangi loyiha qo'shish
- `GET /skills` - Ko'nikmalarni olish
- `POST /skills` - Yangi ko'nikma qo'shish
- `POST /contact` - Aloqa xabarini yuborish
- `GET /about` - Men haqimda ma'lumot
- `PUT /about` - Men haqimda ma'lumotni yangilash

## Fayl tuzilmasi

```
my-personal-blog/
├── backend/
│   ├── main.py          # FastAPI asosiy fayl
│   ├── models.py        # Database modellari
│   ├── schemas.py       # Pydantic schemalar
│   ├── database.py      # Database konfiguratsiyasi
│   └── requirements.txt # Python kutubxonalari
└── frontend/
    ├── src/
    │   ├── components/  # UI komponentlar
    │   ├── pages/       # Sahifalar
    │   ├── services/    # API servislari
    │   ├── context/     # React context
    │   └── App.jsx      # Asosiy komponent
    └── package.json
```

## Dizaynni o'zgartirish

Dizayn kodlarini `frontend/src/pages/` papkasidagi CSS fayllarga o'zgartirish kiritib, sozlashingiz mumkin.

## Muallif

Siz uchun tayyorlandi!
