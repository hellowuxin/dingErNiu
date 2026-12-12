window.STORY_DATA = (function(){
  const VOLS = [
    {id:1, name:"第一卷", title:"当时年少春衫薄", chapters:60, merged:[],
     note:"破庙醒来，认下一个妹妹，也认下一个家；甄府一夜之后，五条线各自断裂。"},
    {id:2, name:"第二卷", title:"相逢意气为君饮", chapters:118, merged:[[108,109]],
     note:"拜入宵明宗，从定江府一路查到岳江府；旧案翻开，身边的人却一个个走远。"}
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
    {who:"qy", vol:1, ch:7, kind:"break", aff:45, title:"被比较", text:"市集闲谈里被拿去与白裙少女比：只差“一点点”。"},
    {who:"qy", vol:1, ch:10, kind:"break", aff:40, title:"再比较", text:"哥哥把她的容色与白裙少女并提。"},
    {who:"qy", vol:1, ch:30, kind:"close", aff:50, title:"赠钗", text:"赠银钗、为他说书，兄妹情回暖。"},
    {who:"qy", vol:1, ch:45, kind:"reveal", aff:55, title:"索誓", text:"噩梦后逼他发誓：去哪都带着她。"},
    {who:"qy", vol:1, ch:50, kind:"reveal", aff:40, title:"现身", text:"成年现身秘牢，冲严长青唤一声“师父”。"},
    {who:"qy", vol:1, ch:51, kind:"break", aff:15, title:"揭穿", text:"严长青点破：她就是季寒衣。"},
    {who:"qy", vol:1, ch:55, kind:"break", aff:10, title:"放生", text:"坦言前身是她所杀，却放他一命。"},
    {who:"qy", vol:1, ch:60, kind:"loss", aff:10, title:"吞骸", text:"登船吞食浑沌遗骸，曲终人散。"},
    {who:"mu", vol:1, ch:1, kind:"meet", aff:30, title:"无名", text:"只在妹妹口中一句“爹娘都在世”。"},
    {who:"mu", vol:1, ch:3, kind:"close", aff:45, title:"现身", text:"先查耳后黑痣，再摸头问“痛吗”。"},
    {who:"mu", vol:1, ch:4, kind:"reveal", aff:45, title:"旧事", text:"岳江府美名→被采花大盗掳走数年→生下丁大牛。"},
    {who:"mu", vol:1, ch:5, kind:"close", aff:50, title:"塞钱", text:"清早递来二钱碎银，只说“有爱吃的吃些”。"},
    {who:"mu", vol:1, ch:32, kind:"close", aff:55, title:"纳鞋", text:"每旬行善为子女祈福，亲手为他纳鞋。"},
    {who:"mu", vol:1, ch:42, kind:"reveal", aff:55, title:"破妄", text:"破妄之下，丁胜意现出蛾父之相，夫妻密谈身世。"},
    {who:"mu", vol:1, ch:49, kind:"break", aff:40, title:"放火", text:"江波堂混战中放火放烟花，指点秦暖笙撤离。"},
    {who:"mu", vol:1, ch:50, kind:"reveal", aff:45, title:"揭晓", text:"她不是刘玉藻，是齐潇湘。"},
    {who:"mu", vol:1, ch:59, kind:"loss", aff:45, title:"人去", text:"归家时，已是人去屋空。"},
    {who:"nuan", vol:1, ch:1, kind:"meet", aff:30, title:"传闻", text:"“投奔姨母家的秦姐姐，已经有大半年。”"},
    {who:"nuan", vol:1, ch:3, kind:"meet", aff:35, title:"有名", text:"从“秦姐姐”变成“暖笙表姐”。"},
    {who:"nuan", vol:1, ch:4, kind:"close", aff:50, title:"登场", text:"一句“言哥儿”，请神医、唤供奉、塞银锞子。"},
    {who:"nuan", vol:1, ch:5, kind:"close", aff:50, title:"银子", text:"她给的银锞子成了他出门的“本金”。"},
    {who:"nuan", vol:1, ch:11, kind:"reveal", aff:45, title:"夫家", text:"甄全望之妻、甄府妾室，两年多无子。"},
    {who:"nuan", vol:1, ch:49, kind:"loss", aff:45, title:"撤离", text:"甄府乱起，扮作丫鬟撤离。"},
    {who:"nuan", vol:1, ch:59, kind:"loss", aff:45, title:"败落", text:"甄府倾覆，下落未明说。"},
    {who:"qing", vol:1, ch:7, kind:"meet", aff:20, title:"掷银", text:"白裙、不遮脸，掷银听书出手阔绰。"},
    {who:"qing", vol:1, ch:8, kind:"close", aff:25, title:"留话", text:"住天阳会馆，可找“小青”。"},
    {who:"qing", vol:1, ch:15, kind:"reveal", aff:35, title:"蛇尾", text:"夜里现出蛇尾，自承“小青”。"},
    {who:"qing", vol:1, ch:16, kind:"close", aff:40, title:"结交", text:"坦承白蛇身份，丁松言决意结交。"},
    {who:"qing", vol:1, ch:29, kind:"help", aff:45, title:"易容", text:"易容替他盯梢，点破甄千帆亲自到场。"},
    {who:"qing", vol:1, ch:39, kind:"help", aff:50, title:"点破", text:"一句“蛾神宗”，把线头接上。"},
    {who:"qing", vol:1, ch:43, kind:"reveal", aff:50, title:"遇袭", text:"遇袭，二叔出手相救。"},
    {who:"qing", vol:1, ch:46, kind:"reveal", aff:50, title:"露名", text:"任右阳点破：小青即苏青璃。"},
    {who:"qing", vol:1, ch:49, kind:"help", aff:55, title:"救人", text:"提着重伤的任右阳跃上房顶脱险。"},
    {who:"qing", vol:1, ch:58, kind:"loss", aff:55, title:"送归", text:"送他归家，然后各自上路。"},
    {who:"zheng", vol:1, ch:11, kind:"meet", aff:15, title:"查案", text:"郑女侠查问陈羽亮之死。"},
    {who:"zheng", vol:1, ch:43, kind:"close", aff:25, title:"夜访", text:"夜访城余巷，问《秘传山海经》。"},
    {who:"zheng", vol:1, ch:44, kind:"help", aff:35, title:"借剑", text:"借剑意护他三日。"},
    {who:"zheng", vol:1, ch:47, kind:"reveal", aff:35, title:"母女", text:"母亲陶问书借甄府之局，教她江湖取舍。"},

    {who:"qing", vol:2, ch:1, kind:"loss", aff:55, title:"留书", text:"托许长安转交辞行信，二叔催着启程，未能当面告别。"},
    {who:"qing", vol:2, ch:2, kind:"close", aff:60, title:"对饮", text:"她爬上楼船顶，隔江举酒应和“他日再聚首”。"},
    {who:"qy", vol:2, ch:4, kind:"reveal", aff:10, title:"誊书", text:"箱中手抄《白蛇传》出自季寒衣，末页还附了琴谱。"},
    {who:"zheng", vol:2, ch:4, kind:"meet", aff:40, title:"认师弟", text:"随母来城余巷接人，笑说没想过他会成嫡亲师弟。"},
    {who:"zheng", vol:2, ch:16, kind:"close", aff:45, title:"系穗", text:"挑朱砂剑穗系上寒影剑，称是师姐的入门之礼。"},
    {who:"qing", vol:2, ch:16, kind:"letter", aff:60, title:"桂花信", text:"信中附晒干桂花，报上蒋微尘之名与天阳会馆地址。"},
    {who:"zheng", vol:2, ch:21, kind:"reveal", aff:45, title:"天心", text:"醉后凑近盯着他眼睛：“除非你有天心！”"},
    {who:"zheng", vol:2, ch:29, kind:"help", aff:60, title:"顶罪", text:"当着县衙众人一句“嗯，我杀的”，把命案揽下。"},
    {who:"qing", vol:2, ch:37, kind:"letter", aff:65, title:"长信", text:"天阳会馆转来长信，敬月三杯，许他点心。"},
    {who:"zheng", vol:2, ch:47, kind:"close", aff:60, title:"星位", text:"雨中伏在他背上，一声“紫微”便出剑，十步一尸。"},
    {who:"zheng", vol:2, ch:52, kind:"close", aff:70, title:"我信你", text:"诈出他能演绎功法，听罢仍笑道“我信你”。"},
    {who:"zheng", vol:2, ch:56, kind:"help", aff:70, title:"烛照", text:"九凤残魂勾魂，她及时拔剑，一点烛火照醒他。"},
    {who:"zheng", vol:2, ch:59, kind:"close", aff:70, title:"问心", text:"向母亲直言师弟“正人君子、不欺暗室”，换来同行准许。"},
    {who:"zheng", vol:2, ch:66, kind:"help", aff:70, title:"梦中拔剑", text:"陈晋东入梦造“魔君”杀局，她仍挺剑向前。"},
    {who:"qing", vol:2, ch:77, kind:"letter", aff:65, title:"梅信", text:"寄晒干朱梅与游历见闻，约于道各努力。"},
    {who:"zheng", vol:2, ch:78, kind:"close", aff:70, title:"邀年", text:"除夕披白氅到院前：“我娘让你去我家过年节。”"},
    {who:"zheng", vol:2, ch:79, kind:"close", aff:75, title:"见父", text:"领他回家见父亲郑子明，席间替他接话圆场。"},
    {who:"mu", vol:2, ch:81, kind:"reveal", aff:45, title:"刘家", text:"陶问书查出刘家满门皆绝圣道，母亲化名只是清白身份。"},
    {who:"nuan", vol:2, ch:81, kind:"reveal", aff:30, title:"美人计", text:"秦暖笙借刘家身份通过盘查，嫁入甄府做绝圣道内应。"},
    {who:"zheng", vol:2, ch:82, kind:"close", aff:75, title:"相戏", text:"赶来质问“怎不等我”，随即改口“适才相戏耳”。"},
    {who:"qy", vol:2, ch:91, kind:"letter", aff:15, title:"留书", text:"泥屋墙缝里留下手抄夺舍功法与信，落款“小妹”。"},
    {who:"qy", vol:2, ch:92, kind:"break", aff:0, title:"断缘", text:"信中扬言代师断他俗缘，先断陶师父与郑师姐。"},
    {who:"zheng", vol:2, ch:95, kind:"close", aff:75, title:"三问", text:"在常华一日三问师弟消息，“关心师弟天经地义”。"},
    {who:"zheng", vol:2, ch:96, kind:"close", aff:75, title:"候归", text:"她如约回山，他早候在界碑松树下：“师姐一诺千金”。"},
    {who:"zheng", vol:2, ch:97, kind:"close", aff:80, title:"交底", text:"他把妖女密信与秘籍推给她保管，说她的信任才是最好的礼物。"},
    {who:"zheng", vol:2, ch:98, kind:"help", aff:80, title:"守榻", text:"装脏“无极”不用麻沸散，她持沙漏守在床边说书分痛。"},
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
    {who:"zheng", vol:2, ch:118, kind:"close", aff:80, title:"长信", text:"除夕前收到她的长信，信里细数歌楼、除夕、雪夜三处热闹。"}
  ];

  const WHOS = {
    qy:["丁轻烟 → 季寒衣", "#c49a45"],
    mu:["刘玉藻 → 齐潇湘", "#4a5f6e"],
    nuan:["秦暖笙", "#b05063"],
    qing:["白裙少女 → 苏青璃", "#5f9187"],
    zheng:["郑朱曦", "#b4513a"]
  };

  const CHAR = {
    hero:{name:"丁松言", color:"#2b2721",
          bio:"现代创业者，穿越后记忆全空。靠说书在市集立身，拜入宵明宗，吞浑沌、补宝经，两卷末尾独守平湖山雪院。"},
    qy:{name:"丁轻烟", color:"#c49a45",
        bio:"破庙里认下“二哥”的少女，出门必戴帷帽。第 51 章被点破是绝圣道季寒衣；第二卷只在书信与手抄秘籍里出现。"},
    mu:{name:"刘玉藻", color:"#4a5f6e",
        bio:"掌家的母亲，娴静清冷，帷帽不离身。第 50 章揭出真名齐潇湘；第二卷由陶问书查出刘家满门皆绝圣道。"},
    nuan:{name:"秦暖笙", color:"#b05063",
          bio:"甄府二爷的妾室，丁松言的表姐，也是他在甄府唯一的靠山。第二卷揭出她是绝圣道美人计的一环，此后下落不明。"},
    qing:{name:"白裙少女", color:"#5f9187",
          bio:"白裙不遮面的听书客，出手阔绰。第 15 章现蛇尾，第 46 章露名苏青璃；第二卷随二叔离城，靠书信往来。"},
    zheng:{name:"郑朱曦", color:"#b4513a",
           bio:"宵明宗巡防领头，人称郑女侠，宗主陶问书之女。第二卷与丁松言同行办案，母亲死后回常华守孝。"}
  };


  /* 称呼区间：长卷按「卷 + 章」取用，读者在哪一章认识她，就用哪一章的叫法。
     揭底的那一章就换名（如青璃 1·46 露名），所以区间起点与事件同章。 */
  const ALIAS = {
    qy:[[1,1,50,"丁轻烟"],[1,51,60,"季寒衣"],[2,1,118,"季寒衣"]],
    mu:[[1,1,49,"刘玉藻"],[1,50,60,"齐潇湘"],[2,1,118,"齐潇湘"]],
    nuan:[[1,1,60,"秦暖笙"],[2,1,118,"秦暖笙"]],
    qing:[[1,1,14,"白裙少女"],[1,15,45,"小青"],[1,46,60,"苏青璃"],[2,1,118,"苏青璃"]],
    zheng:[[1,1,60,"郑朱曦"],[2,1,118,"郑朱曦"]]
  };

  const CAST = [
    {name:"严长青", vol:1, text:"甄府地牢里的“贵客”，擅术数，传丁松言秘法，第一卷末被阴雷反杀。"},
    {name:"甄千帆", vol:1, text:"甄家老太爷，法境宗师，囚严长青；第一卷末自尽。"},
    {name:"任右阳", vol:1, text:"真灵宗真传，屡次相护，为救他而死，“死而为神”。"},
    {name:"陶问书", vol:1, text:"宵明宗宗主，一品宗师，郑朱曦之母；第 56 章收他为徒，第二卷湖心岛战死。"},
    {name:"陈羽亮", vol:1, text:"小船帮幡主，前身之死与《秘传山海经》旧案的幕后。"},
    {name:"马寒江", vol:1, text:"小船帮帮主，第 49 章随覆舟派夜袭甄府。"},
    {name:"戴蜃", vol:1, text:"覆舟派邪道，九狱榜恶神，第 59 章被诛。"},
    {name:"白照临", vol:2, text:"“风影刀”，一品通神，为父白焕报仇上湖心岛生死擂，以《天地有灾》杀陶问书，三日后被丁松言所杀。"},
    {name:"韦先生", vol:2, text:"两面族，蛇身三眼，修酸与《心魔经》，在甘国暗中转化同族，是“魔种”线的幕后。"},
    {name:"郑子明", vol:2, text:"郑朱曦之父，门下省侍中、一品通神，修郑家《至诚书》，能前知灾劫。"},
    {name:"谢风潮", vol:2, text:"炎京谢氏子弟，暗器“碎星”一击毙曹越；第二卷与二人同船渡江。"},
    {name:"刑常", vol:2, text:"无首民骁骑尉，九尺无头、以肚脐发声，一诺千金；后入京练兵。"},
    {name:"羿秦苍", vol:2, text:"临江县县尉，羿姓一族，掌“射日九箭”，多次给丁松言递消息。"},
    {name:"苏重霄", vol:2, text:"苏青璃二叔，天女派，掌太虚幻境；第二卷带侄女离城。"},
    {name:"姜成", vol:2, text:"帝女宗叛徒，修《玄关藏性历劫不昧大法》，夺舍丁二郎的元凶，化名葛七藏身葛家庄。"},
    {name:"覃观蝉", vol:2, text:"积恶道道主，号“魔君”，三百岁上下，以魔种造两面族；第二卷的真正目标浮出水面。"},
    {name:"潘云舟", vol:2, text:"东原潘家后人，携《众星大典》投宵明宗，后装脏“青龙”。"},
    {name:"丁松言", vol:1, text:"主角。现代创业者穿越，记忆全无；两卷末尾独守平湖山雪院。"}
  ];


  /* 人物关系网：nodes 是点，links 是关系。
     vol 表示这条关系在读者这里“成立/揭晓”的卷；scope 过滤时按它显示。
     a/b 用 nodes 的 id，kind 决定线的样式：kin 亲缘 / mentor 师徒 / peer 同门 /
     bond 恩义 / foe 敌对 / scheme 幕后。note 是详情面板里的一句话依据。 */
  const NET = {
    nodes: [
      {id:"hero", name:"丁松言", group:"hero", tag:"主角"},
      {id:"qy", name:"丁轻烟", group:"woman", tag:"季寒衣"},
      {id:"mu", name:"刘玉藻", group:"woman", tag:"齐潇湘"},
      {id:"nuan", name:"秦暖笙", group:"woman", tag:"表姐"},
      {id:"qing", name:"苏青璃", group:"woman", tag:"白裙少女"},
      {id:"zheng", name:"郑朱曦", group:"woman", tag:"师姐"},
      {id:"yan", name:"严长青", group:"foe", tag:"术数"},
      {id:"zhen", name:"甄千帆", group:"foe", tag:"甄家老太爷"},
      {id:"quan", name:"甄全望", group:"kin", tag:"甄家嫡子", desc:"甄家嫡子，秦暖笙的丈夫，一向畏惧父亲甄千帆。"},
      {id:"ren", name:"任右阳", group:"ally", tag:"真灵宗"},
      {id:"tao", name:"陶问书", group:"sect", tag:"宵明宗宗主"},
      {id:"zhengzi", name:"郑子明", group:"sect", tag:"门下省侍中"},
      {id:"su", name:"苏重霄", group:"ally", tag:"天女派"},
      {id:"bai", name:"白照临", group:"foe", tag:"风影刀"},
      {id:"wei", name:"韦先生", group:"shadow", tag:"两面族"},
      {id:"qin", name:"覃观蝉", group:"shadow", tag:"积恶道道主"},
      {id:"jiang", name:"姜成", group:"foe", tag:"帝女宗叛徒"},
      {id:"chen", name:"陈羽亮", group:"foe", tag:"小船帮幡主"},
      {id:"ma", name:"马寒江", group:"foe", tag:"小船帮帮主"},
      {id:"dai", name:"戴蜃", group:"foe", tag:"覆舟派"},
      {id:"xie", name:"谢风潮", group:"ally", tag:"炎京谢氏"},
      {id:"yi", name:"羿秦苍", group:"ally", tag:"临江县县尉"},
      {id:"pan", name:"潘云舟", group:"sect", tag:"东原潘家"}
    ],
    links: [
      {a:"hero", b:"mu", kind:"kin", label:"母子", vol:1, note:"破庙相认；第 50 章揭出真名齐潇湘。"},
      {a:"mu", b:"qy", kind:"kin", label:"母女", vol:1, note:"丁家母女，一同在破庙里等他醒来。"},
      {a:"hero", b:"qy", kind:"kin", label:"兄妹", vol:1, note:"破庙认亲；第 51 章点破是季寒衣，此后断缘。"},
      {a:"hero", b:"nuan", kind:"kin", label:"表姐弟", vol:1, note:"“暖笙表姐”，甄府里唯一肯掏钱出力的人。"},
      {a:"nuan", b:"quan", kind:"kin", label:"夫妻", vol:1, note:"嫁给甄家嫡子甄全望，为甄府妾室，两年多无子。"},
      {a:"quan", b:"zhen", kind:"kin", label:"父子", vol:1, note:"甄全望是甄千帆的儿子，一向畏惧父亲。"},
      {a:"tao", b:"zheng", kind:"kin", label:"母女", vol:1, note:"陶问书是郑朱曦之母，也是宵明宗宗主。"},
      {a:"tao", b:"zhengzi", kind:"kin", label:"夫妻", vol:2, note:"郑子明是陶问书的丈夫、郑朱曦的父亲。"},
      {a:"zhengzi", b:"zheng", kind:"kin", label:"父女", vol:2, note:"第 79 章领他回家见父亲，席间替他圆场。"},
      {a:"qing", b:"su", kind:"kin", label:"叔侄", vol:2, note:"苏重霄是苏青璃二叔，第二卷带她离城。"},
      {a:"yan", b:"qy", kind:"mentor", label:"师徒", vol:1, note:"第 50 章季寒衣冲他唤一声“师父”。"},
      {a:"hero", b:"yan", kind:"mentor", label:"传法", vol:1, note:"地牢里传他秘法，第一卷末被阴雷反杀。"},
      {a:"hero", b:"tao", kind:"mentor", label:"师徒", vol:1, note:"第 56 章收他为徒；第二卷湖心岛战死。"},
      {a:"hero", b:"zheng", kind:"peer", label:"师姐弟", vol:2, note:"第 4 章认师弟；此后一路同行办案。"},
      {a:"hero", b:"pan", kind:"peer", label:"同门", vol:2, note:"同投宵明宗，后装脏“青龙”。"},
      {a:"hero", b:"ren", kind:"bond", label:"相护", vol:1, note:"屡次相护，最后为救他而死，“死而为神”。"},
      {a:"hero", b:"qing", kind:"bond", label:"知己", vol:1, note:"白裙听书客，出手阔绰；第二卷随二叔离城，靠书信往来。"},
      {a:"hero", b:"xie", kind:"bond", label:"同船", vol:2, note:"第二卷与二人同船渡江。"},
      {a:"hero", b:"yi", kind:"bond", label:"递消息", vol:2, note:"临江县县尉，多次给丁松言递消息。"},
      {a:"tao", b:"mu", kind:"bond", label:"查案", vol:2, note:"陶问书查出刘家满门皆绝圣道，母亲化名只是清白身份。"},
      {a:"chen", b:"ma", kind:"peer", label:"同帮", vol:1, note:"小船帮的幡主与帮主。"},
      {a:"hero", b:"chen", kind:"foe", label:"旧案", vol:1, note:"前身之死与《秘传山海经》旧案的幕后。"},
      {a:"hero", b:"dai", kind:"foe", label:"被诛", vol:1, note:"覆舟派邪道，第 59 章被诛。"},
      {a:"yan", b:"zhen", kind:"foe", label:"囚禁", vol:1, note:"甄千帆把严长青囚在府中地牢。"},
      {a:"ma", b:"zhen", kind:"foe", label:"夜袭", vol:1, note:"第 49 章随覆舟派夜袭甄府。"},
      {a:"bai", b:"tao", kind:"foe", label:"仇杀", vol:2, note:"为父报仇上湖心岛，以《天地有灾》杀陶问书。"},
      {a:"hero", b:"bai", kind:"foe", label:"仇杀", vol:2, note:"三日后被丁松言提首级归来。"},
      {a:"hero", b:"jiang", kind:"foe", label:"夺舍", vol:2, note:"夺舍丁二郎的元凶——丁二郎正是他穿来的这具身体。"},
      {a:"hero", b:"wei", kind:"scheme", label:"幕后", vol:2, note:"两面族，蛇身三眼，在甘国暗中转化同族。"},
      {a:"wei", b:"qin", kind:"scheme", label:"魔种", vol:2, note:"覃观蝉以魔种造两面族，韦先生是这条线的爪牙。"},
      {a:"hero", b:"qin", kind:"scheme", label:"幕后", vol:2, note:"积恶道道主“魔君”，第二卷的真正目标。"}
    ]
  };

  return {VOLS, EVENTS, WHOS, CHAR, ALIAS, CAST, NET};
})();
