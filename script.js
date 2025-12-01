// 📦 قاعدة بيانات المنتجات النهائية (بدون تغيير)

const productsData = [

    { code: '101', name: 'معلف ملح م2', wholesale: 90, retail: 90, category: 'معالف' },

    { code: '102', name: 'معلف ملح م150', wholesale: 70, retail: 70, category: 'معالف' },

    { code: '103', name: 'معلف فايبر صغير', wholesale: 65, retail: 65, category: 'معالف' },

    { code: '104', name: 'معلف فایبر دئری', wholesale: 60, retail: 60, category: 'معالف' },

    { code: '105', name: 'معلف طيور 2 م', wholesale: 90, retail: 90, category: 'معالف' },

    { code: '106', name: 'معلف طيور م150', wholesale: 70, retail: 70, category: 'معالف' },

    { code: '107', name: 'معلف برميل بلاستيك', wholesale: 75, retail: 75, category: 'معالف' },

    { code: '108', name: 'معلف 2×50 دائري', wholesale: 210, retail: 210, category: 'معالف' },

    { code: '109', name: 'معلف 2×30 مربع هرمي', wholesale: 125, retail: 125, category: 'معالف' },

    { code: '110', name: 'معلف 2×30 مربع اسود', wholesale: 90, retail: 90, category: 'معالف' },

    { code: '111', name: 'معلف 2×30 دايري اسود', wholesale: 100, retail: 100, category: 'معالف' },

    { code: '112', name: 'معلف ×30 2مستطيل', wholesale: 100, retail: 100, category: 'معالف' },

    { code: '113', name: 'معلف 150م 50 مربع', wholesale: 140, retail: 140, category: 'معالف' },

    { code: '114', name: 'معلف 1×30 مربع اسود', wholesale: 50, retail: 50, category: 'معالف' },

    { code: '115', name: 'معلف 1×30 مربع', wholesale: 75, retail: 75, category: 'معالف' },

    { code: '116', name: 'معلف 1×30 مربع هرمي', wholesale: 85, retail: 85, category: 'معالف' },

    { code: '117', name: 'معلف ×50 2مستطيل', wholesale: 160, retail: 160, category: 'معالف' },

    { code: '118', name: 'معلف 1×50 مربع', wholesale: 105, retail: 105, category: 'معالف' },

    { code: '119', name: 'معلف 1×30 دائري هرمي', wholesale: 90, retail: 90, category: 'معالف' },

    { code: '120', name: 'معلف 2×30 دائري هرمي', wholesale: 125, retail: 125, category: 'معالف' },

    { code: '121', name: 'معلف 1×50 دائري', wholesale: 150, retail: 150, category: 'معالف' },

    { code: '122', name: 'معلف 1×30 دائري', wholesale: 85, retail: 85, category: 'معالف' },

    { code: '123', name: 'فايبر مضلع', wholesale: 100, retail: 100, category: 'فايبر' },

    { code: '124', name: 'فايبر صيني صغير', wholesale: 70, retail: 70, category: 'فايبر' },

    { code: '125', name: 'فايبر صيني', wholesale: 100, retail: 100, category: 'فايبر' },

    { code: '126', name: 'فايبر دائري وسط', wholesale: 50, retail: 50, category: 'فايبر' },

    { code: '127', name: 'فايبر دايري طيور', wholesale: 25, retail: 25, category: 'فايبر' },

    { code: '128', name: 'فايبر جامبو', wholesale: 135, retail: 135, category: 'فايبر' },

    { code: '129', name: 'غرفه 2××1 2شنكو', wholesale: 410, retail: 410, category: 'غرف' },

    { code: '130', name: 'غرفة 1×1×50 بقلاوة', wholesale: 180, retail: 180, category: 'غرف' },

    { code: '131', name: 'غرفة 4×4×4 2 مم بوصة1', wholesale: 1400, retail: 1400, category: 'غرف' },

    { code: '132', name: 'غرفة ×2 4 4شنكو', wholesale: 1500, retail: 1500, category: 'غرف' },

    { code: '133', name: 'غرفة 3/4 1.544 - بقلاوه شنكو', wholesale: 1350, retail: 1350, category: 'غرف' },

    { code: '134', name: 'ملى شنكو4 - 3/4 1.544', wholesale: 1200, retail: 1200, category: 'غرف' },

    { code: '135', name: 'غرفة 3/4234 - بقلاوه شنكو', wholesale: 1100, retail: 1100, category: 'غرف' },

    { code: '136', name: '4 - 3/4 1.534 غرفة ملى شنكو', wholesale: 950, retail: 950, category: 'غرف' },

    { code: '137', name: 'غرفة 3××2 3شنكو كامل', wholesale: 1500, retail: 1500, category: 'غرف' },

    { code: '138', name: 'غرفة 3 233 و 4 ب مزرعة', wholesale: 950, retail: 950, category: 'غرف' },

    { code: '139', name: 'غرفة ونص 133 شنكو', wholesale: 900, retail: 900, category: 'غرف' },

    { code: '140', name: 'غرفة 3×3×3 150 و ب 4 4 ملی 1 عمود', wholesale: 650, retail: 650, category: 'غرف' },

    { code: '141', name: 'غرفة 2 33 مزرعة 1 بوصه', wholesale: 1000, retail: 1000, category: 'غرف' },

    { code: '142', name: 'غرفة 2 33 شنكو', wholesale: 1050, retail: 1050, category: 'غرف' },

    { code: '143', name: 'غرفة 4 2 33 ملى 1 بوصة', wholesale: 950, retail: 950, category: 'غرف' },

    { code: '144', name: 'غرفة 3/4233 - 4 ملی شنكو', wholesale: 950, retail: 950, category: 'غرف' },

    { code: '145', name: '4 ملى شنكو- 3/4 1.533', wholesale: 850, retail: 850, category: 'غرف' },

    { code: '146', name: 'غرفة ×22×1 بقلاوة', wholesale: 450, retail: 450, category: 'غرف' },

    { code: '147', name: 'غرفة 2××4 1 2مل', wholesale: 400, retail: 400, category: 'غرف' },

    { code: '149', name: 'شنطة شعير 1م', wholesale: 280, retail: 280, category: 'شنط' },

    { code: '150', name: 'شنطة شعير م1.5', wholesale: 370, retail: 370, category: 'شنط' },

    { code: '151', name: '10×10 6 224 شبك بوصة ملى', wholesale: 290, retail: 290, category: 'شبك' },

    { code: '152', name: '10×10 4 4 1 2 ×4شبك و بوصة ملى', wholesale: 220, retail: 220, category: 'شبك' },

    { code: '153', name: 'شبك 14 ونص بوصة 6 2 ملي 10×10', wholesale: 250, retail: 250, category: 'شبك' },

    { code: '154', name: '20×20 6 2170 ×4شبك بوصه مم', wholesale: 230, retail: 230, category: 'شبك' },

    { code: '155', name: '15×15 6 2170 ×4شبك بوصة ملى', wholesale: 230, retail: 230, category: 'شبك' },

    { code: '156', name: '10×10 6 2170 ×4شبك بوصة ملى', wholesale: 240, retail: 240, category: 'شبك' },

    { code: '157', name: '10×10 4 2170 ×4شبك ب ملي', wholesale: 215, retail: 215, category: 'شبك' },

    { code: '158', name: '15 6 4 1170×4شبك وب ملي ف', wholesale: 220, retail: 220, category: 'شبك' },

    { code: '159', name: 'شبك 4×1 150 و ب 4 4 ملم زاوية', wholesale: 200, retail: 200, category: 'شبك' },

    { code: '160', name: 'شبك ×1 1 4ب ملي4', wholesale: 120, retail: 120, category: 'شبك' },

    { code: '161', name: '4 223 شبك ب ملي', wholesale: 200, retail: 200, category: 'شبك' },

    { code: '162', name: 'شبك 123 ب مزرعة زاوية', wholesale: 160, retail: 160, category: 'شبك' },

    { code: '163', name: '10×10 6 223 شبك بوصة ملى', wholesale: 230, retail: 230, category: 'شبك' },

    { code: '164', name: 'شبك 1 23 و بوصة 4 مواسير', wholesale: 220, retail: 220, category: 'شبك' },

    { code: '165', name: 'شبك 1 23 و 4 مزرعة', wholesale: 180, retail: 180, category: 'شبك' },

    { code: '166', name: 'شبك 1 23 بوصة مزرعة ماسورة', wholesale: 160, retail: 160, category: 'شبك' },

    { code: '167', name: '10×10 6 4 1 170×3شبكسم و بوصة ملى', wholesale: 185, retail: 185, category: 'شبك' },

    { code: '168', name: '4 2170×3شبكب ملي', wholesale: 180, retail: 180, category: 'شبك' },

    { code: '169', name: 'شبك و 4 11703 ب ملي 6 ف 10 زاويه', wholesale: 185, retail: 185, category: 'شبك' },

    { code: '170', name: '4 1170 ×3شبكب ملي', wholesale: 140, retail: 140, category: 'شبك' },

    { code: '171', name: '10×10 6 2 170 ×3شبك بوصة ملي', wholesale: 200, retail: 200, category: 'شبك' },

    { code: '172', name: '15×15 2170 ×3شبك بوصة', wholesale: 190, retail: 190, category: 'شبك' },

    { code: '173', name: 'شبك 3×150 سم 1 بوصة ملي 6 ماسورة', wholesale: 135, retail: 135, category: 'شبك' },

    { code: '174', name: 'شبك 3×150سم و 4 3 بوصة م 6 زاوية', wholesale: 125, retail: 125, category: 'شبك' },

    { code: '175', name: 'شبك 1503سم و 4 3 بوصة م 4ماسورة', wholesale: 110, retail: 110, category: 'شبك' },

    { code: '176', name: 'شبك 3 1503 و 4 مزرعه ماسوره 1 عمود', wholesale: 95, retail: 95, category: 'شبك' },

    { code: '177', name: 'شبك و 44 31503 مم ماسورة 1 عمود', wholesale: 100, retail: 100, category: 'شبك' },

    { code: '178', name: 'شبك 3×1 150 بوصة م 4 ماسوره', wholesale: 125, retail: 125, category: 'شبك' },

    { code: '179', name: 'شبك 3×1150 ب مزرعة', wholesale: 120, retail: 120, category: 'شبك' },

    { code: '180', name: 'شبك ×1 150 3و 4 بوصة مواسير', wholesale: 200, retail: 200, category: 'شبك' },

    { code: '181', name: 'شبك ×1 3نص بوصة م 4ماسورة', wholesale: 70, retail: 70, category: 'شبك' },

    { code: '182', name: 'شبك 3 13 و 4 بوصة ملى 4 ماسورة', wholesale: 80, retail: 80, category: 'شبك' },

    { code: '183', name: 'شبك ×3 2 2و ب 4 بقلاوة', wholesale: 105, retail: 105, category: 'شبك' },

    { code: '184', name: 'شبك 12 نص بوصه مزرعه ماسوره', wholesale: 50, retail: 50, category: 'شبك' },

    { code: '185', name: 'شبك 12 نص بوصه م 4 ماسوره', wholesale: 50, retail: 50, category: 'شبك' },

    { code: '186', name: 'شبك 3 12 و 4 بوصة م 4 ماصوره', wholesale: 60, retail: 60, category: 'شبك' },

    { code: '187', name: 'شبك 12 نص بوصة ملى 4 زاوية', wholesale: 50, retail: 50, category: 'شبك' },

    { code: '188', name: 'سرير 1 12 و ب4', wholesale: 180, retail: 180, category: 'متفرقات' },

    { code: '189', name: '80×80 سداسي', wholesale: 85, retail: 85, category: 'سداسي' },

    { code: '190', name: 'سداسي كبير م11م', wholesale: 165, retail: 165, category: 'سداسي' },

    { code: '191', name: 'برسيم م 1 1بوصه مواسير', wholesale: 140, retail: 140, category: 'برسيم' },

    { code: '192', name: 'برسيم 1م 1 بوصه شبك', wholesale: 140, retail: 140, category: 'برسيم' },

    { code: '193', name: 'برسيم 1 بوصة م 2شبك', wholesale: 220, retail: 220, category: 'برسيم' },

    { code: '194', name: 'برسيم نص بوصة م 2شبك', wholesale: 210, retail: 210, category: 'برسيم' },

    { code: '195', name: 'معلف ملح 1 م اسود', wholesale: 60, retail: 60, category: 'معالف' },

    { code: '196', name: 'معلف 150م 50 دائری', wholesale: 180, retail: 180, category: 'معالف' },

    { code: '201', name: 'غرفه 2×2×1 مزرعه', wholesale: 370, retail: 370, category: 'غرف' },

    { code: '202', name: 'غرفه 3×3×150 مزرعه 1 عمود', wholesale: 700, retail: 700, category: 'غرف' },

    { code: '203', name: 'غرفه 2×1×1 بقلاوه', wholesale: 350, retail: 350, category: 'غرف' },

    { code: '204', name: '4 1 150 *4*4 غرفه ب م', wholesale: 1300, retail: 1300, category: 'غرف' },

    { code: '205', name: 'غرفه ×12×م41', wholesale: 350, retail: 350, category: 'غرف' },

    { code: '206', name: 'غرفه 1244 ب بقلاوه', wholesale: 1400, retail: 1400, category: 'غرف' },

    { code: '207', name: 'برسيم و 4 3 ب 2 م شبك', wholesale: 215, retail: 215, category: 'برسيم' },

    { code: '208', name: 'برسيم نص بوصه 1 م شبك', wholesale: 130, retail: 130, category: 'برسيم' },

    { code: '209', name: 'برسيم صاج 2 م', wholesale: 500, retail: 500, category: 'برسيم' },

    { code: '210', name: 'شبك 2 * 3 150 و 4 ب 4 م زاويه', wholesale: 75, retail: 75, category: 'شبك' },

    { code: '211', name: '44 31502 شبك وب م', wholesale: 75, retail: 75, category: 'شبك' },

    { code: '212', name: 'شبك و44 313 م زاوية', wholesale: 80, retail: 80, category: 'شبك' },

    { code: '213', name: 'شبك 3 1503 و 4 ب 4 م زاويه', wholesale: 110, retail: 110, category: 'شبك' },

    { code: '214', name: 'شبك 3 1503 و 4 ب مزرعه', wholesale: 105, retail: 105, category: 'شبك' },

    { code: '215', name: '4 4 11503 شبك وب م', wholesale: 160, retail: 160, category: 'شبك' },

    { code: '216', name: 'شبك و 4 31502 ب مزرعه زاويه', wholesale: 75, retail: 75, category: 'شبك' },

    { code: '217', name: '4 4 1 23 شبك وب م', wholesale: 185, retail: 185, category: 'شبك' },

    { code: '218', name: '4123 شبك ب م', wholesale: 160, retail: 160, category: 'شبك' },

    { code: '219', name: 'زاوية 150 م خفيف', wholesale: 13, retail: 13, category: 'زوايا' },

    { code: '220', name: 'زاويه م 2 خفيف', wholesale: 17, retail: 17, category: 'زوايا' },

    { code: '221', name: 'معلف طيور 1 م', wholesale: 50, retail: 50, category: 'معالف' },

    { code: '222', name: 'شبك ×1150 4ب مزرعه', wholesale: 155, retail: 155, category: 'شبك' },

    { code: '223', name: 'شبك 1 1503 ب م 4 زاويه', wholesale: 125, retail: 125, category: 'شبك' },

    { code: '224', name: 'شبك 3 1502 و 4 ب مزرعه', wholesale: 75, retail: 75, category: 'شبك' },

    { code: '225', name: 'معلف ملح م1', wholesale: 60, retail: 60, category: 'معالف' },

    { code: '226', name: '42 24 شبك ب م', wholesale: 250, retail: 250, category: 'شبك' },

    { code: '227', name: 'شبك 3 13 و 4 ب مزرعه', wholesale: 75, retail: 75, category: 'شبك' },

    { code: '228', name: 'برسم م 3 1و ب 4 شبك', wholesale: 135, retail: 135, category: 'برسيم' },

    { code: '229', name: 'زاويه م 150ثقيل', wholesale: 20, retail: 20, category: 'زوايا' },

    { code: '230', name: 'زاويه م 2ثقيل', wholesale: 25, retail: 25, category: 'زوايا' },

    { code: '231', name: 'موجد نار كبير', wholesale: 170, retail: 170, category: 'متفرقات' },

    { code: '232', name: 'موجد نار صغير', wholesale: 130, retail: 130, category: 'متفرقات' },

    { code: '233', name: 'معلف 40 2 ارتفاع 40 اسود', wholesale: 155, retail: 155, category: 'معالف' },

    { code: '234', name: 'سداسي 1 2 م بالغطاء', wholesale: 550, retail: 550, category: 'سداسي' },

    { code: '235', name: 'غطاء سداسي 11 م', wholesale: 80, retail: 80, category: 'سداسي' },

    { code: '236', name: 'شبك 3 × ب 2170 مواسير', wholesale: 240, retail: 240, category: 'شبك' },

    { code: '237', name: '17 4 31503 شبك وب مزرعه ف ع', wholesale: 90, retail: 90, category: 'شبك' },

    { code: '238', name: 'شبك 3×و 4 3150 ب م 4 زاويه 1 عمود', wholesale: 100, retail: 100, category: 'شبك' },

    { code: '239', name: 'غرفه 12x4x4 ب م 4 شنكو', wholesale: 1450, retail: 1450, category: 'غرف' },

    { code: '240', name: 'شبك و4 31502 ب مزرعه ف 7', wholesale: 70, retail: 70, category: 'شبك' },

    { code: '241', name: 'شبك 3×1 150 ب مزرعه ف 7', wholesale: 120, retail: 120, category: 'شبك' },

    { code: '242', name: 'شبك 3 23 و ب 4 مزرعه', wholesale: 135, retail: 135, category: 'شبك' },

    { code: '243', name: 'شبك ب 11503 مواسير', wholesale: 165, retail: 165, category: 'شبك' },

    { code: '244', name: 'شبك 1 23 و ب 4 4 م زاويه', wholesale: 185, retail: 185, category: 'شبك' },

    { code: '245', name: 'غرفة 4×3×1 2 ب مزرعه', wholesale: 1250, retail: 1250, category: 'غرف' },

    { code: '246', name: 'غرفة 3×2×3 150 و ب 4 مزرعه', wholesale: 600, retail: 600, category: 'غرف' },

    { code: '247', name: 'غرفة 1 233 ب بقلاوه', wholesale: 1000, retail: 1000, category: 'غرف' },

    { code: '248', name: '44 3150  2×2غرفة وب م شنكو', wholesale: 550, retail: 550, category: 'غرف' },

    { code: '249', name: 'شبك 1 1503 ب م 6 زاويه', wholesale: 135, retail: 135, category: 'شبك' },

    { code: '250', name: '1 6 4 3150 ×3شبك وب م زاويه ع', wholesale: 110, retail: 110, category: 'شبك' },

    { code: '251', name: '14 4 3150 ×3×3غرفه وب م ع شنكو', wholesale: 750, retail: 750, category: 'غرف' },

    { code: '252', name: 'غرفة 3 15033 و ب 4 مزرعه شنكو', wholesale: 800, retail: 800, category: 'غرف' },

    { code: '253', name: 'ركاوى صغيره', wholesale: 10, retail: 10, category: 'متفرقات' },

    { code: '254', name: 'ركاوي كبيره', wholesale: 15, retail: 15, category: 'متفرقات' },

    { code: '255', name: '4 4 3150 *3*3غرفة وب م', wholesale: 700, retail: 700, category: 'غرف' },

    { code: '256', name: 'برسيم 1 بوصة م 2مواسير', wholesale: 220, retail: 220, category: 'برسيم' },

    { code: '257', name: '412×2شبك ب م', wholesale: 110, retail: 110, category: 'شبك' },

    { code: '258', name: '6 4 3150 ×2شبكوب م', wholesale: 85, retail: 85, category: 'شبك' },

    { code: '259', name: '612×2شبك ب م', wholesale: 120, retail: 120, category: 'شبك' },

    { code: '260', name: '10×10 26 4123 شبك', wholesale: 195, retail: 195, category: 'شبك' },

    { code: '261', name: '41 24 شبك ب م', wholesale: 180, retail: 180, category: 'شبك' },

    { code: '262', name: 'شبك 3 1503 و 4 ب مزرعة ف 7', wholesale: 105, retail: 105, category: 'شبك' },

    { code: '263', name: 'شبك 1 1503 ب م 4 زاويه', wholesale: 125, retail: 125, category: 'شبك' },

    { code: '264', name: 'شبك و4 313 ب مزرعة زاويه', wholesale: 70, retail: 70, category: 'شبك' },

    { code: '265', name: 'معلف 2×30 دايري', wholesale: 110, retail: 110, category: 'معالف' },

    { code: '266', name: '412×3×4غرفة ب م', wholesale: 1250, retail: 1250, category: 'غرف' },

    { code: '267', name: 'شبك 13 نص بوصة مزرعه', wholesale: 65, retail: 65, category: 'شبك' },

    { code: '268', name: '15×156 223 شبك', wholesale: 220, retail: 220, category: 'شبك' },

    { code: '269', name: '15×15 6 41170 ×3شبك و ب م', wholesale: 175, retail: 175, category: 'شبك' },

    { code: '270', name: '4 4 1170وب م×3', wholesale: 170, retail: 170, category: 'شبك' },

    { code: '271', name: 'شبك 3 13 و 4 ب م 6 ماسوره', wholesale: 90, retail: 90, category: 'شبك' },

    { code: '272', name: 'شبك 4×1 150 ب م 4 ماسوره', wholesale: 155, retail: 155, category: 'شبك' },

    { code: '273', name: '14 4 31703 وب م ع', wholesale: 125, retail: 125, category: 'شبك' },

    { code: '274', name: 'شبك و 4 12503 ب مزرعة', wholesale: 200, retail: 200, category: 'شبك' },

    { code: '275', name: 'شبك 1503 فريم و 4 1 ب + 1 ب مواسير', wholesale: 170, retail: 170, category: 'شبك' },

    { code: '276', name: 'شبك و4 313 ب م 4 + مواسير', wholesale: 110, retail: 110, category: 'شبك' },

];

