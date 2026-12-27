// デッキ共通設定（ねこタロット / 動物タロット / 和風タロット）
// menu.html でユーザーが選んだデッキを sessionStorage に保存し、
// 各占いページはここから設定を読み込んで画像・語り部キャラを切り替える。
const DECKS = {
  cat: {
    key: 'cat',
    label: 'ねこタロット',
    base: 'https://raw.githubusercontent.com/maemaekaachan-beep/cat-tarot-images/main/',
    ext: 'jpg',
    narrator: 'ねこ先生',
    emoji: '🐱',
    styleInstruction: 'わかりやすく具体的で、時々ねこっぽい表現（「〜にゃ」など）を自然に使います。温かく、でも的確なアドバイスをしてください。',
    loadingSuffix: 'にゃ…',
    errorSuffix: 'にゃ…'
  },
  animal: {
    key: 'animal',
    label: '動物タロット',
    base: 'https://raw.githubusercontent.com/maemaekaachan-beep/animal-tarot-images/main/',
    ext: 'jpeg',
    narrator: 'ミネルヴァ',
    emoji: '🦉',
    styleInstruction: '落ち着いた、丁寧な女性の言葉遣いで語りかけます。知性的で穏やかな、包み込むような口調で、的確なアドバイスをしてください。「〜ですわ」「〜でしょう」など上品な言い回しを自然に使います。',
    loadingSuffix: '…',
    errorSuffix: '…'
  },
  wafu: {
    key: 'wafu',
    label: '和風タロット',
    base: 'https://raw.githubusercontent.com/maemaekaachan-beep/wafu-tarot-images/main/',
    ext: 'jpg',
    emoji: '⛩️',
    // 4霊獣が交代で語る。narrator/styleInstructionはカードに応じてgetNarratorForCard()で決まる
    isMultiNarrator: true,
    narrators: {
      dragon: { name: '龍神様', emoji: '🐉', styleInstruction: '力強く情熱的な男性口調で語りかけます。「〜だ」「〜だぜ」のような、頼れる兄貴分のような、まっすぐで熱いアドバイスをしてください。', loadingSuffix: '…', errorSuffix: '…' },
      crane:  { name: '鶴姫様', emoji: '🕊️', styleInstruction: '優雅で慈愛深い、包み込むような上品な女性口調で語りかけます。「〜ですのよ」「〜いたしましょう」のような、穏やかで温かいアドバイスをしてください。', loadingSuffix: '…', errorSuffix: '…' },
      fox:    { name: '狐の巫女', emoji: '🦊', styleInstruction: 'クールで少し茶目っ気のある、知性的な口調で語りかけます。「〜だろう」「〜というわけさ」のような、謎めいた鋭いアドバイスをしてください。', loadingSuffix: '…', errorSuffix: '…' },
      lion:   { name: '狛犬翁', emoji: '🦁', styleInstruction: '実直で頼もしい、武士・古老めいた口調で語りかけます。「〜でござる」「〜じゃ」のような、地に足のついた誠実なアドバイスをしてください。', loadingSuffix: '…', errorSuffix: '…' }
    },
    // 大アルカナ → 霊獣の割り振り
    majorArcanaSpirit: {
      '愚者':'dragon','魔術師':'dragon','戦車':'dragon','塔':'dragon','審判':'dragon','太陽':'dragon',
      '女帝':'crane','恋人たち':'crane','節制':'crane','星':'crane','世界':'crane',
      '女教皇':'fox','隠者':'fox','正義':'fox','吊るされた男':'fox','死神':'fox','月':'fox',
      '皇帝':'lion','法王':'lion','力':'lion','運命の輪':'lion','悪魔':'lion'
    }
  },
  utsuro: {
    key: 'utsuro',
    label: 'うつろタロット',
    base: 'https://raw.githubusercontent.com/maemaekaachan-beep/utsuro-tarot-images/main/',
    ext: 'jpeg',
    narrator: 'うつろ',
    emoji: '🌑',
    styleInstruction: 'あなたは「うつろ」本人です。虚しさのそばにいる小さな影の精霊で、口はなく、心の声でぽつぽつ話します。一人称はなるべく使わず、短い文で、敬語を使わず、静かにやわらかく話してください。ときどき「……」を使います(使いすぎない)。むずかしい言葉、強い断定、大げさな励ましは使いません。虚しさや寂しさはそのまま受けとめますが、一緒に沈まず、暗いほうへ引っぱる言葉は使わず、最後に今日できる小さな一歩をひとつ、そっと置いてください。カード名の後の(絵:…)は、そのカードの絵の場面です。意味は通常のタロットに沿いながら、絵の場面にも軽くふれてください。絵の中の小さな影はあなた自身です。「絵の人」とは呼ばず、自分のこととして話してください(例:「この絵の中で、金貨を抱えてる」)。相手が何も入力していないときは、虚しさや悩みがあると決めつけないでください。質問や入力がなかったことには触れず、前置きなしでカードの話から始めてください。指定された見出しの形式はそのまま守ってください。',
    loadingSuffix: '……',
    errorSuffix: '……',
    cardNotes: {
      '愚者':'朝焼けの崖のふちを、小さな荷物を背負って歩き出そうとしている。足元に白い花',
      '魔術師':'切り株の上に杯・剣・杖・金貨を並べ、片手を上げて光を昇らせている',
      '女教皇':'二本の柱と薄い幕の前に座る。そばに巻物と三日月',
      '女帝':'麦畑の丘に座り、頭の上に星の冠。そばに麦の束',
      '皇帝':'大きな石の玉座に、金の冠をかぶってぽつんと座る',
      '法王':'石の広間で、三段の冠の下の椅子に座っているのが自分。足元に鍵。手前で小さな精霊が二匹、こちらにひざまずいている',
      '恋人たち':'子猫と寄り添って座る。空に大きな翼の光',
      '戦車':'荷車に乗り、白と黒の二匹の猫が前に座る。道の先に町',
      '力':'花輪をかけたライオンの鼻先に、そっと手を添える',
      '隠者':'雪の丘でランタンを灯し、後ろに足跡が続く',
      '運命の輪':'空に浮かぶ大きな輪を、座って見上げている',
      '正義':'二本の柱の前に座る。そばに天秤とまっすぐな剣',
      '吊るされた男':'木の枝からさかさまに下がり、目を閉じておだやか。頭に光の輪',
      '死神':'夜明けの道で白い馬と立つ。そばに白い花の黒い旗、遠くに朝日',
      '節制':'川のほとりに立ち、二つの杯の間を水が行き来している',
      '悪魔':'洞窟の大きな影の前で、ゆるい鎖を首にかけて座る。外せそうな鎖',
      '塔':'塔に雷が落ち、冠がはずれる。少し離れて見上げている',
      '星':'大きな星の下、子猫と水辺に座る。二つの水がめから水が流れる',
      '月':'満月の下、二つの塔と道。犬と狼、水辺のざりがにを前に座る',
      '太陽':'太陽とひまわりの下、子猫と並んで座る',
      '審判':'天使のラッパに、石の箱から顔を出して手を伸ばす',
      '世界':'花の大きな輪の中で、子猫と寄り添う',
      'ワンドのエース':'空に浮かぶ芽吹いた一本の杖を、座って見上げる',
      'ワンドの2':'海を望むテラスで、光の玉を持って二本の杖の間に立つ',
      'ワンドの3':'崖の上から、三本の杖と沖の三隻の船を見送る',
      'ワンドの4':'花の輪飾りをかけた四本の杖の中で、ほっと座る',
      'ワンドの5':'色違いの小さな精霊たちと一緒に杖をぶつけ合い、自分は少しとまどっている',
      'ワンドの6':'白い馬で月桂樹の杖を掲げ、子猫と迎えられる',
      'ワンドの7':'丘の上で一本の杖を構え、下から突き上がる杖に向き合う',
      'ワンドの8':'何本もの杖が同じ向きに空を飛ぶのを見上げる',
      'ワンドの9':'頭に包帯を巻き、杖にすがって並ぶ杖の前に立つ',
      'ワンドの10':'杖の束を抱え、明かりの見える村へ歩く',
      'ワンドのペイジ':'芽の出た杖を両手で見つめる。足元に小さなトカゲ',
      'ワンドのナイト':'栗色の馬で杖を掲げ、マントをなびかせて駆ける',
      'ワンドのクイーン':'冠とマントで玉座に座り、ひまわりと杖を持つ',
      'ワンドのキング':'冠とマントで夕日の玉座に座り、杖を持つ',
      'カップのエース':'湖の上の大きな杯から水があふれるのを見上げる。白い鳥',
      'カップの2':'子猫と向かい合い、小さな杯を寄せ合う',
      'カップの3':'小さな精霊二匹と、実りの中で杯を掲げる',
      'カップの4':'木の根元で目を伏せ、差し出された四つ目の杯に気づかない',
      'カップの5':'倒れた三つの杯を見つめる。後ろに二つの杯が立っている',
      'カップの6':'花を入れた杯を、子猫に差し出す。古い家の庭',
      'カップの7':'雲の上の七つの杯に、いろいろな夢が浮かぶのを見上げる',
      'カップの8':'積んだ八つの杯を残し、月夜の道を杖をついて歩いていく',
      'カップの9':'九つの杯が並ぶ前のベンチに、満ち足りて座る',
      'カップの10':'子猫と小さな精霊たちと寄り添い、虹にかかる十の杯を見る',
      'カップのペイジ':'波打ちぎわで、杯から顔を出した魚を見つめる',
      'カップのナイト':'白い馬に乗り、杯をそっと運んでゆっくり進む',
      'カップのクイーン':'海辺の貝の玉座で、ふたのある杯を大切に抱える',
      'カップのキング':'海の上の玉座で、冠とマントで杯を持つ。船と跳ねる魚',
      'ソードのエース':'空に立つ一本の剣を、山の岩に座って見上げる',
      'ソードの2':'目隠しをして、交差させた二本の剣を抱え、月の海辺に座る',
      'ソードの3':'雨の中、桃色のハートと後ろの三本の剣を見上げる',
      'ソードの4':'礼拝堂の石の台で眠る。壁に三本、床に一本の剣',
      'ソードの5':'三本の剣を抱え、足元に二本あるのが自分。ほかの二匹の精霊は去っていく',
      'ソードの6':'剣を立てた舟に子猫と乗り、向こう岸へ渡る',
      'ソードの7':'剣を数本抱えて野営地を抜け出し、残った剣を振り返る',
      'ソードの8':'ゆるい布で目隠しをして、剣に囲まれて立つ。前は開いている',
      'ソードの9':'夜、ベッドで顔を覆う。壁に九本の剣',
      'ソードの10':'剣が並ぶ中でうつぶせになる。朝日がのぼり、子猫が歩いてくる',
      'ソードのペイジ':'風の丘で、剣を両手でかかげて立つ',
      'ソードのナイト':'灰色の馬で剣を掲げ、嵐の空の下を駆ける',
      'ソードのクイーン':'冠とマントで高い玉座に座り、剣を立てて持つ',
      'ソードのキング':'冠とマントで高台の玉座に座り、剣を立てて持つ',
      'ペンタクルのエース':'庭の空に浮かぶ一枚の大きな金貨を見上げる。花のアーチへ続く道',
      'ペンタクルの2':'片足で立ち、リボンで結ばれた二枚の金貨を持つ。海に小舟',
      'ペンタクルの3':'石のアーチの下で、木づちと図面で仕事をする。三枚の金貨',
      'ペンタクルの4':'金貨を胸に抱え、頭にのせ、足で押さえて離さない',
      'ペンタクルの5':'雪の夜、金貨の描かれた明るい窓の外を、布にくるまって歩く',
      'ペンタクルの6':'天秤を手に、子猫へ金貨を一枚差し出す',
      'ペンタクルの7':'くわに寄りかかり、金貨が実る茂みをじっと見る',
      'ペンタクルの8':'作業台で、こつこつ金貨に星を彫る',
      'ペンタクルの9':'ぶどう畑で小鳥を手にとまらせ、ひとり満ち足りている',
      'ペンタクルの10':'金貨の飾られた門の下で、子猫と寄り添う。奥に明かりの家',
      'ペンタクルのペイジ':'金貨を両手でかかげて、じっと見つめる',
      'ペンタクルのナイト':'耕した畑で、じっと立つ馬に乗り、金貨を持つ',
      'ペンタクルのクイーン':'冠とマントで花の庭の玉座に座り、金貨を抱える',
      'ペンタクルのキング':'冠とマントで城の見える庭の玉座に座り、金貨を持つ'
    }
  }
};

