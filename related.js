/*
 * Related words. Each line below is one idea, as comma-separated terms. English
 * terms match whole words in a card's meaning; Japanese terms match the card's
 * word. A search that hits any term on a line also brings up the rest of it.
 * Written by hand (by an AI): add lines or terms whenever something is missing.
 */
(function () {
  "use strict";
  const GROUPS = `
small,little,tiny,miniature,compact,slight,細かい,細か,小型,小鳥,小川,粒
big,large,huge,great,giant,vast,enormous,大きい,巨大,大型,雄大,偉大
many,much,numerous,abundant,plenty,a lot,多量,大量,豊富,たくさん,大勢,無数
few,scarce,little,a bit,slight,scanty,少ない,乏しい,わずか,少々,多少
long,length,lengthen,extend,延長,延びる,長引く,細長い
short,brief,shorten,shortened,短縮,縮む,縮まる,縮小
tall,high,height,altitude,高層
low,bottom,低下,下る
wide,broad,width,spacious,幅広い,面積
narrow,tight,cramped,窮屈
thick,dense,fat,plump,太る
thin,slim,slender,lose weight,薄める,痩せる
heavy,weight,重量,重たい
lightweight,light in weight,軽い,軽快,手軽
fast,quick,rapid,speed,swift,nimble,swiftly,急速,素早い,さっと,たちまち
slow,slowly,sluggish,leisurely,ゆっくり,のろい,のろのろ,徐行
early,soon,before long,premature,やがて,間も無く,早朝
late,delay,tardiness,overdue,遅刻,延期,渋滞
old,ancient,aged,elderly,antique,古代,年寄り,老人,高齢
young,youth,juvenile,childish,若者,青年,幼い,未成年
new,fresh,novel,recent,新鮮,最近,新た
hot,heat,warm,sultry,humid,温暖,蒸し暑い,ぽかぽか,熱帯
cold,cool,chilly,freeze,frozen,寒気,冷え込む,冷淡,凍る
good,excellent,splendid,wonderful,superb,優秀,見事,素敵,立派,素晴らしい
bad,poor,evil,terrible,awful,悪質,ひどい,最悪
beautiful,pretty,lovely,gorgeous,cute,elegant,美人,華やか,上品
ugly,unsightly,dirty,filthy,汚い,醜い,不潔,汚れ
clean,cleaning,pure,wash,sanitary,清潔,衛生,掃除,洗濯
happy,glad,joy,delight,pleasure,pleasant,cheerful,嬉しい,喜び,楽しい,愉快,幸せ,幸福
sad,sorrow,grief,lonely,miserable,悲しい,寂しい,惨め,嘆く
angry,anger,mad,rage,furious,irritated,怒る,怒り,かんかん,いらいら,かっと
fear,afraid,scared,scary,terrible,dread,frightening,怖い,恐ろしい,臆病,怖がる
worry,anxiety,concern,uneasy,uneasiness,trouble,心配,不安,悩む,悩み,心細い
surprise,surprised,amaze,astonish,shock,驚く,びっくりする,はっと,どきっと,意外
shy,ashamed,shame,embarrassed,disgrace,恥,恥ずかしい
love,affection,fond,adore,romance,恋,恋愛,愛情,大好き,恋する,恋人
hate,dislike,detest,loathe,hatred,嫌い,大嫌い,憎む,憎い,嫌がる
tired,fatigue,exhausted,weary,fatigued,疲れ,くたくた,くたびれる,だるい,疲労,過労
sleep,sleepy,nap,doze,asleep,slumber,居眠り,昼寝,寝坊,夢
busy,occupied,hectic,忙しい,多忙,慌ただしい
free time,spare time,leisure,rest,holiday,vacation,暇,休憩,休暇,休み,連休
quiet,silent,silence,calm,peaceful,tranquil,静か,穏やか,落ち着く,のどか,黙る
noisy,noise,loud,racket,clamor,騒音,騒がしい,騒々しい,やかましい,うるさい
easy,simple,effortless,plain,容易,単純,簡単,気楽
difficult,hard,complicated,complex,tough,trouble,苦労,困難,複雑,面倒
strong,strength,power,mighty,robust,force,powerful,勢力,権力,丈夫,頑丈
weak,weakness,frail,feeble,delicate,fragile,弱点,もろい,弱気
rich,wealth,wealthy,money,金持ち,財産,ぜいたく
poor,poverty,needy,貧乏,貧しい,借金
money,cash,coin,funds,札,currency,fee,price,cost,charge,金額,資金,費用,料金,代金
cheap,inexpensive,bargain,discount,sale,reduction,値下げ,値引き,割り引く,安売り
expensive,costly,high-priced,luxury,高価,高級
price,cost,value,charge,rate,fare,定価,値段,価格,物価,運賃,値打ち
buy,purchase,shopping,order,買収,注文,ショッピング
sell,sale,selling,market,retail,trade,merchant,発売,商売,売買,売り上げ
pay,payment,wage,salary,income,earn,bonus,給料,月給,年収,収入,時給,稼ぐ,支払う,ボーナス
work,job,labor,employment,occupation,profession,business,duty,勤める,働く,職業,仕事,勤務,残業
company,firm,corporation,office,enterprise,business,会社,企業,商社,事務所,職場
boss,manager,chief,superior,president,director,上司,部長,課長,社長,主任,重役
worker,employee,staff,clerk,社員,従業員,職員,店員,サラリーマン
meeting,conference,discussion,talks,consultation,打ち合わせ,会議,会談,協議,討論,相談
contract,agreement,promise,appointment,reservation,vow,約束,契約,合意,予約,誓う
rule,law,regulation,principle,statute,discipline,規則,法律,決まり,ルール,原則,憲法,条約,規定,法則,秩序,禁止,制度
forbid,prohibit,prohibition,ban,禁じる,禁止,立ち入り禁止
crime,criminal,offense,theft,thief,robbery,murder,illegal,犯罪,犯人,泥棒,強盗,不正,違反,罪
police,arrest,detective,investigation,警察,警官,交番,刑事,捜査,逮捕,お巡りさん
court,trial,judge,judgment,lawyer,lawsuit,裁判,裁判所,判決,弁護士,訴える
punish,punishment,penalty,罰,罰金,罰する,刑務所
government,politics,political,minister,parliament,election,政府,政治,国会,選挙,内閣,政党,行政
war,battle,fight,combat,army,military,soldier,weapon,arms,戦争,戦う,軍隊,兵器,武器,兵士
peace,harmony,reconciliation,calm,平和,調和,仲直り
quarrel,fight,argument,dispute,conflict,喧嘩,口げんか,争い,対立
argue,argument,debate,discuss,論じる,議論,討論,反論,言い返す
speak,say,talk,tell,speech,chat,conversation,state,話す,喋る,語る,述べる,雑談,おしゃべり,演説
ask,question,inquire,request,demand,beg,尋ねる,問う,頼む,依頼,要求,伺う
answer,reply,response,solution,返事,回答,解答,正解
think,consider,thought,idea,opinion,view,考え,思う,意見,見解,感想,アイデア,思想
know,understand,knowledge,comprehension,realize,理解,納得,承知,知識,分かる,気付く
remember,memory,recall,memorize,recollection,思い出,覚える,記憶,暗記,忘れる
learn,study,education,lesson,teach,school,class,training,学ぶ,勉強,学習,授業,稽古,訓練,講義
teacher,professor,instructor,coach,教師,先生,教授,教員,講師,コーチ
student,pupil,classmate,学生,生徒,同級生,留学生
test,exam,examination,試験,受験,テスト,入試,面接
read,book,reading,novel,literature,magazine,newspaper,読書,書物,図書,本,小説,雑誌,新聞
write,writing,letter,document,note,diary,書類,手紙,日記,作文,葉書,原稿用紙,下書き
news,report,information,broadcast,press,ニュース,報道,報告,放送,取材,記事,情報
phone,telephone,call,message,contact,mail,post,電話,伝言,連絡,郵便,電報,通知
computer,internet,software,data,network,program,コンピューター,パソコン,ソフト,データ,ネットワーク,入力
machine,device,equipment,tool,instrument,apparatus,機械,装置,設備,道具,器具,器械
car,automobile,vehicle,drive,driver,truck,taxi,自動車,乗り物,運転,運転手,駐車,駐車場
train,railway,subway,station,rail,鉄道,電車,地下鉄,列車,汽車,駅,私鉄,新幹線
airplane,plane,flight,airport,aircraft,aviation,飛行機,航空,空港,離陸,着陸
ship,boat,sail,port,harbor,船,港,ヨット,ボート
road,street,path,route,highway,way,道路,通り,道順,歩道,国道,高速道路
travel,trip,journey,tour,sightseeing,excursion,旅行,旅,観光,見物,遠足,出張,日帰り
go,come,visit,arrive,depart,leave,訪れる,訪問,出発,到着,出掛ける
return,go back,come back,帰る,戻る,帰国,帰宅,帰省,返却
walk,run,march,stroll,jogging,散歩,走る,歩く,駆ける,駆け足,行進
move,movement,transfer,shift,relocation,引っ越す,移転,移動,転勤,運ぶ
carry,transport,deliver,delivery,send,shipping,配達,輸送,運送,郵送,届ける
increase,rise,grow,gain,growth,expand,expansion,上昇,増大,急増,拡大,膨れる,値上がり
decrease,reduce,decline,fall,drop,shrink,減少,削減,値下がり,暴落,衰える
change,alter,alteration,transform,revise,reform,shift,変更,改革,改正,修正,改造,訂正
start,begin,beginning,opening,commence,launch,initial,開始,始まり,開会,開店,当初
end,finish,complete,completion,conclude,final,終了,完了,完成,締め切り,閉会
continue,continuation,persist,ongoing,継続,連続,続き,続々,長続き
stop,halt,cease,suspend,suspension,quit,中止,停止,停車,中断,休業,よす,廃止
make,create,produce,manufacture,build,construct,production,製造,製作,作製,建築,建設,生産,組み立てる
break,destroy,damage,ruin,collapse,crush,破壊,壊す,崩れる,崩す,砕く,傷める,潰れる
repair,fix,mend,cure,restore,修理,直す,復活,回復,手入れ
fixed,constant,stationary,fixing,固定,定価,定期,定員,一定,定める,定年,定休日,指定
choose,select,selection,pick,elect,decide,decision,選ぶ,選択,決定,決心,判断,決める
plan,scheme,project,schedule,program,design,計画,企画,予定,方針,構想,案,策,日程,スケジュール
success,succeed,win,victory,triumph,achievement,成功,勝つ,優勝,合格,達成,実績
fail,failure,lose,defeat,mistake,失敗,敗れる,負け,落第,不合格,敗戦
mistake,error,fault,wrong,blunder,misunderstanding,間違い,誤り,過ち,勘違い,誤解,ミス,うっかり
correct,right,accurate,proper,exact,正確,正しい,適切,正解
true,truth,real,fact,actual,genuine,reality,真実,事実,本当,本物,実際,現実
false,lie,fake,deceive,cheat,sham,嘘,偽物,騙す,ごまかす,カンニング
important,serious,major,vital,crucial,significant,重要,肝心,重大,大事,大切,主要
danger,dangerous,risk,hazard,crisis,emergency,危険,危ない,危機,非常,緊急
safe,safety,security,protect,protection,guard,defense,安全,無事,保護,防衛,守る,警戒
help,aid,assist,support,rescue,save,手伝う,援助,支援,応援,救助,助ける,救う
obstacle,hindrance,disturb,interfere,obstruct,邪魔,妨害,障害,迷惑
accident,disaster,calamity,damage,misfortune,事故,災害,災難,天災,水害,火災,地震,洪水,被害
weather,rain,snow,wind,storm,cloud,sunny,fine weather,天気,天候,気象,雨,雪,風,嵐,台風,晴れ,曇り
season,spring,summer,autumn,winter,季節,四季,春,夏,秋,冬,梅雨
nature,mountain,river,sea,forest,lake,field,自然,山,川,海,森,湖,野原,林,谷
animal,beast,creature,pet,bird,fish,insect,動物,獣,生き物,鳥,魚,虫,犬,猫,馬,牛
plant,tree,flower,grass,leaf,植物,草,木,花,葉,枝,根,種,芽
food,meal,dish,eat,cuisine,cooking,食べ物,食事,料理,食品,食料,ご飯,弁当,おかず
drink,beverage,liquor,alcohol,飲む,飲み物,酒,日本酒,飲料水,お茶,コーヒー
vegetable,greens,野菜,大根,白菜,ねぎ,にんじん,きゅうり,かぼちゃ,玉ねぎ
fruit,果物,フルーツ,りんご,みかん,ぶどう,すいか,桃,苺,柿
meat,beef,pork,chicken,肉,牛肉,豚肉,鶏,チキン,ハム
sweet,candy,cake,snack,confectionery,お菓子,飴,ケーキ,おやつ,デザート,クッキー
delicious,tasty,taste,flavor,美味しい,うまい,味,味わう,香り
taste,sweet,spicy,salty,sour,bitter,甘い,辛い,塩辛い,酸っぱい,苦い,渋い
kitchen,cook,cooking,pan,pot,knife,台所,炊事,鍋,包丁,フライパン,まな板,やかん
house,home,residence,dwelling,apartment,building,家,住宅,住まい,自宅,家屋,アパート,マンション,建物
room,hall,chamber,部屋,居間,寝室,和室,洋室,客間,台所,廊下
furniture,desk,chair,table,shelf,bed,家具,机,椅子,本棚,棚,たんす,ベッド,ソファー
clothes,clothing,wear,dress,garment,服,洋服,着物,衣服,衣類,和服,スーツ,シャツ,服装
family,parent,parents,child,children,sibling,relative,家族,両親,親子,兄弟,姉妹,親戚,親類
man,male,boy,gentleman,男,男性,少年,紳士,男子
woman,female,girl,lady,女,女性,少女,婦人,女子
wife,husband,spouse,marriage,wedding,married,夫,妻,夫婦,結婚,花嫁,花婿,離婚
friend,companion,comrade,colleague,mate,pal,友達,友人,親友,仲間,連れ,味方,知り合い,知人
person,people,human,individual,humanity,人,人間,人類,人々,者
body,head,face,hand,foot,arm,leg,体,頭,顔,手,足,腕,肩,腰,背中,胸
sick,illness,disease,fever,病気,風邪,熱,病人,下痢,がん,結核,体調
health,healthy,energetic,健康,元気,丈夫,健全,保健,栄養
hurt,pain,ache,injury,injured,wound,怪我,痛み,痛い,傷,負傷,骨折,やけど
doctor,hospital,nurse,medical,medicine,treatment,drug,医者,医師,病院,看護,薬,治療,手術,診察
die,death,dead,kill,funeral,grave,死ぬ,死亡,亡くなる,殺す,葬式,墓,寿命
live,life,living,alive,survive,生きる,生活,暮らし,人生,命,生命,生存
born,birth,childbirth,pregnancy,baby,生まれる,誕生,出産,妊娠,赤ちゃん,育児
art,music,painting,picture,song,dance,theater,movie,芸術,音楽,絵,歌,踊り,演劇,映画,演奏,美術
sport,exercise,game,match,athlete,運動,スポーツ,競技,試合,選手,体操,相撲,柔道
play,amusement,entertainment,fun,hobby,recreation,遊ぶ,娯楽,趣味,レクリエーション,遊園地
religion,god,buddha,shrine,temple,church,pray,神,仏,神社,寺,教会,祈る,信仰,宗教
festival,celebration,ceremony,holiday,event,祭り,祝い,儀式,行事,催し,正月,祝日
gift,souvenir,贈り物,土産,お土産,おまけ,お歳暮,お中元,プレゼント
thank,thanks,gratitude,appreciation,感謝,お礼,恩,有り難い
apologize,apology,sorry,excuse,謝る,詫びる,お詫び,言い訳,申し訳ない,ご免
praise,compliment,admire,respect,honor,褒める,尊敬,敬う,感心,お世辞
criticize,criticism,blame,scold,rebuke,批判,非難,批評,叱る,苦情,文句,悪口
time,period,era,age,term,duration,moment,時間,時代,時期,期間,瞬間,時刻,年代
now,present,current,recent,today,今,現在,現代,最近,この頃,近頃
past,former,previous,ago,once,history,過去,以前,かつて,昔,歴史,従来,前回
future,prospect,later,hereafter,next,未来,将来,今後,以降,進路,見込み
always,constantly,continually,every time,いつも,常に,始終,絶えず,いつでも,年中
sometimes,occasionally,often,frequently,rarely,seldom,時々,たまに,度々,しばしば,しょっちゅう,めったに,よく
suddenly,abruptly,unexpectedly,all of a sudden,急に,突然,いきなり,ふと,にわかに,ぱっと,どっと
very,extremely,greatly,exceedingly,terribly,とても,非常に,大変,極めて,随分,大層,大いに,物凄い,なかなか
all,whole,entire,every,total,全部,全て,全体,皆,すっかり,残らず,全員,全般
part,portion,piece,section,segment,部分,一部,分,区分
place,location,spot,site,area,region,zone,場所,地点,位置,現地,地域,区域,地帯,周辺
near,nearby,vicinity,neighborhood,近く,付近,近所,そば,辺り,間近,身近,回り
far,distant,remote,distance,遠く,遥か,距離,よそ
city,town,village,country,capital,都市,都会,市,町,村,田舎,郊外,首都,下町
world,global,international,foreign,overseas,abroad,世界,国際,外国,海外,国外,欧米,西洋
shape,form,figure,circle,square,triangle,round,形,格好,型,丸,四角,三角
color,colour,red,blue,white,black,green,yellow,色,赤,青,白,黒,緑,黄色,紫,灰色,茶色,ピンク
number,count,quantity,amount,sum,calculate,数,数字,番号,量,合計,計算,数える
ability,skill,talent,capability,competence,gift,能力,技術,才能,実力,器用,得意,有能
clever,smart,wise,intelligent,bright,賢い,利口,天才,インテリ,知的,知能
stupid,foolish,silly,idiot,dumb,馬鹿,ばかばかしい,ばからしい,くだらない
kindness,gentle,nice,tender,considerate,親切,優しい,思いやり,好意,大人しい
strict,severe,harsh,stern,rigid,厳しい,厳重,荒い,きつい,辛い,徹底的
lazy,idle,neglect,careless,怠ける,だらしない,不注意,油断,軽率,ぞんざい
diligent,earnest,serious,hardworking,effort,endeavor,真面目,真剣,勤勉,熱心,努力,頑張る,一生懸命
brave,courage,bold,daring,勇気,勇敢,大胆,思い切って,覚悟
selfish,arrogant,cheeky,impudent,stubborn,わがまま,勝手,威張る,生意気,ずうずうしい,頑固,強引
patient,patience,endure,bear,tolerate,我慢,耐える
`.trim().split("\n").map(line => line.split(",").map(t => t.trim()).filter(Boolean));

  const JP = /[^\x00-\x7f]/;
  const stems = w => [w, w.replace(/(es|s)$/, ""), w.replace(/(ed|d)$/, ""), w.replace(/ing$/, "")].filter(s => s.length > 2);
  let byWord = null;
  const cache = new Map();

  function index(cards) {
    if (byWord) return;
    byWord = new Map();
    for (const c of cards) {
      if (!byWord.has(c.w)) byWord.set(c.w, []);
      byWord.get(c.w).push(c.id);
    }
  }

  function idsFor(term, cards) {
    if (!cache.has(term)) {
      let ids;
      if (JP.test(term)) ids = byWord.get(term) || [];
      else {
        const re = new RegExp("(?<![-\\w])" + term.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "(s|es)?\\b", "i");
        ids = cards.filter(c => re.test(c.m)).sort((a, b) => a.ci - b.ci).map(c => c.id);
      }
      cache.set(term, ids);
    }
    return cache.get(term);
  }

  /* Card ids related to any of the given search words, closest first. */
  function related(queries, cards) {
    index(cards);
    const known = new Set(GROUPS.flat());
    const keys = new Set(queries.flatMap(q => JP.test(q) || known.has(q.toLowerCase()) ? [q.toLowerCase()] : stems(q.toLowerCase())));
    const lists = [];
    for (const group of GROUPS) {
      if (!group.some(t => keys.has(t))) continue;
      lists.push(group.flatMap(t => idsFor(t, cards)));
    }
    // take turns between matching ideas, so one broad line cannot crowd out the others
    const out = new Set();
    for (let i = 0; lists.some(l => i < l.length); i++) {
      for (const l of lists) if (i < l.length) out.add(l[i]);
    }
    return [...out];
  }

  /* The short English senses of a card, e.g. "rule, regulation" -> both. */
  const senses = c => c.m.toLowerCase().replace(/\(.*?\)/g, "").split(/[,;]/).map(s => s.trim().replace(/^(to be|to|be|a|an|the) /, "")).filter(Boolean);

  window.Relate = {
    find: related,
    of: (c, cards) => related([c.w, ...senses(c)], cards).filter(id => cards[id].w !== c.w)
  };
})();
