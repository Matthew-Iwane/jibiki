/*
 * Usage tags, matched against each card's word. Written by hand (by an AI), not
 * taken from a dictionary, so treat them as a guide. Words with no tag are
 * neutral and fine with anyone. Edit the lists freely.
 */
window.TAGS = {
  onomatopoeia: `どんどん ぶらぶら きらきら にこにこ ぐらぐら どきどき からから ふらふら がらがら ぎらぎら ぺこぺこ ぺらぺら ざあざあ とんとん
    ぎりぎり ごろごろ くるくる ぐるぐる すらすら うろうろ すやすや がたがた ざらざら がやがや ぐずぐず いらいら かんかん じめじめ じろじろ かちかち
    くたくた すべすべ うきうき がさがさ がぶがぶ げらげら ばらばら ぶつぶつ ぶるぶる ぬるぬる ひらひら ぽかぽか だぶだぶ つるつる のろのろ ぴかぴか
    わくわく にやにや ふわふわ べたべた じゃぶじゃぶ じゃんじゃん きょろきょろ くしゃくしゃ ぎっしり ぎゅうぎゅう ぴょんぴょん ぴょんと びしょびしょ
    びっしょり でこぼこ ゆっくり はっきり びっくりする ぐっすり じっと しっかり さっぱり こっそり がっかり さっと すっきり うっかり そっくり ほっと
    ぼんやり ぴったり のんびり にっこり どきっと はっと ぱっと そっと どっと ずらり すっと かっと がくんと きらりと ごくんと ぴたりと ひらりと
    たっぷり ゆったり きちんと ちゃんと せっせと あっさり きっちり`,

  casual: `俺 お前 僕 君 やっぱり あんまり うまい あっち こっち そっち どっち あちこち 目茶苦茶 サボる ばかばかしい ばからしい 馬鹿 けち
    くだらない ずるい ふざける ママ パパ だるい やっつける バイト もてる おばさん おじさん 婆さん やたらに しょっちゅう ちっとも 飯 食う
    何て どうせ ろくに 便所 小便 女房 ご免 お巡りさん いやいや まあまあ 面倒臭い 外人`,

  polite: `いらっしゃる おっしゃる 召し上がる ご存じ なさる 下さる 差し上げる 頂く 伺う 拝見 申す 申し上げる 参る 致す 存じる お目に掛かる
    お宅 どなた 皆様 方々 奥様 奥さん お嬢さん ご主人 よろしい いかが どうぞ 申し訳ない 申し訳 お詫び 御無沙汰 お礼 お医者さん お手洗い
    こちら そちら あちら どちら 承知`,

  formal: `本日 本年 明朝 我が国 我々 諸国 首相 目下 いずれ なお 要する 要請 措置 実施 推進 指摘 検討 承認 合意 協議 会談 強調 見解 意向
    方針 事態 情勢 当局 氏 述べる 図る 促す 遂げる 臨む 乏しい 著しい 直ちに 極めて あらかじめ もはや かつて 一層 要旨 異なる 用いる
    有する 設ける 定める 基づく 伴う 占める 及ぶ 至る 生じる もたらす 設置 確立 上司 部下 辞任 就任 誠に この度`,

  notes: {
    "俺": "Rough “I”. Close friends only, not teachers or bosses.",
    "僕": "Soft, mostly male “I”. In business use 私.",
    "お前": "Can sound insulting. Very close friends only.",
    "君": "For equals or juniors. Never to a superior.",
    "あなた": "Can sound blunt or distant. Use a name or title instead.",
    "食う": "Rough. Use 食べる with anyone senior.",
    "うまい": "Casual for “tasty”. Use おいしい with seniors.",
    "飯": "Rough. ご飯 is safer.",
    "便所": "Blunt. Say お手洗い or トイレ.",
    "馬鹿": "An insult.",
    "けち": "Insulting if said about someone present.",
    "おばさん": "Calling a woman this can offend (unless she is your aunt).",
    "おじさん": "Calling a stranger this can offend.",
    "婆さん": "Rude if said to someone.",
    "女房": "Casual, for your own wife.",
    "家内": "Your own wife only. Somewhat old-fashioned.",
    "ご主人": "Someone else’s husband, not your own.",
    "奥さん": "Someone else’s wife, not your own.",
    "ご免": "Casual sorry. To a manager say 申し訳ありません.",
    "外人": "Can sound rude. Use 外国人.",
    "看護婦": "Dated. Today: 看護師.",
    "スチュワーデス": "Dated. Today: 客室乗務員.",
    "乞食": "Offensive. Avoid.",
    "いらっしゃる": "Honorific: for the other person’s actions, not yours.",
    "おっしゃる": "Honorific: for what the other person says.",
    "召し上がる": "Honorific: for the other person eating or drinking.",
    "ご存じ": "Honorific: for what the other person knows.",
    "なさる": "Honorific: for the other person’s actions.",
    "下さる": "Honorific: someone gives to you.",
    "差し上げる": "Humble: you give to someone.",
    "頂く": "Humble: you receive.",
    "伺う": "Humble: you ask or visit.",
    "拝見": "Humble: you look at something.",
    "申す": "Humble: what you say.",
    "申し上げる": "Humble: what you say to a superior.",
    "参る": "Humble: you go or come.",
    "致す": "Humble: what you do.",
    "存じる": "Humble: what you know or think.",
    "お目に掛かる": "Humble: you meet someone."
  }
};