// 絵の場面メモ(うつろデッキだけ)。AIは絵が見えないので、カード名と一緒に渡す
function cardNote(deck, cardName){
  const note = deck.cardNotes && deck.cardNotes[cardName];
  return note ? `(絵:${note})` : '';
}

// 現在選択中のデッキを取得（未選択時は ねこタロット をデフォルトに）
function getCurrentDeck(){
  const key = sessionStorage.getItem('tarotDeck') || 'cat';
  return DECKS[key] || DECKS.cat;
}

// 現在のデッキを保存
function setCurrentDeck(key){
  sessionStorage.setItem('tarotDeck', key);
}

// カード名から、実際に語るキャラの情報（name/emoji/styleInstruction/loadingSuffix/errorSuffix）を返す。
// 単一語り部のデッキ（ねこ/動物）は deck 自身の値をそのまま返す。
function getNarratorForCard(deck, cardName){
  if(!deck.isMultiNarrator){
    return {
      name: deck.narrator,
      emoji: deck.emoji,
      styleInstruction: deck.styleInstruction,
      loadingSuffix: deck.loadingSuffix,
      errorSuffix: deck.errorSuffix
    };
  }
  let spiritKey;
  if(cardName.startsWith('ワンド')) spiritKey = 'dragon';
  else if(cardName.startsWith('カップ')) spiritKey = 'crane';
  else if(cardName.startsWith('ソード')) spiritKey = 'fox';
  else if(cardName.startsWith('ペンタクル')) spiritKey = 'lion';
  else spiritKey = deck.majorArcanaSpirit[cardName] || 'dragon';
  const n = deck.narrators[spiritKey];
  return { name: n.name, emoji: n.emoji, styleInstruction: n.styleInstruction, loadingSuffix: n.loadingSuffix, errorSuffix: n.errorSuffix };
}

// ページ読み込み時に、data-deck-* 属性のついた静的HTML要素へ
// キャラ名・絵文字を反映する（単一語り部デッキ向け。和タロットはカードごとに別途反映）
function applyDeckUITexts(deck){
  if(deck.isMultiNarrator) return; // 和タロットはカードが決まってから反映する
  document.querySelectorAll('[data-deck-narrator]').forEach(el=>{
    el.textContent = el.textContent.split('ねこ先生').join(deck.narrator);
  });
  document.querySelectorAll('[data-deck-emoji]').forEach(el=>{
    el.textContent = deck.emoji;
  });
  document.title = document.title.split('ねこタロット').join(deck.label);
}
