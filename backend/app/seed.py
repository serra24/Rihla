from sqlalchemy.orm import Session

from .auth import hash_password
from .models import (
    BookingModel,
    ExperienceModel,
    ReviewModel,
    StayModel,
    UserModel,
    WishlistModel,
)


def seed_database(db: Session) -> None:
    if db.query(StayModel).first():
        return

    # 1. Demo Users
    guest = UserModel(
        id="usr-demo-guest",
        name="Layla Traveler",
        email="layla@rihla.travel",
        password_hash=hash_password("demo1234"),
        role="guest",
        avatar="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80",
    )
    host = UserModel(
        id="usr-demo-host",
        name="Tariq Host",
        email="host@rihla.travel",
        password_hash=hash_password("demo1234"),
        role="host",
        avatar="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80",
    )
    db.add_all([guest, host])

    # 2. Curated Stays
    stays_data = [
        StayModel(
            id="alula-sandstone-villa",
            category="desert",
            title={"en": "Mirage Sandstone Pavilion", "ar": "جناح السراب الحجري"},
            subtitle={
                "en": "Carved into red-rock canyon walls with private infinity plunge",
                "ar": "منحوت بين صخور الوادي الحمراء مع مسبح خاص لا متناهٍ",
            },
            location={"en": "AlUla Canyon", "ar": "وادي العلا"},
            country={"en": "Saudi Arabia", "ar": "المملكة العربية السعودية"},
            price_per_night=480,
            rating=4.96,
            review_count=142,
            max_guests=4,
            bedrooms=2,
            beds=2,
            baths=2.5,
            instant_book=True,
            superhost=True,
            available=True,
            architectural_style={"en": "Rammed Earth & Glass", "ar": "الطين المدكوك والزجاج"},
            images=[
                "https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=1200&q=80",
                "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80",
                "https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1200&q=80",
            ],
            amenities=[
                {"id": "pool", "label": {"en": "Heated Infinity Pool", "ar": "مسبح لا متناهٍ مدفأ"}, "icon": "waves"},
                {"id": "stargaze", "label": {"en": "Rooftop Stargazing Deck", "ar": "سطح لرصد النجوم"}, "icon": "sparkles"},
                {"id": "wifi", "label": {"en": "Starlink High-Speed Wi-Fi", "ar": "إنترنت فائق السرعة"}, "icon": "wifi"},
                {"id": "chef", "label": {"en": "Private Desert Breakfast", "ar": "إفطار صحراوي خاص"}, "icon": "coffee"},
            ],
            highlights=[
                {"en": "Zero light pollution zone ideal for astrophotography.", "ar": "منطقة خالية تماماً من التلوث الضوئي ومثالية لتصوير النجوم."},
                {"en": "Passive cooling earth walls with floor-to-ceiling desert views.", "ar": "جدران طينية عازلة للحرارة مع إطلالات بانورامية على الصحراء."},
            ],
            description={
                "en": "Designed to dissolve into the surrounding sandstone cliffs, Mirage Pavilion pairs monolithic rammed-earth walls with frameless glass sliders that open directly onto a private canyon terrace.",
                "ar": "صُمم جناح السراب ليندمج بسلاسة مع المنحدرات الرملية المحيطة، حيث يجمع بين جدران الطين المدكوك والزجاج المفتوح مباشرة على شرفة الوادي الخاصة.",
            },
            host={
                "name": {"en": "Tariq Al-Mansoor", "ar": "طارق المنصور"},
                "avatar": "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80",
                "joinedYear": 2021,
                "responseRate": "99%",
            },
            coordinates={"x": 64, "y": 58, "lat": 26.6085, "lng": 37.9232},
        ),
        StayModel(
            id="santorini-caldera-loft",
            category="coastal",
            title={"en": "Aegean Caldera Cliff House", "ar": "منزل كالديرا الساحلي"},
            subtitle={
                "en": "Minimalist Cycladic cave suite suspended above the Aegean",
                "ar": "جناح كهفي سيكلادي بسيط معلق فوق بحر إيجة",
            },
            location={"en": "Oia, Santorini", "ar": "أويا، سانتوريني"},
            country={"en": "Greece", "ar": "اليونان"},
            price_per_night=560,
            rating=4.94,
            review_count=218,
            max_guests=2,
            bedrooms=1,
            beds=1,
            baths=1.5,
            instant_book=True,
            superhost=True,
            available=True,
            architectural_style={"en": "Sculpted Lime Plaster", "ar": "جص جيري منحوت"},
            images=[
                "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?auto=format&fit=crop&w=1200&q=80",
                "https://images.unsplash.com/photo-1602002418082-a4443e081dd1?auto=format&fit=crop&w=1200&q=80",
                "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80",
            ],
            amenities=[
                {"id": "plunge", "label": {"en": "Caldera Plunge Pool", "ar": "مسبح مطل على البحر"}, "icon": "waves"},
                {"id": "sunset", "label": {"en": "Private Sunset Terrace", "ar": "تراس خاص للغروب"}, "icon": "sun"},
                {"id": "wifi", "label": {"en": "Fiber Wi-Fi", "ar": "واي فاي فايبر"}, "icon": "wifi"},
                {"id": "concierge", "label": {"en": "Yacht Transfer Option", "ar": "خدمة نقل باليخت"}, "icon": "compass"},
            ],
            highlights=[
                {"en": "Unobstructed 180-degree sunset views away from the main promenade.", "ar": "إطلالة غروب ١٨٠ درجة بعيداً عن صخب الممرات السياحية."},
                {"en": "Hand-troweled microcement interiors with bespoke oak furnishings.", "ar": "تصميم داخلي من الميكروسمنت المصقول يدوياً مع أثاث من خشب البلوط."},
            ],
            description={
                "en": "Carved out of an 18th-century captain’s cellar, this serene cliffside sanctuary offers soft curved walls, a heated cave plunge pool, and uninterrupted views of the volcanic caldera.",
                "ar": "منحوت داخل قبو تاريخي من القرن الثامن عشر، يوفر هذا الملاذ الهادئ جدراناً مقوسة ناعمة ومسبحاً مدفأ مع إطلالة مفتوحة على الفوهة البركانية.",
            },
            host={
                "name": {"en": "Elena Papadopoulos", "ar": "إيلينا بابادوبولوس"},
                "avatar": "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=200&q=80",
                "joinedYear": 2019,
                "responseRate": "100%",
            },
            coordinates={"x": 48, "y": 36, "lat": 36.4618, "lng": 25.3753},
        ),
        StayModel(
            id="marrakech-heritage-riad",
            category="heritage",
            title={"en": "Dar Zellige Courtyard Riad", "ar": "دار الزليج التراثية"},
            subtitle={
                "en": "Restored 19th-century courtyard palace with citrus garden",
                "ar": "قصر فناء تقليدي مرمم من القرن التاسع عشر مع حديقة حمضيات",
            },
            location={"en": "Medina, Marrakech", "ar": "المدينة القديمة، مراكش"},
            country={"en": "Morocco", "ar": "المغرب"},
            price_per_night=310,
            rating=4.91,
            review_count=189,
            max_guests=6,
            bedrooms=3,
            beds=4,
            baths=3.0,
            instant_book=False,
            superhost=True,
            available=True,
            architectural_style={"en": "Andalusian-Moroccan Craft", "ar": "عمارة أندلسية مغربية"},
            images=[
                "https://images.unsplash.com/photo-1539650116574-8efeb43e2750?auto=format&fit=crop&w=1200&q=80",
                "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=1200&q=80",
                "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80",
            ],
            amenities=[
                {"id": "courtyard", "label": {"en": "Heated Courtyard Pool", "ar": "مسبح الفناء المدفأ"}, "icon": "waves"},
                {"id": "hammam", "label": {"en": "Private Marble Hammam", "ar": "حمام مغربي رخامي خاص"}, "icon": "sparkles"},
                {"id": "breakfast", "label": {"en": "Daily Mint Tea & Pastries", "ar": "شاي بالنعناع وفطور يومي"}, "icon": "coffee"},
                {"id": "wifi", "label": {"en": "High-Speed Wi-Fi", "ar": "واي فاي سريع"}, "icon": "wifi"},
            ],
            highlights=[
                {"en": "Hand-chiseled zellige tilework and cedarwood mashrabiya screens.", "ar": "زليج مغربي منحوت يدوياً ومشربيات من خشب الأرز."},
                {"en": "Rooftop pergola overlooking the Atlas Mountains at dawn.", "ar": "عريشة سطح تطل على جبال الأطلس عند الفجر."},
            ],
            description={
                "en": "Step through a quiet cedar door into an oasis of bitter-orange trees, emerald zellige tilework, and a sunlit central pool. Ideal for families or small creative retreats.",
                "ar": "ادخل عبر باب خشبي هادئ إلى واحة من أشجار النارنج والزليج الزمردي ومسبح مركزي مشمس. مثالي للعائلات أو الخلوات الإبداعية.",
            },
            host={
                "name": {"en": "Salma Bennani", "ar": "سلمى بناني"},
                "avatar": "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80",
                "joinedYear": 2020,
                "responseRate": "98%",
            },
            coordinates={"x": 22, "y": 48, "lat": 31.6295, "lng": -7.9811},
        ),
        StayModel(
            id="swiss-alpine-timber",
            category="mountain",
            title={"en": "Klara Timber Alpine Chalet", "ar": "كوخ كلارا الخشبي الألبي"},
            subtitle={
                "en": "Minimalist larch-wood cabin perched above misty pine valleys",
                "ar": "كوخ من خشب الأرز يطل على وديان الصنوبر الضبابية",
            },
            location={"en": "Vals, Graubünden", "ar": "فالس، جراوبوندن"},
            country={"en": "Switzerland", "ar": "سويسرا"},
            price_per_night=420,
            rating=4.98,
            review_count=95,
            max_guests=4,
            bedrooms=2,
            beds=2,
            baths=2.0,
            instant_book=True,
            superhost=True,
            available=True,
            architectural_style={"en": "Nordic-Alpine Timber", "ar": "عمارة خشبية جبلية"},
            images=[
                "https://images.unsplash.com/photo-1518780664697-55e3ad937233?auto=format&fit=crop&w=1200&q=80",
                "https://images.unsplash.com/photo-1542718610-a1d656d1884c?auto=format&fit=crop&w=1200&q=80",
                "https://images.unsplash.com/photo-1449158743715-0a90ebb6d2d8?auto=format&fit=crop&w=1200&q=80",
            ],
            amenities=[
                {"id": "sauna", "label": {"en": "Cedar Barrel Sauna", "ar": "ساونا خشب الأرز"}, "icon": "flame"},
                {"id": "fireplace", "label": {"en": "Suspended Wood Hearth", "ar": "مدفأة حطب معلقة"}, "icon": "flame"},
                {"id": "wifi", "label": {"en": "Fiber Workspace", "ar": "مكتب عمل وإنترنت فائق"}, "icon": "wifi"},
                {"id": "trail", "label": {"en": "Direct Alpine Trail Access", "ar": "وصول مباشر لمسارات المشي"}, "icon": "mountain"},
            ],
            highlights=[
                {"en": "10 minutes from the iconic Vals thermal stone baths.", "ar": "على بُعد ١٠ دقائق من حمامات فالس الحرارية الحجرية الشهيرة."},
                {"en": "Acoustic timber paneling and triple-glazed panoramic windows.", "ar": "ألواح خشبية عازلة للصوت ونوافذ بانورامية ثلاثية الزجاج."},
            ],
            description={
                "en": "Crafted from untreated local larch and Vals quartzite, this warm architectural cabin frames snow-dusted peaks from every room.",
                "ar": "صُنع من خشب اللاريس المحلي وحجر الكوارتزيت، ليؤطر القمم الثلجية من كل غرفة بدفء معماري فريد.",
            },
            host={
                "name": {"en": "Lukas Meier", "ar": "لوكاس ماير"},
                "avatar": "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80",
                "joinedYear": 2018,
                "responseRate": "100%",
            },
            coordinates={"x": 35, "y": 22, "lat": 46.6167, "lng": 9.1806},
        ),
        StayModel(
            id="wadi-rum-eco-dome",
            category="eco",
            title={"en": "Mars Horizon Geo-Dome", "ar": "قبة أفق المريخ البيئية"},
            subtitle={
                "en": "Solar-powered transparent dome in protected desert reserve",
                "ar": "قبة شفافة تعمل بالطاقة الشمسية في محمية صحراوية",
            },
            location={"en": "Wadi Rum", "ar": "وادي رم"},
            country={"en": "Jordan", "ar": "الأردن"},
            price_per_night=265,
            rating=4.89,
            review_count=164,
            max_guests=2,
            bedrooms=1,
            beds=1,
            baths=1.0,
            instant_book=True,
            superhost=False,
            available=True,
            architectural_style={"en": "Geodesic Bio-Shelter", "ar": "قبة جيوديسية مستدامة"},
            images=[
                "https://images.unsplash.com/photo-1509316785289-025f5b846b35?auto=format&fit=crop&w=1200&q=80",
                "https://images.unsplash.com/photo-1542401886-65d6c61db217?auto=format&fit=crop&w=1200&q=80",
                "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=1200&q=80",
            ],
            amenities=[
                {"id": "solar", "label": {"en": "100% Off-Grid Solar", "ar": "طاقة شمسية بالكامل"}, "icon": "sun"},
                {"id": "telescope", "label": {"en": "Private Celestron Telescope", "ar": "تلسكوب خاص للنجوم"}, "icon": "sparkles"},
                {"id": "dinner", "label": {"en": "Traditional Zarb Dinner", "ar": "عشاء زرب تقليدي"}, "icon": "coffee"},
                {"id": "ac", "label": {"en": "Silent Climate Control", "ar": "تكييف صامت"}, "icon": "wind"},
            ],
            highlights=[
                {"en": "Sleep directly beneath the Milky Way with automated blackout shades.", "ar": "نَم مباشرة تحت درب التبانة مع ستائر تظليل آلية."},
                {"en": "Zero-footprint elevated deck preserving desert flora.", "ar": "منصة مرتفعة صديقة للبيئة تحافظ على الطبيعة الصحراوية."},
            ],
            description={
                "en": "A futuristic yet deeply grounding desert shelter combining geodesic engineering with warm Bedouin textiles and silent climate control.",
                "ar": "مأوى صحراوي مستقبلي يجمع بين الهندسة الجيوديسية والمنسوجات البدوية الدافئة مع تحكم صامت بالمناخ.",
            },
            host={
                "name": {"en": "Zaid Al-Harbi", "ar": "زيد الحربي"},
                "avatar": "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=200&q=80",
                "joinedYear": 2022,
                "responseRate": "97%",
            },
            coordinates={"x": 60, "y": 47, "lat": 29.5765, "lng": 35.4194},
        ),
        StayModel(
            id="siwa-wellness-sanctuary",
            category="wellness",
            title={"en": "Kershef Salt Lake Retreat", "ar": "منتجع بحيرة الملح كرشيف"},
            subtitle={
                "en": "Candlelit mud-salt sanctuary beside natural thermal springs",
                "ar": "ملاذ من طين الملح المضاء بالشموع بجانب الينابيع الدافئة",
            },
            location={"en": "Siwa Oasis", "ar": "واحة سيوة"},
            country={"en": "Egypt", "ar": "مصر"},
            price_per_night=240,
            rating=4.95,
            review_count=112,
            max_guests=3,
            bedrooms=1,
            beds=2,
            baths=1.5,
            instant_book=True,
            superhost=True,
            available=True,
            architectural_style={"en": "Traditional Kershef Clay", "ar": "عمارة الكرشيف التقليدية"},
            images=[
                "https://images.unsplash.com/photo-1540541338287-41700207dee6?auto=format&fit=crop&w=1200&q=80",
                "https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=1200&q=80",
                "https://images.unsplash.com/photo-1596178065887-1198b6148b2b?auto=format&fit=crop&w=1200&q=80",
            ],
            amenities=[
                {"id": "spring", "label": {"en": "Thermal Mineral Spring", "ar": "نبع معدني دافئ"}, "icon": "waves"},
                {"id": "yoga", "label": {"en": "Palm Grove Yoga Pavilion", "ar": "جناح يوغا بين النخيل"}, "icon": "sparkles"},
                {"id": "organic", "label": {"en": "Oasis Farm-to-Table", "ar": "مطبخ عضوي من الواحة"}, "icon": "coffee"},
                {"id": "detox", "label": {"en": "Digital Detox Ready", "ar": "بيئة مثالية للهدوء"}, "icon": "sun"},
            ],
            highlights=[
                {"en": "Built entirely from sun-dried salt rock and palm trunks.", "ar": "مبني بالكامل من صخور الملح المجففة بالشمس وجذوع النخيل."},
                {"en": "Private kayak access to crystal-clear turquoise salt pools.", "ar": "وصول خاص بقوارب الكاياك إلى برك الملح الفيروزية الصافية."},
            ],
            description={
                "en": "Restorative silence meets ancient oasis craft. Spend your mornings floating in mineral-rich salt lakes and evenings by beeswax lanterns under date palms.",
                "ar": "يلتقي الصمت العلاجي بحرفية الواحات القديمة. اقضِ صباحك في بحيرات الملح الغنية بالمعادن وأمسياتك على ضوء فوانيس شمع العسل.",
            },
            host={
                "name": {"en": "Nadia El-Masry", "ar": "نادية المصري"},
                "avatar": "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=200&q=80",
                "joinedYear": 2020,
                "responseRate": "99%",
            },
            coordinates={"x": 52, "y": 56, "lat": 29.2032, "lng": 25.5195},
        ),
        StayModel(
            id="amalfi-lemon-grove",
            category="coastal",
            title={"en": "Ravello Lemon Terrace Villa", "ar": "فيلا شرفات الليمون رافيلو"},
            subtitle={
                "en": "Sea-breeze stone villa framed by terraced lemon orchards",
                "ar": "فيلا حجرية نسيمية محاطة بمدرجات بساتين الليمون",
            },
            location={"en": "Ravello, Amalfi", "ar": "رافيلو، ساحل أمالفي"},
            country={"en": "Italy", "ar": "إيطاليا"},
            price_per_night=590,
            rating=4.92,
            review_count=131,
            max_guests=6,
            bedrooms=3,
            beds=3,
            baths=3.0,
            instant_book=False,
            superhost=True,
            available=True,
            architectural_style={"en": "Mediterranean Stone Vault", "ar": "أقبية حجرية متوسطية"},
            images=[
                "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80",
                "https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=1200&q=80",
                "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=1200&q=80",
            ],
            amenities=[
                {"id": "pool", "label": {"en": "Saltwater Cliff Pool", "ar": "مسبح مياه مالحة على الجرف"}, "icon": "waves"},
                {"id": "kitchen", "label": {"en": "Outdoor Wood-Fired Oven", "ar": "فرن حطب خارجي"}, "icon": "flame"},
                {"id": "wifi", "label": {"en": "High-Speed Wi-Fi", "ar": "واي فاي سريع"}, "icon": "wifi"},
                {"id": "garden", "label": {"en": "Private Lemon Pergola", "ar": "عريشة ليمون خاصة"}, "icon": "sun"},
            ],
            highlights=[
                {"en": "Private stone steps leading toward the Tyrrhenian coastline.", "ar": "درج حجري خاص يتجه نحو ساحل البحر التيراني."},
                {"en": "Original Vietri ceramics and vaulted whitewashed ceilings.", "ar": "خزف فييتري أصلي وأسقف مقببة مطلية باللون الأبيض."},
            ],
            description={
                "en": "Perched high above the Amalfi shoreline, this sunlit stone residence blends centuries-old Mediterranean vaults with effortless indoor-outdoor living.",
                "ar": "تتربع هذه الفيلا الحجرية المشمسة فوق ساحل أمالفي، وتمزج بين الأقبية المتوسطية العريقة وأسلوب الحياة المفتوح على الطبيعة.",
            },
            host={
                "name": {"en": "Marco Bellini", "ar": "ماركو بيليني"},
                "avatar": "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=200&q=80",
                "joinedYear": 2019,
                "responseRate": "98%",
            },
            coordinates={"x": 38, "y": 31, "lat": 40.6489, "lng": 14.6128},
        ),
        StayModel(
            id="ubud-bamboo-sanctuary",
            category="eco",
            title={"en": "Canopy Bamboo River House", "ar": "بيت الخيزران النهري"},
            subtitle={
                "en": "Open-air architectural bamboo residence over jungle river",
                "ar": "مسكن معماري مفتوح من الخيزران فوق نهر الغابة",
            },
            location={"en": "Ubud, Bali", "ar": "أوبود، بالي"},
            country={"en": "Indonesia", "ar": "إندونيسيا"},
            price_per_night=295,
            rating=4.97,
            review_count=247,
            max_guests=4,
            bedrooms=2,
            beds=2,
            baths=2.0,
            instant_book=True,
            superhost=True,
            available=True,
            architectural_style={"en": "Biophilic Bamboo Curve", "ar": "عمارة الخيزران العضوية"},
            images=[
                "https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=1200&q=80",
                "https://images.unsplash.com/photo-1544644181-1484b3fdfc62?auto=format&fit=crop&w=1200&q=80",
                "https://images.unsplash.com/photo-1510798831971-661eb04b3739?auto=format&fit=crop&w=1200&q=80",
            ],
            amenities=[
                {"id": "river", "label": {"en": "Riverfront Plunge Pool", "ar": "مسبح على ضفة النهر"}, "icon": "waves"},
                {"id": "spa", "label": {"en": "In-Villa Sound Bath", "ar": "جلسة استرخاء صوتي"}, "icon": "sparkles"},
                {"id": "wifi", "label": {"en": "Workspace & Fiber Wi-Fi", "ar": "مساحة عمل وإنترنت سريع"}, "icon": "wifi"},
                {"id": "breakfast", "label": {"en": "Tropical Floating Breakfast", "ar": "إفطار استوائي عائم"}, "icon": "coffee"},
            ],
            highlights=[
                {"en": "Hand-lashed Petung bamboo arches spanning three open levels.", "ar": "أقواس خيزران بيتونج مربوطة يدوياً تمتد على ثلاثة طوابق مفتوحة."},
                {"en": "Fall asleep to the sound of a private jungle waterfall.", "ar": "استمتع بالنوم على صوت شلال الغابة الخاص."},
            ],
            description={
                "en": "An organic masterpiece woven from sustainably harvested bamboo, floating above the Ayung river gorge with natural cross-breezes and handcrafted brass accents.",
                "ar": "تحفة معمارية عضوية منسوجة من الخيزران المستدام، تطفو فوق مضيق نهر أيونغ مع نسيم طبيعي ولمسات نحاسية يدوية.",
            },
            host={
                "name": {"en": "Kadek Pratama", "ar": "كاديك براتاما"},
                "avatar": "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=200&q=80",
                "joinedYear": 2018,
                "responseRate": "100%",
            },
            coordinates={"x": 82, "y": 72, "lat": -8.5069, "lng": 115.2625},
        ),
    ]
    db.add_all(stays_data)

    # 3. Experiences
    experiences_data = [
        ExperienceModel(
            id="exp-stargazing",
            title={"en": "Private Desert Astrophotography & Tea", "ar": "رصد النجوم وتصوير الفلك مع الشاي الصحراوي"},
            category={"en": "Astronomy", "ar": "فلك وطبيعة"},
            location={"en": "AlUla & Wadi Rum", "ar": "العلا ووادي رم"},
            duration={"en": "3 hours · Evening", "ar": "٣ ساعات · مسائي"},
            price=95,
            rating=4.98,
            review_count=84,
            image="https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=1000&q=80",
            description={
                "en": "Guided by a local astronomer with computerized telescopes, spiced cardamom tea around a low-smoke firepit, and long-exposure portrait tips.",
                "ar": "بصحبة مرشد فلكي مع تلسكوبات ذكية، وشاي الهيل على نار هادئة، ونصائح لتصوير السماء ليلاً.",
            },
            included=[
                {"en": "12-inch Telescope", "ar": "تلسكوب ١٢ بوصة"},
                {"en": "Artisan Tea Service", "ar": "ضيافة شاي تقليدية"},
            ],
        ),
        ExperienceModel(
            id="exp-ceramics",
            title={"en": "Zellige & Clay Wheel Studio Session", "ar": "ورشة تشكيل الطين وفن الزليج"},
            category={"en": "Craft & Design", "ar": "حرف وتصميم"},
            location={"en": "Marrakech Medina", "ar": "المدينة القديمة، مراكش"},
            duration={"en": "2.5 hours · Morning", "ar": "٢.٥ ساعة · صباحي"},
            price=75,
            rating=4.93,
            review_count=62,
            image="https://images.unsplash.com/photo-1565193566173-7a0ee3dbe261?auto=format&fit=crop&w=1000&q=80",
            description={
                "en": "Shape your own ceramic vessel in a sunlit courtyard studio alongside third-generation Moroccan master potters.",
                "ar": "شكّل إناءك الخزفي الخاص في مرسم مشمس برفقة أمهر الحرفيين المغاربة.",
            },
            included=[
                {"en": "All Clay & Glazes", "ar": "جميع مواد الطين والتزجيج"},
                {"en": "Kiln Firing & Shipping", "ar": "الحرق والشحن"},
            ],
        ),
        ExperienceModel(
            id="exp-sailing",
            title={"en": "Golden Hour Caldera Catamaran", "ar": "إبحار الغروب في الكالديرا"},
            category={"en": "Sea & Coast", "ar": "بحر وساحل"},
            location={"en": "Santorini & Amalfi", "ar": "سانتوريني وأمالفي"},
            duration={"en": "4 hours · Sunset", "ar": "٤ ساعات · الغروب"},
            price=145,
            rating=4.96,
            review_count=119,
            image="https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&w=1000&q=80",
            description={
                "en": "Sail past volcanic cliffs with secluded swimming stops and a freshly prepared Mediterranean seafood & mezze table on deck.",
                "ar": "أبحر بمحاذاة المنحدرات البركانية مع محطات سباحة هادئة ومأدبة متوسطية طازجة على متن القارب.",
            },
            included=[
                {"en": "Private Skipper", "ar": "قبطان خاص"},
                {"en": "Sunset Mezze Dinner", "ar": "عشاء الغروب"},
            ],
        ),
        ExperienceModel(
            id="exp-soundbath",
            title={"en": "Thermal Spring & Sound Healing Ritual", "ar": "جلسة الينابيع الدافئة والعلاج بالصوت"},
            category={"en": "Wellness", "ar": "عافية واسترخاء"},
            location={"en": "Siwa & Ubud", "ar": "سيوة وأوبود"},
            duration={"en": "90 mins · Dawn", "ar": "٩٠ دقيقة · الفجر"},
            price=85,
            rating=4.99,
            review_count=51,
            image="https://images.unsplash.com/photo-1545205597-3d9d02c29597?auto=format&fit=crop&w=1000&q=80",
            description={
                "en": "Begin at sunrise with breathwork beside mineral waters followed by resonant Tibetan singing bowls.",
                "ar": "ابدأ عند شروق الشمس بتمارين التنفس بجانب المياه المعدنية تليها جلسة استرخاء صوتي.",
            },
            included=[
                {"en": "Organic Herbal Elixir", "ar": "مشروب أعشاب عضوي"},
                {"en": "Linen Spa Robe", "ar": "رداء كتان مريح"},
            ],
        ),
    ]
    db.add_all(experiences_data)

    # 4. Seed Wishlist, Booking, and Reviews
    db.add_all([
        WishlistModel(user_id=guest.id, stay_id="santorini-caldera-loft"),
        WishlistModel(user_id=guest.id, stay_id="siwa-wellness-sanctuary"),
    ])

    db.add(
        BookingModel(
            id="bk-seed-1",
            code="RHL-8492",
            user_id=guest.id,
            stay_id="alula-sandstone-villa",
            check_in="2026-12-18",
            check_out="2026-12-21",
            nights=3,
            guests=2,
            add_on_experience_ids=["exp-stargazing"],
            total_usd=1715,
            discount_usd=0,
            guest_name="Layla Traveler",
            guest_email="layla@rihla.travel",
            payment_method="card",
            status="confirmed",
            created_at="2026-12-01T10:00:00Z",
        )
    )

    db.add_all([
        ReviewModel(
            id="rev-1",
            stay_id="alula-sandstone-villa",
            user_id=guest.id,
            author="Amira K.",
            rating=5,
            comment="Waking up to the red canyon walls glowing at sunrise was unforgettable.",
            date="2026-11-12",
        ),
        ReviewModel(
            id="rev-2",
            stay_id="santorini-caldera-loft",
            user_id=guest.id,
            author="Daniel M.",
            rating=5,
            comment="The sculpted plaster interiors and private plunge pool feel like a gallery.",
            date="2026-10-28",
        ),
    ])

    db.commit()