const productList = document.getElementById('productList');

const categorySelect = document.getElementById('categorySelect');

// ⚙️ دالة لملء قائمة التصنيفات المنسدلة (بدون تغيير)

function populateCategories() {

    const categories = ['الكل'];

    

    productsData.forEach(product => {

        if (!categories.includes(product.category)) {

            categories.push(product.category);

        }

    });

    categories.forEach(category => {

        const option = document.createElement('option');

        option.value = category;

        option.textContent = category;

        categorySelect.appendChild(option);

    });

}

// 🔍 دالة التصفية المحدثة (بدون تغيير)

function filterProducts() {

    const searchTerm = document.getElementById('searchInput').value.toLowerCase();

    const selectedCategory = categorySelect.value;

    

    const filtered = productsData.filter(product => {

        const matchesSearch = product.name.toLowerCase().includes(searchTerm) || 

                              product.code.includes(searchTerm);

        

        const matchesCategory = (selectedCategory === 'الكل' || product.category === selectedCategory);

        

        return matchesSearch && matchesCategory;

    });

    

    renderProducts(filtered);

}

// 🖼️ دالة لإنشاء وعرض بطاقة المنتج (مُحدَّثة لعرض سعر واحد فقط)

function renderProducts(products) {

    productList.innerHTML = ''; 

    if (products.length === 0) {

        productList.innerHTML = '<p style="text-align: center; color: #777; padding: 30px;">لا توجد منتجات مطابقة لعملية البحث.</p>';

        return;

    }

    products.forEach(product => {

        const card = document.createElement('div');

        card.className = 'product-card';

        

        card.innerHTML = `

            <div class="product-name">${product.name}</div>

            <div class="product-desc">الكود: ${product.code} | التصنيف: ${product.category}</div>

            <div class="price-row">

                <div class="price-chip">

                    <span class="price-label">السعر</span>

                    ${product.retail.toFixed(2)} ر.س

                </div>

            </div>

        `;

        productList.appendChild(card);

    });

}

// 🚀 تشغيل الكود عند تحميل الصفحة (بدون تغيير)

document.addEventListener('DOMContentLoaded', () => {

    populateCategories();

    filterProducts();

});