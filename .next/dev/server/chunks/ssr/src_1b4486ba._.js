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
"[project]/src/components/admin/modals/LockUserModal.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>LockUserModal
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
'use client';
;
function LockUserModal({ user, onClose, onConfirm }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "fixed inset-0 bg-black/70 flex items-center justify-center z-50",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "bg-white rounded-3xl p-8 max-w-md w-full",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                    className: "text-2xl font-bold mb-2",
                    children: user.status === 'active' ? 'Khóa tài khoản' : 'Mở khóa tài khoản'
                }, void 0, false, {
                    fileName: "[project]/src/components/admin/modals/LockUserModal.tsx",
                    lineNumber: 13,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                    className: "text-gray-600 mb-8",
                    children: [
                        "Bạn có chắc muốn ",
                        user.status === 'active' ? 'khóa' : 'mở khóa',
                        " tài khoản của ",
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                            children: user.name
                        }, void 0, false, {
                            fileName: "[project]/src/components/admin/modals/LockUserModal.tsx",
                            lineNumber: 17,
                            columnNumber: 90
                        }, this),
                        " không?"
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/admin/modals/LockUserModal.tsx",
                    lineNumber: 16,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "flex gap-4",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            onClick: onClose,
                            className: "flex-1 py-4 border rounded-2xl",
                            children: "Hủy"
                        }, void 0, false, {
                            fileName: "[project]/src/components/admin/modals/LockUserModal.tsx",
                            lineNumber: 20,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            onClick: ()=>{
                                onConfirm(user.id);
                                onClose();
                            },
                            className: `flex-1 py-4 text-white rounded-2xl font-medium ${user.status === 'active' ? 'bg-red-600' : 'bg-green-600'}`,
                            children: user.status === 'active' ? 'Xác nhận khóa' : 'Xác nhận mở khóa'
                        }, void 0, false, {
                            fileName: "[project]/src/components/admin/modals/LockUserModal.tsx",
                            lineNumber: 21,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/admin/modals/LockUserModal.tsx",
                    lineNumber: 19,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/admin/modals/LockUserModal.tsx",
            lineNumber: 12,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/src/components/admin/modals/LockUserModal.tsx",
        lineNumber: 11,
        columnNumber: 5
    }, this);
}
}),
"[project]/src/components/admin/modals/AddStaffModal.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>AddStaffModal
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
'use client';
;
;
function AddStaffModal({ onClose, onSave }) {
    const [form, setForm] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])({
        name: '',
        email: '',
        password: '',
        role: 'staff'
    });
    const handleSubmit = (e)=>{
        e.preventDefault();
        onSave(form);
        onClose();
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "fixed inset-0 bg-black/70 flex items-center justify-center z-50",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("form", {
            onSubmit: handleSubmit,
            className: "bg-white rounded-3xl p-8 max-w-md w-full",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                    className: "text-2xl font-bold mb-6",
                    children: "Thêm nhân viên mới"
                }, void 0, false, {
                    fileName: "[project]/src/components/admin/modals/AddStaffModal.tsx",
                    lineNumber: 21,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                    placeholder: "Họ và tên",
                    value: form.name,
                    onChange: (e)=>setForm({
                            ...form,
                            name: e.target.value
                        }),
                    className: "w-full border rounded-xl px-4 py-3 mb-4",
                    required: true
                }, void 0, false, {
                    fileName: "[project]/src/components/admin/modals/AddStaffModal.tsx",
                    lineNumber: 23,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                    type: "email",
                    placeholder: "Email",
                    value: form.email,
                    onChange: (e)=>setForm({
                            ...form,
                            email: e.target.value
                        }),
                    className: "w-full border rounded-xl px-4 py-3 mb-4",
                    required: true
                }, void 0, false, {
                    fileName: "[project]/src/components/admin/modals/AddStaffModal.tsx",
                    lineNumber: 30,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                    type: "password",
                    placeholder: "Mật khẩu",
                    value: form.password,
                    onChange: (e)=>setForm({
                            ...form,
                            password: e.target.value
                        }),
                    className: "px-4 py-2 border rounded-lg"
                }, void 0, false, {
                    fileName: "[project]/src/components/admin/modals/AddStaffModal.tsx",
                    lineNumber: 38,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("select", {
                    value: form.role,
                    onChange: (e)=>setForm({
                            ...form,
                            role: e.target.value
                        }),
                    className: "w-full border rounded-xl px-4 py-3 mb-6",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                            value: "staff",
                            children: "Nhân viên kho"
                        }, void 0, false, {
                            fileName: "[project]/src/components/admin/modals/AddStaffModal.tsx",
                            lineNumber: 51,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                            value: "admin",
                            children: "Admin"
                        }, void 0, false, {
                            fileName: "[project]/src/components/admin/modals/AddStaffModal.tsx",
                            lineNumber: 52,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/admin/modals/AddStaffModal.tsx",
                    lineNumber: 46,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "flex gap-4",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            type: "button",
                            onClick: onClose,
                            className: "flex-1 py-4 border rounded-2xl",
                            children: "Hủy"
                        }, void 0, false, {
                            fileName: "[project]/src/components/admin/modals/AddStaffModal.tsx",
                            lineNumber: 56,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            type: "submit",
                            className: "flex-1 py-4 bg-blue-600 text-white rounded-2xl",
                            children: "Thêm ngay"
                        }, void 0, false, {
                            fileName: "[project]/src/components/admin/modals/AddStaffModal.tsx",
                            lineNumber: 57,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/admin/modals/AddStaffModal.tsx",
                    lineNumber: 55,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/admin/modals/AddStaffModal.tsx",
            lineNumber: 20,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/src/components/admin/modals/AddStaffModal.tsx",
        lineNumber: 19,
        columnNumber: 5
    }, this);
}
}),
"[project]/src/app/(admin)/users/page.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>UsersPage
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$dummyData$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/dummyData.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$admin$2f$modals$2f$LockUserModal$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/admin/modals/LockUserModal.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$admin$2f$modals$2f$AddStaffModal$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/admin/modals/AddStaffModal.tsx [app-ssr] (ecmascript)");
'use client';
;
;
;
;
;
;
const STORAGE_KEY = 'admin_users_list';
const PAGE_KEY = 'admin_users_currentPage';
const SIZE_KEY = 'admin_users_pageSize';
function UsersPage() {
    const [users, setUsers] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$dummyData$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["dummyUsers"]);
    const [selectedUser, setSelectedUser] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    const [showLockModal, setShowLockModal] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const [showAddModal, setShowAddModal] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const [isResetting, setIsResetting] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const [currentPage, setCurrentPage] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(1);
    const [pageSize, setPageSize] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(10);
    // Load dữ liệu từ localStorage
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        const savedUsers = localStorage.getItem(STORAGE_KEY);
        const savedPage = localStorage.getItem(PAGE_KEY);
        const savedSize = localStorage.getItem(SIZE_KEY);
        if (savedUsers) {
            try {
                setUsers(JSON.parse(savedUsers));
            } catch  {
                setUsers(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$dummyData$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["dummyUsers"]);
            }
        }
        if (savedPage) setCurrentPage(Number(savedPage));
        if (savedSize) setPageSize(Number(savedSize));
    }, []);
    // Save users
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        localStorage.setItem(STORAGE_KEY, JSON.stringify(users));
    }, [
        users
    ]);
    // Save currentPage
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        localStorage.setItem(PAGE_KEY, String(currentPage));
    }, [
        currentPage
    ]);
    // Save pageSize
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        localStorage.setItem(SIZE_KEY, String(pageSize));
    }, [
        pageSize
    ]);
    const toggleLock = (id)=>{
        setUsers((prev)=>prev.map((u)=>u.id === id ? {
                    ...u,
                    isActive: !u.isActive
                } : u));
        setShowLockModal(false);
        setSelectedUser(null);
    };
    // Pagination
    const totalPages = Math.ceil(users.length / pageSize);
    const paginated = users.slice((currentPage - 1) * pageSize, currentPage * pageSize);
    // Bảo vệ currentPage hợp lệ
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        if (currentPage > totalPages && totalPages > 0) {
            setCurrentPage(totalPages);
        }
        if (currentPage < 1) {
            setCurrentPage(1);
        }
    }, [
        users.length,
        totalPages,
        currentPage
    ]);
    const handlePageSizeChange = (e)=>{
        const newSize = Number(e.target.value);
        setPageSize(newSize);
        setCurrentPage(1);
    };
    const resetUsersData = ()=>{
        if (!window.confirm('Bạn có chắc muốn reset toàn bộ danh sách người dùng?')) return;
        setIsResetting(true);
        setTimeout(()=>{
            setUsers(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$dummyData$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["dummyUsers"]);
            setCurrentPage(1);
            setPageSize(10);
            localStorage.removeItem(STORAGE_KEY);
            localStorage.removeItem(PAGE_KEY);
            localStorage.removeItem(SIZE_KEY);
            setIsResetting(false);
        }, 300);
    };
    // Render pagination numbers
    const renderPageNumbers = ()=>{
        const pages = [];
        const maxVisible = 7;
        if (totalPages <= maxVisible) {
            for(let p = 1; p <= totalPages; p++){
                pages.push(/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                    onClick: ()=>setCurrentPage(p),
                    className: `px-4 py-2 border rounded font-medium min-w-[40px] ${currentPage === p ? 'bg-blue-600 text-white border-blue-600' : 'hover:bg-gray-100 border-gray-300'}`,
                    children: p
                }, p, false, {
                    fileName: "[project]/src/app/(admin)/users/page.tsx",
                    lineNumber: 121,
                    columnNumber: 11
                }, this));
            }
        } else {
            let start = Math.max(1, currentPage - 3);
            let end = Math.min(totalPages, start + maxVisible - 1);
            if (start > 1) {
                pages.push(/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                    onClick: ()=>setCurrentPage(1),
                    className: "px-4 py-2 border rounded border-gray-300",
                    children: "1"
                }, 1, false, {
                    fileName: "[project]/src/app/(admin)/users/page.tsx",
                    lineNumber: 142,
                    columnNumber: 11
                }, this));
                pages.push(/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                    children: "..."
                }, "start", false, {
                    fileName: "[project]/src/app/(admin)/users/page.tsx",
                    lineNumber: 151,
                    columnNumber: 20
                }, this));
            }
            for(let p = start; p <= end; p++){
                pages.push(/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                    onClick: ()=>setCurrentPage(p),
                    className: `px-4 py-2 border rounded font-medium ${currentPage === p ? 'bg-blue-600 text-white border-blue-600' : 'hover:bg-gray-100 border-gray-300'}`,
                    children: p
                }, p, false, {
                    fileName: "[project]/src/app/(admin)/users/page.tsx",
                    lineNumber: 156,
                    columnNumber: 11
                }, this));
            }
            if (end < totalPages) {
                pages.push(/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                    children: "..."
                }, "end", false, {
                    fileName: "[project]/src/app/(admin)/users/page.tsx",
                    lineNumber: 171,
                    columnNumber: 20
                }, this));
                pages.push(/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                    onClick: ()=>setCurrentPage(totalPages),
                    className: "px-4 py-2 border rounded border-gray-300",
                    children: totalPages
                }, totalPages, false, {
                    fileName: "[project]/src/app/(admin)/users/page.tsx",
                    lineNumber: 174,
                    columnNumber: 11
                }, this));
            }
        }
        return pages;
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "p-6 max-w-7xl mx-auto",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex justify-between items-center mb-6",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                        className: "text-3xl font-bold",
                        children: "Quản lý Người dùng"
                    }, void 0, false, {
                        fileName: "[project]/src/app/(admin)/users/page.tsx",
                        lineNumber: 194,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex gap-3",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                onClick: ()=>setShowAddModal(true),
                                className: "butonadd",
                                children: "+ Thêm nhân viên"
                            }, void 0, false, {
                                fileName: "[project]/src/app/(admin)/users/page.tsx",
                                lineNumber: 198,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                onClick: resetUsersData,
                                disabled: isResetting,
                                className: "butonadd",
                                children: isResetting ? 'Đang reset...' : 'Reset dữ liệu'
                            }, void 0, false, {
                                fileName: "[project]/src/app/(admin)/users/page.tsx",
                                lineNumber: 205,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/app/(admin)/users/page.tsx",
                        lineNumber: 196,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/app/(admin)/users/page.tsx",
                lineNumber: 192,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "bg-white rounded-xl overflow-hidden shadow border",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("table", {
                    className: "w-full text-sm",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("thead", {
                            className: "bg-gray-100",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("tr", {
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("th", {
                                        className: "p-4 text-left",
                                        children: "Họ tên"
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/(admin)/users/page.tsx",
                                        lineNumber: 223,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("th", {
                                        className: "p-4 text-left",
                                        children: "Email"
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/(admin)/users/page.tsx",
                                        lineNumber: 224,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("th", {
                                        className: "p-4 text-left",
                                        children: "Mật khẩu"
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/(admin)/users/page.tsx",
                                        lineNumber: 225,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("th", {
                                        className: "p-4 text-left",
                                        children: "Vai trò"
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/(admin)/users/page.tsx",
                                        lineNumber: 226,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("th", {
                                        className: "p-4 text-center",
                                        children: "Trạng thái"
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/(admin)/users/page.tsx",
                                        lineNumber: 227,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("th", {
                                        className: "p-4 text-center",
                                        children: "Thao tác"
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/(admin)/users/page.tsx",
                                        lineNumber: 228,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/app/(admin)/users/page.tsx",
                                lineNumber: 222,
                                columnNumber: 13
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/src/app/(admin)/users/page.tsx",
                            lineNumber: 221,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("tbody", {
                            children: paginated.map((u)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("tr", {
                                    className: "border-t hover:bg-gray-50",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                            className: "p-4",
                                            children: [
                                                u.firstName,
                                                " ",
                                                u.lastName
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/app/(admin)/users/page.tsx",
                                            lineNumber: 238,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                            className: "p-4",
                                            children: u.email
                                        }, void 0, false, {
                                            fileName: "[project]/src/app/(admin)/users/page.tsx",
                                            lineNumber: 242,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                            className: "p-4 text-xs font-mono",
                                            children: u.password
                                        }, void 0, false, {
                                            fileName: "[project]/src/app/(admin)/users/page.tsx",
                                            lineNumber: 244,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                            className: "p-4",
                                            children: u.role
                                        }, void 0, false, {
                                            fileName: "[project]/src/app/(admin)/users/page.tsx",
                                            lineNumber: 248,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                            className: "p-4 text-center",
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: `px-3 py-1 rounded-full text-xs ${u.isActive ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`,
                                                children: u.isActive ? 'Hoạt động' : 'Đã khóa'
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/(admin)/users/page.tsx",
                                                lineNumber: 251,
                                                columnNumber: 19
                                            }, this)
                                        }, void 0, false, {
                                            fileName: "[project]/src/app/(admin)/users/page.tsx",
                                            lineNumber: 250,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                            className: "p-4 text-center",
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                onClick: ()=>{
                                                    setSelectedUser(u);
                                                    setShowLockModal(true);
                                                },
                                                className: "bg-red-100 text-red-700 px-3 py-1 rounded-full text-xs",
                                                children: u.isActive ? 'Khóa' : 'Mở khóa'
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/(admin)/users/page.tsx",
                                                lineNumber: 264,
                                                columnNumber: 19
                                            }, this)
                                        }, void 0, false, {
                                            fileName: "[project]/src/app/(admin)/users/page.tsx",
                                            lineNumber: 262,
                                            columnNumber: 17
                                        }, this)
                                    ]
                                }, u.id, true, {
                                    fileName: "[project]/src/app/(admin)/users/page.tsx",
                                    lineNumber: 236,
                                    columnNumber: 15
                                }, this))
                        }, void 0, false, {
                            fileName: "[project]/src/app/(admin)/users/page.tsx",
                            lineNumber: 232,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/app/(admin)/users/page.tsx",
                    lineNumber: 219,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/app/(admin)/users/page.tsx",
                lineNumber: 217,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "mt-6 flex justify-between items-center",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        children: [
                            "Trang ",
                            currentPage,
                            " / ",
                            totalPages
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/app/(admin)/users/page.tsx",
                        lineNumber: 290,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex gap-2",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                onClick: ()=>setCurrentPage((p)=>Math.max(1, p - 1)),
                                className: "px-3 py-1 border rounded",
                                children: "‹"
                            }, void 0, false, {
                                fileName: "[project]/src/app/(admin)/users/page.tsx",
                                lineNumber: 296,
                                columnNumber: 11
                            }, this),
                            renderPageNumbers(),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                onClick: ()=>setCurrentPage((p)=>Math.min(totalPages, p + 1)),
                                className: "px-3 py-1 border rounded",
                                children: "›"
                            }, void 0, false, {
                                fileName: "[project]/src/app/(admin)/users/page.tsx",
                                lineNumber: 305,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/app/(admin)/users/page.tsx",
                        lineNumber: 294,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("select", {
                        value: pageSize,
                        onChange: handlePageSizeChange,
                        className: "border px-2 py-1 rounded",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                value: 10,
                                children: "10"
                            }, void 0, false, {
                                fileName: "[project]/src/app/(admin)/users/page.tsx",
                                lineNumber: 319,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                value: 20,
                                children: "20"
                            }, void 0, false, {
                                fileName: "[project]/src/app/(admin)/users/page.tsx",
                                lineNumber: 320,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                value: 30,
                                children: "30"
                            }, void 0, false, {
                                fileName: "[project]/src/app/(admin)/users/page.tsx",
                                lineNumber: 321,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                value: 50,
                                children: "50"
                            }, void 0, false, {
                                fileName: "[project]/src/app/(admin)/users/page.tsx",
                                lineNumber: 322,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/app/(admin)/users/page.tsx",
                        lineNumber: 314,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/app/(admin)/users/page.tsx",
                lineNumber: 288,
                columnNumber: 7
            }, this),
            showLockModal && selectedUser && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$admin$2f$modals$2f$LockUserModal$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                user: selectedUser,
                onClose: ()=>{
                    setShowLockModal(false);
                    setSelectedUser(null);
                },
                onConfirm: ()=>toggleLock(selectedUser.id)
            }, void 0, false, {
                fileName: "[project]/src/app/(admin)/users/page.tsx",
                lineNumber: 329,
                columnNumber: 9
            }, this),
            showAddModal && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$admin$2f$modals$2f$AddStaffModal$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                onClose: ()=>setShowAddModal(false),
                onSave: (newStaff)=>{
                    setUsers((prev)=>[
                            ...prev,
                            {
                                ...newStaff,
                                id: Date.now().toString(),
                                isActive: true
                            }
                        ]);
                    setCurrentPage(1);
                    setShowAddModal(false);
                }
            }, void 0, false, {
                fileName: "[project]/src/app/(admin)/users/page.tsx",
                lineNumber: 342,
                columnNumber: 9
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/app/(admin)/users/page.tsx",
        lineNumber: 190,
        columnNumber: 5
    }, this);
}
}),
];

//# sourceMappingURL=src_1b4486ba._.js.map