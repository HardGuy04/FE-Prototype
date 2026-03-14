module.exports = [
"[project]/src/lib/dummyData.ts [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "dummyOrders",
    ()=>dummyOrders,
    "dummyProducts",
    ()=>dummyProducts,
    "dummyRevenue",
    ()=>dummyRevenue,
    "dummyTopProducts",
    ()=>dummyTopProducts,
    "dummyUsers",
    ()=>dummyUsers
]);
const dummyProducts = [
    {
        id: "ae203622-743c-4308-824a-d158054b05da",
        name: "Optimum Nutrition Gold Standard 100% Whey 2.27kg",
        price: 1590000,
        stock: 50,
        category: "Thực phẩm",
        tags: [
            "best-seller",
            "whey",
            "chocolate"
        ],
        image: "https://placehold.co/600x600?text=ON+Gold+Standard",
        description: "Whey protein bán chạy nhất thế giới. 24g protein/serving, 5.5g BCAA. Hương Double Rich Chocolate."
    },
    {
        id: "bcf3d614-17b0-4818-a363-6258d404c535",
        name: "MuscleTech NitroTech 100% Whey Gold 2.27kg",
        price: 1490000,
        stock: 35,
        category: "Thực phẩm",
        tags: [
            "whey",
            "isolate",
            "low-fat"
        ],
        image: "https://placehold.co/600x600?text=NitroTech",
        description: "Whey protein isolate cao cấp, 24g protein, ít béo ít đường. Hương Cookies & Cream."
    },
    {
        id: "bfcf9a49-514b-49bf-a6c0-3eaab44cc286",
        name: "Rule 1 R1 Protein 2.27kg",
        price: 1650000,
        stock: 20,
        category: "Thực phẩm",
        tags: [
            "whey",
            "isolate",
            "zero-sugar"
        ],
        image: "https://placehold.co/600x600?text=Rule+1",
        description: "Whey isolate/hydrolysate siêu tinh khiết, 25g protein, 0g đường. Hương Vanilla."
    },
    {
        id: "4be3e569-7602-49b3-9668-da286e4c59b5",
        name: "Cellucor C4 Original Pre-Workout 60 servings",
        price: 890000,
        stock: 40,
        category: "Phụ kiện",
        tags: [
            "energy",
            "pre-workout",
            "caffeine"
        ],
        image: "https://placehold.co/600x600?text=C4+Original",
        description: "Pre-workout năng lượng cao với Caffeine 150mg, Beta-Alanine, Creatine Nitrate. Hương Cherry Limeade."
    },
    {
        id: "e2ea61bc-a653-4417-a037-969f6c6976a2",
        name: "Ghost Legend V2 Pre-Workout 25 servings",
        price: 1050000,
        stock: 25,
        category: "Phụ kiện",
        tags: [
            "premium",
            "pre-workout",
            "high-caffeine"
        ],
        image: "https://placehold.co/600x600?text=Ghost+Legend",
        description: "Pre-workout cao cấp với L-Citrulline 4g, Caffeine 250mg. Hương Sour Watermelon."
    },
    {
        id: "511ea13f-ef74-42ee-9024-e5dbf97e9813",
        name: "Xtend Original BCAA 90 servings",
        price: 750000,
        stock: 60,
        category: "Thực phẩm",
        tags: [
            "bcaa",
            "recovery",
            "electrolytes"
        ],
        image: "https://placehold.co/600x600?text=Xtend+BCAA",
        description: "7g BCAA (tỷ lệ 2:1:1), Glutamine, Citrulline Malate, điện giải. Hương Mango Madness."
    },
    {
        id: "f94001e5-711f-470d-b022-4499d2a0e6d1",
        name: "Applied Nutrition ABE EAA 375g",
        price: 620000,
        stock: 30,
        category: "Thực phẩm",
        tags: [
            "eaa",
            "amino",
            "recovery"
        ],
        image: "https://placehold.co/600x600?text=ABE+EAA",
        description: "9 axit amin thiết yếu, hỗ trợ tổng hợp protein cơ bắp. Hương Candy Ice Blast."
    },
    {
        id: "40061e02-ddb0-4f02-bcfb-368f0e34706b",
        name: "Optimum Nutrition Micronized Creatine 600g",
        price: 550000,
        stock: 80,
        category: "Thực phẩm",
        tags: [
            "creatine",
            "strength",
            "unflavored"
        ],
        image: "https://placehold.co/600x600?text=ON+Creatine",
        description: "Creatine monohydrate siêu mịn, tăng sức mạnh & kích thước cơ. Unflavored, 120 servings."
    },
    {
        id: "96088c11-224c-413d-8d9d-ce7d3d71f995",
        name: "MuscleTech Platinum Creatine 400g",
        price: 350000,
        stock: 100,
        category: "Thực phẩm",
        tags: [
            "creatine",
            "value",
            "unflavored"
        ],
        image: "https://placehold.co/600x600?text=MT+Creatine",
        description: "Creatine monohydrate HPLC-tested, 5g/serving, 80 servings. Không mùi vị."
    },
    {
        id: "ea217b51-a77b-41cb-8970-8301e49f0129",
        name: "Omega-3 Fish Oil 1000mg 200 viên",
        price: 320000,
        stock: 150,
        category: "Thực phẩm",
        tags: [
            "omega-3",
            "heart",
            "joint"
        ],
        image: "https://placehold.co/600x600?text=Omega+3",
        description: "EPA 360mg + DHA 240mg/viên. Hỗ trợ tim mạch, khớp và não bộ."
    },
    {
        id: "2d9849c3-42f4-474c-b874-8b5feeaf9324",
        name: "Multivitamin Daily 60 viên",
        price: 280000,
        stock: 200,
        category: "Thực phẩm",
        tags: [
            "multivitamin",
            "daily",
            "health"
        ],
        image: "https://placehold.co/600x600?text=Multivitamin",
        description: "Vitamin tổng hợp A, B, C, D, E, K, kẽm, sắt, magie. Dùng 1 viên/ngày."
    },
    {
        id: "a0a7dbec-81b5-499a-a823-9207931f9d60",
        name: "Protein Bar hộp 12 thanh – Chocolate Brownie",
        price: 580000,
        stock: 70,
        category: "Thực phẩm",
        tags: [
            "snack",
            "protein-bar",
            "low-sugar"
        ],
        image: "https://placehold.co/600x600?text=Protein+Bar",
        description: "20g protein, 1g đường/thanh. Snack tiện lợi sau tập hoặc giữa bữa."
    },
    {
        id: "3b6f395d-3d93-498e-a6a2-876a297cd495",
        name: "Bao tay tập gym có đệm",
        price: 250000,
        stock: 120,
        category: "Phụ kiện",
        tags: [
            "gloves",
            "gym",
            "wrist-support"
        ],
        image: "https://placehold.co/600x600?text=Gym+Gloves",
        description: "Chất liệu da tổng hợp + neoprene, đệm lòng bàn tay, quấn cổ tay. Size S-XL."
    },
    {
        id: "7a678ccf-3053-4b2c-9acc-9c6608fb9c2c",
        name: "Bình lắc Shaker 700ml",
        price: 120000,
        stock: 200,
        category: "Phụ kiện",
        tags: [
            "shaker",
            "bottle",
            "bpa-free"
        ],
        image: "https://placehold.co/600x600?text=Shaker",
        description: "Bình shaker 2 ngăn, lưới lọc inox, chống rò rỉ. BPA-free."
    },
    {
        id: "a803e355-91f5-41af-87f4-df7d3b6db4c8",
        name: "Đai lưng mềm tập gym",
        price: 380000,
        stock: 45,
        category: "Phụ kiện",
        tags: [
            "belt",
            "support",
            "squat"
        ],
        image: "https://placehold.co/600x600?text=Gym+Belt",
        description: "Đai lưng neoprene 6 inch, hỗ trợ thắt lưng khi squat, deadlift. Size M-XXL."
    },
    {
        id: "dadb00de-699c-49ce-bb20-783e0d2253c5",
        name: "Hydroxycut Hardcore Elite 100 viên",
        price: 680000,
        stock: 55,
        category: "Thực phẩm",
        tags: [
            "fat-burner",
            "weight-loss",
            "thermogenic"
        ],
        image: "https://placehold.co/600x600?text=Hydroxycut",
        description: "Fat burner mạnh với Caffeine Anhydrous, Coleus Extract. Hỗ trợ giảm mỡ hiệu quả."
    },
    {
        id: "36067f4f-fdb7-4c82-a040-c8b14ab1c731",
        name: "L-Carnitine 3000 Liquid 480ml",
        price: 420000,
        stock: 65,
        category: "Thực phẩm",
        tags: [
            "l-carnitine",
            "liquid",
            "fat-loss"
        ],
        image: "https://placehold.co/600x600?text=L-Carnitine",
        description: "L-Carnitine dạng nước, hấp thu nhanh, 3000mg/serving. Hương Green Apple. 32 servings."
    },
    {
        id: "b92c7f68-1250-42a9-81e2-d5f13c10a16a",
        name: "Mass Gainer Serious Mass 5.4kg",
        price: 1850000,
        stock: 30,
        category: "Thực phẩm",
        tags: [
            "mass-gainer",
            "weight-gain",
            "high-calorie"
        ],
        image: "https://placehold.co/600x600?text=Serious+Mass",
        description: "1250 calories, 50g protein/serving. Dành cho người gầy muốn tăng cân nhanh. Hương Chocolate."
    }
];
const dummyUsers = [
    {
        id: "42cb696e-8e78-4ec8-bfa3-acdb0c1508d4",
        email: "admin@fitness.com",
        password: "$2b$10$dcRf.UqwdPO1U2AQvW49EuGTlqSCTvUoMT.bbLzKCSaJJwEZDlcZm",
        firstName: "System",
        lastName: "Admin",
        role: "admin",
        isActive: true,
        createdAt: "2026-03-12T13:35:06.742464",
        updatedAt: "2026-03-12T13:35:06.742464"
    },
    {
        id: "261212d5-20aa-4ebd-96a4-8ae0f1ba7779",
        email: "nguyenvana@gmail.com",
        password: "$2b$10$BgyGhwNEjBemW5MQMs7p4ug5VDoryR6goZX2lxFMy8/62IIbKWBZS",
        firstName: "Văn A",
        lastName: "Nguyễn",
        role: "customer",
        isActive: true,
        createdAt: "2026-03-12T13:35:06.833477",
        updatedAt: "2026-03-12T13:35:06.833477"
    },
    {
        id: "3ef4b88f-d2d7-4499-a1ad-9c16433fc459",
        email: "tranthib@gmail.com",
        password: "$2b$10$BgyGhwNEjBemW5MQMs7p4ug5VDoryR6goZX2lxFMy8/62IIbKWBZS",
        firstName: "Thị B",
        lastName: "Trần",
        role: "customer",
        isActive: true,
        createdAt: "2026-03-12T13:35:06.833477",
        updatedAt: "2026-03-12T13:35:06.833477"
    },
    {
        id: "9c43cb30-52bb-459f-9ecd-a1f1b9c6b1cc",
        email: "levanc@gmail.com",
        password: "$2b$10$BgyGhwNEjBemW5MQMs7p4ug5VDoryR6goZX2lxFMy8/62IIbKWBZS",
        firstName: "Văn C",
        lastName: "Lê",
        role: "customer",
        isActive: true,
        createdAt: "2026-03-12T13:35:06.833477",
        updatedAt: "2026-03-12T13:35:06.833477"
    },
    {
        id: "8bed8ec7-bc9c-49a1-b4be-8508e58834dc",
        email: "warehouse@fitness.com",
        password: "$2b$10$0HseAnEonFVjtnpRq6M.2.wiRCrb5XTi7SPypQrOlVpcaMJN0CqhW",
        firstName: "Kho",
        lastName: "Nhân viên",
        role: "warehouse_worker",
        isActive: true,
        createdAt: "2026-03-12T13:35:06.888788",
        updatedAt: "2026-03-12T13:35:06.888788"
    }
];
const dummyOrders = [
    {
        id: "0ad39860-7190-4d62-a144-8a4d32dc7512",
        userId: "261212d5-20aa-4ebd-96a4-8ae0f1ba7779",
        status: "delivered",
        totalAmount: 3090000.00,
        shippingAddress: "123 Nguyễn Huệ, Quận 1, TP.HCM",
        createdAt: "2026-03-12T13:35:06.902901",
        updatedAt: "2026-03-12T13:35:06.902901"
    },
    {
        id: "84571b9f-620b-40c5-9ca5-87b660d6ea2f",
        userId: "3ef4b88f-d2d7-4499-a1ad-9c16433fc459",
        status: "shipped",
        totalAmount: 1100000.00,
        shippingAddress: "456 Lê Lợi, Quận 3, TP.HCM",
        createdAt: "2026-03-12T13:35:06.90848",
        updatedAt: "2026-03-12T13:35:06.90848"
    },
    {
        id: "c7455fdf-437b-4c46-8722-76f4162dacfe",
        userId: "9c43cb30-52bb-459f-9ecd-a1f1b9c6b1cc",
        status: "pending",
        totalAmount: 1850000.00,
        shippingAddress: "789 Trần Hưng Đạo, Quận 5, TP.HCM",
        createdAt: "2026-03-12T13:35:06.911715",
        updatedAt: "2026-03-12T13:35:06.911715"
    },
    {
        id: "9be8af90-4a60-433f-b988-5015f5431f5a",
        userId: "261212d5-20aa-4ebd-96a4-8ae0f1ba7779",
        status: "confirmed",
        totalAmount: 1240000.00,
        shippingAddress: "123 Nguyễn Huệ, Quận 1, TP.HCM",
        createdAt: "2026-03-12T13:35:06.914192",
        updatedAt: "2026-03-12T13:35:06.914192"
    }
];
const dummyRevenue = [
    {
        date: "03/01",
        revenue: 12400000
    },
    {
        date: "03/02",
        revenue: 18500000
    },
    {
        date: "03/03",
        revenue: 9200000
    },
    {
        date: "03/04",
        revenue: 21500000
    },
    {
        date: "03/05",
        revenue: 16800000
    }
];
const dummyTopProducts = [
    {
        name: "Tạ tay 20kg",
        sales: 245
    },
    {
        name: "Máy chạy bộ điện",
        sales: 89
    },
    {
        name: "Áo tập gym pro",
        sales: 67
    }
];
}),
"[project]/src/app/(admin)/orders/page.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>OrdersPage
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$dummyData$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/dummyData.ts [app-ssr] (ecmascript)");
'use client';
;
;
;
;
function OrdersPage() {
    /* ===== INIT STATE ===== */ const [orders, setOrders] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(()=>{
        if ("TURBOPACK compile-time truthy", 1) return __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$dummyData$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["dummyOrders"];
        //TURBOPACK unreachable
        ;
        const saved = undefined;
    });
    const [cancelledOrders, setCancelledOrders] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(()=>{
        if ("TURBOPACK compile-time truthy", 1) return [];
        //TURBOPACK unreachable
        ;
        const saved = undefined;
    });
    const [filter, setFilter] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])('all');
    const [currentPage, setCurrentPage] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(1);
    const [pageSize, setPageSize] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(10);
    /* ===== SAVE LOCAL ===== */ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        localStorage.setItem('orders', JSON.stringify(orders));
        localStorage.setItem('cancelledOrders', JSON.stringify(cancelledOrders));
    }, [
        orders,
        cancelledOrders
    ]);
    /* ===== FILTER ===== */ const filtered = filter === 'cancelled' ? cancelledOrders : filter === 'all' ? orders : orders.filter((o)=>o.status === filter);
    /* ===== PAGINATION ===== */ const totalPages = Math.ceil(filtered.length / pageSize);
    const paginated = filtered.slice((currentPage - 1) * pageSize, currentPage * pageSize);
    const handleFilterChange = (s)=>{
        setFilter(s);
        setCurrentPage(1);
    };
    const handlePageSizeChange = (e)=>{
        setPageSize(Number(e.target.value));
        setCurrentPage(1);
    };
    /* ===== ACTIONS ===== */ const confirmOrder = (id)=>{
        setOrders((prev)=>prev.map((o)=>o.id === id ? {
                    ...o,
                    status: 'confirmed'
                } : o));
    };
    const cancelOrder = (id)=>{
        setOrders((prev)=>{
            const order = prev.find((o)=>o.id === id);
            if (!order) return prev;
            setCancelledOrders((c)=>[
                    ...c,
                    order
                ]);
            return prev.filter((o)=>o.id !== id);
        });
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                className: "text-3xl font-bold mb-6",
                children: "Quản lý Đơn hàng (Admin)"
            }, void 0, false, {
                fileName: "[project]/src/app/(admin)/orders/page.tsx",
                lineNumber: 135,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex gap-3 mb-6 flex-wrap",
                children: [
                    'all',
                    'pending',
                    'confirmed',
                    'shipped',
                    'delivered',
                    'cancelled'
                ].map((s)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        onClick: ()=>handleFilterChange(s),
                        className: `px-6 py-2 rounded-full text-sm font-medium ${filter === s ? 'bg-blue-600 text-white' : 'bg-gray-200 hover:bg-gray-300'}`,
                        children: [
                            s === 'all' && 'Tất cả',
                            s === 'pending' && 'Chờ duyệt',
                            s === 'confirmed' && 'Đã xác nhận',
                            s === 'shipped' && 'Đang giao',
                            s === 'delivered' && 'Đã giao',
                            s === 'cancelled' && 'Đã huỷ'
                        ]
                    }, s, true, {
                        fileName: "[project]/src/app/(admin)/orders/page.tsx",
                        lineNumber: 145,
                        columnNumber: 11
                    }, this))
            }, void 0, false, {
                fileName: "[project]/src/app/(admin)/orders/page.tsx",
                lineNumber: 141,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "bg-white rounded-2xl shadow overflow-hidden",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("table", {
                    className: "w-full",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("thead", {
                            className: "bg-gray-100",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("tr", {
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("th", {
                                        className: "p-4 text-left",
                                        children: "Mã đơn"
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/(admin)/orders/page.tsx",
                                        lineNumber: 177,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("th", {
                                        className: "p-4 text-left",
                                        children: "User"
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/(admin)/orders/page.tsx",
                                        lineNumber: 178,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("th", {
                                        className: "p-4 text-left",
                                        children: "Tổng tiền"
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/(admin)/orders/page.tsx",
                                        lineNumber: 179,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("th", {
                                        className: "p-4 text-left",
                                        children: "Trạng thái"
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/(admin)/orders/page.tsx",
                                        lineNumber: 180,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("th", {
                                        className: "p-4 text-center",
                                        children: "Thao tác"
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/(admin)/orders/page.tsx",
                                        lineNumber: 181,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/app/(admin)/orders/page.tsx",
                                lineNumber: 176,
                                columnNumber: 13
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/src/app/(admin)/orders/page.tsx",
                            lineNumber: 174,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("tbody", {
                            children: paginated.map((o)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("tr", {
                                    className: "border-t hover:bg-gray-50",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                            className: "p-4 font-mono",
                                            children: o.id
                                        }, void 0, false, {
                                            fileName: "[project]/src/app/(admin)/orders/page.tsx",
                                            lineNumber: 192,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                            className: "p-4",
                                            children: o.userId
                                        }, void 0, false, {
                                            fileName: "[project]/src/app/(admin)/orders/page.tsx",
                                            lineNumber: 194,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                            className: "p-4 font-medium",
                                            children: [
                                                o.totalAmount.toLocaleString(),
                                                "đ"
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/app/(admin)/orders/page.tsx",
                                            lineNumber: 196,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                            className: "p-4",
                                            children: [
                                                filter === 'cancelled' && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "px-4 py-1 rounded-full text-xs font-semibold bg-red-500 text-white",
                                                    children: "❌ Đã huỷ"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/app/(admin)/orders/page.tsx",
                                                    lineNumber: 203,
                                                    columnNumber: 21
                                                }, this),
                                                filter !== 'cancelled' && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
                                                    children: [
                                                        o.status === 'pending' && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                            className: "px-4 py-1 rounded-full text-xs font-semibold bg-yellow-100 text-yellow-700",
                                                            children: "⏳ Chờ duyệt"
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/app/(admin)/orders/page.tsx",
                                                            lineNumber: 212,
                                                            columnNumber: 25
                                                        }, this),
                                                        o.status === 'confirmed' && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                            className: "px-4 py-1 rounded-full text-xs font-semibold bg-green-100 text-green-700",
                                                            children: "✔ Đã xác nhận"
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/app/(admin)/orders/page.tsx",
                                                            lineNumber: 218,
                                                            columnNumber: 25
                                                        }, this),
                                                        o.status === 'shipped' && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                            className: "px-4 py-1 rounded-full text-xs font-semibold bg-blue-500 text-white shadow",
                                                            children: "🚚 Đang giao"
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/app/(admin)/orders/page.tsx",
                                                            lineNumber: 224,
                                                            columnNumber: 25
                                                        }, this),
                                                        o.status === 'delivered' && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                            className: "px-4 py-1 rounded-full text-xs font-semibold bg-emerald-600 text-white shadow",
                                                            children: "✔ Đã giao"
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/app/(admin)/orders/page.tsx",
                                                            lineNumber: 230,
                                                            columnNumber: 25
                                                        }, this)
                                                    ]
                                                }, void 0, true)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/app/(admin)/orders/page.tsx",
                                            lineNumber: 200,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                            className: "p-4 text-center",
                                            children: filter === 'cancelled' ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "text-red-500 text-sm",
                                                children: "Đơn đã huỷ"
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/(admin)/orders/page.tsx",
                                                lineNumber: 244,
                                                columnNumber: 21
                                            }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
                                                children: [
                                                    o.status === 'pending' && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                                onClick: ()=>confirmOrder(o.id),
                                                                className: "bg-green-600 text-white px-4 py-2 rounded-xl text-sm mr-2 hover:bg-green-700",
                                                                children: "Xác nhận"
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/app/(admin)/orders/page.tsx",
                                                                lineNumber: 254,
                                                                columnNumber: 27
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                                onClick: ()=>cancelOrder(o.id),
                                                                className: "bg-red-600 text-white px-4 py-2 rounded-xl text-sm hover:bg-red-700",
                                                                children: "Huỷ"
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/app/(admin)/orders/page.tsx",
                                                                lineNumber: 261,
                                                                columnNumber: 27
                                                            }, this)
                                                        ]
                                                    }, void 0, true),
                                                    o.status !== 'pending' && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: "text-gray-400 text-sm",
                                                        children: "Đã xử lý"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/app/(admin)/orders/page.tsx",
                                                        lineNumber: 272,
                                                        columnNumber: 25
                                                    }, this)
                                                ]
                                            }, void 0, true)
                                        }, void 0, false, {
                                            fileName: "[project]/src/app/(admin)/orders/page.tsx",
                                            lineNumber: 240,
                                            columnNumber: 17
                                        }, this)
                                    ]
                                }, o.id, true, {
                                    fileName: "[project]/src/app/(admin)/orders/page.tsx",
                                    lineNumber: 190,
                                    columnNumber: 15
                                }, this))
                        }, void 0, false, {
                            fileName: "[project]/src/app/(admin)/orders/page.tsx",
                            lineNumber: 186,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/app/(admin)/orders/page.tsx",
                    lineNumber: 172,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/app/(admin)/orders/page.tsx",
                lineNumber: 170,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex items-center justify-between flex-wrap gap-3 mt-6",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "text-sm text-gray-500",
                        children: [
                            "Trang ",
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                children: currentPage
                            }, void 0, false, {
                                fileName: "[project]/src/app/(admin)/orders/page.tsx",
                                lineNumber: 297,
                                columnNumber: 17
                            }, this),
                            " / ",
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                children: totalPages || 1
                            }, void 0, false, {
                                fileName: "[project]/src/app/(admin)/orders/page.tsx",
                                lineNumber: 297,
                                columnNumber: 50
                            }, this),
                            "· Tổng ",
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                children: filtered.length
                            }, void 0, false, {
                                fileName: "[project]/src/app/(admin)/orders/page.tsx",
                                lineNumber: 298,
                                columnNumber: 18
                            }, this),
                            " đơn"
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/app/(admin)/orders/page.tsx",
                        lineNumber: 296,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex gap-2",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                onClick: ()=>setCurrentPage(1),
                                disabled: currentPage === 1,
                                className: "px-3 py-1 rounded-lg border text-sm disabled:opacity-40",
                                children: "««"
                            }, void 0, false, {
                                fileName: "[project]/src/app/(admin)/orders/page.tsx",
                                lineNumber: 303,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                onClick: ()=>setCurrentPage((p)=>Math.max(p - 1, 1)),
                                disabled: currentPage === 1,
                                className: "px-3 py-1 rounded-lg border text-sm disabled:opacity-40",
                                children: "‹"
                            }, void 0, false, {
                                fileName: "[project]/src/app/(admin)/orders/page.tsx",
                                lineNumber: 311,
                                columnNumber: 11
                            }, this),
                            Array.from({
                                length: totalPages
                            }, (_, i)=>i + 1).map((page)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                    onClick: ()=>setCurrentPage(page),
                                    className: `px-3 py-1 rounded-lg border text-sm ${currentPage === page ? 'bg-blue-600 text-white border-blue-600' : ''}`,
                                    children: page
                                }, page, false, {
                                    fileName: "[project]/src/app/(admin)/orders/page.tsx",
                                    lineNumber: 321,
                                    columnNumber: 13
                                }, this)),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                onClick: ()=>setCurrentPage((p)=>Math.min(p + 1, totalPages)),
                                disabled: currentPage === totalPages || totalPages === 0,
                                className: "px-3 py-1 rounded-lg border text-sm disabled:opacity-40",
                                children: "›"
                            }, void 0, false, {
                                fileName: "[project]/src/app/(admin)/orders/page.tsx",
                                lineNumber: 335,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                onClick: ()=>setCurrentPage(totalPages),
                                disabled: currentPage === totalPages || totalPages === 0,
                                className: "px-3 py-1 rounded-lg border text-sm disabled:opacity-40",
                                children: "»»"
                            }, void 0, false, {
                                fileName: "[project]/src/app/(admin)/orders/page.tsx",
                                lineNumber: 343,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/app/(admin)/orders/page.tsx",
                        lineNumber: 301,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex items-center gap-2 text-sm",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                className: "text-gray-500",
                                children: "Bản ghi/trang:"
                            }, void 0, false, {
                                fileName: "[project]/src/app/(admin)/orders/page.tsx",
                                lineNumber: 355,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("select", {
                                value: pageSize,
                                onChange: handlePageSizeChange,
                                className: "border rounded-lg px-3 py-1",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                        value: 10,
                                        children: "10"
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/(admin)/orders/page.tsx",
                                        lineNumber: 365,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                        value: 20,
                                        children: "20"
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/(admin)/orders/page.tsx",
                                        lineNumber: 366,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                        value: 30,
                                        children: "30"
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/(admin)/orders/page.tsx",
                                        lineNumber: 367,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                        value: 40,
                                        children: "40"
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/(admin)/orders/page.tsx",
                                        lineNumber: 368,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                        value: 50,
                                        children: "50"
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/(admin)/orders/page.tsx",
                                        lineNumber: 369,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/app/(admin)/orders/page.tsx",
                                lineNumber: 359,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/app/(admin)/orders/page.tsx",
                        lineNumber: 353,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/app/(admin)/orders/page.tsx",
                lineNumber: 294,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/app/(admin)/orders/page.tsx",
        lineNumber: 133,
        columnNumber: 5
    }, this);
}
}),
];

//# sourceMappingURL=src_ec0725ce._.js.map