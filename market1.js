        const products = [
            { 
                id: 1, 
                name: "iPhone 15 Pro Max", 
                price: 12000000, 
                oldPrice: 14000000,
                img: "https://my-apple.com.ua/image/catalog/products/iphone/iphone-15-pro-15-pro-max/blue-titanium-1.png",
                badge: "new",
                badgeText: "Yangi",
                category: "iphone"
            },
            { 
                id: 2, 
                name: "MacBook Air M3", 
                price: 14500000, 
                oldPrice: 16000000,
                img: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=400&h=400&fit=crop",
                badge: "sale",
                badgeText: "Chegirma",
                category: "mac"
            },
            { 
                id: 3, 
                name: "AirPods Pro 2", 
                price: 500000,  
                oldPrice: 700000,
                img: "https://images.unsplash.com/photo-1600294037681-c80b4cb5b434?w=400&h=400&fit=crop",
                badge: "hot",
                badgeText: "Ommabop",
                category: "audio"
            },
            { 
                id: 4, 
                name: "Samsung S26 Ultra", 
                price: 16500000, 
                oldPrice: 18500000,
                img: "https://mini-io-api.texnomart.uz/catalog/product/3595/359509/214453/64c5bff7-ec5e-4adc-817a-75f8bd0eaa29.webp",
                badge: "new",
                badgeText: "Yangi",
                category: "samsung"
            },
            { 
                id: 5, 
                name: "iPad Pro 12.9 M2", 
                price: 13500000, 
                oldPrice: null,
                img: "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=400&h=400&fit=crop",
                badge: null,
                category: "mac"
            },
            { 
                id: 6, 
                name: "Apple Watch Ultra 2", 
                price: 7500000, 
                oldPrice: 8500000,
                img: "https://images.unsplash.com/photo-1434493789847-2f02dc6ca35d?w=400&h=400&fit=crop",
                badge: "sale",
                badgeText: "Chegirma",
                category: "watch"
            },
            { 
                id: 7, 
                name: "Sony WH-1000XM5", 
                price: 300000, 
                oldPrice: 500000,
                img: "https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?w=400&h=400&fit=crop",
                badge: "Chegirma",
                category: "audio"
            },
            { 
                id: 8, 
                name: "PlayStation 5 Slim", 
                price: 7200000, 
                oldPrice: 8000000,
                img: "https://images.unsplash.com/photo-1606813907291-d86efa9b94db?w=400&h=400&fit=crop",
                badge: "hot",
                badgeText: "Chegirma",
                category: "gaming"
            },
            { 
                id: 9, 
                name: "iPhone 14 Pro", 
                price: 14000000, 
                oldPrice: 16000000,
                img: "https://images.unsplash.com/photo-1678685888221-cda773a3dcdb?w=400&h=400&fit=crop",
                badge: "sale",
                badgeText: "Chegirma",
                category: "iphone"
            },
            { 
                id: 10, 
                name: "Samsung Z Fold 5", 
                price: 22000000, 
                oldPrice: 25000000,
                img: "https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=400&h=400&fit=crop",
                badge: "new",
                badgeText: "Yangi",
                category: "samsung"
            },
            { 
                id: 11, 
                name: "MacBook Pro 14 M3", 
                price: 22000000, 
                oldPrice: null,
                img: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=400&h=400&fit=crop",
                badge: "new",
                badgeText: "Yangi",
                category: "mac"
            },
            { 
                id: 12, 
                name: "AirPods Max", 
                price: 6500000, 
                oldPrice: 7500000,
                img: "https://images.unsplash.com/photo-1600294037681-c80b4cb5b434?w=400&h=400&fit=crop",
                badge: "sale",
                badgeText: "Chegirma",
                category: "audio"
            },
            { 
                id: 13, 
                name: "PlayStation 5 Standard", 
                price: 6800000, 
                oldPrice: 7500000,
                img: "https://www.maxgaming.com/bilder/artiklar/zoom/28753_1.jpg?m=1700745894",
                badge: "hot",
                badgeText: "Chegirma",
                category: "gaming"
            },
            { 
                id: 14, 
                name: "PlayStation 5 Digital Edition", 
                price: 6200000, 
                oldPrice: 7000000,
                img: "https://images.unsplash.com/photo-1622297845775-5ff3fef71d13?w=400&h=400&fit=crop",
                badge: "hot",
                badgeText: "Chegirma",
                category: "gaming"
            },
            { 
                id: 15, 
                name: "PlayStation 4 Digital Edition", 
                price: 2500000, 
                oldPrice: 3500000,
                img: "https://images.stockx.com/images/Sony-PlayStation-4-PS4-Pro-500-Million-Limited-Edition-Console-CUH-7100B-JP-Plug.jpg?fit=fill&bg=FFFFFF&w=700&h=500&fm=webp&auto=compress&q=90&dpr=2&trim=color&updated_at=1681489863",
                badge: "hot",
                badgeText: "Chegirma",
                category: "gaming"
            },
            { 
                id: 16, 
                name: "PlayStation 3", 
                price: 2000000, 
                oldPrice: 3000000,
                img: "https://cdn.mediablog.mediapark.uz/corecms/post-thumbnails/01J172PXEHSG2PGRA13RC2Q19Q.jpg",
                badge: "hot",
                badgeText: "Chegirma",
                category: "gaming"
            },
            { 
                id: 17, 
                name: "PlayStation 6", 
                price: 10000000, 
                oldPrice: 12000000,
                img: "https://cdn.wccftech.com/wp-content/uploads/2026/02/PS6-mockup-HD-scaled.jpeg",
                badge: "hot",
                badgeText: "Chegirma",
                category: "gaming"
            },
            { 
                id: 18, 
                name: "PlayStation 5 pro", 
                price: 9000000, 
                oldPrice: 10000000,
                img: "https://frankfurt.apollo.olxcdn.com/v1/files/qiuk2qh17jeo2-UZ/image",
                badge: "hot",
                badgeText: "Chegirma",
                category: "gaming"
            },
             { 
                id: 19, 
                name: "Samsung S25 Ultra", 
                price: 10000000, 
                oldPrice: 14000000,
                img: "https://www.notebookcheck-ru.com/fileadmin/Notebooks/News/_nc4/Samsung-Galaxy-S25-Ultra-S-Pen-soll-wichtige-Funktionalitaet-verlieren.jpg",
                badge: "hot",
                badgeText: "Chegirma",
                category: "samsung"
            },
             { 
                id: 20, 
                name: "Samsung s 23 Ultra", 
                price: 9000000, 
                oldPrice: 11000000,
                img: "https://www.phonemart.ng/wp-content/uploads/2023/04/images-54.jpeg.webp",
                badge: "hot",
                badgeText: "Chegirma",
                category: "samsung"
            },
             { 
                id: 21, 
                name: "Samsung s 22 Ultra", 
                price: 7000000, 
                oldPrice: 8000000,
                img: "https://frankfurt.apollo.olxcdn.com/v1/files/7zwfydcaaqwb1-UZ/image;s=736x729x",
                badge: "hot",
                badgeText: "Chegirma",
                category: "samsung"
            },
            { 
                id: 22, 
                name: "Samsung s 21 Ultra", 
                price: 4000000, 
                oldPrice: 5000000,
                img: "https://www.dealbora.com/wp-content/uploads/2021/01/Samsung-Galaxy-S21-Ultra-5G-in-Kenya.jpg",
                badge: "hot",
                badgeText: "Chegirma",
                category: "samsung"
            },
            { 
                id: 23, 
                name: "Samsung s 20 Ultra", 
                price: 3000000, 
                oldPrice: 4000000,
                img: "https://img.global.news.samsung.com/ru/wp-content/uploads/2020/02/S20-Ultra_infographic-RUS-01.jpg",
                badge: "hot",
                badgeText: "Chegirma",
                category: "samsung"
            },
            { 
                id: 24, 
                name: "Samsung s 20", 
                price: 2000000, 
                oldPrice: 3000000,
                img: "https://mediapark.uz/_next/image?url=https%3A%2F%2Fcdn.mediapark.uz%2Fimgs%2Fac56a1bc-00cd-478c-bbe4-0c507b636160_test.webp&w=640&q=75",
                badge: "hot",
                badgeText: "Chegirma",
                category: "samsung"
            },
            { 
                id: 25, 
                name: "Samsung a 56", 
                price: 4000000, 
                oldPrice: 5300000,
                img: "https://frankfurt.apollo.olxcdn.com/v1/files/gzm91a4hsnks2-UZ/image;s=1000x1000",
                badge: "hot",
                badgeText: "Chegirma",
                category: "samsung"
            },
            { 
                id: 26, 
                name: "Samsung a 26", 
                price: 3200000, 
                oldPrice: 4000000,
                img: "https://www.rebus.uz/upload/webp/iblock/980/feu3mrsdz8g8thl4gvpi6z6qygxtiwdi.webp",
                badge: "hot",
                badgeText: "Chegirma",
                category: "samsung"
            },
            { 
                id: 27, 
                name: "Samsung a 17", 
                price: 2300000, 
                oldPrice: 3000000,
                img: "https://mini-io-api.texnomart.uz/catalog/product/3589/358918/212104/819d9837-685e-413b-b021-2244e87dee97.webp",
                badge: "hot",
                badgeText: "Chegirma",
                category: "samsung"
            },
            { 
                id: 28, 
                name: "Samsung a 55", 
                price: 3000000, 
                oldPrice: 4300000,
                img: "https://lojasolar.vtexassets.com/arquivos/ids/272146-800-auto?v=638981187792500000&width=800&height=auto&aspect=true",
                badge: "hot",
                badgeText: "Chegirma",
                category: "samsung"
            },
            { 
                id: 29, 
                name: "Samsung a 36 5G", 
                price: 3600000, 
                oldPrice: 4400000,
                img: "https://images.samsung.com/is/image/samsung/p6pim/uz_uz/feature/165934925/uz_uz-feature-slimmer-design-with-a-stylish-twist-545437383?$FB_TYPE_I_JPG$",
                badge: "hot",
                badgeText: "Chegirma",
                category: "samsung"
            },
            { 
                id: 30, 
                name: "Samsung a 24 Fe", 
                price: 3600000, 
                oldPrice: 5000000,
                img: "https://olcha.uz/image/original/products/supplier/stores/1/2023-05-12/9N9R0YS8frZwLUmpFMkaL24SCTkruEXu2ag402SA3gzilEQgAyh1SZlSjBOP.jpg",
                badge: "hot",
                badgeText: "Chegirma",
                category: "samsung"
            }, 
            { 
                id: 31, 
                name: "Samsung Z Flip 7", 
                price: 10000000, 
                oldPrice: 12000000,
                img: "https://www.three.co.uk/content/dam/threedigital/new-dam-structure-temp/device-images/phones/samsung/flip7-and-fold7/hub-and-series-page/1600x800-samsung-z-flip7.jpg",
                badge: "hot",
                badgeText: "Chegirma",
                category: "samsung"
            }, 
            { 
                id: 32, 
                name: "Samsung a 22", 
                price: 3000000, 
                oldPrice: 5000000,
                img: "https://www.notebookcheck.net/fileadmin/Notebooks/Samsung/Galaxy_A22_4G/4_zu_3_Galaxy_A22.jpg",
                badge: "hot",
                badgeText: "Chegirma",
                category: "samsung"
            }, 
            { 
                id: 33, 
                name: "Iphone 17 Pro Max Blue", 
                price: 15000000, 
                oldPrice: 20000000,
                img: "https://i5.walmartimages.com/seo/T-Mobile-iPhone-17-Pro-Max-256GB-Deep-Blue_c0ea64b1-ed8d-48ec-9f3d-c2c32cafce2c.c4baaef05f95043fba171edd7a1b204d.jpeg?odnHeight=768&odnWidth=768&odnBg=FFFFFF",
                badge: "hot",
                badgeText: "Chegirma",
                category: "iphone"
            }, 
            { 
                id: 34, 
                name: "Iphone 17 Pro Max Orange", 
                price: 16000000, 
                oldPrice: 21000000,
                img: "https://msk.hi-stores.ru/upload/iblock/fc8/eboa4sy6h1wlui200de2af94rl1knc0r.jpg",
                badge: "hot",
                badgeText: "Chegirma",
                category: "iphone"
            }, 
            { 
                id: 35, 
                name: "Iphone 17 Pro Max Silver", 
                price: 14500000, 
                oldPrice: 19000000,
                img: "https://www.machines.com.my/cdn/shop/files/iPhone_17_Pro_Max_Silver_PDP_Image_Position_1_Silver_Colour__MY-EN_b5534b26-4abd-4236-8b09-0dbcef5e8c41.jpg?v=1757457871",
                badge: "hot",
                badgeText: "Chegirma",
                category: "iphone"
            }, 
            { 
                id: 36, 
                name: "Iphone 17 Pro Max Air Blue", 
                price: 13000000, 
                oldPrice: 16000000,
                img: "https://ilab.store/image/cache/catalog/iphone17/iphone17blue-1000x1000.jpg",
                badge: "hot",
                badgeText: "Chegirma",
                category: "iphone"
            }, 
            { 
                id: 36, 
                name: "Iphone 17 Pro Max Air Purple", 
                price: 12500000, 
                oldPrice: 15000000,
                img: "https://masterstoreiq.s3.us-east-1.amazonaws.com/master_store/media/sub_category/056d6783-9707-47fa-b470-33d6b7d4e259.jpeg",
                badge: "hot",
                badgeText: "Chegirma",
                category: "iphone"
            }, 
            { 
                id: 36, 
                name: "Iphone 17 Pro Max Air White", 
                price: 12000000, 
                oldPrice: 14000000,
                img: "https://api.idea.uz/storage/products/October2025/lNltgnWYxirPiSrdE905.png",
                badge: "hot",
                badgeText: "Chegirma",
                category: "iphone"
            }, 
            { 
                id: 37, 
                name: "Iphone 17 Pro Max Air Green", 
                price: 12500000, 
                oldPrice: 14500000,
                img: "https://c-smart.jp/photo/default/iPhone17/zz-iPhone17_sage-1.jpg?1757480300",
                badge: "hot",
                badgeText: "Chegirma",
                category: "iphone"
            }, 
            { 
                id: 38, 
                name: "Iphone 17 Pro Max Air Green", 
                price: 13500000, 
                oldPrice: 16000000,
                img: "https://prod-cdn.prod.asbis.io/s3size/el:t/f:webp/rt:fill/w:512/plain/s3://cms/product/dd/e3/dde3e0f4b53af14a845261f4d49a3e32/250331120218624932.webp",
                badge: "hot",
                badgeText: "Chegirma",
                category: "iphone"
            }, 
            { 
                id: 39, 
                name: "Iphone 16 Pro Max White", 
                price: 13200000, 
                oldPrice: 16000000,
                img: "https://olcha.uz/image/700x700/products/cdn_1/supplier/stores/1/2024-09-23/cM3UUJYLRSCFDGgtwqAlWxyvgFsDAhWrfb1eHlOP6h9Tv0E6DfQlKAvqQzOV.jpg",
                badge: "hot",
                badgeText: "Chegirma",
                category: "iphone"
            }, 
            { 
                id: 40, 
                name: "Iphone 16 Pro Max Black", 
                price: 14000000, 
                oldPrice: 16500000,
                img: "https://castore.uz/upload/iblock/072/u5auy7zwv2jxrl1u1jjr5dmnidvqt55b/smartfon-apple-iphone-16-pro-max-256gb-black-titanium.jpg",
                badge: "hot",
                badgeText: "Chegirma",
                category: "iphone"
            }, 
            { 
                id: 41, 
                name: "Iphone 16 Pro Max Desert", 
                price: 13000000, 
                oldPrice: 15500000,
                img: "https://api.idea.uz/storage/products/December2024/eiHz0vi2C3kHigmoWNv1.png",
                badge: "hot",
                badgeText: "Chegirma",
                category: "iphone"
            }, 
            { 
                id: 42, 
                name: "Iphone 14 Pro Max Purple", 
                price: 8000000, 
                oldPrice: 10500000,
                img: "https://game4u.co.za/wp-content/uploads/2026/01/iPhone-14-DEEP-PURPLE.webp",
                badge: "hot",
                badgeText: "Chegirma",
                category: "iphone"
            }, 
            { 
                id: 43, 
                name: "Iphone 14 Pro Max Gold", 
                price: 7500000, 
                oldPrice: 10000000,
                img: "https://www.imagineonline.store/cdn/shop/files/r1598_Gold_PDP_Image_Position-1a_Avail__en-IN.jpg?v=1759733648",
                badge: "hot",
                badgeText: "Chegirma",
                category: "iphone"
            }, 
            { 
                id: 44, 
                name: "Iphone 14 Pro Max White", 
                price: 7000000, 
                oldPrice: 9500000,
                img: "https://bestpricegh.com/cdn/shop/products/61lKQWyMdDL._SL1500_e73507eb-f4e9-48c8-a437-01f682521fa9.jpg?crop=center&height=1500&v=1663634148&width=1500",
                badge: "hot",
                badgeText: "Chegirma",
                category: "iphone"
            }, 
            { 
                id: 45, 
                name: "Iphone 17 Air Pro Max Black", 
                price: 10000000, 
                oldPrice: 14000000,
                img: "https://api.technopolis.bg/medias/Product-details-main-508606.jpg?context=bWFzdGVyfHJvb3R8MTI4ODgxfGltYWdlL2pwZWd8YURRekwyZzBaaTgwT1RRM09UUXhNemN5TnpJMk1pOVFjbTlrZFdOMExXUmxkR0ZwYkhNdGJXRnBibDgxTURnMk1EWXVhbkJufDBlYjI4OWY3NTRlMzIwMjA1MDhiMmU0ZDk3NmFmOWM1ZTA5NjIxNTNlOGMxOTQ4ZTM2YzVjZDhkOGFhMTU5N2U",
                badge: "hot",
                badgeText: "Chegirma",
                category: "iphone"
            }, 
            { 
                id: 46, 
                name: "Iphone 17 Air Pro Max Blue", 
                price: 11000000, 
                oldPrice: 14500000,
                img: "https://www.machines.com.my/cdn/shop/files/iPhone_Air_Sky_Blue_PDP_Image_Position_1_Sky_Blue_Colour__MY-EN_1024x1024.jpg?v=1757462492",
                badge: "hot",
                badgeText: "Chegirma",
                category: "iphone"
            }, 
            { 
                id: 47, 
                name: "Iphone 13 Pro Max Blue", 
                price: 6500000, 
                oldPrice: 8000000,
                img: "https://i5.walmartimages.com/seo/Pre-Owned-Apple-iPhone-13-Pro-Max-128GB-Sierra-Blue-Unlocked-Excellent-Condition_048e56c7-24e4-4932-a79b-6e4f2770de4b.e0b14b777a7b5abda6856bbc1679f160.jpeg",
                badge: "hot",
                badgeText: "Chegirma",
                category: "iphone"
            }, 
            { 
                id: 48, 
                name: "Iphone 13 Pro Max White", 
                price: 6500000, 
                oldPrice: 8000000,
                img: "https://istore.pw/wp-content/uploads/2021/10/5-600x600.jpg",
                badge: "hot",
                badgeText: "Chegirma",
                category: "iphone"
            }, 
            { 
                id: 49, 
                name: "Iphone 13 Pro Max Green", 
                price: 6500000, 
                oldPrice: 8000000,
                img: "https://lantre.pl/media/catalog/product/cache/0f7431f5367b37c067ffd8dcd36cc722/a/p/apple-iphone-13-pro-max-256gb-alpejska-zielen-alpine-green-outlet-mnd03pm-a-k8-1.jpg",
                badge: "hot",
                badgeText: "Chegirma",
                category: "iphone"
            }, 
            { 
                id: 50, 
                name: "Iphone 13 Pro Max Gold", 
                price: 6500000, 
                oldPrice: 8000000,
                img: "https://cdn.dsmcdn.com/ty1577/prod/QC/20240930/16/7d176fc6-81b6-3909-954b-ded2b3cc1de0/1_org_zoom.jpg",
                badge: "hot",
                badgeText: "Chegirma",
                category: "iphone"
            }, 
            { 
                id: 51, 
                name: "Iphone 12 Pro Max Silver", 
                price: 2500000, 
                oldPrice: 4000000,
                img: "https://asset.openshop.uz/uploads/products/photos/pBITFfzc1imJVeiGC5MFihtkdQL9JthSSCeU6CZF.jpeg",
                badge: "hot",
                badgeText: "Chegirma",
                category: "iphone"
            }, 
            { 
                id: 52, 
                name: "Iphone 12 Pro Max Blue", 
                price: 2500000, 
                oldPrice: 4000000,
                img: "https://univershop.uz/wp-content/uploads/2021/12/235.jpg",
                badge: "hot",
                badgeText: "Chegirma",
                category: "iphone"
            }, 
            { 
                id: 53, 
                name: "Iphone 11 Pro Max Gold", 
                price: 2000000, 
                oldPrice: 3000000,
                img: "https://olcha.uz/image/700x700/products/2019-10-03/apple-iphone-11-pro-max-256gb-gold-10367-0.jpeg",
                badge: "hot",
                badgeText: "Chegirma",
                category: "iphone"
            }, 
            { 
                id: 53, 
                name: "MacBook Air 13", 
                price: 15000000, 
                oldPrice: 18000000,
                img: "https://castore.uz/upload/iblock/f08/l42fufk7ogc0gvwoeqrt2gykz9b0ksw5/noutbuk-apple-a1466-macbook-air-13-i5-1-8-8-128ssd-2.jpg",
                badge: "hot",
                badgeText: "Chegirma",
                category: "mac"
            }, 
            { 
                id: 53, 
                name: "MacBook M2", 
                price: 14000000, 
                oldPrice: 16000000,
                img: "https://www.central.co.th/_next/image?url=https%3A%2F%2Fassets.central.co.th%2Ffile-assets%2FCDSPIM%2Fweb%2FImage%2FMKP1563%2FAPPLE-MidnightMacBookAir13-inchM2chipwith8-coreCPUand10-coreGPU512GB2022-MKP1563951-2.webp&w=1080&q=75",
                badge: "hot",
                badgeText: "Chegirma",
                category: "mac"
            }, 
            { 
                id: 54, 
                name: "MacBook Air 12", 
                price: 14000000, 
                oldPrice: 15000000,
                img: "https://olcha.uz/image/700x700/products/2018-04-25/macbook-12-inch-256gb-rose-gold-2957-0.jpeg",
                badge: "hot",
                badgeText: "Chegirma",
                category: "mac"
            }, 
            { 
                id: 55, 
                name: "Iphone 11 Pro Max Green", 
                price: 2000000, 
                oldPrice: 4000000,
                img: "https://buy.gazelle.com/cdn/shop/files/iPhone_11_Pro_Max_-_Green_-_Overlap_Trans-cropped_a5168f90-210f-470e-b67c-621b6ccbb46e.jpg?v=1757019500",
                badge: "hot",
                badgeText: "Chegirma",
                category: "iphone"
            }, 
            { 
                id: 56, 
                name: "Iphone 11 Pro Purple", 
                price: 2000000, 
                oldPrice: 4000000,
                img: "https://resources.claroshop.com/medios-plazavip/t1/1722449817iPhone12Purple1jpg",
                badge: "hot",
                badgeText: "Chegirma",
                category: "iphone"
            }, 
            { 
                id: 57, 
                name: "Iphone X White", 
                price: 2000000, 
                oldPrice: 4000000,
                img: "https://www.cadeaux-hightech.fr/wp-content/uploads/2019/08/iphone-x-apple-silver-256gb-smartphone.jpeg",
                badge: "hot",
                badgeText: "Chegirma",
                category: "iphone"
            }, 
            { 
                id: 58, 
                name: "MacBook Pro 14", 
                price: 12000000, 
                oldPrice: 14000000,
                img: "https://crdms.images.consumerreports.org/prod/products/cr/models/412424-14-inch-laptops-apple-macbook-pro-14-8-core-m3-1-tb-10038098.png",
                badge: "hot",
                badgeText: "Chegirma",
                category: "mac"
            }, 
            { 
                id: 59, 
                name: "MacBook Pro 14 M4", 
                price: 12000000, 
                oldPrice: 14000000,
                img: "https://www.notebookcheck-ru.com/fileadmin/Notebooks/Apple/MacBook_Pro_14_2024_M4/IMG_7747.JPG",
                badge: "hot",
                badgeText: "Chegirma",
                category: "mac"
            }, 
            { 
                id: 60, 
                name: "PlayStation Sony 5", 
                price: 6500000, 
                oldPrice: 8000000,
                img: "https://images.uzum.uz/cm4igb3ifoubkc6m4e90/original.jpg",
                badge: "hot",
                badgeText: "Chegirma",
                category: "gaming"
            }, 
            { 
                id: 61, 
                name: "AirPods Max", 
                price: 500000, 
                oldPrice: 1000000,
                img: "https://macbro.uz/cdn/shop/files/5_6c330d7d-3719-4524-82ed-f38a69581b0c.png?v=1770733569",
                badge: "hot",
                badgeText: "Chegirma",
                category: "audio"
            }, 
            { 
                id: 62, 
                name: "AirPods 4", 
                price: 500000, 
                oldPrice: 990000,
                img: "https://assets.asaxiy.uz/product/items/desktop/210a4566e31f10a550955e054ece9cfe2024101414194310185WohvvLBaUj.png.webp",
                badge: "hot",
                badgeText: "Chegirma",
                category: "audio"
            }, 
            { 
                id: 63, 
                name: "AirPods Max 2", 
                price: 600000, 
                oldPrice: 1000000,
                img: "https://jinglestore.ru/thumb/2/vnZ2woW9QDWXzzRGvslfGw/450r450/d/airpods-max-select-202409-purple_fv1.jpg",
                badge: "hot",
                badgeText: "Chegirma",
                category: "audio"
            }, 
            { 
                id: 64, 
                name: "AirPods Max Blue", 
                price: 800000, 
                oldPrice: 1000000,
                img: "https://maxcom.uz/storage/product/pWyEkyUkFjzCF1iaqXPmyYIedqhVkre785qg4SRr.png",
                badge: "hot",
                badgeText: "Chegirma",
                category: "audio"
            }, 
            { 
                id: 65, 
                name: "AirPods 3", 
                price: 500000, 
                oldPrice: 900000,
                img: "https://www.macworld.com/wp-content/uploads/2024/10/airpods-4-front-case-2.jpg?quality=50&strip=all",
                badge: "hot",
                badgeText: "Chegirma",
                category: "audio"
            }, 
            { 
                id: 66, 
                name: "Apple Watch 11", 
                price: 1400000, 
                oldPrice: 2000000,
                img: "https://store.storeimages.cdn-apple.com/1/as-images.apple.com/is/s11-case-unselect-gallery-1-202509_GEO_GB_FMT_WHH?wid=752&hei=720&fmt=p-jpg&qlt=80&.v=WldDSmZlQ1ladGVha0lMWUJJK2M4ZHlVRllKam5abHNZRGludXlMbytKNkRiTlpKSktmbnlLS2hOOTh0RGhpM3dNcFdFNWZtdVQ0djE1UTRwRU5lcXlaSE1Qa0haZTFvMWVJTkxjaWwxSnlpeUlldENlcWUwU1RFbkFmYitxUFRRdU1kQVZQQnlUdXltQnEvellUbTRR",
                badge: "hot",
                badgeText: "Chegirma",
                category: "watch"
            }, 
            { 
                id: 67, 
                name: "Apple Watch 10", 
                price: 1500000, 
                oldPrice: 2000000,
                img: "https://www.telstra.com.au/content/dam/tcom/devices/general/hardware/smartwatches/ghdwswc-as1046ml/jetblackblack/landscape-front.png",
                badge: "hot",
                badgeText: "Chegirma",
                category: "watch"
            }, 
            { 
                id: 68, 
                name: "Classic Watch", 
                price: 400000, 
                oldPrice: 500000,
                img: "https://www.fossil.com/on/demandware.static/-/Library-Sites-FossilSharedLibrary/default/dw294e3664/2025/HO25/set_10272025_global_holiday_lp/watches/Watches_LP_carousel_Style_Mens_classic.jpg",
                badge: "hot",
                badgeText: "Chegirma",
                category: "watch"
            }, 
                { 
                    id: 69, 
                    name: "Apple Watch Ultra 2", 
                    price: 500000, 
                    oldPrice: 900000,
                    img: "https://iplanet.one/cdn/shop/files/Apple_Watch_Ultra_2_LTE_49mm_Titanium_Orange_Ocean_Band_PDP_Image_Avail_Position-1__en-IN_9ca47923-c612-46ac-a932-fbce9b5c705c.jpg?v=1698878148&width=1445",
                    badge: "hot",
                    badgeText: "Chegirma",
                    category: "watch"
                }, 
                { 
                    id: 70, 
                    name: "Classic Watch", 
                    price: 550000, 
                    oldPrice: 950000,
                    img: "https://shop.alzheimers.org.uk/cdn/shop/products/TDW01-1_1200x.jpg?v=1681918587",
                    badge: "hot",
                    badgeText: "Chegirma",
                    category: "watch"
                }, 
                { 
                    id: 71, 
                    name: "Classic Watch", 
                    price: 350000, 
                    oldPrice: 700000,
                    img: "https://praesidus.com/cdn/shop/files/service-watch-black-leather-682014.png?v=1763733575&width=2048",
                    badge: "hot",
                    badgeText: "Chegirma",
                    category: "watch"
                }, 
                { 
                    id: 72, 
                    name: "Classic Watch", 
                    price: 400000, 
                    oldPrice: 800000,
                    img: "https://dsl.co.uk/cdn/shop/files/Main_hero_revised.png?v=1738228919",
                    badge: "hot",
                    badgeText: "Chegirma",
                    category: "watch"
                }, 
                { 
                    id: 73, 
                    name: "AirPods Pro", 
                    price: 370000, 
                    oldPrice: 850000,
                    img: "https://aw-store.ru/upload/iblock/217/217d8f7c8c4955ff1879f08551f25daf.jpg",
                    badge: "hot",
                    badgeText: "Chegirma",
                    category: "audio"
                }, 
                { 
                    id: 74, 
                    name: "AirPods Pro 2nd", 
                    price: 300000, 
                    oldPrice: 700000,
                    img: "https://thedisconnekt.com/wp-content/uploads/2024/02/Apple-AirPods-USB-C-Lead-Large.jpg",
                    badge: "hot",
                    badgeText: "Chegirma",
                    category: "audio"
                }, 
                { 
                    id: 75, 
                    name: "AirPods comparison", 
                    price: 450000, 
                    oldPrice: 850000,
                    img: "https://alao-blog.s3.eu-central-1.amazonaws.com/airpods-comparison-which-model-is-right-for-me.jpg",
                    badge: "hot",
                    badgeText: "Chegirma",
                    category: "audio"
                }, 
                { 
                    id: 76, 
                    name: "AirPods 4", 
                    price: 430000, 
                    oldPrice: 870000,
                    img: "https://images.macrumors.com/t/gParK2nMUh7cZUfYwufxVZyW7VU=/1600x/article-new/2018/02/airpods-4-blue.jpg",
                    badge: "hot",
                    badgeText: "Chegirma",
                    category: "audio"
                }, 
                { 
                    id: 77, 
                    name: "MacBook Air (M1 2020)", 
                    price: 10000000, 
                    oldPrice: 13000000,
                    img: "https://images.macrumors.com/t/gParK2nMUh7cZUfYwufxVZyW7VU=/1600x/article-new/2018/02/airpods-4-blue.jpg",
                    badge: "hot",
                    badgeText: "Chegirma",
                    category: "mac"
                }, 
                { 
                    id: 78, 
                    name: "MacBook", 
                    price: 9000000, 
                    oldPrice: 12000000,
                    img: "https://prod-cdn.prod.asbis.io/s3size/el:t/f:webp/rt:fill/w:512/plain/s3://cms/product/54/97/5497bc631e0b7f008baf6b5052f0ae22/250528160033615809.webp",
                    badge: "hot",
                    badgeText: "Chegirma",
                    category: "mac"
                }, 
                { 
                    id: 79, 
                    name: "MacBook Air", 
                    price: 13000000, 
                    oldPrice: 16000000,
                    img: "https://nout.uz/wp-content/uploads/2023/11/Group-157-1024x1024.png",
                    badge: "hot",
                    badgeText: "Chegirma",
                    category: "mac"
                }, 
                { 
                    id: 80, 
                    name: "MacBook Pro 14 36GB", 
                    price: 15000000, 
                    oldPrice: 19000000,
                    img: "https://assets.asaxiy.uz/product/items/desktop/ccec5c5c7d1c0a704713de865c85e2e82024081512201364762a33LSWya0e.webp",
                    badge: "hot",
                    badgeText: "Chegirma",
                    category: "mac"
                }, 
                { 
                    id: 81, 
                    name: "PlayStation Sony 4", 
                    price: 5000000, 
                    oldPrice: 6000000,
                    img: "https://i.moyo.ua/img/media/images/1920%D1%851080_4719.jpg",
                    badge: "hot",
                    badgeText: "Chegirma",
                    category: "gaming"
                }, 
                { 
                    id: 82, 
                    name: "PlayStation 6 jest ", 
                    price: 8500000, 
                    oldPrice: 9000000,
                    img: "https://www.notebookcheck.pl/fileadmin/Notebooks/News/_nc4/SonyPS5ProwithLogo.jpg",
                    badge: "hot",
                    badgeText: "Chegirma",
                    category: "gaming"
                }, 
                { 
                    id: 83, 
                    name: "PlayStation 5 Slim Console", 
                    price: 7500000, 
                    oldPrice: 8500000,
                    img: "https://down-tw.img.susercontent.com/file/tw-11134207-7r98y-lr7e1r5ysrmaea",
                    badge: "hot",
                    badgeText: "Chegirma",
                    category: "gaming"
                }, 
                { 
                    id: 84, 
                    name: "PlayStation 5 Pro Digital 2 TB", 
                    price: 7500000, 
                    oldPrice: 8500000,
                    img: "https://2cent.ru/storage/photo/resized/xy_866x866/f/phfcrgdloew05y1_d9bd0a17.jpg.webp",
                    badge: "hot",
                    badgeText: "Chegirma",
                    category: "gaming"
                }, 
                { 
                    id: 85, 
                    name: "Classic Watch", 
                    price: 500000, 
                    oldPrice: 1000000,
                    img: "https://fossil.scene7.com/is/image/FossilPartners/FS6104_main?$sfcc_fos_large$",
                    badge: "hot",
                    badgeText: "Chegirma",
                    category: "watch"
                }, 
                { 
                    id: 86, 
                    name: "Windriver Watch", 
                    price: 500000, 
                    oldPrice: 1200000,
                    img: "https://media-www.marks.com/product/marks-work-wearhouse/industrial-world/mens-accessories/410037434448/windriver-digital-watch-black-spring-24-10c2742a-4b45-4040-bcf1-ae4a1536a7dc-jpgrendition.jpg",
                    badge: "hot",
                    badgeText: "Chegirma",
                    category: "watch"
                }, 
                { 
                    id: 87, 
                    name: "Windriver Watch", 
                    price: 500000, 
                    oldPrice: 900000,
                    img: "https://harshaystore.pk/cdn/shop/files/81_ROHG20uL._AC_SX679_900x.jpg?v=1754152069",
                    badge: "hot",
                    badgeText: "Chegirma",
                    category: "watch"
                }, 
                { 
                    id: 88, 
                    name: "Windriver Watch", 
                    price: 1000000, 
                    oldPrice: 1500000,
                    img: "https://i5.walmartimages.com/seo/Premium-Mens-Automatic-Mechanical-Watch-Self-Winding-Luminous-Glow-Waterproof-Stylish-Wristwatch-for-Everyday-Fashion_f17a86a7-3ec4-4dfc-85cf-13352cf2727d.2b1abb1ee66d624fa1375a8adef7e6e8.jpeg?odnHeight=768&odnWidth=768&odnBg=FFFFFF",
                    badge: "hot",
                    badgeText: "Chegirma",
                    category: "watch"
                }, 
        ];

        let cart = [];
        let currentCategory = 'all';
        let currentSort = 'default';
        let currentPriceRange = 'all';
        let searchQuery = '';
        let wishlist = new Set();

        // Initialize
        window.onload = function() {
            displayProducts(products);
            updateCart();
        };

        // Display Products
        function displayProducts(items) {
            const grid = document.getElementById('productGrid');
            
            if (items.length === 0) {
                grid.innerHTML = `
                    <div class="no-results">
                        <div class="no-results-icon">🔍</div>
                        <h3>Hech narsa topilmadi</h3>
                        <p>Boshqa qidiruv so'zlari yoki filterlardan foydalaning</p>
                    </div>
                `;
                return;
            }

            grid.innerHTML = items.map((p, index) => {
                const discount = p.oldPrice ? Math.round((1 - p.price/p.oldPrice) * 100) : 0;
                const isWishlisted = wishlist.has(p.id);
                
                return `
                <div class="card" style="animation-delay: ${index * 0.05}s">
                    <div class="card-image">
                        <img src="${p.img}" alt="${p.name}" loading="lazy">
                        ${p.badge ? `<span class="badge ${p.badge}">${p.badgeText}</span>` : ''}
                        <button class="wishlist-btn ${isWishlisted ? 'active' : ''}" onclick="toggleWishlist(${p.id})">
                            <svg width="20" height="20" fill="${isWishlisted ? 'currentColor' : 'none'}" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
                            </svg>
                        </button>
                    </div>
                    <div class="card-content">
                        <div class="product-category">${p.category.toUpperCase()}</div>
                        <h4>${p.name}</h4>
                        <div class="price-container">
                            <span class="price">${formatPrice(p.price)}</span>
                            ${p.oldPrice ? `<span class="old-price">${formatPrice(p.oldPrice)}</span>` : ''}
                            ${discount > 0 ? `<span class="discount-badge">-${discount}%</span>` : ''}
                        </div>
                        <button class="add-to-cart" onclick="addToCart(${p.id})">
                            <svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"></path>
                            </svg>
                            Savatga qo'shish
                        </button>
                    </div>
                </div>
            `}).join('');
        }

        // Filter Functions
        function filterByCategory(category) {
            currentCategory = category;
            
            // Update active pill
            document.querySelectorAll('.category-pill').forEach(pill => {
                pill.classList.remove('active');
                if (pill.textContent.toLowerCase().includes(category) || (category === 'all' && pill.textContent.includes('Barchasi'))) {
                    pill.classList.add('active');
                }
            });
            
            applyFilters();
            updateActiveFilters();
        }

        function filterByPrice() {
            currentPriceRange = document.getElementById('priceFilter').value;
            applyFilters();
            updateActiveFilters();
        }

        function handleSearch(e) {
            if (e.key === 'Enter') {
                searchProduct();
            } else {
                searchQuery = e.target.value.toLowerCase();
                applyFilters();
            }
        }

        function searchProduct() {
            searchQuery = document.getElementById('searchInput').value.toLowerCase();
            applyFilters();
        }

        function sortProducts() {
            currentSort = document.getElementById('sortSelect').value;
            applyFilters();
        }

        function applyFilters() {
            let filtered = [...products];

            // Category filter
            if (currentCategory !== 'all') {
                filtered = filtered.filter(p => p.category === currentCategory);
            }

            // Search filter
            if (searchQuery) {
                filtered = filtered.filter(p => 
                    p.name.toLowerCase().includes(searchQuery) || 
                    p.category.toLowerCase().includes(searchQuery)
                );
            }

            // Price filter
            if (currentPriceRange !== 'all') {
                const [min, max] = currentPriceRange.split('-').map(v => v === '15000000+' ? 15000000 : parseInt(v));
                filtered = filtered.filter(p => {
                    if (currentPriceRange === '15000000+') return p.price >= 15000000;
                    return p.price >= min && p.price <= max;
                });
            }

            // Sorting
            switch(currentSort) {
                case 'price-low':
                    filtered.sort((a, b) => a.price - b.price);
                    break;
                case 'price-high':
                    filtered.sort((a, b) => b.price - a.price);
                    break;
                case 'name':
                    filtered.sort((a, b) => a.name.localeCompare(b.name));
                    break;
                case 'discount':
                    filtered.sort((a, b) => {
                        const discountA = a.oldPrice ? (a.oldPrice - a.price) : 0;
                        const discountB = b.oldPrice ? (b.oldPrice - b.price) : 0;
                        return discountB - discountA;
                    });
                    break;
            }

            displayProducts(filtered);
        }

        function updateActiveFilters() {
            const container = document.getElementById('activeFilters');
            const tags = [];

            if (currentCategory !== 'all') {
                const catNames = {
                    'iphone': '📱 iPhone',
                    'samsung': '📲 Samsung',
                    'mac': '💻 MacBook',
                    'audio': '🎧 Audio',
                    'gaming': '🎮 Gaming',
                    'watch': '⌚ Watch'
                };
                tags.push(`<span class="filter-tag">${catNames[currentCategory]} <button onclick="filterByCategory('all')">×</button></span>`);
            }

            if (currentPriceRange !== 'all') {
                const rangeText = document.getElementById('priceFilter').options[document.getElementById('priceFilter').selectedIndex].text;
                tags.push(`<span class="filter-tag">${rangeText} <button onclick="clearPriceFilter()">×</button></span>`);
            }

            if (searchQuery) {
                tags.push(`<span class="filter-tag">Qidiruv: "${searchQuery}" <button onclick="clearSearch()">×</button></span>`);
            }

            if (tags.length > 0) {
                tags.push(`<button class="clear-all" onclick="resetFilters()">Barchasini tozalash</button>`);
            }

            container.innerHTML = tags.join('');
        }

        function clearPriceFilter() {
            document.getElementById('priceFilter').value = 'all';
            filterByPrice();
        }

        function clearSearch() {
            document.getElementById('searchInput').value = '';
            searchQuery = '';
            applyFilters();
            updateActiveFilters();
        }

        function resetFilters() {
            currentCategory = 'all';
            currentPriceRange = 'all';
            currentSort = 'default';
            searchQuery = '';
            
            document.getElementById('searchInput').value = '';
            document.getElementById('priceFilter').value = 'all';
            document.getElementById('sortSelect').value = 'default';
            
            document.querySelectorAll('.category-pill').forEach(pill => pill.classList.remove('active'));
            document.querySelector('.category-pill').classList.add('active');
            
            applyFilters();
            updateActiveFilters();
        }

        // Cart Functions
        function addToCart(productId) {
            const product = products.find(p => p.id === productId);
            const existingItem = cart.find(item => item.id === productId);

            if (existingItem) {
                existingItem.quantity++;
            } else {
                cart.push({ ...product, quantity: 1 });
            }

            updateCart();
            showToast(`${product.name} savatga qo'shildi!`);
            
            // Animate cart icon
            const cartIcon = document.querySelector('.nav-item svg');
            cartIcon.style.transform = 'scale(1.3)';
            setTimeout(() => cartIcon.style.transform = 'scale(1)', 300);
        }

        function removeFromCart(productId) {
            cart = cart.filter(item => item.id !== productId);
            updateCart();
        }

        function updateQuantity(productId, change) {
            const item = cart.find(item => item.id === productId);
            if (item) {
                item.quantity += change;
                if (item.quantity <= 0) {
                    removeFromCart(productId);
                } else {
                    updateCart();
                }
            }
        }

        function updateCart() {
            const cartCount = document.getElementById('cartCount');
            const cartItems = document.getElementById('cartItems');
            const cartTotal = document.getElementById('cartTotal');

            const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
            const totalPrice = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

            // Update badge
            if (totalItems > 0) {
                cartCount.style.display = 'flex';
                cartCount.textContent = totalItems;
            } else {
                cartCount.style.display = 'none';
            }

            // Update cart items
            if (cart.length === 0) {
                cartItems.innerHTML = `
                    <div class="empty-cart">
                        <div class="empty-cart-icon">🛒</div>
                        <p>Savat bo'sh</p>
                        <p style="font-size: 14px; margin-top: 10px;">Mahsulot qo'shing!</p>
                    </div>
                `;
            } else {
                cartItems.innerHTML = cart.map(item => `
                    <div class="cart-item">
                        <img src="${item.img}" alt="${item.name}">
                        <div class="cart-item-info">
                            <div class="cart-item-title">${item.name}</div>
                            <div class="cart-item-price">${formatPrice(item.price)}</div>
                            <div class="cart-item-quantity">
                                <button class="qty-btn" onclick="updateQuantity(${item.id}, -1)">−</button>
                                <span>${item.quantity}</span>
                                <button class="qty-btn" onclick="updateQuantity(${item.id}, 1)">+</button>
                            </div>
                        </div>
                        <button class="remove-item" onclick="removeFromCart(${item.id})">O'chirish</button>
                    </div>
                `).join('');
            }

            cartTotal.textContent = formatPrice(totalPrice);
        }

        function toggleCart() {
            document.getElementById('cartSidebar').classList.toggle('active');
            document.getElementById('overlay').classList.toggle('active');
        }

        function checkout() {
            if (cart.length === 0) {
                showToast('Savat bo\'sh!');
                return;
            }
            
            const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
            alert(`✅ Buyurtma qabul qilindi!\n\nJami: ${formatPrice(total)}\n\nTez orada siz bilan bog'lanamiz.`);
            cart = [];
            updateCart();
            toggleCart();
            showToast('Buyurtma muvaffaqiyatli!');
        }

        // Wishlist
        function toggleWishlist(productId) {
            if (wishlist.has(productId)) {
                wishlist.delete(productId);
                showToast('Sevimlilardan olib tashlandi');
            } else {
                wishlist.add(productId);
                showToast('Sevimlilarga qo\'shildi!');
            }
            applyFilters();
        }

        // Utilities
        function formatPrice(price) {
            return price.toLocaleString('uz-UZ') + " so'm";
        }

        function showToast(message) {
            const toast = document.getElementById('toast');
            document.getElementById('toastMessage').textContent = message;
            toast.classList.add('show');
            setTimeout(() => toast.classList.remove('show'), 3000);
        }

        function subscribeNewsletter() {
            const email = document.getElementById('newsletterEmail').value;
            if (email && email.includes('@')) {
                showToast('Obuna muvaffaqiyatli!');
                document.getElementById('newsletterEmail').value = '';
            } else {
                showToast('Iltimos, to\'g\'ri email kiriting');
            }
        }

        // Close cart on escape key
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                document.getElementById('cartSidebar').classList.remove('active');
                document.getElementById('overlay').classList.remove('active');
            }
        });
        
        