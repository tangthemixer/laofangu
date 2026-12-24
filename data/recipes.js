// 菜谱数据。每道菜一条，照着抄一条改一改就能加新菜。
// name 菜名 | en 英文名 | cat 分类 | tags 主要食材（搜索靠它）| note 一句话特点
// videos 视频：[YouTube 编号（网址 v= 后面那串）, 说明, 可选：从第几秒开始播]
// 可选：ingredients: ["鸡腿肉 300克", ...]，steps: ["第一步……", ...]，填了就会显示在卡片里
window.RECIPES = [
  // 鸡
  { name: "宫保鸡丁", en: "Kung Pao chicken", cat: "鸡", tags: ["鸡肉", "花生", "辣椒"], note: "小荔枝口的酸甜味，明芡亮汁。", videos: [["OzOG0MFRo4E", "老式宫保鸡丁，讲解更清楚的一版"], ["yqwE6zO-hUA", "川菜传承版"], ["c6WRS8xSA-4", "麻辣鲜香版"], ["w-o4sKNG2DE", "三大要点（老饭骨传人）"]] },
  { name: "辣子鸡", en: "Spicy diced chicken", cat: "鸡", tags: ["鸡肉", "荸荠", "辣椒"], note: "只有微微辣，脆爽荸荠配滑嫩鸡丁。", videos: [["nJVsYKO9WBM", "微辣川味做法"]] },
  { name: "大盘鸡", en: "Big plate chicken", cat: "鸡", tags: ["鸡肉", "土豆", "面条", "辣椒"], note: "分量足，面条裹满汤汁。", videos: [["ZQNWhSgi8gI", "大盘鸡配面条"]] },
  { name: "白切鸡", en: "White cut poached chicken", cat: "鸡", tags: ["鸡肉", "姜", "葱"], note: "皮爽肉嫩，蘸葱姜汁吃。", videos: [["tkKORKF-g-g", "关键是浸泡冰水"], ["PGBH-yDsTR8", "两种鸡的做法"]] },
  { name: "黄焖鸡", en: "Braised chicken", cat: "鸡", tags: ["鸡肉"], note: "50 年前的老式做法，红润酥烂。", videos: [["T_L6-I8EkKE", "老式黄焖鸡"]] },
  { name: "港式烧鸡", en: "Hong Kong style roast chicken", cat: "鸡", tags: ["鸡肉"], note: "在家 40 分钟，金黄多汁。", videos: [["ktLH_svorsM", "40 分钟在家搞定"]] },
  { name: "香酥鸡", en: "Crispy fried chicken", cat: "鸡", tags: ["鸡肉"], note: "皮酥肉嫩还多汁。", videos: [["yonhqq8HtXc", "特别简单的配方"], ["SBL3YQRC1HA", "咸香酥香加麻香"]] },
  { name: "红酒鸡", en: "Red wine chicken", cat: "鸡", tags: ["鸡肉", "红酒"], note: "酥香浓郁，还能学整鸡拆骨。", videos: [["Bm3iequqvw8", "整鸡拆骨与红酒鸡"]] },
  { name: "山东炒鸡", en: "Shandong stir-fried chicken", cat: "鸡", tags: ["鸡肉"], note: "鸡肉干香，酱汁浓郁。", videos: [["CwXtVakrS3o", "简单家常版"]] },

  // 猪肉
  { name: "红烧肉", en: "Red braised pork belly", cat: "猪肉", tags: ["猪肉", "五花肉"], note: "酱香软糯，香而不腻。", videos: [["vs98GFHlXVg", "大爷的经典做法"], ["mQWCk12V2MY", "炒红烧肉"], ["b3SWTYVzkBI", "三叔的家常版"]] },
  { name: "东坡肉", en: "Dongpo pork belly", cat: "猪肉", tags: ["猪肉", "五花肉"], note: "不用香料，也不用炒糖色。", videos: [["dqYYVIdjwdU", "国宴东坡肉"]] },
  { name: "回锅肉", en: "Twice-cooked pork", cat: "猪肉", tags: ["猪肉", "五花肉", "蒜苗"], note: "先蒸肉后回锅，香而不柴。", videos: [["DiX_aFtO67Y", "先蒸后回锅的做法"], ["QSvTigarmBI", "咸鲜微辣，肥而不腻"]] },
  { name: "糖醋里脊", en: "Sweet and sour pork tenderloin", cat: "猪肉", tags: ["猪肉", "里脊"], note: "外酥里嫩，酸甜开胃。", videos: [["n4gBdGRfBGY", "二伯教糖醋里脊"], ["dSu3RcS_EmI", "色泽红亮，做法简单"]] },
  { name: "鱼香肉丝", en: "Yuxiang shredded pork in garlic sauce", cat: "猪肉", tags: ["猪肉", "里脊", "木耳", "胡萝卜", "笋"], note: "色泽红亮，鲜香滑嫩。", videos: [["Yuq5-OwyXJ8", "不腥不柴的做法"], ["jAte0auD640", "三叔的食堂版"]] },
  { name: "京酱肉丝", en: "Shredded pork in Beijing sauce", cat: "猪肉", tags: ["猪肉", "葱"], note: "甜咸交织，口感滑嫩。", videos: [["u5Ddvkq8qxM", "主厨教经典名菜"], ["MfMOvOGmbjE", "真正的老味道"]] },
  { name: "醋溜肉丝", en: "Shredded pork with vinegar", cat: "猪肉", tags: ["猪肉"], note: "10 分钟完成的开胃下饭菜。", videos: [["acyrPKT4f8Y", "滑嫩入味"]] },
  { name: "豆椒肉丝", en: "Shredded pork with tofu and pepper", cat: "猪肉", tags: ["猪肉", "里脊", "青椒", "豆腐"], note: "肉丝嫩、椒丝脆、豆腐丝软。", videos: [["crztJ2WgYgc", "快手好炒"]] },
  { name: "木须肉", en: "Moo shu pork with egg", cat: "猪肉", tags: ["猪肉", "鸡蛋", "木耳"], note: "老北京家常菜，口感爽脆滑润。", videos: [["Tr8_fnZgeAU", "大师教标准做法"], ["1kKqdA6CkU0", "咸鲜下饭版"], ["gG2fYWbo8KQ", "不一样的搭配"]] },
  { name: "水煮肉片", en: "Sichuan boiled pork slices", cat: "猪肉", tags: ["猪肉", "辣椒"], note: "鲜香麻辣，重点是肉片怎么嫩。", videos: [["7GGLE9yHHzA", "最嫩的水煮肉片"]] },
  { name: "锅包肉", en: "Guobaorou crispy sweet and sour pork", cat: "猪肉", tags: ["猪肉"], note: "地道东北做法，酸甜酥脆。", videos: [["oN0IeNenNIU", "外焦里嫩"]] },
  { name: "锅塌里脊", en: "Pan-fried pork tenderloin", cat: "猪肉", tags: ["猪肉", "里脊"], note: "咸鲜香嫩，火候是诀窍。", videos: [["d-G8eZemskY", "最传统的做法"]] },
  { name: "过油肉", en: "Shanxi stir-fried pork", cat: "猪肉", tags: ["猪肉"], note: "好吃的秘诀在一小份碗芡。", videos: [["MRaCrtTPi1g", "学会碗芡"]] },
  { name: "香辣排骨", en: "Spicy pork ribs", cat: "猪肉", tags: ["猪肉", "排骨", "辣椒"], note: "连辣椒都能吃。", videos: [["nWC54jnwAQg", "香辣排骨"]] },
  { name: "猛火猪肝", en: "Stir-fried pork liver", cat: "猪肉", tags: ["猪肝"], note: "5 分钟搞定，不滑油不焯水。", videos: [["0BIvuHIY_iw", "锅气十足的快手菜"]] },
  { name: "水汆丸子", en: "Poached meatball soup", cat: "猪肉", tags: ["猪肉", "丸子"], note: "弹滑鲜香，一馅多用。", videos: [["t3zZXE1JAo0", "侯老师在家教你做"]] },

  // 牛羊肉
  { name: "红烧牛肉", en: "Red braised beef brisket", cat: "牛羊肉", tags: ["牛肉", "牛腩"], note: "软烂入味，汤汁还能煮面。", videos: [["6M0b7zLQl8Q", "家常版做法"]] },
  { name: "红烧牛肉面", en: "Braised beef noodle soup", cat: "主食", tags: ["牛肉", "面条"], note: "汤鲜肉烂，大块牛肉。", videos: [["Mlcc3edREa0", "家常版牛肉面"]] },
  { name: "水煮牛肉", en: "Sichuan boiled beef", cat: "牛羊肉", tags: ["牛肉", "辣椒"], note: "麻辣鲜嫩，米饭杀手。", videos: [["Pxq4hBIyyL4", "从切牛肉开始教"], ["ijJF4M0Es88", "肉片嫩滑爽口"]] },
  { name: "炒牛肉丝", en: "Stir-fried shredded beef", cat: "牛羊肉", tags: ["牛肉", "辣椒"], note: "麻辣鲜香，下酒又下饭。", videos: [["yYsRjYhl00M", "滑嫩爽口的窍门"]] },
  { name: "葱爆羊肉", en: "Scallion lamb stir-fry", cat: "牛羊肉", tags: ["羊肉", "葱"], note: "葱甜味浓，香嫩不膻。", videos: [["r7Pb6sxQ0jg", "葱肉比例讲清楚"], ["DmafXVqOTnw", "没有膻味全靠这一招"], ["M22HTBln9_0", "传统地道版"], ["NO4TDcB9ZHQ", "三叔的家常版"]] },
  { name: "香酥羊排", en: "Crispy lamb chops", cat: "牛羊肉", tags: ["羊肉", "羊排"], note: "脆嫩多汁。", videos: [["ejKL6OQjWpM", "香酥配方"]] },

  // 鱼虾
  { name: "清蒸桂鱼", en: "Steamed mandarin fish", cat: "鱼虾", tags: ["鱼"], note: "鲜嫩清甜，汤汁是关键。", videos: [["AxUpJ47lcLY", "一点腥味也没有"]] },
  { name: "红烧鲤鱼", en: "Red braised carp fish", cat: "鱼虾", tags: ["鱼"], note: "淮扬风味的老菜。", videos: [["gqN5GB4xdqI", "开国第一宴的红烧鲤鱼"]] },
  { name: "红烧大鱼头", en: "Braised fish head", cat: "鱼虾", tags: ["鱼", "五花肉"], note: "汁红味鲜，绝对下饭。", videos: [["9Rx7IZLx4Zg", "家常做法"]] },
  { name: "水煮鱼", en: "Sichuan boiled fish", cat: "鱼虾", tags: ["鱼", "辣椒"], note: "辣而不燥，麻而不苦。", videos: [["UvDvRipKsNA", "妙辣水煮鱼"]] },
  { name: "大千干烧鱼", en: "Dry braised fish", cat: "鱼虾", tags: ["鱼"], note: "张大千爱吃的干烧鱼。", videos: [["g4xlpf8IS2o", "经典做法"]] },
  { name: "秘制烧鱼", en: "Orange braised fish", cat: "鱼虾", tags: ["鱼", "橙子"], note: "外酥里嫩，橙香浓郁。", videos: [["w_Ae-V8AyEw", "二伯的创新做法"]] },
  { name: "油焖大虾", en: "Braised prawns shrimp", cat: "鱼虾", tags: ["虾", "姜", "葱"], note: "咸鲜微甜，香气扑鼻。", videos: [["cWOaGoVBIWA", "手把手教学"], ["OCvXHVAzuv4", "大师教家常做法"], ["y63sEzxVuyc", "简单易上手（老饭骨传人）"], ["-Lnb2U-izew", "三叔版"]] },
  { name: "干㸆大明虾", en: "Dry-braised king prawns shrimp", cat: "鱼虾", tags: ["虾"], note: "开国第一宴的复原名菜。", videos: [["rcXXZNjZz3I", "在家也能做"]] },

  // 豆腐蔬菜
  { name: "麻婆豆腐", en: "Mapo tofu", cat: "豆腐蔬菜", tags: ["豆腐", "牛肉", "辣椒"], note: "麻、辣、嫩、鲜、香、烫、酥。", videos: [["kpA7rFpNE7Q", "正宗家常做法（下集）"], ["l-aTFrsIVOA", "前门饭店传承版"], ["8d2F9vBASxo", "搭配油条的创新版"], ["19CjUyxZVgM", "店里的点单王"], ["0qX_recCWIs", "三叔版"]] },
  { name: "海皇豆腐煲", en: "Seafood tofu pot", cat: "豆腐蔬菜", tags: ["豆腐", "海鲜"], note: "清淡不油腻，老人小孩都喜欢。", videos: [["Mlg0rvZtFlw", "浇在米饭上"]] },
  { name: "麻豆腐", en: "Beijing mung bean mash", cat: "豆腐蔬菜", tags: ["麻豆腐", "雪里蕻"], note: "老北京味儿，和麻婆豆腐是两道菜。", videos: [["CwM_CO_l8Ls", "绝配雪里蕻"]] },
  { name: "地三鲜", en: "Potato, eggplant and pepper", cat: "豆腐蔬菜", tags: ["土豆", "茄子", "青椒"], note: "土豆酥糯，茄子绵软。", videos: [["mJzFaN2Zb8o", "比肉还香"]] },
  { name: "干煸豆角", en: "Dry-fried green beans", cat: "豆腐蔬菜", tags: ["豆角", "猪肉"], note: "勤翻锅，炒出香味。", videos: [["hNzipvQKYyI", "炒豆角的小诀窍"]] },
  { name: "炒土豆丝", en: "Stir-fried shredded potato", cat: "豆腐蔬菜", tags: ["土豆"], note: "酸脆可口，根根分明。", videos: [["EEGTFEGq5NE", "多一个步骤更爽脆"], ["ZXqOW07_u_s", "5 分钟私房土豆丝"], ["YFE6_MR5VP4", "香辣土豆丝"]] },
  { name: "红烧大萝卜", en: "Braised daikon radish", cat: "豆腐蔬菜", tags: ["萝卜"], note: "只需 3 步，入口即化。", videos: [["3JPR3-eKidk", "比肉还好吃"]] },
  { name: "炒青菜", en: "Stir-fried greens vegetables", cat: "豆腐蔬菜", tags: ["青菜"], note: "家常青菜，几点要记清。", videos: [["f3KiD_SjB98", "怎么炒才好吃（老饭骨传人）"]] },

  // 鸡蛋
  { name: "西红柿炒鸡蛋", en: "Tomato and scrambled eggs", cat: "鸡蛋", tags: ["鸡蛋", "西红柿"], note: "鸡蛋蓬松嫩滑，西红柿汁多。", videos: [["6mm-RuknFIY", "徐老师后厨教学"]] },
  { name: "特色炒鸡蛋", en: "Special scrambled eggs", cat: "鸡蛋", tags: ["鸡蛋", "咸鸭蛋", "松花蛋", "西红柿"], note: "全程大火，鲜软滑嫩。", videos: [["3qMZaKicH5o", "快手下饭"]] },
  { name: "香辣金钱蛋", en: "Spicy fried egg slices", cat: "鸡蛋", tags: ["鸡蛋", "辣椒"], note: "先炸后炒，麻辣下饭。", videos: [["3oSqCSpzupI", "淋上红油"]] },
  { name: "汆水蛋", en: "Poached eggs", cat: "鸡蛋", tags: ["鸡蛋"], note: "极嫩极鲜，二伯家传秘方。", videos: [["eZqg2C8wsoI", "汆水蛋大揭秘"]] },

  // 主食
  { name: "老北京炸酱面", en: "Beijing zhajiang noodles", cat: "主食", tags: ["面条", "猪肉", "黄酱"], note: "小碗干炸，肉粒颗颗分明。", videos: [["tb0h3GJ4ciY", "小碗干炸"], ["VgXbZspMnd8", "面码的讲究"], ["2-bexVlEXxg", "葱油肉丁炸酱"]] },
  { name: "扬州炒饭", en: "Yangzhou fried rice", cat: "主食", tags: ["米饭", "鸡蛋"], note: "每一粒米饭都裹上蛋黄。", videos: [["6pWP6cy8BZI", "炒得蹦起来"]] },
  { name: "毛蚶子焖米饭", en: "Clam rice", cat: "主食", tags: ["米饭", "毛蚶子", "海鲜"], note: "带锅巴的焖饭，料汁精确到克。", videos: [["6W_XNhPCr00", "新手也能一次成功"]] },
  { name: "肉包子", en: "Steamed pork buns", cat: "主食", tags: ["猪肉", "面粉"], note: "蓬松暄软，鲜嫩多汁。", videos: [["F_4A-tuLJWU", "和面和调馅的秘诀"], ["JI09hTEMftU", "老面肥小包子"]] },
  { name: "纸皮素包子", en: "Thin-skin vegetable buns", cat: "主食", tags: ["面粉", "素菜"], note: "皮薄如纸，没有肉却有肉味。", videos: [["zhtgn79CQqA", "皮薄晶莹"]] },
  { name: "三鲜饺子", en: "Three-delicacy dumplings", cat: "主食", tags: ["面粉", "猪肉", "虾", "韭菜"], note: "从和面开始手把手教。", videos: [["ngBCZxri3-s", "从和面开始学包饺子"], ["CBobkCtVtKU", "三叔家的韭菜三鲜饺子"]] },
  { name: "羊肉饺子", en: "Lamb dumplings", cat: "主食", tags: ["面粉", "羊肉"], note: "鲜嫩多汁，一点没膻味。", videos: [["dugcZPi6VGE", "调馅手法"]] },
  { name: "大爷肉饼", en: "Meat pancake", cat: "主食", tags: ["面粉", "猪肉"], note: "家庭版烙肉饼。", videos: [["085dZmraG4M", "大爷烙肉饼"]] },

  // 汤和酱
  { name: "吊汤", en: "Clear superior stock soup", cat: "汤和酱", tags: ["鸡肉", "肘子"], note: "汤清如茶，满口挂香。", videos: [["6hXLeH6_L-Y", "详细教程"]] },
  { name: "馋酱", en: "All-purpose sauce for noodles and rice", cat: "汤和酱", tags: ["酱"], note: "拌面拌饭一绝，不放鸡精味精。", videos: [["oH445dqlyr4", "自家做的馋酱"]] },
];
