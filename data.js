window.STORY_DATA = (function(){
  const EVENTS = [{"who": "qy", "ch": 1, "kind": "meet", "title": "认亲", "text": "破庙里自称“姐姐”试探，又改口“二哥”。"}, {"who": "qy", "ch": 2, "kind": "close", "title": "帷帽", "text": "出庙即戴帷帽遮面；曲三郎一路“轻烟妹妹”。"}, {"who": "qy", "ch": 3, "kind": "close", "title": "报名字", "text": "把爹娘兄长的名字一个个报给失忆的二哥。"}, {"who": "qy", "ch": 4, "kind": "close", "title": "夜话", "text": "隔屏风讲母亲被掳的旧事，末了自嘲一句。"}, {"who": "qy", "ch": 5, "kind": "close", "title": "一霸", "text": "自封“城余巷一霸”，警告许长安别偷二哥。"}, {"who": "qy", "ch": 7, "kind": "break", "title": "被比较", "text": "市集闲谈里被拿去与白裙少女比：只差“一点点”。"}, {"who": "qy", "ch": 10, "kind": "break", "title": "再比较", "text": "哥哥把她的容色与白裙少女并提。"}, {"who": "qy", "ch": 30, "kind": "close", "title": "赠钗", "text": "赠银钗、为他说书，兄妹情回暖。"}, {"who": "qy", "ch": 45, "kind": "reveal", "title": "索誓", "text": "噩梦后逼他发誓：去哪都带着她。"}, {"who": "qy", "ch": 50, "kind": "reveal", "title": "现身", "text": "成年现身秘牢，冲严长青唤一声“师父”。"}, {"who": "qy", "ch": 51, "kind": "break", "title": "揭穿", "text": "严长青点破：她就是季寒衣。"}, {"who": "qy", "ch": 55, "kind": "break", "title": "放生", "text": "坦言前身是她所杀，却放他一命。"}, {"who": "qy", "ch": 60, "kind": "loss", "title": "吞骸", "text": "登船吞食浑沌遗骸，曲终人散。"}, {"who": "mu", "ch": 1, "kind": "meet", "title": "无名", "text": "只在妹妹口中一句“爹娘都在世”。"}, {"who": "mu", "ch": 3, "kind": "close", "title": "现身", "text": "先查耳后黑痣，再摸头问“痛吗”。"}, {"who": "mu", "ch": 4, "kind": "reveal", "title": "旧事", "text": "岳江府美名→被采花大盗掳走数年→生下丁大牛。"}, {"who": "mu", "ch": 5, "kind": "close", "title": "塞钱", "text": "清早递来二钱碎银，只说“有爱吃的吃些”。"}, {"who": "mu", "ch": 32, "kind": "close", "title": "纳鞋", "text": "每旬行善为子女祈福，亲手为他纳鞋。"}, {"who": "mu", "ch": 42, "kind": "reveal", "title": "破妄", "text": "破妄之下，丁胜意现出蛾父之相，夫妻密谈身世。"}, {"who": "mu", "ch": 49, "kind": "break", "title": "放火", "text": "江波堂混战中放火放烟花，指点秦暖笙撤离。"}, {"who": "mu", "ch": 50, "kind": "reveal", "title": "揭晓", "text": "她不是刘玉藻，是齐潇湘。"}, {"who": "mu", "ch": 59, "kind": "loss", "title": "人去", "text": "归家时，已是人去屋空。"}, {"who": "nuan", "ch": 1, "kind": "meet", "title": "传闻", "text": "“投奔姨母家的秦姐姐，已经有大半年。”"}, {"who": "nuan", "ch": 3, "kind": "meet", "title": "有名", "text": "从“秦姐姐”变成“暖笙表姐”。"}, {"who": "nuan", "ch": 4, "kind": "close", "title": "登场", "text": "一句“言哥儿”，请神医、唤供奉、塞银锞子。"}, {"who": "nuan", "ch": 5, "kind": "close", "title": "银子", "text": "她给的银锞子成了他出门的“本金”。"}, {"who": "nuan", "ch": 11, "kind": "reveal", "title": "夫家", "text": "甄全望之妻、甄府妾室，两年多无子。"}, {"who": "nuan", "ch": 49, "kind": "loss", "title": "撤离", "text": "甄府乱起，扮作丫鬟撤离。"}, {"who": "nuan", "ch": 59, "kind": "loss", "title": "败落", "text": "甄府倾覆，下落未明说。"}, {"who": "qing", "ch": 7, "kind": "meet", "title": "掷银", "text": "白裙、不遮脸，掷银听书出手阔绰。"}, {"who": "qing", "ch": 8, "kind": "close", "title": "留话", "text": "住天阳会馆，可找“小青”。"}, {"who": "qing", "ch": 15, "kind": "reveal", "title": "蛇尾", "text": "夜里现出蛇尾，自承“小青”。"}, {"who": "qing", "ch": 16, "kind": "close", "title": "结交", "text": "坦承白蛇身份，丁松言决意结交。"}, {"who": "qing", "ch": 29, "kind": "help", "title": "易容", "text": "易容替他盯梢，点破甄千帆亲自到场。"}, {"who": "qing", "ch": 39, "kind": "help", "title": "点破", "text": "一句“蛾神宗”，把线头接上。"}, {"who": "qing", "ch": 43, "kind": "reveal", "title": "遇袭", "text": "遇袭，二叔出手相救。"}, {"who": "qing", "ch": 46, "kind": "reveal", "title": "露名", "text": "任右阳点破：小青即苏青璃。"}, {"who": "qing", "ch": 49, "kind": "help", "title": "救人", "text": "提着重伤的任右阳跃上房顶脱险。"}, {"who": "qing", "ch": 58, "kind": "loss", "title": "送归", "text": "送他归家，然后各自上路。"}, {"who": "zheng", "ch": 11, "kind": "meet", "title": "查案", "text": "郑女侠查问陈羽亮之死。"}, {"who": "zheng", "ch": 43, "kind": "close", "title": "夜访", "text": "夜访城余巷，问《秘传山海经》。"}, {"who": "zheng", "ch": 44, "kind": "help", "title": "借剑", "text": "借剑意护他三日。"}, {"who": "zheng", "ch": 47, "kind": "reveal", "title": "母女", "text": "母亲陶问书借甄府之局，教她江湖取舍。"}];
  const WHOS = {"qy": ["丁轻烟 → 季寒衣", "#c2708c"], "mu": ["刘玉藻 → 齐潇湘", "#b08a6b"], "nuan": ["秦暖笙", "#a8456b"], "qing": ["白裙少女 → 苏青璃", "#8a7fb0"], "zheng": ["郑朱曦", "#4a7a8c"]};
  const CHAR = {
    hero:{name:"丁松言", color:"#b0372b",
          bio:"现代创业者，穿越后记忆全空。靠说书在市集立身，被严长青、甄府、小船帮一路推着走。"},
    qy:{name:"丁轻烟", color:"#c2708c",
        bio:"破庙里认下“二哥”的少女，十四五岁，出门必戴帷帽。第 51 章被点破是绝圣道季寒衣。"},
    mu:{name:"刘玉藻", color:"#b08a6b",
        bio:"掌家的母亲，娴静清冷，帷帽不离身。第 50 章揭出真名齐潇湘，曾随宗主布局。"},
    nuan:{name:"秦暖笙", color:"#a8456b",
          bio:"甄府二爷的妾室，丁松言的表姐，也是他在甄府唯一的靠山，人美、体面、会算。"},
    qing:{name:"白裙少女", color:"#8a7fb0",
          bio:"白裙不遮面的听书客，出手阔绰。第 15 章现蛇尾，第 46 章露名苏青璃，天女派。"},
    zheng:{name:"郑朱曦", color:"#4a7a8c",
           bio:"宵明宗巡防领头，人称郑女侠，宗主陶问书之女，问案时遇见丁松言。"}
  };
  const IDENT = {
    hero:[[1,55,"穿越者 · 市集说书人"],[56,60,"陶问书之徒 · 吞下浑沌"]],
    qy:[[1,50,"丁家幼女（妹妹）"],[51,60,"季寒衣 · 绝圣道妖女"]],
    mu:[[1,49,"刘玉藻 · 掌家的母亲"],[50,60,"齐潇湘 · 宗主一脉"]],
    nuan:[[1,58,"秦暖笙 · 甄府妾室"],[59,60,"甄府倾覆后下落未明"]],
    qing:[[1,14,"白裙少女 · 来历不明"],[15,45,"小青 · 白蛇"],[46,60,"苏青璃 · 天女派"]],
    zheng:[[1,60,"郑朱曦 · 宵明宗巡防"]]
  };
  return {EVENTS, WHOS, CHAR, IDENT};
})();
