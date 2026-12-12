window.STORY_DATA = (function(){
  const VOLS = [
    {id:1, name:"第一卷", title:"当时年少春衫薄", chapters:60, merged:[],
     note:"破庙醒来，认下一个妹妹，也认下一个家；甄府一夜之后，五条线各自断裂。"},
    {id:2, name:"第二卷", title:"相逢意气为君饮", chapters:118, merged:[[108,109]],
     note:"拜入宵明宗，从定江府一路查到岳江府；旧案翻开，身边的人却一个个走远。"},
    {id:3, name:"第三卷", title:"汉皇重色思倾国", chapters:128, merged:[],
     note:"入炎京查选妃与魔种；郑朱曦送来《至诚书》，季寒衣以天人身份再现。"}
  ];

  /* aff 是「这一章之后，她与他的位置」：0–100，逐件手给，只用 5 的倍数。
     不是按 kind 折算：同一类是「书信」，私信长信与客套回礼可以差一档；
     揭示类多数不动分（信息变了，感情没变）；退场冻结在原位（人走了，不是不喜欢了）。 */
  const EVENTS = [
    {who:"qy", vol:1, ch:1, kind:"meet", aff:45, title:"认亲", text:"破庙里自称“姐姐”试探，又改口“二哥”。"},
    {who:"qy", vol:1, ch:2, kind:"close", aff:50, title:"帷帽", text:"出庙即戴帷帽遮面；曲三郎一路“轻烟妹妹”。"},
    {who:"qy", vol:1, ch:3, kind:"close", aff:50, title:"报名字", text:"把爹娘兄长的名字一个个报给失忆的二哥。"},
    {who:"qy", vol:1, ch:4, kind:"close", aff:55, title:"夜话", text:"隔屏风讲母亲被掳的旧事，末了自嘲一句。"},
    {who:"qy", vol:1, ch:5, kind:"close", aff:55, title:"一霸", text:"自封“城余巷一霸”，警告许长安别偷二哥。"},
    {who:"qy", vol:1, ch:7, kind:"close", aff:55, title:"被比较", text:"许长安评白裙少女“比轻烟妹妹还是差了一点点”。"},
    {who:"qy", vol:1, ch:10, kind:"close", aff:55, title:"再比较", text:"他心里护着妹妹：轻烟的容色不比白裙少女差。"},
    {who:"qy", vol:1, ch:30, kind:"close", aff:60, title:"赠钗", text:"二哥赠她银钗，夜里为她说书，兄妹情回暖。"},
    {who:"qy", vol:1, ch:45, kind:"reveal", aff:60, title:"索誓", text:"噩梦后逼他发誓：去哪都带着她。"},
    {who:"qy", vol:1, ch:50, kind:"reveal", aff:40, title:"现身", text:"成年现身秘牢，冲严长青唤一声“师父”。"},
    {who:"qy", vol:1, ch:51, kind:"break", aff:15, title:"揭穿", text:"严长青点破：她就是季寒衣。"},
    {who:"qy", vol:1, ch:55, kind:"break", aff:10, title:"放生", text:"坦言前身是她所杀，却放他一命。"},
    {who:"qy", vol:1, ch:60, kind:"loss", aff:10, title:"吞骸", text:"登船吞食浑沌遗骸，曲终人散。"},
    {who:"qing", vol:1, ch:7, kind:"meet", aff:20, title:"掷银", text:"白裙、不遮脸，掷银听书出手阔绰。"},
    {who:"qing", vol:1, ch:8, kind:"close", aff:25, title:"留话", text:"住天阳会馆，可找“小青”。"},
    {who:"qing", vol:1, ch:15, kind:"reveal", aff:35, title:"蛇尾", text:"夜里现出白鳞蛇尾，他惊为白蛇。"},
    {who:"qing", vol:1, ch:16, kind:"close", aff:40, title:"结交", text:"她以“白蛇就不能叫小青”相戏，他仍决定以朋友相待。"},
    {who:"qing", vol:1, ch:29, kind:"help", aff:45, title:"易容", text:"易容替他盯梢，点破甄千帆亲自到场。"},
    {who:"qing", vol:1, ch:39, kind:"help", aff:50, title:"点破", text:"他抛出“蛾神宗”，她反问“谁给你讲的”“甄府的”。"},
    {who:"qing", vol:1, ch:43, kind:"reveal", aff:50, title:"遇袭", text:"遇袭，二叔出手相救。"},
    {who:"qing", vol:1, ch:46, kind:"reveal", aff:50, title:"露名", text:"任右阳点破：小青即苏青璃。"},
    {who:"qing", vol:1, ch:49, kind:"help", aff:55, title:"救人", text:"她抓住任右阳的肩膀，带他跃上房顶脱险。"},
    {who:"qing", vol:1, ch:58, kind:"loss", aff:55, title:"送归", text:"送他归家，约好江湖再会。"},
    {who:"zheng", vol:1, ch:11, kind:"reveal", aff:5, title:"查案", text:"郑女侠查问陈羽亮之死，尚未与他相识。"},
    {who:"zheng", vol:1, ch:43, kind:"close", aff:25, title:"夜访", text:"夜访城余巷，问《秘传山海经》。"},
    {who:"zheng", vol:1, ch:44, kind:"help", aff:35, title:"借剑", text:"借剑意护他三日。"},
    {who:"zheng", vol:1, ch:48, kind:"reveal", aff:35, title:"母女", text:"母亲借甄府之局教她：世事不只有黑白，做事得讲方法。"},

    {who:"qing", vol:2, ch:1, kind:"loss", aff:55, title:"留书", text:"托许长安转交辞行信，二叔催着启程，未能当面告别。"},
    {who:"qing", vol:2, ch:2, kind:"close", aff:60, title:"对饮", text:"她爬上楼船顶，隔江举酒应和“他日再聚首”。"},
    {who:"qy", vol:2, ch:4, kind:"reveal", aff:10, title:"誊书", text:"翻看季寒衣手抄的《白蛇传》，末页还附了琴谱。"},
    {who:"zheng", vol:2, ch:4, kind:"close", aff:40, title:"认师弟", text:"随母来城余巷接人，笑说没想过他会成嫡亲师弟。"},
    {who:"zheng", vol:2, ch:16, kind:"close", aff:45, title:"系穗", text:"挑朱砂剑穗系上寒影剑，称是师姐的入门之礼。"},
    {who:"qing", vol:2, ch:16, kind:"letter", aff:60, title:"桂花信", text:"信中附晒干桂花，报上蒋微尘之名与天阳会馆地址。"},
    {who:"zheng", vol:2, ch:21, kind:"reveal", aff:45, title:"天心", text:"醉后凑近盯着他眼睛：“除非你有天心！”"},
    {who:"zheng", vol:2, ch:29, kind:"help", aff:60, title:"顶罪", text:"对师弟一句“嗯，我杀的”，报官时把命案揽下。"},
    {who:"qing", vol:2, ch:37, kind:"letter", aff:65, title:"长信", text:"天阳会馆转来长信，敬月三杯，许他点心。"},
    {who:"zheng", vol:2, ch:47, kind:"close", aff:60, title:"星位", text:"雨中伏在他背上，一声“紫微”便出剑，十步一尸。"},
    {who:"zheng", vol:2, ch:52, kind:"close", aff:70, title:"我信你", text:"他坦白能演绎他人功法、还入过她的梦，她仍笑说“我信你”。"},
    {who:"zheng", vol:2, ch:56, kind:"help", aff:70, title:"烛照", text:"九凤残魂勾魂，她及时拔剑，一点烛火照醒他。"},
    {who:"zheng", vol:2, ch:59, kind:"close", aff:70, title:"问心", text:"向母亲直言师弟“正人君子、不欺暗室”，换来同行准许。"},
    {who:"zheng", vol:2, ch:66, kind:"help", aff:70, title:"梦中拔剑", text:"陈晋东入梦造“魔君”杀局，她仍挺剑向前。"},
    {who:"qing", vol:2, ch:77, kind:"letter", aff:65, title:"梅信", text:"寄晒干朱梅与游历见闻，约于道各努力。"},
    {who:"zheng", vol:2, ch:78, kind:"close", aff:70, title:"邀年", text:"除夕披白氅到院前：“我娘让你去我家过年节。”"},
    {who:"zheng", vol:2, ch:79, kind:"close", aff:75, title:"见父", text:"领他回家见父亲郑子明，席间替他把话接了过去。"},
    {who:"zheng", vol:2, ch:82, kind:"close", aff:75, title:"相戏", text:"赶来问“你怎么不等我回山再去”，随即改口“适才相戏耳”。"},
    {who:"qy", vol:2, ch:91, kind:"letter", aff:15, title:"留书", text:"泥屋墙缝里留下手抄夺舍功法与信。"},
    {who:"qy", vol:2, ch:92, kind:"break", aff:0, title:"断缘", text:"信中扬言代师断他俗缘，先断陶师父与郑师姐。"},
    {who:"zheng", vol:2, ch:95, kind:"close", aff:75, title:"三问", text:"在常华一日三问师弟消息，“关心师弟天经地义”。"},
    {who:"zheng", vol:2, ch:96, kind:"close", aff:75, title:"候归", text:"她如约回山，他早候在界碑松树下：“师姐一诺千金”。"},
    {who:"zheng", vol:2, ch:97, kind:"close", aff:80, title:"交底", text:"他把妖女密信给师姐看，把秘籍交她保管，说她的信任才是最好的礼物。"},
    {who:"zheng", vol:2, ch:98, kind:"help", aff:80, title:"守榻", text:"装脏“无极”不用麻沸散，她摆沙漏在床头，取书读给他听分痛。"},
    {who:"qing", vol:2, ch:98, kind:"letter", aff:65, title:"修书", text:"他写信向天女派请教帝女宗旧事，附一枝迎春花。"},
    {who:"zheng", vol:2, ch:103, kind:"close", aff:80, title:"击掌", text:"他教她“击掌相庆”，说这是“我们两个之间的小秘密”。"},
    {who:"zheng", vol:2, ch:104, kind:"close", aff:80, title:"拆法", text:"他为她重拆“小无极法”大衍篇，只须再装一次脏。"},
    {who:"qing", vol:2, ch:104, kind:"help", aff:70, title:"问秘", text:"她辗转三月问得帝女宗秘辛，回信劝他别再琢磨。"},
    {who:"zheng", vol:2, ch:106, kind:"close", aff:85, title:"托孤", text:"陶问书临终把女儿托付给他，他郑重应下。"},
    {who:"zheng", vol:2, ch:106, kind:"loss", aff:85, title:"丧母", text:"湖心岛上母亲被“天地有灾”斩中，她扑过去翻药。"},
    {who:"zheng", vol:2, ch:110, kind:"close", aff:85, title:"提头归", text:"清晨她抬头，见师弟提着白照临首级立在殿门。"},
    {who:"zheng", vol:2, ch:114, kind:"close", aff:85, title:"谅解", text:"听完三重布置，她只说“你那些顾虑都是对的”。"},
    {who:"zheng", vol:2, ch:115, kind:"break", aff:80, title:"守孝", text:"她决定送灵柩回常华守孝一年，说“我会给你写信”。"},
    {who:"qing", vol:2, ch:116, kind:"letter", aff:70, title:"谢礼", text:"九月即回信谢两份生辰礼，末了反问他生辰是何时。"},
    {who:"zheng", vol:2, ch:118, kind:"close", aff:80, title:"长信", text:"年节后收到她的长信，信里细数歌楼、除夕、赏雪三处热闹。"},

    {who:"zheng", vol:3, ch:1, kind:"letter", aff:85, title:"问势", text:"按月与他通信，替他理清皇室所倚的五种势力。"},
    {who:"luo", vol:3, ch:3, kind:"meet", aff:25, title:"酒垆", text:"随李白马、吴默踏进便宜酒垆，同僚先叮嘱他别招惹这位泼辣掌柜。"},
    {who:"luo", vol:3, ch:6, kind:"reveal", aff:35, title:"渊源", text:"她夜里扔石子泄愤被他撞见，反看穿他藏了法境，自报罗茗音、与帝台有渊源。"},
    {who:"luo", vol:3, ch:7, kind:"help", aff:45, title:"试刀", text:"她以柴刀试他剑法，点破名实之理；他献计替她治无赖，还自请当挡箭牌。"},
    {who:"luo", vol:3, ch:21, kind:"help", aff:50, title:"改实", text:"章映波临店，他怕“天下颜色聚”泄底，她骈指点臂替他改换名实半个时辰。"},
    {who:"zheng", vol:3, ch:28, kind:"reveal", aff:85, title:"心动", text:"堂姐说“情根深种”便是常想起、常梦到，她当场怔住：自己莫非喜欢上师弟了？"},
    {who:"qy", vol:3, ch:29, kind:"reveal", aff:5, title:"夜候", text:"她一身初遇时的葱白鹅黄，坐在他床上等他。"},
    {who:"qy", vol:3, ch:30, kind:"reveal", aff:10, title:"天人", text:"她坦言已证天人，随手拿“吃过浑沌遗骸”当把柄，反客为主。"},
    {who:"qy", vol:3, ch:31, kind:"close", aff:15, title:"轻烟", text:"她耳语授他仇人下落，任他去报仇；临别他改口唤她“轻烟”。"},
    {who:"zheng", vol:3, ch:40, kind:"reveal", aff:85, title:"金童", text:"父亲说杀孙飞扬的人戴着金童脸谱，她一怔，猜到是师弟所为。"},
    {who:"qing", vol:3, ch:43, kind:"reveal", aff:70, title:"艳名", text:"旁人议论她能否算不世美人，他想起信里的少女气，笑意多了几分。"},
    {who:"qy", vol:3, ch:47, kind:"close", aff:20, title:"夜话", text:"她钻进他被窝，赖着听《西行记》，一直到四更才肯罢休。"},
    {who:"zheng", vol:3, ch:50, kind:"letter", aff:90, title:"欲语", text:"长信里说“那个问题快想清楚了”；她随后求父亲准他翻阅《至诚书》。"},
    {who:"qing", vol:3, ch:58, kind:"letter", aff:75, title:"赴京", text:"她收信后撒娇求父亲举家赴炎京，主要是看选妃的热闹。"},
    {who:"luo", vol:3, ch:61, kind:"close", aff:60, title:"借住", text:"他为避季寒衣搬进酒垆后院，她以一句“信”字认下了他。"},
    {who:"qy", vol:3, ch:66, kind:"meet", aff:20, title:"传音", text:"街头偶遇，她强开他天门传音：等忙完再聊家长里短。"},
    {who:"luo", vol:3, ch:69, kind:"close", aff:70, title:"往事", text:"两人以茶换故事；她讲青梅竹马的师兄与负气出走，终于承认自己是天人。"},
    {who:"luo", vol:3, ch:70, kind:"reveal", aff:70, title:"叫破", text:"季寒衣夜探酒垆，被一枪逼退，退走时低低吐出“风亦宁”三字。"},
    {who:"zheng", vol:3, ch:71, kind:"close", aff:90, title:"心意", text:"读到“时常想起的那个人不在身边”，她认定师弟在表明心意。"},
    {who:"luo", vol:3, ch:100, kind:"help", aff:75, title:"心魔", text:"覃观蝉借法信心魔隔空出手，她以赤金之火破地狱界，把他心神救回来。"},
    {who:"zheng", vol:3, ch:103, kind:"close", aff:90, title:"见面", text:"她自告奋勇把《至诚书》送到炎京；重逢时他先说“师姐，你清减了”。"},
    {who:"zheng", vol:3, ch:104, kind:"close", aff:90, title:"相告", text:"东厢里他挨着她坐，把炎京诸事全盘相告；她收下丹药，要他日后再寻一枚。"},
    {who:"zheng", vol:3, ch:105, kind:"close", aff:95, title:"脸谱", text:"他补上去年欠她的玉女脸谱，她伸手接过，两人无需言语便击了掌。"},
    {who:"zheng", vol:3, ch:107, kind:"close", aff:95, title:"半日", text:"他偷改商队会合的时辰，陪她打水漂、吃斋饭，约定日后同游江湖。"},
    {who:"zheng", vol:3, ch:108, kind:"help", aff:95, title:"救援", text:"季寒衣遣两名蛾人宗师截她商队，他展开四翼赶到，一剑斩一个。"},
    {who:"zheng", vol:3, ch:109, kind:"close", aff:95, title:"牵手", text:"她当众说出“我永远信你”，与他十指交扣。"},
    {who:"qy", vol:3, ch:109, kind:"help", aff:20, title:"成全", text:"她袭击师姐却始终不现身，反助师姐破境，两人情更近。"},
    {who:"luo", vol:3, ch:111, kind:"reveal", aff:75, title:"指认", text:"季寒衣当面说“风亦宁不行”，随即改口“罗十二娘不行”；他只答敬爱如师长。"},
    {who:"qy", vol:3, ch:111, kind:"reveal", aff:25, title:"嫂嫂", text:"她认郑、苏都可当嫂嫂，独不许风亦宁；他转而求她真气。"},
    {who:"qy", vol:3, ch:112, kind:"close", aff:30, title:"交融", text:"她送一缕浑沌真气助他法境圆满，笑称这才是真正兄妹。"},
    {who:"zheng", vol:3, ch:123, kind:"letter", aff:95, title:"家书", text:"她独自回常华守孝，寄信报平安并问他有没有受伤；他把回信写成了一封家书。"},
    {who:"qing", vol:3, ch:127, kind:"letter", aff:75, title:"送信", text:"她化成普通少女把信送到康王府，却因未到法境，见不到他。"},
    {who:"qing", vol:3, ch:128, kind:"reveal", aff:85, title:"现容", text:"罗十二娘以名实之道助她暂化人身，她现真容登门求见。"},
    {who:"luo", vol:3, ch:128, kind:"reveal", aff:75, title:"探底", text:"苏青璃当面断定“不是姑母”；罗十二娘以名实看破她的变化，仍只以十二娘示人。"},
  ];

  /* 只留四条感情线的主角与本人；齐潇湘、秦暖笙不再进入任何页面 */
  /* 「他」这一端：与 aff 一一对应，按「卷-章」索引。双向温度从这里取。
     目前只给了季寒衣（24 件）；其余三条待长评时补，缺的页面只画她一条。
     同样是逐件手给的初稿，不是按 aff 折算——他记性不好，很多章他自己也说不清。 */
  const HIM = {
    qy:{
      "1-1":50, "1-2":55, "1-3":60, "1-4":60, "1-5":65, "1-7":65, "1-10":70,
      "1-30":75, "1-45":75, "1-50":55, "1-51":35, "1-55":30, "1-60":25,
      "2-4":30, "2-91":30, "2-92":15,
      "3-29":30, "3-30":25, "3-31":35, "3-47":40, "3-66":35,
      "3-109":40, "3-111":40, "3-112":50
    }
  };

  const WHOS = {
    qy:["丁轻烟 → 季寒衣", "#c49a45"],
    qing:["白裙少女 → 苏青璃", "#5f9187"],
    zheng:["郑朱曦", "#b4513a"],
    luo:["罗十二娘", "#7d5a72"]
  };

  const CHAR = {
    hero:{name:"丁松言", color:"#2b2721",
          bio:"现代创业者，穿越后记忆全空。靠说书在市集立身，拜入宵明宗，吞浑沌、补宝经，两卷末尾独守平湖山雪院。"},
    qy:{name:"丁轻烟", color:"#c49a45",
        bio:"假扮丁松言之妹的少女，出门必戴帷帽。破庙里认下“二哥”，第 51 章被点破是绝圣道季寒衣；第二卷只在书信与手抄秘籍里出现。"},
    qing:{name:"白裙少女", color:"#5f9187",
          bio:"白裙不遮面的听书客，出手阔绰。第 15 章现蛇尾，第 46 章露名苏青璃（本名涂山青，天女派天狐；蛇尾只是变化）；第二卷随二叔离城，靠书信往来。"},
    zheng:{name:"郑朱曦", color:"#b4513a",
           bio:"宵明宗巡防领头，人称郑女侠，宗主陶问书之女。第二卷与丁松言同行办案，母亲死后回常华守孝。"},
    luo:{name:"罗十二娘", color:"#7d5a72",
         bio:"炎京便宜酒垆的掌柜，隐姓埋名的大宗师，修名实之道。第 70 章季寒衣退走时自语“风亦宁”，第 73 章她承认被识出——昔年公认的天下第一美人，在红尘里炼心。"}
  };


  /* 称呼区间：长评开场的「她叫过的名字」按「卷 + 章」取用，读者在哪一章认识她，
     就用哪一章的叫法。揭底的那一章就换名（如青璃 1·46 露名），所以区间起点与事件同章。 */
  const ALIAS = {
    qy:[[1,1,50,"丁轻烟"],[1,51,60,"季寒衣"],[2,1,118,"季寒衣"],[3,1,128,"季寒衣"]],
    qing:[[1,1,15,"白裙少女"],[1,16,45,"小青"],[1,46,60,"苏青璃"],[2,1,118,"苏青璃"],[3,1,128,"苏青璃"]],
    zheng:[[1,1,60,"郑朱曦"],[2,1,118,"郑朱曦"],[3,1,128,"郑朱曦"]],
    luo:[[3,1,128,"罗十二娘"]]
  };

  /* 一条感情线的正文：判词、长评开头、按关系阶段切开的段落、折叠的「后事」。
     正文与标题不点破结局；后事里明说。目前只写完季寒衣，其余三条留 status。 */
  const LINES = {
    qy:{
      epithet:"假妹妹 · 绝圣道妖女",
      hook:"她演了五十章的妹妹，被点破时叫的却是“师父”。",
      verdict:"假的是妹妹，真的是她放的那条命。",
      opening:[
        "破庙里她先叫“姐姐”，随即改口“二哥”。这一改口是整条线的底色：她给自己找了一个能被收留的位置，而这个位置从一开始就不是真的。",
        "但“假”不等于“浅”。她把丁家爹娘兄长的名字一个个报给失忆的他，报得比一个真妹妹还熟。准备好的台词念到第三遍，也会带上人的温度。",
        "所以读她，不能只看她瞒了什么，要看她在瞒着的时候，多做了哪些不必要的事。"
      ],
      stages:[
        {vol:1, from:1, to:10, title:"一件叫丁轻烟的戏服",
         text:[
           "出庙就戴帷帽，是“不给看”；把一家人的名字报得清清楚楚，是“给太多”。两个相反的动作同时出现，说明她在演一个该被怜惜的妹妹，而这个角色需要观众相信。",
           "观众信了，还多给了一样东西。许长安说她比白裙少女差一点点，他立刻护她——那是剧本里没有的偏心，也是她第一次收到不该收的回报。"
         ]},
        {vol:1, from:30, to:45, title:"银钗与誓言",
         text:[
           "他赠她银钗，她逼他发誓：去哪都带着她。",
           "发誓不是撒娇，是保险。要一个人立誓，说明她已经在计算失去；会计算失去，就说明她已经不是纯粹在演戏了。"
         ]},
        {vol:1, from:50, to:55, title:"被点破的是关系，不是身份",
         text:[
           "她成年现身秘牢，冲严长青唤一声“师父”；严长青点破她就是季寒衣。身份揭穿只是信息，真正被改掉的是关系：二哥作废，师妹与仇人同时成立。",
           "她坦言前身是她所杀，却放他一命。这一放最重：她本可以斩草除根，却把“杀”留给自己解释。此后那条线落了下去，却没有归零——人走了，不是不喜欢了。"
         ]},
        {vol:2, from:1, to:92, title:"纸上的二哥",
         text:[
           "吞下浑沌遗骸登船之后，她只在纸面上出现：一本手抄的《白蛇传》、一封封留书。第二卷九十二章那封信扬言代师断他俗缘，先断陶师父与郑师姐。",
           "真要断，不必通知。通知本身就是牵挂的形状——她把关系移到纸上，因为纸上不会拒绝，也不会追问。"
         ]},
        {vol:3, from:29, to:112, title:"回来了，但只肯做妹妹",
         text:[
           "她一身初遇时的葱白鹅黄，坐在他床上等他；坦言已证天人，随手拿“吃过浑沌遗骸”当把柄。身份更高，姿态更低。",
           "他改口唤她“轻烟”，她认郑、苏都可当嫂嫂，独不许风亦宁；最后送一缕浑沌真气，笑称“这才是真正兄妹”。",
           "“真正兄妹”是她的分寸。她把关系钉在一个不会变的位置上：不是不爱，是知道爱会坏。"
         ]}
      ],
      aftercare:[
        "第 51 章严长青点破：她就是绝圣道季寒衣；她自陈丁二郎的前身为她所杀，这一点到第三卷没有翻案。",
        "第 92 章她留书扬言代师断他俗缘，先断陶问书与郑朱曦。",
        "第 111 章她只认郑、苏可为嫂嫂，独不许风亦宁；第 112 章送出一缕浑沌真气，两人此后以“真正兄妹”相称。",
        "第三卷末，她仍是天人，仍以二哥相称，没有留下别的名分。"
      ]
    },
    qing:{epithet:"白裙少女 · 天狐", hook:"她掷银听书，从不遮脸，也不肯先说自己是谁。", verdict:null, status:"这篇还在写"},
    zheng:{epithet:"师姐 · 陶问书之女", hook:"她一句“我信你”，比任何一次出剑都重。", verdict:null, status:"这篇还在写"},
    luo:{epithet:"酒垆掌柜 · 大宗师", hook:"她在红尘里炼心，认人只认一个“信”字。", verdict:null, status:"这篇还在写"}
  };

  const CAST = [
    {name:"邱辰", vol:1, text:"蛾神宗弟子，九狱榜“死意狱”，化名丁胜意假扮丁松言之父；卷一“蛾父”，与季寒衣合演丁家，操纵陈羽亮、李彘，第48–50章败露。"},
    {name:"李彘", vol:1, text:"新虞巨匪，化名丁大牛假扮丁松言之兄；第50章败露，第52章被枭首。"},
    {name:"严长青", vol:1, text:"绝圣道上代宗主，江湖化名严永，擅术数，在地牢传丁松言秘法；第56章被丁松言所杀，残魂第58章遭阴雷灭口。"},
    {name:"甄千帆", vol:1, text:"甄家老太爷，法境宗师，囚严长青；第一卷末自尽。"},
    {name:"任右阳", vol:1, text:"真灵宗真传，屡次相护，最后替他挡下马寒江，一拳而死，“死而为神”。"},
    {name:"陶问书", vol:1, text:"宵明宗宗主，一品宗师，郑朱曦之母；第 56 章收他为徒，第二卷湖心岛战死。"},
    {name:"陈羽亮", vol:1, text:"小船帮定江府幡主，被蛾人控制的棋子，经手《秘传山海经》交易；前身之死是姜成夺舍。"},
    {name:"马寒江", vol:1, text:"小船帮帮主，第49章随覆舟派夜袭甄府；第52章一拳打死任右阳。"},
    {name:"戴蜃", vol:1, text:"覆舟派邪道，九狱榜恶神，第59章被陶问书“北斗杀剑”所诛。"},
    {name:"苏流丹", vol:1, text:"天女派，三十年前公认的天下第一美人，苏青璃姑母；相传在求灵台境，神龙见首不见尾。"},
    {name:"苏云章", vol:1, text:"天女派“清尘公子”，苏青璃兄长；任右阳说他家学渊源。"},
    {name:"白照临", vol:2, text:"“风影刀”，一品通神，为父白焕报仇上湖心岛生死擂，以《天地有灾》杀陶问书，三日后被丁松言所杀。"},
    {name:"韦无疾", vol:2, text:"人称韦先生，两面族，蛇脸三眼，修酸与《心魔经》（酸与六目三足），在甘国暗中转化同族，是“魔种”线的爪牙。"},
    {name:"郑子明", vol:2, text:"郑朱曦之父，门下省侍中、一品通神，修郑家《至诚书》，能前知灾劫。"},
    {name:"谢风潮", vol:2, text:"炎京谢氏子弟，暗器“碎星”一击毙曹越；第二卷与二人同船渡江。"},
    {name:"刑常", vol:2, text:"无首民骁骑尉，九尺无头、以肚脐发声，一诺千金；后入京练兵。"},
    {name:"羿秦苍", vol:2, text:"临江县县尉，羿姓一族，掌“射日九箭”，多次给丁松言递消息。"},
    {name:"苏重霄", vol:2, text:"苏青璃二叔，天女派，掌太虚幻境；第二卷带侄女离城。"},
    {name:"姜成", vol:2, text:"帝女宗叛徒，修《玄关藏性历劫不昧大法》，夺舍丁二郎的元凶；化名姜老头藏身葛家庄山坳，记名弟子葛七被其残相附身。"},
    {name:"覃观蝉", vol:2, text:"积恶道道主，号“魔君”，三百岁上下，以魔种造两面族；第二卷的真正目标浮出水面。"},
    {name:"潘云舟", vol:2, text:"东原潘家后人，携《众星大典》投宵明宗，后装脏“青龙”。"},
    {name:"罗十二娘", vol:3, text:"炎京酒垆的掌柜，大宗师，修名实之道；以“名”改“实”帮苏青璃化人身去见丁松言。"},
    {name:"蒋兰亭", vol:3, text:"阴阳教的“明溪公子”，武林玉树榜有名，面若好女；丁松言初见差点以为拿错了绝色谱。"},
    {name:"范春林", vol:3, text:"影杀派弟子，康王府侍卫，擅藏伏刺杀；常与吴默去横波河，后来也拉上丁松言。"},
    {name:"李白马", vol:3, text:"役火派传人，三品入化，在康王府任职；一口一个“丁贤弟”，炎京的消息多半靠他递。"},
    {name:"康王", vol:3, text:"选妃的主事亲王，府里被各方盯上；丁松言以侍卫身份混在他府上暗查魔种。"},
    {name:"王舟", vol:3, text:"宵明宗宗师，带丁松言入炎京监察选妃，明面观礼，暗里用“烛眼星瞳”查魔种。"},
    {name:"小章居士", vol:3, text:"本名章羌，编江湖绝色谱与武林玉树榜，身负据比尸传承；替他打探消息，也是生意伙伴。"},
    {name:"石无颜", vol:3, text:"便宜酒垆的厨子，炎京百晓生，小章居士的师兄；打探消息按次收费。"},
    {name:"章映波", vol:3, text:"五圣宗嫡传，人称“赤凰枪”，王妃的师妹；酒垆再会后托他追查贺晋一伙。"},
    {name:"丁松言", vol:1, text:"主角。现代创业者穿越，记忆全无；三卷末尾在康王府等一个人来。"}
  ];


  /* 人物关系：nodes 是点，links 是关系。每页的「她的关系」小图只取与她直接相连的线；
     不防剧透，所以 vol 只作记录，不再用于过滤。
     a/b 用 nodes 的 id，kind 决定线的样式：kin 亲缘 / mentor 师徒 / peer 同门 /
     bond 恩义 / foe 敌对 / scheme 幕后。note 是详情面板里的一句话依据。 */
  const NET = {
    nodes: [
      {id:"hero", name:"丁松言", group:"hero", tag:"主角"},
      {id:"qy", name:"丁轻烟", group:"woman", tag:"季寒衣"},
      {id:"qing", name:"苏青璃", group:"woman", tag:"白裙少女"},
      {id:"zheng", name:"郑朱曦", group:"woman", tag:"师姐"},
      {id:"luo", name:"罗十二娘", group:"woman", tag:"酒垆掌柜"},
      {id:"qiu", name:"邱辰", group:"shadow", tag:"丁胜意"},
      {id:"li", name:"李彘", group:"disguise", tag:"丁大牛"},
      {id:"yan", name:"严长青", group:"foe", tag:"绝圣道上代宗主"},
      {id:"zhen", name:"甄千帆", group:"foe", tag:"甄家老太爷"},
      {id:"ren", name:"任右阳", group:"ally", tag:"真灵宗"},
      {id:"tao", name:"陶问书", group:"sect", tag:"宵明宗宗主"},
      {id:"zhengzi", name:"郑子明", group:"kin", tag:"门下省侍中"},
      {id:"su", name:"苏重霄", group:"ally", tag:"天女派"},
      {id:"bai", name:"白照临", group:"foe", tag:"风影刀"},
      {id:"wei", name:"韦无疾", group:"shadow", tag:"韦先生·两面族"},
      {id:"qin", name:"覃观蝉", group:"shadow", tag:"积恶道道主"},
      {id:"jiang", name:"姜成", group:"foe", tag:"帝女宗叛徒"},
      {id:"chen", name:"陈羽亮", group:"foe", tag:"小船帮幡主"},
      {id:"ma", name:"马寒江", group:"foe", tag:"小船帮帮主"},
      {id:"dai", name:"戴蜃", group:"foe", tag:"覆舟派"},
      {id:"xie", name:"谢风潮", group:"ally", tag:"炎京谢氏"},
      {id:"yi", name:"羿秦苍", group:"ally", tag:"临江县县尉"},
      {id:"pan", name:"潘云舟", group:"sect", tag:"东原潘家"},
      {id:"kang", name:"康王", group:"ally", tag:"选妃主事"},
      {id:"wang", name:"王舟", group:"sect", tag:"宵明宗宗师"},
      {id:"zhang", name:"章映波", group:"ally", tag:"赤凰枪"},
      {id:"jiangting", name:"蒋兰亭", group:"ally", tag:"明溪公子"}
    ],
    links: [
      {a:"hero", b:"qy", kind:"peer", label:"假兄妹", vol:1, note:"破庙认亲，第51章点破是季寒衣；两人同出严长青门下，她始终以二哥相称。"},
      {a:"hero", b:"qiu", kind:"scheme", label:"假父子", vol:1, note:"邱辰化名丁胜意，蛾神宗“蛾父”，假扮其父，卷一骗局的实际操盘手；第48–50章败露。"},
      {a:"qiu", b:"qy", kind:"scheme", label:"同谋", vol:1, note:"同演丁家：她是“妹妹”，邱辰是“父亲”；与严长青的“旧友”合作。"},
      {a:"qiu", b:"chen", kind:"scheme", label:"操控", vol:1, note:"用蛾种控制陈羽亮、王一树演戏，引小船帮与甄府相争。"},
      {a:"hero", b:"li", kind:"scheme", label:"假兄弟", vol:1, note:"李彘化名丁大牛，新虞巨匪，假扮其兄；第50章败露，第52章被枭首。"},
      {a:"qiu", b:"li", kind:"scheme", label:"同伙", vol:1, note:"同演丁家：邱辰是“父亲”，李彘是“大哥”。"},
      {a:"li", b:"qy", kind:"scheme", label:"假兄妹", vol:1, note:"同演丁家：李彘是“大哥”，季寒衣是“妹妹”。"},
      {a:"tao", b:"zheng", kind:"kin", label:"母女", vol:1, note:"陶问书是郑朱曦之母，也是宵明宗宗主。"},
      {a:"tao", b:"zhengzi", kind:"kin", label:"夫妻", vol:2, note:"郑子明是陶问书的丈夫、郑朱曦的父亲。"},
      {a:"zhengzi", b:"zheng", kind:"kin", label:"父女", vol:2, note:"郑子明是郑朱曦之父；第79章丁松言随她回家拜见。"},
      {a:"qing", b:"su", kind:"kin", label:"叔侄", vol:2, note:"苏重霄是苏青璃二叔，第二卷带她离城。"},
      {a:"yan", b:"qy", kind:"mentor", label:"师徒", vol:1, note:"第50章季寒衣冲他唤一声“师父”。"},
      {a:"hero", b:"yan", kind:"mentor", label:"师徒", vol:1, note:"地牢里传他秘法；第56章被丁松言所杀，残魂第58章遭阴雷灭口。"},
      {a:"hero", b:"tao", kind:"mentor", label:"师徒", vol:1, note:"第56章收他为徒；第二卷湖心岛战死。"},
      {a:"hero", b:"zheng", kind:"peer", label:"师姐弟", vol:2, note:"卷一第56章拜师定名分，卷二第4章首次以师姐相称。"},
      {a:"hero", b:"pan", kind:"peer", label:"同门", vol:2, note:"同投宵明宗，后装脏“青龙”。"},
      {a:"hero", b:"ren", kind:"bond", label:"相护", vol:1, note:"屡次相护，最后替他挡下马寒江，一拳而死，“死而为神”。"},
      {a:"hero", b:"qing", kind:"bond", label:"知己", vol:1, note:"白裙听书客，出手阔绰；第二卷随二叔离城，靠书信往来。"},
      {a:"hero", b:"luo", kind:"bond", label:"知己", vol:3, note:"炎京便宜酒垆的掌柜，大宗师；替他改换名实，惊退季寒衣。"},
      {a:"qy", b:"qing", kind:"scheme", label:"暗算", vol:1, note:"第51章点破：小青在丁松言房中被暗藏天心印记，记忆被影响。"},
      {a:"qy", b:"zheng", kind:"foe", label:"袭击", vol:3, note:"第109章季寒衣袭击商队，反助郑朱曦破境。"},
      {a:"qy", b:"luo", kind:"foe", label:"旧怨", vol:3, note:"季寒衣昔年败于风亦宁，留下心灵破绽；第70章她被罗十二娘一枪惊退。"},
      {a:"qing", b:"luo", kind:"bond", label:"相助", vol:3, note:"第128章罗十二娘以名实助苏青璃暂化人身，去康王府见丁松言。"},
      {a:"zheng", b:"luo", kind:"bond", label:"相助", vol:3, note:"第109章罗十二娘送郑朱曦到巨阙县，避开季寒衣的调虎离山。"},
      {a:"hero", b:"xie", kind:"bond", label:"友人", vol:2, note:"炎京谢氏子弟，第二卷同船渡江，后常来往。"},
      {a:"hero", b:"yi", kind:"bond", label:"盟友", vol:2, note:"临江县县尉，羿姓一族，多次给丁松言递消息。"},
      {a:"chen", b:"ma", kind:"peer", label:"同帮", vol:1, note:"小船帮的幡主与帮主。"},
      {a:"hero", b:"chen", kind:"foe", label:"棋子", vol:1, note:"小船帮定江府幡主，被蛾人控制；前身之死是姜成夺舍。"},
      {a:"tao", b:"dai", kind:"foe", label:"诛杀", vol:1, note:"第59章戴蜃被陶问书“北斗杀剑”贯穿喉咙。"},
      {a:"ma", b:"ren", kind:"foe", label:"仇杀", vol:2, note:"第52章一拳打死任右阳。"},
      {a:"yan", b:"zhen", kind:"foe", label:"囚禁", vol:1, note:"甄千帆把严长青囚在府中地牢。"},
      {a:"ma", b:"zhen", kind:"foe", label:"敌对", vol:1, note:"第49章随覆舟派夜袭甄府。"},
      {a:"bai", b:"tao", kind:"foe", label:"仇杀", vol:2, note:"为父白焕报仇上湖心岛；白焕旧年死于陶问书生死擂。"},
      {a:"hero", b:"bai", kind:"foe", label:"仇杀", vol:2, note:"三日后被丁松言提首级归来。"},
      {a:"hero", b:"jiang", kind:"foe", label:"夺舍", vol:2, note:"夺舍丁二郎的元凶——丁二郎正是他穿来的这具身体。"},
      {a:"hero", b:"wei", kind:"scheme", label:"幕后", vol:2, note:"两面族，蛇脸三眼，在甘国暗中转化同族。"},
      {a:"wei", b:"qin", kind:"scheme", label:"魔种", vol:2, note:"覃观蝉以魔种造两面族，韦无疾（韦先生）是这条线的爪牙。"},
      {a:"hero", b:"qin", kind:"scheme", label:"幕后", vol:2, note:"积恶道道主“魔君”，第二卷的真正目标。"},
      {a:"hero", b:"kang", kind:"bond", label:"侍卫", vol:3, note:"丁松言以侍卫身份混在康王府，暗查魔种；选妃主事。"},
      {a:"hero", b:"wang", kind:"mentor", label:"师门", vol:3, note:"宵明宗宗师，带丁松言入炎京监察选妃，暗用“烛眼星瞳”查魔种。"},
      {a:"hero", b:"zhang", kind:"bond", label:"盟友", vol:3, note:"五圣宗“赤凰枪”，酒垆再会后托他追查贺晋一伙。"},
      {a:"hero", b:"jiangting", kind:"bond", label:"亦敌亦友", vol:3, note:"阴阳教“明溪公子”，送“玉华养身丹”，也试探他。"},
      {a:"kang", b:"wang", kind:"bond", label:"监察", vol:3, note:"王舟带丁松言入京监察选妃，康王是选妃主事；第179章王府相见，第197章康王私下找他。"},
      {a:"kang", b:"zhang", kind:"bond", label:"王妃师妹", vol:3, note:"章映波是康王妃的师妹，来王府探望王妃，住在内院。"}
    ]
  };

  return {VOLS, EVENTS, HIM, LINES, WHOS, CHAR, ALIAS, CAST, NET};
})();
