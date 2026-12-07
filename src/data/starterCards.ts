import type { VocabCard } from '../types/shanghero';

// Freshly migrated 119-card ShangHero starter library (15 words/characters + 104 phrases)
export const STARTER_CARDS: VocabCard[] = [
  {
    "id": "word-ti",
    "type": "word",
    "hanzi": "体",
    "pinyin": "tǐ",
    "meaning": "body; form; whole",
    "tags": [
      "starter",
      "core"
    ],
    "characters": [
      {
        "char": "体",
        "pinyin": "tǐ",
        "meaning": "body; form",
        "radicals": [
          {
            "part": "亻",
            "meaning": "person"
          },
          {
            "part": "本",
            "meaning": "root; origin; foundation"
          }
        ],
        "story": "A person (亻) and their root/foundation (本) — your body is the root that holds you up."
      }
    ],
    "story": "亻 (person) + 本 (root/foundation). Your body is the literal root of a person.",
    "compound": {
      "hanzi": "身体",
      "pinyin": "shēntǐ",
      "meaning": "body; health"
    },
    "example": {
      "hanzi": "每天散步对身体很好。",
      "pinyin": "Měitiān sànbù duì shēntǐ hěn hǎo.",
      "english": "Walking every day is great for your health."
    },
    "note": "Very frequently paired with 身 (shēn) as 身体 (health/body) or 体育 (sports/PE).",
    "createdAt": "2026-12-07"
  },
  {
    "id": "word-hao",
    "type": "word",
    "hanzi": "好",
    "pinyin": "hǎo",
    "meaning": "good; well; fine",
    "tags": [
      "starter",
      "core"
    ],
    "characters": [
      {
        "char": "好",
        "pinyin": "hǎo",
        "meaning": "good; well",
        "radicals": [
          {
            "part": "女",
            "meaning": "woman; mother"
          },
          {
            "part": "子",
            "meaning": "child"
          }
        ],
        "story": "A mother (女) holding her child (子) — the ancient symbol of warmth, harmony, and all things good."
      }
    ],
    "story": "女 (woman/mother) + 子 (child). Together they represent family harmony and goodness.",
    "compound": {
      "hanzi": "好吃",
      "pinyin": "hǎochī",
      "meaning": "delicious (good to eat)"
    },
    "example": {
      "hanzi": "今天的天气真好！",
      "pinyin": "Jīntiān de tiānqì zhēn hǎo!",
      "english": "Today's weather is really nice!"
    },
    "note": "Placed before verbs like 吃 (eat), 看 (look), or 听 (listen), 好 turns them into 'delicious', 'good-looking', and 'pleasant-sounding'.",
    "createdAt": "2026-12-07"
  },
  {
    "id": "word-shui",
    "type": "word",
    "hanzi": "水",
    "pinyin": "shuǐ",
    "meaning": "water; river; liquid",
    "tags": [
      "starter",
      "nature"
    ],
    "characters": [
      {
        "char": "水",
        "pinyin": "shuǐ",
        "meaning": "water",
        "radicals": [
          {
            "part": "水",
            "meaning": "flowing stream (pictograph)"
          }
        ],
        "story": "Originally drawn as a central flowing river with droplets splashing off both banks."
      }
    ],
    "story": "A classic pictograph of a rushing stream with little droplets spraying to either side. As a radical on the left of other characters, it shrinks into three droplets: 氵.",
    "compound": {
      "hanzi": "水果",
      "pinyin": "shuǐguǒ",
      "meaning": "fruit (water + fruit)"
    },
    "example": {
      "hanzi": "请给我一杯温水。",
      "pinyin": "Qǐng gěi wǒ yì bēi wēnshuǐ.",
      "english": "Please give me a glass of warm water."
    },
    "note": "Look for its radical form 氵 in liquid-related words like 河 (river), 海 (sea), and 洗 (wash).",
    "createdAt": "2026-12-07"
  },
  {
    "id": "word-huo",
    "type": "word",
    "hanzi": "火",
    "pinyin": "huǒ",
    "meaning": "fire; flame; popular",
    "tags": [
      "starter",
      "nature"
    ],
    "characters": [
      {
        "char": "火",
        "pinyin": "huǒ",
        "meaning": "fire; flame",
        "radicals": [
          {
            "part": "火",
            "meaning": "leaping campfire flames (pictograph)"
          }
        ],
        "story": "Picture logs stacked in the middle (人) with bright sparks jumping off both sides."
      }
    ],
    "story": "A pictograph of a crackling campfire with two sparks leaping upward. Underneath other characters, it often appears as four glowing coals: 灬.",
    "compound": {
      "hanzi": "火车",
      "pinyin": "huǒchē",
      "meaning": "train (fire + vehicle)"
    },
    "example": {
      "hanzi": "冬天大家喜欢吃火锅。",
      "pinyin": "Dōngtiān dàjiā xǐhuan chī huǒguō.",
      "english": "In winter everyone loves eating hotpot."
    },
    "note": "In modern slang, 很火 (hěn huǒ) means 'super trendy / viral'!",
    "createdAt": "2026-12-07"
  },
  {
    "id": "word-ming",
    "type": "word",
    "hanzi": "明",
    "pinyin": "míng",
    "meaning": "bright; clear; next / tomorrow",
    "tags": [
      "starter",
      "nature"
    ],
    "characters": [
      {
        "char": "明",
        "pinyin": "míng",
        "meaning": "bright; clear",
        "radicals": [
          {
            "part": "日",
            "meaning": "sun"
          },
          {
            "part": "月",
            "meaning": "moon"
          }
        ],
        "story": "Sun (日) and moon (月) shining side by side — the brightest, clearest light imaginable."
      }
    ],
    "story": "日 (sun) + 月 (moon). Combining both lights of the sky makes everything bright and clear.",
    "compound": {
      "hanzi": "明天",
      "pinyin": "míngtiān",
      "meaning": "tomorrow"
    },
    "example": {
      "hanzi": "我明白你的意思了。",
      "pinyin": "Wǒ míngbai nǐ de yìsi le.",
      "english": "I understand what you mean now."
    },
    "note": "Because 'bright' also means 'clear in the mind', 明白 (bright + white) means 'to understand'.",
    "createdAt": "2026-12-07"
  },
  {
    "id": "word-xiu",
    "type": "word",
    "hanzi": "休",
    "pinyin": "xiū",
    "meaning": "rest; pause; stop",
    "tags": [
      "starter",
      "core"
    ],
    "characters": [
      {
        "char": "休",
        "pinyin": "xiū",
        "meaning": "rest",
        "radicals": [
          {
            "part": "亻",
            "meaning": "person"
          },
          {
            "part": "木",
            "meaning": "tree"
          }
        ],
        "story": "A weary traveler (亻) leaning back against a shady forest tree (木) to rest."
      }
    ],
    "story": "亻 (person) + 木 (tree). Picture someone taking a peaceful break leaning against a cool oak tree.",
    "compound": {
      "hanzi": "休息",
      "pinyin": "xiūxi",
      "meaning": "to rest; take a break"
    },
    "example": {
      "hanzi": "你累了，休息一下吧。",
      "pinyin": "Nǐ lèi le, xiūxi yíxià ba.",
      "english": "You're tired—take a little rest."
    },
    "note": "Almost always used in the two-character verb 休息 (xiūxi) in everyday conversation.",
    "createdAt": "2026-12-07"
  },
  {
    "id": "word-lin",
    "type": "word",
    "hanzi": "林",
    "pinyin": "lín",
    "meaning": "woods; grove; forest",
    "tags": [
      "starter",
      "nature"
    ],
    "characters": [
      {
        "char": "林",
        "pinyin": "lín",
        "meaning": "woods; forest",
        "radicals": [
          {
            "part": "木",
            "meaning": "tree"
          },
          {
            "part": "木",
            "meaning": "tree"
          }
        ],
        "story": "Two trees (木 + 木) standing side by side form a grove or woods; add a third (森) and you get a deep forest!"
      }
    ],
    "story": "木 (tree) + 木 (tree). One tree is 木, two trees make woods (林), and three trees (森) make a dense ancient forest (森林).",
    "compound": {
      "hanzi": "森林",
      "pinyin": "sēnlín",
      "meaning": "forest"
    },
    "example": {
      "hanzi": "这座森林里有一个小村庄。",
      "pinyin": "Zhè zuò sēnlín lǐ yǒu yígè xiǎo cūnzhuāng.",
      "english": "There is a little village inside this forest."
    },
    "note": "Also one of the most common Chinese family surnames (Lin).",
    "createdAt": "2026-12-07"
  },
  {
    "id": "word-xiang",
    "type": "word",
    "hanzi": "想",
    "pinyin": "xiǎng",
    "meaning": "think; want; miss (someone)",
    "tags": [
      "starter",
      "core"
    ],
    "characters": [
      {
        "char": "想",
        "pinyin": "xiǎng",
        "meaning": "think; want; miss",
        "radicals": [
          {
            "part": "木",
            "meaning": "tree"
          },
          {
            "part": "目",
            "meaning": "eye"
          },
          {
            "part": "心",
            "meaning": "heart / mind"
          }
        ],
        "story": "Top is 相 (looking at a tree, giving the sound xiāng) resting right over your heart (心) — holding an image in your heart means to think, want, or miss."
      }
    ],
    "story": "相 (appearance/image: 木 tree + 目 eye) over 心 (heart). Holding an image in your heart is how Chinese captures thinking, wanting, and missing someone.",
    "compound": {
      "hanzi": "想法",
      "pinyin": "xiǎngfǎ",
      "meaning": "idea; thought"
    },
    "example": {
      "hanzi": "我想去森林里散步。",
      "pinyin": "Wǒ xiǎng qù sēnlín lǐ sànbù.",
      "english": "I want to go for a walk in the forest."
    },
    "note": "Before a verb (我想吃), it means 'want to'. Before a person (我想你), it means 'miss you'!",
    "createdAt": "2026-12-07"
  },
  {
    "id": "word-cha",
    "type": "word",
    "hanzi": "茶",
    "pinyin": "chá",
    "meaning": "tea",
    "tags": [
      "starter",
      "food"
    ],
    "characters": [
      {
        "char": "茶",
        "pinyin": "chá",
        "meaning": "tea",
        "radicals": [
          {
            "part": "艹",
            "meaning": "grass; plant"
          },
          {
            "part": "人",
            "meaning": "person"
          },
          {
            "part": "木",
            "meaning": "tree / wood"
          }
        ],
        "story": "A person (人) resting among plants (艹) and trees (木) — sipping soothing tea grown from forest leaves."
      }
    ],
    "story": "艹 (plant/leaves) on top + 人 (person) in the middle + 木 (tree) below. Tea is the plant harvested by people from tea trees.",
    "compound": {
      "hanzi": "绿茶",
      "pinyin": "lǜchá",
      "meaning": "green tea"
    },
    "example": {
      "hanzi": "你想喝红茶还是绿茶？",
      "pinyin": "Nǐ xiǎng hē hóngchá háishi lǜchá?",
      "english": "Would you like to drink black tea or green tea?"
    },
    "note": "Notice that English 'black tea' is called 红茶 (hóngchá, literally 'red tea') in Chinese because of the crimson color of the brew.",
    "createdAt": "2026-12-07"
  },
  {
    "id": "word-qiu",
    "type": "word",
    "hanzi": "秋",
    "pinyin": "qiū",
    "meaning": "autumn; fall",
    "tags": [
      "starter",
      "nature"
    ],
    "characters": [
      {
        "char": "秋",
        "pinyin": "qiū",
        "meaning": "autumn",
        "radicals": [
          {
            "part": "禾",
            "meaning": "grain; wheat stalk"
          },
          {
            "part": "火",
            "meaning": "fire"
          }
        ],
        "story": "Golden grain (禾) glowing the color of fire (火) at harvest time — autumn!"
      }
    ],
    "story": "禾 (grain stalk) + 火 (fire). Autumn is the harvest season when crops turn golden-red like fire.",
    "compound": {
      "hanzi": "秋天",
      "pinyin": "qiūtiān",
      "meaning": "autumn; fall"
    },
    "example": {
      "hanzi": "秋天的森林非常漂亮。",
      "pinyin": "Qiūtiān de sēnlín fēicháng piàoliang.",
      "english": "The forest in autumn is extraordinarily beautiful."
    },
    "note": "中秋节 (Zhōngqiūjié) is the beloved Mid-Autumn Festival celebrated with lanterns and mooncakes.",
    "createdAt": "2026-12-07"
  },
  {
    "id": "word-myth-1",
    "type": "word",
    "hanzi": "神话",
    "pinyin": "shénhuà",
    "meaning": "mythology; myth",
    "tags": [
      "mythology",
      "fantasy"
    ],
    "characters": [
      {
        "char": "神",
        "pinyin": "shén",
        "meaning": "god, spirit",
        "radicals": [
          {
            "part": "礻",
            "meaning": "altar; spirit"
          },
          {
            "part": "申",
            "meaning": "lightning / extend"
          }
        ],
        "story": "Altar/spirit (礻) + lightning bolt (申): divine heavenly spirit."
      },
      {
        "char": "话",
        "pinyin": "huà",
        "meaning": "speech, tale",
        "radicals": [
          {
            "part": "讠",
            "meaning": "speech"
          },
          {
            "part": "舌",
            "meaning": "tongue"
          }
        ],
        "story": "Speech (讠) coming off the tongue (舌): spoken words or tales."
      }
    ],
    "story": "神 (gods and spirits) plus 话 (spoken tales). Literally the stories told about gods.",
    "compound": {
      "hanzi": "中国神话",
      "pinyin": "Zhōngguó shénhuà",
      "meaning": "Chinese mythology"
    },
    "example": {
      "hanzi": "我很喜欢看中国神话。",
      "pinyin": "Wǒ hěn xǐhuan kàn Zhōngguó shénhuà.",
      "english": "I really like reading Chinese mythology."
    },
    "note": "Often paired with a culture name, e.g., 中国神话 (Chinese mythology) or 希腊神话 (Greek mythology)",
    "createdAt": "2026-12-07"
  },
  {
    "id": "word-myth-2",
    "type": "word",
    "hanzi": "童话",
    "pinyin": "tónghuà",
    "meaning": "fairytale",
    "tags": [
      "mythology",
      "fantasy"
    ],
    "characters": [
      {
        "char": "童",
        "pinyin": "tóng",
        "meaning": "child",
        "radicals": [
          {
            "part": "立",
            "meaning": "stand"
          },
          {
            "part": "里",
            "meaning": "village"
          }
        ],
        "story": "Standing (立) in the village (里): a young child growing up."
      },
      {
        "char": "话",
        "pinyin": "huà",
        "meaning": "speech, tale",
        "radicals": [
          {
            "part": "讠",
            "meaning": "speech"
          },
          {
            "part": "舌",
            "meaning": "tongue"
          }
        ],
        "story": "Speech (讠) coming off the tongue (舌): spoken words or tales."
      }
    ],
    "story": "童 (child) plus 话 (tales). Literally tales told to children, which is how Chinese expresses fairytale.",
    "compound": {
      "hanzi": "童话故事",
      "pinyin": "tónghuà gùshi",
      "meaning": "fairytale story"
    },
    "example": {
      "hanzi": "小时候妈妈每天给我讲童话。",
      "pinyin": "Xiǎoshíhou māma měitiān gěi wǒ jiǎng tónghuà.",
      "english": "When I was little, Mom told me fairytales every day."
    },
    "note": "Used for classic children's fables and magical stories",
    "createdAt": "2026-12-07"
  },
  {
    "id": "word-myth-3",
    "type": "word",
    "hanzi": "龙",
    "pinyin": "lóng",
    "meaning": "dragon",
    "tags": [
      "mythology",
      "fantasy"
    ],
    "characters": [
      {
        "char": "龙",
        "pinyin": "lóng",
        "meaning": "dragon",
        "radicals": [
          {
            "part": "龙",
            "meaning": "winding dragon (pictograph)"
          }
        ],
        "story": "Simplified from 龍 — a sweeping dragon tail with a glowing pearl dot."
      }
    ],
    "story": "Simplified from 龍, which began as a drawing of a winding, horned creature. Memory aid: the sweeping curve and dot look like a dragon's tail and glowing pearl.",
    "compound": {
      "hanzi": "恐龙",
      "pinyin": "kǒnglóng",
      "meaning": "dinosaur"
    },
    "example": {
      "hanzi": "在中国文化里，龙代表好运。",
      "pinyin": "Zài Zhōngguó wénhuà lǐ, lóng dàibiǎo hǎoyùn.",
      "english": "In Chinese culture, the dragon represents good luck."
    },
    "note": "In Chinese culture, dragons symbolize wisdom, luck, and power rather than evil",
    "createdAt": "2026-12-07"
  },
  {
    "id": "word-myth-4",
    "type": "word",
    "hanzi": "魔法",
    "pinyin": "mófǎ",
    "meaning": "magic; sorcery",
    "tags": [
      "mythology",
      "fantasy"
    ],
    "characters": [
      {
        "char": "魔",
        "pinyin": "mó",
        "meaning": "magic, mystic",
        "radicals": [
          {
            "part": "麻",
            "meaning": "hemp (sound má/mó)"
          },
          {
            "part": "鬼",
            "meaning": "spirit; phantom"
          }
        ],
        "story": "Sound component 麻 paired with spirit (鬼): arcane magic."
      },
      {
        "char": "法",
        "pinyin": "fǎ",
        "meaning": "method, art, law",
        "radicals": [
          {
            "part": "氵",
            "meaning": "water"
          },
          {
            "part": "去",
            "meaning": "go; remove"
          }
        ],
        "story": "Flowing level like water (氵): rule, method, or mystical art."
      }
    ],
    "story": "魔 (mystic/magical) plus 法 (method or art). Together they mean the mystical arts—fantasy magic.",
    "compound": {
      "hanzi": "魔法师",
      "pinyin": "mófǎshī",
      "meaning": "wizard, mage"
    },
    "example": {
      "hanzi": "这个故事里有一个会魔法的女孩。",
      "pinyin": "Zhège gùshi lǐ yǒu yīgè huì mófǎ de nǚhái.",
      "english": "There is a girl who knows magic in this story."
    },
    "note": "Used for fantasy magic; for stage illusions, Chinese uses 魔术 (móshù)",
    "createdAt": "2026-12-07"
  },
  {
    "id": "word-myth-5",
    "type": "word",
    "hanzi": "故事",
    "pinyin": "gùshi",
    "meaning": "story; tale",
    "tags": [
      "mythology",
      "fantasy"
    ],
    "characters": [
      {
        "char": "故",
        "pinyin": "gù",
        "meaning": "old, past",
        "radicals": [
          {
            "part": "古",
            "meaning": "ancient; old"
          },
          {
            "part": "攵",
            "meaning": "tap / action"
          }
        ],
        "story": "Something ancient (古) passed along: old times or cause."
      },
      {
        "char": "事",
        "pinyin": "shì",
        "meaning": "matter, event",
        "radicals": [
          {
            "part": "事",
            "meaning": "hand holding a brush & scroll"
          }
        ],
        "story": "Originally a hand recording matters on a bamboo slip: event or affair."
      }
    ],
    "story": "故 (old, from the past) plus 事 (events or happenings). A story is literally an account of things that happened in the past.",
    "compound": {
      "hanzi": "讲故事",
      "pinyin": "jiǎng gùshi",
      "meaning": "to tell a story"
    },
    "example": {
      "hanzi": "这个故事真有意思！",
      "pinyin": "Zhège gùshi zhēn yǒuyìsi!",
      "english": "This story is really interesting!"
    },
    "note": "Used for any kind of story, from folklore to movies and everyday anecdotes",
    "createdAt": "2026-12-07"
  },
  {
    "id": "phrase-starter-1",
    "type": "phrase",
    "chinese": "很高兴认识你。",
    "pinyin": "Hěn gāoxìng rènshi nǐ.",
    "english": "Nice to meet you.",
    "tags": [
      "starter",
      "greetings"
    ],
    "breakdown": [
      {
        "hanzi": "很",
        "pinyin": "hěn",
        "meaning": "very"
      },
      {
        "hanzi": "高兴",
        "pinyin": "gāoxìng",
        "meaning": "happy; glad"
      },
      {
        "hanzi": "认识",
        "pinyin": "rènshi",
        "meaning": "to know; meet"
      },
      {
        "hanzi": "你",
        "pinyin": "nǐ",
        "meaning": "you"
      }
    ],
    "usage": "The warm, standard way to say 'nice to meet you' right after introductions.",
    "dialogue": [
      {
        "speaker": "A",
        "hanzi": "你好，我叫玛丽，很高兴认识你。",
        "pinyin": "Nǐ hǎo, wǒ jiào Mǎlì, hěn gāoxìng rènshi nǐ.",
        "english": "Hello, my name is Marie, nice to meet you."
      },
      {
        "speaker": "B",
        "hanzi": "我也很高兴认识你！",
        "pinyin": "Wǒ yě hěn gāoxìng rènshi nǐ!",
        "english": "Nice to meet you too!"
      }
    ],
    "createdAt": "2026-12-07"
  },
  {
    "id": "phrase-starter-2",
    "type": "phrase",
    "chinese": "我听不懂。",
    "pinyin": "Wǒ tīngbudǒng.",
    "english": "I don't understand (what I heard).",
    "tags": [
      "starter",
      "language"
    ],
    "breakdown": [
      {
        "hanzi": "我",
        "pinyin": "wǒ",
        "meaning": "I"
      },
      {
        "hanzi": "听",
        "pinyin": "tīng",
        "meaning": "listen; hear"
      },
      {
        "hanzi": "不",
        "pinyin": "bu",
        "meaning": "not (cannot)"
      },
      {
        "hanzi": "懂",
        "pinyin": "dǒng",
        "meaning": "understand"
      }
    ],
    "usage": "Essential survival phrase when someone speaks Chinese too fast—specifically means 'listen + cannot + understand'.",
    "dialogue": [
      {
        "speaker": "A",
        "hanzi": "不好意思，我听不懂。",
        "pinyin": "Bù hǎoyìsi, wǒ tīngbudǒng.",
        "english": "Excuse me, I don't understand."
      },
      {
        "speaker": "B",
        "hanzi": "没关系，我说慢一点。",
        "pinyin": "Méi guānxi, wǒ shuō màn yìdiǎn.",
        "english": "No problem, I'll speak a little slower."
      }
    ],
    "createdAt": "2026-12-07"
  },
  {
    "id": "phrase-starter-3",
    "type": "phrase",
    "chinese": "这个多少钱？",
    "pinyin": "Zhège duōshao qián?",
    "english": "How much is this?",
    "tags": [
      "starter",
      "shopping"
    ],
    "breakdown": [
      {
        "hanzi": "这个",
        "pinyin": "zhège",
        "meaning": "this one"
      },
      {
        "hanzi": "多少",
        "pinyin": "duōshao",
        "meaning": "how much / how many"
      },
      {
        "hanzi": "钱",
        "pinyin": "qián",
        "meaning": "money"
      }
    ],
    "usage": "Point at any item in a shop, café, or street market to ask its price.",
    "dialogue": [
      {
        "speaker": "A",
        "hanzi": "请问，这个多少钱？",
        "pinyin": "Qǐngwèn, zhège duōshao qián?",
        "english": "Excuse me, how much is this?"
      },
      {
        "speaker": "B",
        "hanzi": "这个二十五块。",
        "pinyin": "Zhège èrshíwǔ kuài.",
        "english": "This one is 25 yuan."
      }
    ],
    "createdAt": "2026-12-07"
  },
  {
    "id": "phrase-starter-4",
    "type": "phrase",
    "chinese": "请再说一遍。",
    "pinyin": "Qǐng zài shuō yí biàn.",
    "english": "Please say that again.",
    "tags": [
      "starter",
      "language"
    ],
    "breakdown": [
      {
        "hanzi": "请",
        "pinyin": "qǐng",
        "meaning": "please"
      },
      {
        "hanzi": "再",
        "pinyin": "zài",
        "meaning": "again"
      },
      {
        "hanzi": "说",
        "pinyin": "shuō",
        "meaning": "speak; say"
      },
      {
        "hanzi": "一遍",
        "pinyin": "yí biàn",
        "meaning": "one time (through)"
      }
    ],
    "usage": "Polite way to ask someone to repeat an entire sentence from start to finish (遍 emphasizes from beginning to end).",
    "dialogue": [
      {
        "speaker": "A",
        "hanzi": "这里有点吵，请再说一遍。",
        "pinyin": "Zhèlǐ yǒudiǎn chǎo, qǐng zài shuō yí biàn.",
        "english": "It's a bit noisy here, please say that again."
      },
      {
        "speaker": "B",
        "hanzi": "好的，我说我们七点见面。",
        "pinyin": "Hǎo de, wǒ shuō wǒmen qī diǎn jiànmiàn.",
        "english": "Sure, I said let's meet at seven."
      }
    ],
    "createdAt": "2026-12-07"
  },
  {
    "id": "phrase-starter-5",
    "type": "phrase",
    "chinese": "不好意思。",
    "pinyin": "Bù hǎoyìsi.",
    "english": "Excuse me / Sorry (light apology).",
    "tags": [
      "starter",
      "politeness"
    ],
    "breakdown": [
      {
        "hanzi": "不",
        "pinyin": "bù",
        "meaning": "not"
      },
      {
        "hanzi": "好意思",
        "pinyin": "hǎoyìsi",
        "meaning": "feel at ease / unembarrassed"
      }
    ],
    "usage": "Used constantly in daily life for getting past someone, asking a quick favor, or mild apologies—much softer than 对不起.",
    "dialogue": [
      {
        "speaker": "A",
        "hanzi": "不好意思，借过一下。",
        "pinyin": "Bù hǎoyìsi, jièguò yíxià.",
        "english": "Excuse me, coming through."
      },
      {
        "speaker": "B",
        "hanzi": "没关系，请过。",
        "pinyin": "Méi guānxi, qǐng guò.",
        "english": "No problem, go right ahead."
      }
    ],
    "createdAt": "2026-12-07"
  },
  {
    "id": "phrase-starter-6",
    "type": "phrase",
    "chinese": "我想要一杯茶。",
    "pinyin": "Wǒ xiǎng yào yì bēi chá.",
    "english": "I would like a cup of tea.",
    "tags": [
      "starter",
      "food"
    ],
    "breakdown": [
      {
        "hanzi": "我",
        "pinyin": "wǒ",
        "meaning": "I"
      },
      {
        "hanzi": "想要",
        "pinyin": "xiǎng yào",
        "meaning": "would like; want"
      },
      {
        "hanzi": "一杯",
        "pinyin": "yì bēi",
        "meaning": "one cup/glass of"
      },
      {
        "hanzi": "茶",
        "pinyin": "chá",
        "meaning": "tea"
      }
    ],
    "usage": "Swap 茶 for 咖啡 (coffee) or 水 (water) to order any drink politely at a café or restaurant.",
    "dialogue": [
      {
        "speaker": "A",
        "hanzi": "您好，请问要喝点什么？",
        "pinyin": "Nín hǎo, qǐngwèn yào hē diǎn shénme?",
        "english": "Hello, what would you like to drink?"
      },
      {
        "speaker": "B",
        "hanzi": "我想要一杯茶，谢谢。",
        "pinyin": "Wǒ xiǎng yào yì bēi chá, xièxie.",
        "english": "I would like a cup of tea, thank you."
      }
    ],
    "createdAt": "2026-12-07"
  },
  {
    "id": "phrase-starter-7",
    "type": "phrase",
    "chinese": "来了来了。",
    "pinyin": "Lái le lái le.",
    "english": "Coming, coming!",
    "tags": [
      "starter",
      "daily"
    ],
    "breakdown": [
      {
        "hanzi": "来",
        "pinyin": "lái",
        "meaning": "come"
      },
      {
        "hanzi": "了",
        "pinyin": "le",
        "meaning": "action in progress / right now"
      }
    ],
    "usage": "Friendly, natural response when someone calls your name, knocks on the door, or signals you from across the room.",
    "dialogue": [
      {
        "speaker": "A",
        "hanzi": "晚饭准备好了！",
        "pinyin": "Wǎnfàn zhǔnbèi hǎo le!",
        "english": "Dinner is ready!"
      },
      {
        "speaker": "B",
        "hanzi": "来了来了！",
        "pinyin": "Lái le lái le!",
        "english": "Coming, coming!"
      }
    ],
    "createdAt": "2026-12-07"
  },
  {
    "id": "phrase-starter-8",
    "type": "phrase",
    "chinese": "我先走了。",
    "pinyin": "Wǒ xiān zǒu le.",
    "english": "I'm heading off now.",
    "tags": [
      "starter",
      "greetings"
    ],
    "breakdown": [
      {
        "hanzi": "我",
        "pinyin": "wǒ",
        "meaning": "I"
      },
      {
        "hanzi": "先",
        "pinyin": "xiān",
        "meaning": "first"
      },
      {
        "hanzi": "走",
        "pinyin": "zǒu",
        "meaning": "leave; walk"
      },
      {
        "hanzi": "了",
        "pinyin": "le",
        "meaning": "now (change of state)"
      }
    ],
    "usage": "The most natural way to tell friends or coworkers you're leaving before them.",
    "dialogue": [
      {
        "speaker": "A",
        "hanzi": "时间不早了，我先走了。",
        "pinyin": "Shíjiān bù zǎo le, wǒ xiān zǒu le.",
        "english": "It's getting late, I'm heading off now."
      },
      {
        "speaker": "B",
        "hanzi": "好的，路上小心！",
        "pinyin": "Hǎo de, lùshang xiǎoxīn!",
        "english": "Okay, be careful on the way!"
      }
    ],
    "createdAt": "2026-12-07"
  },
  {
    "id": "phrase-starter-9",
    "type": "phrase",
    "chinese": "路上小心。",
    "pinyin": "Lùshang xiǎoxīn.",
    "english": "Be careful on the way / Safe travels.",
    "tags": [
      "starter",
      "greetings"
    ],
    "breakdown": [
      {
        "hanzi": "路上",
        "pinyin": "lùshang",
        "meaning": "on the road / way"
      },
      {
        "hanzi": "小心",
        "pinyin": "xiǎoxīn",
        "meaning": "be careful (literally: small heart)"
      }
    ],
    "usage": "Warm farewell said when a friend heads home at night or sets out on a trip.",
    "dialogue": [
      {
        "speaker": "A",
        "hanzi": "外面下雨了，路上小心。",
        "pinyin": "Wàimiàn xià yǔ le, lùshang xiǎoxīn.",
        "english": "It's raining outside, be careful on your way."
      },
      {
        "speaker": "B",
        "hanzi": "谢谢，到了给你发消息。",
        "pinyin": "Xièxie, dào le gěi nǐ fā xiāoxi.",
        "english": "Thanks, I'll text you when I arrive."
      }
    ],
    "createdAt": "2026-12-07"
  },
  {
    "id": "phrase-starter-10",
    "type": "phrase",
    "chinese": "慢走。",
    "pinyin": "Màn zǒu.",
    "english": "Take care / Walk safely (goodbye).",
    "tags": [
      "starter",
      "greetings"
    ],
    "breakdown": [
      {
        "hanzi": "慢",
        "pinyin": "màn",
        "meaning": "slow; unhurried"
      },
      {
        "hanzi": "走",
        "pinyin": "zǒu",
        "meaning": "walk; go"
      }
    ],
    "usage": "Classic polite send-off said by hosts, shopkeepers, and restaurant staff as guests leave — literally 'walk slowly'.",
    "dialogue": [
      {
        "speaker": "A",
        "hanzi": "今天谢谢你的招待，再见！",
        "pinyin": "Jīntiān xièxie nǐ de zhāodài, zàijiàn!",
        "english": "Thanks for hosting today, goodbye!"
      },
      {
        "speaker": "B",
        "hanzi": "不客气，慢走啊！",
        "pinyin": "Bù kèqi, màn zǒu a!",
        "english": "You're welcome, take care!"
      }
    ],
    "createdAt": "2026-12-07"
  },
  {
    "id": "phrase-everyday-1",
    "type": "phrase",
    "chinese": "你好！",
    "pinyin": "Nǐ hǎo!",
    "english": "Hello!",
    "tags": [
      "everyday",
      "greetings"
    ],
    "breakdown": [
      {
        "hanzi": "你",
        "pinyin": "nǐ",
        "meaning": "you"
      },
      {
        "hanzi": "好",
        "pinyin": "hǎo",
        "meaning": "good"
      }
    ],
    "usage": "The standard everyday greeting for almost anyone at any time of day.",
    "dialogue": [
      {
        "speaker": "A",
        "hanzi": "你好！",
        "pinyin": "Nǐ hǎo!",
        "english": "Hello!"
      },
      {
        "speaker": "B",
        "hanzi": "你好！请问有什么事？",
        "pinyin": "Nǐ hǎo! Qǐngwèn yǒu shénme shì?",
        "english": "Hello! How can I help you?"
      }
    ],
    "createdAt": "2026-12-07"
  },
  {
    "id": "phrase-everyday-2",
    "type": "phrase",
    "chinese": "您好！",
    "pinyin": "Nín hǎo!",
    "english": "Hello! (polite/formal)",
    "tags": [
      "everyday",
      "greetings"
    ],
    "breakdown": [
      {
        "hanzi": "您",
        "pinyin": "nín",
        "meaning": "you (polite)"
      },
      {
        "hanzi": "好",
        "pinyin": "hǎo",
        "meaning": "good"
      }
    ],
    "usage": "A respectful greeting used with elders, teachers, clients, or strangers.",
    "dialogue": [
      {
        "speaker": "A",
        "hanzi": "您好！欢迎光临。",
        "pinyin": "Nín hǎo! Huānyíng guānglín.",
        "english": "Hello! Welcome."
      },
      {
        "speaker": "B",
        "hanzi": "您好，我只是看看。",
        "pinyin": "Nín hǎo, wǒ zhǐshì kànkan.",
        "english": "Hello, I'm just looking."
      }
    ],
    "createdAt": "2026-12-07"
  },
  {
    "id": "phrase-everyday-3",
    "type": "phrase",
    "chinese": "早上好！",
    "pinyin": "Zǎoshang hǎo!",
    "english": "Good morning!",
    "tags": [
      "everyday",
      "greetings"
    ],
    "breakdown": [
      {
        "hanzi": "早上",
        "pinyin": "zǎoshang",
        "meaning": "morning"
      },
      {
        "hanzi": "好",
        "pinyin": "hǎo",
        "meaning": "good"
      }
    ],
    "usage": "A polite morning greeting; among friends or coworkers, a casual 早！(Zǎo!) is also common.",
    "dialogue": [
      {
        "speaker": "A",
        "hanzi": "早上好！",
        "pinyin": "Zǎoshang hǎo!",
        "english": "Good morning!"
      },
      {
        "speaker": "B",
        "hanzi": "早上好！你今天起得真早。",
        "pinyin": "Zǎoshang hǎo! Nǐ jīntiān qǐ de zhēn zǎo.",
        "english": "Good morning! You woke up really early today."
      }
    ],
    "createdAt": "2026-12-07"
  },
  {
    "id": "phrase-everyday-4",
    "type": "phrase",
    "chinese": "晚上好！",
    "pinyin": "Wǎnshang hǎo!",
    "english": "Good evening!",
    "tags": [
      "everyday",
      "greetings"
    ],
    "breakdown": [
      {
        "hanzi": "晚上",
        "pinyin": "wǎnshang",
        "meaning": "evening"
      },
      {
        "hanzi": "好",
        "pinyin": "hǎo",
        "meaning": "good"
      }
    ],
    "usage": "A polite greeting used when meeting someone in the evening.",
    "dialogue": [
      {
        "speaker": "A",
        "hanzi": "晚上好！欢迎来我家。",
        "pinyin": "Wǎnshang hǎo! Huānyíng lái wǒ jiā.",
        "english": "Good evening! Welcome to my home."
      },
      {
        "speaker": "B",
        "hanzi": "晚上好！谢谢你的邀请。",
        "pinyin": "Wǎnshang hǎo! Xièxie nǐ de yāoqǐng.",
        "english": "Good evening! Thanks for the invitation."
      }
    ],
    "createdAt": "2026-12-07"
  },
  {
    "id": "phrase-everyday-5",
    "type": "phrase",
    "chinese": "晚安！",
    "pinyin": "Wǎn'ān!",
    "english": "Good night!",
    "tags": [
      "everyday",
      "greetings"
    ],
    "breakdown": [
      {
        "hanzi": "晚",
        "pinyin": "wǎn",
        "meaning": "evening, night"
      },
      {
        "hanzi": "安",
        "pinyin": "ān",
        "meaning": "peace, safe"
      }
    ],
    "usage": "Said only when parting for bed or wishing someone a good night's sleep.",
    "dialogue": [
      {
        "speaker": "A",
        "hanzi": "我要睡了，晚安！",
        "pinyin": "Wǒ yào shuì le, wǎn'ān!",
        "english": "I'm going to sleep, good night!"
      },
      {
        "speaker": "B",
        "hanzi": "晚安，做个好梦！",
        "pinyin": "Wǎn'ān, zuò gè hǎo mèng!",
        "english": "Good night, sweet dreams!"
      }
    ],
    "createdAt": "2026-12-07"
  },
  {
    "id": "phrase-everyday-6",
    "type": "phrase",
    "chinese": "喂？",
    "pinyin": "Wéi?",
    "english": "Hello? (on the phone)",
    "tags": [
      "everyday",
      "greetings"
    ],
    "breakdown": [
      {
        "hanzi": "喂",
        "pinyin": "wéi",
        "meaning": "hello (telephone)"
      }
    ],
    "usage": "Used specifically when answering or starting a phone call.",
    "dialogue": [
      {
        "speaker": "A",
        "hanzi": "喂？你好，请问找哪位？",
        "pinyin": "Wéi? Nǐ hǎo, qǐngwèn zhǎo nǎ wèi?",
        "english": "Hello? Who are you calling for?"
      },
      {
        "speaker": "B",
        "hanzi": "喂，是我，小王。",
        "pinyin": "Wéi, shì wǒ, Xiǎo Wáng.",
        "english": "Hello, it's me, Xiao Wang."
      }
    ],
    "createdAt": "2026-12-07"
  },
  {
    "id": "phrase-everyday-7",
    "type": "phrase",
    "chinese": "最近怎么样？",
    "pinyin": "Zuìjìn zěnmeyàng?",
    "english": "How have you been lately?",
    "tags": [
      "everyday",
      "greetings"
    ],
    "breakdown": [
      {
        "hanzi": "最近",
        "pinyin": "zuìjìn",
        "meaning": "lately, recently"
      },
      {
        "hanzi": "怎么样",
        "pinyin": "zěnmeyàng",
        "meaning": "how is it"
      }
    ],
    "usage": "A warm, natural way to catch up with someone you haven't seen in a while.",
    "dialogue": [
      {
        "speaker": "A",
        "hanzi": "好久不见！最近怎么样？",
        "pinyin": "Hǎojiǔ bújiàn! Zuìjìn zěnmeyàng?",
        "english": "Long time no see! How have you been lately?"
      },
      {
        "speaker": "B",
        "hanzi": "还不错，挺忙的。",
        "pinyin": "Hái búcuò, tǐng máng de.",
        "english": "Pretty good, quite busy."
      }
    ],
    "createdAt": "2026-12-07"
  },
  {
    "id": "phrase-everyday-8",
    "type": "phrase",
    "chinese": "再见！",
    "pinyin": "Zàijiàn!",
    "english": "Goodbye!",
    "tags": [
      "everyday",
      "greetings"
    ],
    "breakdown": [
      {
        "hanzi": "再",
        "pinyin": "zài",
        "meaning": "again"
      },
      {
        "hanzi": "见",
        "pinyin": "jiàn",
        "meaning": "see, meet"
      }
    ],
    "usage": "The standard polite farewell for both casual and formal situations.",
    "dialogue": [
      {
        "speaker": "A",
        "hanzi": "时间不早了，再见！",
        "pinyin": "Shíjiān bù zǎo le, zàijiàn!",
        "english": "It's getting late, goodbye!"
      },
      {
        "speaker": "B",
        "hanzi": "再见！路上小心。",
        "pinyin": "Zàijiàn! Lùshang xiǎoxīn.",
        "english": "Goodbye! Be careful on the way."
      }
    ],
    "createdAt": "2026-12-07"
  },
  {
    "id": "phrase-everyday-9",
    "type": "phrase",
    "chinese": "明天见！",
    "pinyin": "Míngtiān jiàn!",
    "english": "See you tomorrow!",
    "tags": [
      "everyday",
      "greetings"
    ],
    "breakdown": [
      {
        "hanzi": "明天",
        "pinyin": "míngtiān",
        "meaning": "tomorrow"
      },
      {
        "hanzi": "见",
        "pinyin": "jiàn",
        "meaning": "see, meet"
      }
    ],
    "usage": "Used when parting from someone you plan to see again the next day.",
    "dialogue": [
      {
        "speaker": "A",
        "hanzi": "我下班了，明天见！",
        "pinyin": "Wǒ xiàbān le, míngtiān jiàn!",
        "english": "I'm off work, see you tomorrow!"
      },
      {
        "speaker": "B",
        "hanzi": "明天见！",
        "pinyin": "Míngtiān jiàn!",
        "english": "See you tomorrow!"
      }
    ],
    "createdAt": "2026-12-07"
  },
  {
    "id": "phrase-everyday-10",
    "type": "phrase",
    "chinese": "请……",
    "pinyin": "Qǐng...",
    "english": "Please...",
    "tags": [
      "everyday",
      "politeness"
    ],
    "breakdown": [
      {
        "hanzi": "请",
        "pinyin": "qǐng",
        "meaning": "please"
      }
    ],
    "usage": "Placed before a verb to make a request polite, such as 请进 (please come in) or 请坐 (please sit).",
    "dialogue": [
      {
        "speaker": "A",
        "hanzi": "请坐！喝点水吧。",
        "pinyin": "Qǐng zuò! Hē diǎn shuǐ ba.",
        "english": "Please have a seat! Have some water."
      },
      {
        "speaker": "B",
        "hanzi": "谢谢！",
        "pinyin": "Xièxie!",
        "english": "Thank you!"
      }
    ],
    "createdAt": "2026-12-07"
  },
  {
    "id": "phrase-everyday-11",
    "type": "phrase",
    "chinese": "谢谢！",
    "pinyin": "Xièxie!",
    "english": "Thank you!",
    "tags": [
      "everyday",
      "politeness"
    ],
    "breakdown": [
      {
        "hanzi": "谢谢",
        "pinyin": "xièxie",
        "meaning": "thank you"
      }
    ],
    "usage": "The everyday way to express gratitude in any situation.",
    "dialogue": [
      {
        "speaker": "A",
        "hanzi": "这是你的咖啡。",
        "pinyin": "Zhè shì nǐ de kāfēi.",
        "english": "Here is your coffee."
      },
      {
        "speaker": "B",
        "hanzi": "谢谢！",
        "pinyin": "Xièxie!",
        "english": "Thank you!"
      }
    ],
    "createdAt": "2026-12-07"
  },
  {
    "id": "phrase-everyday-12",
    "type": "phrase",
    "chinese": "非常感谢！",
    "pinyin": "Fēicháng gǎnxiè!",
    "english": "Thank you very much!",
    "tags": [
      "everyday",
      "politeness"
    ],
    "breakdown": [
      {
        "hanzi": "非常",
        "pinyin": "fēicháng",
        "meaning": "very, extremely"
      },
      {
        "hanzi": "感谢",
        "pinyin": "gǎnxiè",
        "meaning": "thank, appreciate"
      }
    ],
    "usage": "A stronger, more formal way to thank someone for a big favor or kindness.",
    "dialogue": [
      {
        "speaker": "A",
        "hanzi": "你帮了我大忙，非常感谢！",
        "pinyin": "Nǐ bāng le wǒ dà máng, fēicháng gǎnxiè!",
        "english": "You helped me so much, thank you very much!"
      },
      {
        "speaker": "B",
        "hanzi": "别客气，应该的。",
        "pinyin": "Bié kèqi, yīnggāi de.",
        "english": "Don't mention it, happy to help."
      }
    ],
    "createdAt": "2026-12-07"
  },
  {
    "id": "phrase-everyday-13",
    "type": "phrase",
    "chinese": "不客气。",
    "pinyin": "Bù kèqi.",
    "english": "You're welcome.",
    "tags": [
      "everyday",
      "politeness"
    ],
    "breakdown": [
      {
        "hanzi": "不",
        "pinyin": "bù",
        "meaning": "not"
      },
      {
        "hanzi": "客气",
        "pinyin": "kèqi",
        "meaning": "polite, formal"
      }
    ],
    "usage": "The standard polite response when someone says thank you.",
    "dialogue": [
      {
        "speaker": "A",
        "hanzi": "谢谢你送我回家。",
        "pinyin": "Xièxie nǐ sòng wǒ huíjiā.",
        "english": "Thank you for walking me home."
      },
      {
        "speaker": "B",
        "hanzi": "不客气。",
        "pinyin": "Bù kèqi.",
        "english": "You're welcome."
      }
    ],
    "createdAt": "2026-12-07"
  },
  {
    "id": "phrase-everyday-14",
    "type": "phrase",
    "chinese": "没关系。",
    "pinyin": "Méi guānxi.",
    "english": "It's okay / No problem.",
    "tags": [
      "everyday",
      "politeness"
    ],
    "breakdown": [
      {
        "hanzi": "没",
        "pinyin": "méi",
        "meaning": "not have"
      },
      {
        "hanzi": "关系",
        "pinyin": "guānxi",
        "meaning": "relation, matter"
      }
    ],
    "usage": "Used to reassure someone after they apologize or worry about a mistake.",
    "dialogue": [
      {
        "speaker": "A",
        "hanzi": "对不起，我迟到了。",
        "pinyin": "Duìbuqǐ, wǒ chídào le.",
        "english": "I'm sorry, I'm late."
      },
      {
        "speaker": "B",
        "hanzi": "没关系，我也刚到。",
        "pinyin": "Méi guānxi, wǒ yě gāng dào.",
        "english": "It's okay, I just arrived too."
      }
    ],
    "createdAt": "2026-12-07"
  },
  {
    "id": "phrase-everyday-15",
    "type": "phrase",
    "chinese": "对不起。",
    "pinyin": "Duìbuqǐ.",
    "english": "I'm sorry.",
    "tags": [
      "everyday",
      "politeness"
    ],
    "breakdown": [
      {
        "hanzi": "对不起",
        "pinyin": "duìbuqǐ",
        "meaning": "sorry, apologize"
      }
    ],
    "usage": "Used for a genuine apology when you made a real mistake or inconvenienced someone.",
    "dialogue": [
      {
        "speaker": "A",
        "hanzi": "对不起，我忘了带你的书。",
        "pinyin": "Duìbuqǐ, wǒ wàng le dài nǐ de shū.",
        "english": "I'm sorry, I forgot to bring your book."
      },
      {
        "speaker": "B",
        "hanzi": "没关系，明天再带吧。",
        "pinyin": "Méi guānxi, míngtiān zài dài ba.",
        "english": "No worries, bring it tomorrow."
      }
    ],
    "createdAt": "2026-12-07"
  },
  {
    "id": "phrase-everyday-16",
    "type": "phrase",
    "chinese": "麻烦你了。",
    "pinyin": "Máfan nǐ le.",
    "english": "Sorry to trouble you / Thanks for your help.",
    "tags": [
      "everyday",
      "politeness"
    ],
    "breakdown": [
      {
        "hanzi": "麻烦",
        "pinyin": "máfan",
        "meaning": "trouble, bother"
      },
      {
        "hanzi": "你",
        "pinyin": "nǐ",
        "meaning": "you"
      },
      {
        "hanzi": "了",
        "pinyin": "le",
        "meaning": "particle"
      }
    ],
    "usage": "A polite, appreciative way to thank someone when asking for a favor or service.",
    "dialogue": [
      {
        "speaker": "A",
        "hanzi": "帮我递一下那个杯子，麻烦你了。",
        "pinyin": "Bāng wǒ dì yīxià nàge bēizi, máfan nǐ le.",
        "english": "Could you pass me that cup? Sorry to trouble you."
      },
      {
        "speaker": "B",
        "hanzi": "不麻烦，给你。",
        "pinyin": "Bù máfan, gěi nǐ.",
        "english": "No trouble at all, here you go."
      }
    ],
    "createdAt": "2026-12-07"
  },
  {
    "id": "phrase-everyday-17",
    "type": "phrase",
    "chinese": "辛苦了！",
    "pinyin": "Xīnkǔ le!",
    "english": "Thank you for your hard work!",
    "tags": [
      "everyday",
      "politeness"
    ],
    "breakdown": [
      {
        "hanzi": "辛苦",
        "pinyin": "xīnkǔ",
        "meaning": "hardworking, tiring"
      },
      {
        "hanzi": "了",
        "pinyin": "le",
        "meaning": "particle"
      }
    ],
    "usage": "A very common daily courtesy said to delivery drivers, coworkers, or anyone who worked hard for you.",
    "dialogue": [
      {
        "speaker": "A",
        "hanzi": "您的外卖到了。",
        "pinyin": "Nín de wàimài dào le.",
        "english": "Your food delivery has arrived."
      },
      {
        "speaker": "B",
        "hanzi": "谢谢，辛苦了！",
        "pinyin": "Xièxie, xīnkǔ le!",
        "english": "Thank you for your hard work!"
      }
    ],
    "createdAt": "2026-12-07"
  },
  {
    "id": "phrase-everyday-18",
    "type": "phrase",
    "chinese": "祝你好运！",
    "pinyin": "Zhù nǐ hǎoyùn!",
    "english": "Good luck!",
    "tags": [
      "everyday",
      "politeness"
    ],
    "breakdown": [
      {
        "hanzi": "祝",
        "pinyin": "zhù",
        "meaning": "wish"
      },
      {
        "hanzi": "你",
        "pinyin": "nǐ",
        "meaning": "you"
      },
      {
        "hanzi": "好运",
        "pinyin": "hǎoyùn",
        "meaning": "good luck"
      }
    ],
    "usage": "Said before an exam, interview, trip, or any big challenge.",
    "dialogue": [
      {
        "speaker": "A",
        "hanzi": "我明天有一个面试。",
        "pinyin": "Wǒ míngtiān yǒu yīgè miànshì.",
        "english": "I have an interview tomorrow."
      },
      {
        "speaker": "B",
        "hanzi": "祝你好运！",
        "pinyin": "Zhù nǐ hǎoyùn!",
        "english": "Good luck!"
      }
    ],
    "createdAt": "2026-12-07"
  },
  {
    "id": "phrase-everyday-19",
    "type": "phrase",
    "chinese": "是的 / 对。",
    "pinyin": "Shì de / Duì.",
    "english": "Yes / That's right.",
    "tags": [
      "everyday",
      "responses"
    ],
    "breakdown": [
      {
        "hanzi": "是的",
        "pinyin": "shì de",
        "meaning": "yes (polite)"
      },
      {
        "hanzi": "对",
        "pinyin": "duì",
        "meaning": "right, correct"
      }
    ],
    "usage": "Use 是的 for a polite 'yes' and 对 for a natural, conversational 'right / correct'.",
    "dialogue": [
      {
        "speaker": "A",
        "hanzi": "你是来学中文的吗？",
        "pinyin": "Nǐ shì lái xué Zhōngwén de ma?",
        "english": "Are you here to study Chinese?"
      },
      {
        "speaker": "B",
        "hanzi": "是的，对。",
        "pinyin": "Shì de, duì.",
        "english": "Yes, that's right."
      }
    ],
    "createdAt": "2026-12-07"
  },
  {
    "id": "phrase-everyday-20",
    "type": "phrase",
    "chinese": "不是 / 不对。",
    "pinyin": "Bù shì / Bù duì.",
    "english": "No / That's not right.",
    "tags": [
      "everyday",
      "responses"
    ],
    "breakdown": [
      {
        "hanzi": "不是",
        "pinyin": "bù shì",
        "meaning": "is not, no"
      },
      {
        "hanzi": "不对",
        "pinyin": "bù duì",
        "meaning": "not right, incorrect"
      }
    ],
    "usage": "Use 不是 to negate a statement or identity, and 不对 to say something is incorrect.",
    "dialogue": [
      {
        "speaker": "A",
        "hanzi": "这是你的包吗？",
        "pinyin": "Zhè shì nǐ de bāo ma?",
        "english": "Is this your bag?"
      },
      {
        "speaker": "B",
        "hanzi": "不是，我的是黑色的。",
        "pinyin": "Bù shì, wǒ de shì hēisè de.",
        "english": "No, mine is black."
      }
    ],
    "createdAt": "2026-12-07"
  },
  {
    "id": "phrase-everyday-21",
    "type": "phrase",
    "chinese": "好的。",
    "pinyin": "Hǎo de.",
    "english": "Okay / Sure.",
    "tags": [
      "everyday",
      "responses"
    ],
    "breakdown": [
      {
        "hanzi": "好的",
        "pinyin": "hǎo de",
        "meaning": "okay, sure"
      }
    ],
    "usage": "A polite, friendly way to agree to a request or confirm information.",
    "dialogue": [
      {
        "speaker": "A",
        "hanzi": "请在这里签个字。",
        "pinyin": "Qǐng zài zhèlǐ qiān gè zì.",
        "english": "Please sign here."
      },
      {
        "speaker": "B",
        "hanzi": "好的，没问题。",
        "pinyin": "Hǎo de, méi wèntí.",
        "english": "Okay, no problem."
      }
    ],
    "createdAt": "2026-12-07"
  },
  {
    "id": "phrase-everyday-22",
    "type": "phrase",
    "chinese": "可以。",
    "pinyin": "Kěyǐ.",
    "english": "Sure / That works / Allowed.",
    "tags": [
      "everyday",
      "responses"
    ],
    "breakdown": [
      {
        "hanzi": "可以",
        "pinyin": "kěyǐ",
        "meaning": "can, may, okay"
      }
    ],
    "usage": "Used to give permission or say that an option works fine.",
    "dialogue": [
      {
        "speaker": "A",
        "hanzi": "我可以坐这里吗？",
        "pinyin": "Wǒ kěyǐ zuò zhèlǐ ma?",
        "english": "May I sit here?"
      },
      {
        "speaker": "B",
        "hanzi": "可以，请坐。",
        "pinyin": "Kěyǐ, qǐng zuò.",
        "english": "Sure, please sit."
      }
    ],
    "createdAt": "2026-12-07"
  },
  {
    "id": "phrase-everyday-23",
    "type": "phrase",
    "chinese": "没问题！",
    "pinyin": "Méi wèntí!",
    "english": "No problem!",
    "tags": [
      "everyday",
      "responses"
    ],
    "breakdown": [
      {
        "hanzi": "没",
        "pinyin": "méi",
        "meaning": "no, not have"
      },
      {
        "hanzi": "问题",
        "pinyin": "wèntí",
        "meaning": "problem, question"
      }
    ],
    "usage": "An upbeat way to accept a request or reassure someone that everything is fine.",
    "dialogue": [
      {
        "speaker": "A",
        "hanzi": "明天七点出发，行吗？",
        "pinyin": "Míngtiān qī diǎn chūfā, xíng ma?",
        "english": "Leaving at 7 tomorrow, is that okay?"
      },
      {
        "speaker": "B",
        "hanzi": "没问题！",
        "pinyin": "Méi wèntí!",
        "english": "No problem!"
      }
    ],
    "createdAt": "2026-12-07"
  },
  {
    "id": "phrase-everyday-24",
    "type": "phrase",
    "chinese": "真的吗？",
    "pinyin": "Zhēn de ma?",
    "english": "Really?",
    "tags": [
      "everyday",
      "responses"
    ],
    "breakdown": [
      {
        "hanzi": "真的",
        "pinyin": "zhēn de",
        "meaning": "really, true"
      },
      {
        "hanzi": "吗",
        "pinyin": "ma",
        "meaning": "question particle"
      }
    ],
    "usage": "A casual reaction showing surprise or checking if something is true.",
    "dialogue": [
      {
        "speaker": "A",
        "hanzi": "下个月我要去中国旅游。",
        "pinyin": "Xià gè yuè wǒ yào qù Zhōngguó lǚyóu.",
        "english": "Next month I'm traveling to China."
      },
      {
        "speaker": "B",
        "hanzi": "真的吗？太棒了！",
        "pinyin": "Zhēn de ma? Tài bàng le!",
        "english": "Really? That's awesome!"
      }
    ],
    "createdAt": "2026-12-07"
  },
  {
    "id": "phrase-everyday-25",
    "type": "phrase",
    "chinese": "太好了！",
    "pinyin": "Tài hǎo le!",
    "english": "That's great! / Awesome!",
    "tags": [
      "everyday",
      "responses"
    ],
    "breakdown": [
      {
        "hanzi": "太",
        "pinyin": "tài",
        "meaning": "too, so"
      },
      {
        "hanzi": "好",
        "pinyin": "hǎo",
        "meaning": "good"
      },
      {
        "hanzi": "了",
        "pinyin": "le",
        "meaning": "exclamatory particle"
      }
    ],
    "usage": "An enthusiastic reaction to good news or a welcome suggestion.",
    "dialogue": [
      {
        "speaker": "A",
        "hanzi": "今天我们提前下班。",
        "pinyin": "Jīntiān wǒmen tíqián xiàbān.",
        "english": "We're getting off work early today."
      },
      {
        "speaker": "B",
        "hanzi": "太好了！",
        "pinyin": "Tài hǎo le!",
        "english": "That's great!"
      }
    ],
    "createdAt": "2026-12-07"
  },
  {
    "id": "phrase-everyday-26",
    "type": "phrase",
    "chinese": "我不知道。",
    "pinyin": "Wǒ bù zhīdào.",
    "english": "I don't know.",
    "tags": [
      "everyday",
      "responses"
    ],
    "breakdown": [
      {
        "hanzi": "我",
        "pinyin": "wǒ",
        "meaning": "I"
      },
      {
        "hanzi": "不",
        "pinyin": "bù",
        "meaning": "not"
      },
      {
        "hanzi": "知道",
        "pinyin": "zhīdào",
        "meaning": "know"
      }
    ],
    "usage": "The direct, everyday way to say you don't know something.",
    "dialogue": [
      {
        "speaker": "A",
        "hanzi": "你知道他去哪儿了吗？",
        "pinyin": "Nǐ zhīdào tā qù nǎr le ma?",
        "english": "Do you know where he went?"
      },
      {
        "speaker": "B",
        "hanzi": "我不知道。",
        "pinyin": "Wǒ bù zhīdào.",
        "english": "I don't know."
      }
    ],
    "createdAt": "2026-12-07"
  },
  {
    "id": "phrase-everyday-27",
    "type": "phrase",
    "chinese": "随便。",
    "pinyin": "Suíbiàn.",
    "english": "Whatever / Anything is fine.",
    "tags": [
      "everyday",
      "responses"
    ],
    "breakdown": [
      {
        "hanzi": "随便",
        "pinyin": "suíbiàn",
        "meaning": "as you like, casual, whatever"
      }
    ],
    "usage": "Used casually with friends to mean you have no preference; keep your tone friendly so it doesn't sound dismissive.",
    "dialogue": [
      {
        "speaker": "A",
        "hanzi": "中午你想吃什么？",
        "pinyin": "Zhōngwǔ nǐ xiǎng chī shénme?",
        "english": "What do you want to eat for lunch?"
      },
      {
        "speaker": "B",
        "hanzi": "随便，我都行。",
        "pinyin": "Suíbiàn, wǒ dōu xíng.",
        "english": "Anything is fine, I'm good with whatever."
      }
    ],
    "createdAt": "2026-12-07"
  },
  {
    "id": "phrase-everyday-28",
    "type": "phrase",
    "chinese": "等一下。",
    "pinyin": "Děng yīxià.",
    "english": "Wait a second / Hold on.",
    "tags": [
      "everyday",
      "responses"
    ],
    "breakdown": [
      {
        "hanzi": "等",
        "pinyin": "děng",
        "meaning": "wait"
      },
      {
        "hanzi": "一下",
        "pinyin": "yīxià",
        "meaning": "a moment, a bit"
      }
    ],
    "usage": "A polite, natural way to ask someone to pause for a short moment.",
    "dialogue": [
      {
        "speaker": "A",
        "hanzi": "我们走吧！",
        "pinyin": "Wǒmen zǒu ba!",
        "english": "Let's go!"
      },
      {
        "speaker": "B",
        "hanzi": "等一下，我拿一下钥匙。",
        "pinyin": "Děng yīxià, wǒ ná yīxià yàoshi.",
        "english": "Wait a second, let me grab my keys."
      }
    ],
    "createdAt": "2026-12-07"
  },
  {
    "id": "phrase-everyday-29",
    "type": "phrase",
    "chinese": "你叫什么名字？",
    "pinyin": "Nǐ jiào shénme míngzi?",
    "english": "What is your name?",
    "tags": [
      "everyday",
      "introductions"
    ],
    "breakdown": [
      {
        "hanzi": "你",
        "pinyin": "nǐ",
        "meaning": "you"
      },
      {
        "hanzi": "叫",
        "pinyin": "jiào",
        "meaning": "be called"
      },
      {
        "hanzi": "什么",
        "pinyin": "shénme",
        "meaning": "what"
      },
      {
        "hanzi": "名字",
        "pinyin": "míngzi",
        "meaning": "name"
      }
    ],
    "usage": "The standard friendly way to ask someone's name when meeting peers or new acquaintances.",
    "dialogue": [
      {
        "speaker": "A",
        "hanzi": "你好，你叫什么名字？",
        "pinyin": "Nǐ hǎo, nǐ jiào shénme míngzi?",
        "english": "Hello, what is your name?"
      },
      {
        "speaker": "B",
        "hanzi": "我叫玛丽。",
        "pinyin": "Wǒ jiào Mǎlì.",
        "english": "My name is Marie."
      }
    ],
    "createdAt": "2026-12-07"
  },
  {
    "id": "phrase-everyday-30",
    "type": "phrase",
    "chinese": "我叫……",
    "pinyin": "Wǒ jiào...",
    "english": "My name is...",
    "tags": [
      "everyday",
      "introductions"
    ],
    "breakdown": [
      {
        "hanzi": "我",
        "pinyin": "wǒ",
        "meaning": "I"
      },
      {
        "hanzi": "叫",
        "pinyin": "jiào",
        "meaning": "am called"
      }
    ],
    "usage": "Follow with your name to introduce yourself in both casual and everyday settings.",
    "dialogue": [
      {
        "speaker": "A",
        "hanzi": "你叫什么名字？",
        "pinyin": "Nǐ jiào shénme míngzi?",
        "english": "What is your name?"
      },
      {
        "speaker": "B",
        "hanzi": "我叫李明。",
        "pinyin": "Wǒ jiào Lǐ Míng.",
        "english": "My name is Li Ming."
      }
    ],
    "createdAt": "2026-12-07"
  },
  {
    "id": "phrase-everyday-31",
    "type": "phrase",
    "chinese": "你是哪国人？",
    "pinyin": "Nǐ shì nǎ guó rén?",
    "english": "What country are you from?",
    "tags": [
      "everyday",
      "introductions"
    ],
    "breakdown": [
      {
        "hanzi": "你",
        "pinyin": "nǐ",
        "meaning": "you"
      },
      {
        "hanzi": "是",
        "pinyin": "shì",
        "meaning": "are"
      },
      {
        "hanzi": "哪",
        "pinyin": "nǎ",
        "meaning": "which"
      },
      {
        "hanzi": "国",
        "pinyin": "guó",
        "meaning": "country"
      },
      {
        "hanzi": "人",
        "pinyin": "rén",
        "meaning": "person"
      }
    ],
    "usage": "A common small-talk question when meeting someone from abroad.",
    "dialogue": [
      {
        "speaker": "A",
        "hanzi": "你是哪国人？",
        "pinyin": "Nǐ shì nǎ guó rén?",
        "english": "What country are you from?"
      },
      {
        "speaker": "B",
        "hanzi": "我是德国人。",
        "pinyin": "Wǒ shì Déguó rén.",
        "english": "I am German."
      }
    ],
    "createdAt": "2026-12-07"
  },
  {
    "id": "phrase-everyday-32",
    "type": "phrase",
    "chinese": "我是……人。",
    "pinyin": "Wǒ shì ... rén.",
    "english": "I am from... (nationality)",
    "tags": [
      "everyday",
      "introductions"
    ],
    "breakdown": [
      {
        "hanzi": "我",
        "pinyin": "wǒ",
        "meaning": "I"
      },
      {
        "hanzi": "是",
        "pinyin": "shì",
        "meaning": "am"
      },
      {
        "hanzi": "人",
        "pinyin": "rén",
        "meaning": "person"
      }
    ],
    "usage": "Place a country name before 人 to state your nationality, such as 德国人 (German) or 美国人 (American).",
    "dialogue": [
      {
        "speaker": "A",
        "hanzi": "你是哪国人？",
        "pinyin": "Nǐ shì nǎ guó rén?",
        "english": "What country are you from?"
      },
      {
        "speaker": "B",
        "hanzi": "我是美国人。",
        "pinyin": "Wǒ shì Měiguó rén.",
        "english": "I am American."
      }
    ],
    "createdAt": "2026-12-07"
  },
  {
    "id": "phrase-everyday-33",
    "type": "phrase",
    "chinese": "你住在哪里？",
    "pinyin": "Nǐ zhù zài nǎlǐ?",
    "english": "Where do you live?",
    "tags": [
      "everyday",
      "introductions"
    ],
    "breakdown": [
      {
        "hanzi": "你",
        "pinyin": "nǐ",
        "meaning": "you"
      },
      {
        "hanzi": "住",
        "pinyin": "zhù",
        "meaning": "live"
      },
      {
        "hanzi": "在",
        "pinyin": "zài",
        "meaning": "at, in"
      },
      {
        "hanzi": "哪里",
        "pinyin": "nǎlǐ",
        "meaning": "where"
      }
    ],
    "usage": "A friendly small-talk question asking what city or neighborhood someone lives in.",
    "dialogue": [
      {
        "speaker": "A",
        "hanzi": "你住在哪里？",
        "pinyin": "Nǐ zhù zài nǎlǐ?",
        "english": "Where do you live?"
      },
      {
        "speaker": "B",
        "hanzi": "我住在上海。",
        "pinyin": "Wǒ zhù zài Shànghǎi.",
        "english": "I live in Shanghai."
      }
    ],
    "createdAt": "2026-12-07"
  },
  {
    "id": "phrase-everyday-34",
    "type": "phrase",
    "chinese": "你做什么工作？",
    "pinyin": "Nǐ zuò shénme gōngzuò?",
    "english": "What do you do for work?",
    "tags": [
      "everyday",
      "introductions"
    ],
    "breakdown": [
      {
        "hanzi": "你",
        "pinyin": "nǐ",
        "meaning": "you"
      },
      {
        "hanzi": "做",
        "pinyin": "zuò",
        "meaning": "do"
      },
      {
        "hanzi": "什么",
        "pinyin": "shénme",
        "meaning": "what"
      },
      {
        "hanzi": "工作",
        "pinyin": "gōngzuò",
        "meaning": "work, job"
      }
    ],
    "usage": "A standard get-to-know-you question about someone's profession.",
    "dialogue": [
      {
        "speaker": "A",
        "hanzi": "你做什么工作？",
        "pinyin": "Nǐ zuò shénme gōngzuò?",
        "english": "What do you do for work?"
      },
      {
        "speaker": "B",
        "hanzi": "我是一名设计师。",
        "pinyin": "Wǒ shì yī míng shèjìshī.",
        "english": "I'm a designer."
      }
    ],
    "createdAt": "2026-12-07"
  },
  {
    "id": "phrase-everyday-35",
    "type": "phrase",
    "chinese": "我很好，你呢？",
    "pinyin": "Wǒ hěn hǎo, nǐ ne?",
    "english": "I'm very well, and you?",
    "tags": [
      "everyday",
      "introductions"
    ],
    "breakdown": [
      {
        "hanzi": "我",
        "pinyin": "wǒ",
        "meaning": "I"
      },
      {
        "hanzi": "很",
        "pinyin": "hěn",
        "meaning": "very"
      },
      {
        "hanzi": "好",
        "pinyin": "hǎo",
        "meaning": "good, well"
      },
      {
        "hanzi": "你",
        "pinyin": "nǐ",
        "meaning": "you"
      },
      {
        "hanzi": "呢",
        "pinyin": "ne",
        "meaning": "and... (question particle)"
      }
    ],
    "usage": "A polite reply when someone asks how you are doing, bouncing the question back.",
    "dialogue": [
      {
        "speaker": "A",
        "hanzi": "最近怎么样？",
        "pinyin": "Zuìjìn zěnmeyàng?",
        "english": "How have you been lately?"
      },
      {
        "speaker": "B",
        "hanzi": "我很好，你呢？",
        "pinyin": "Wǒ hěn hǎo, nǐ ne?",
        "english": "I'm very well, and you?"
      }
    ],
    "createdAt": "2026-12-07"
  },
  {
    "id": "phrase-everyday-36",
    "type": "phrase",
    "chinese": "我也是。",
    "pinyin": "Wǒ yě shì.",
    "english": "Me too.",
    "tags": [
      "everyday",
      "introductions"
    ],
    "breakdown": [
      {
        "hanzi": "我",
        "pinyin": "wǒ",
        "meaning": "I"
      },
      {
        "hanzi": "也",
        "pinyin": "yě",
        "meaning": "also, too"
      },
      {
        "hanzi": "是",
        "pinyin": "shì",
        "meaning": "am, be"
      }
    ],
    "usage": "A quick, natural way to agree or share the same feeling or situation.",
    "dialogue": [
      {
        "speaker": "A",
        "hanzi": "我今天好累啊。",
        "pinyin": "Wǒ jīntiān hǎo lèi a.",
        "english": "I'm so tired today."
      },
      {
        "speaker": "B",
        "hanzi": "我也是。",
        "pinyin": "Wǒ yě shì.",
        "english": "Me too."
      }
    ],
    "createdAt": "2026-12-07"
  },
  {
    "id": "phrase-everyday-37",
    "type": "phrase",
    "chinese": "我很喜欢这里。",
    "pinyin": "Wǒ hěn xǐhuan zhèlǐ.",
    "english": "I really like it here.",
    "tags": [
      "everyday",
      "introductions"
    ],
    "breakdown": [
      {
        "hanzi": "我",
        "pinyin": "wǒ",
        "meaning": "I"
      },
      {
        "hanzi": "很",
        "pinyin": "hěn",
        "meaning": "very"
      },
      {
        "hanzi": "喜欢",
        "pinyin": "xǐhuan",
        "meaning": "like"
      },
      {
        "hanzi": "这里",
        "pinyin": "zhèlǐ",
        "meaning": "here"
      }
    ],
    "usage": "A warm compliment about a city, café, or someone's home.",
    "dialogue": [
      {
        "speaker": "A",
        "hanzi": "你觉得这家咖啡店怎么样？",
        "pinyin": "Nǐ juéde zhè jiā kāfēidiàn zěnmeyàng?",
        "english": "What do you think of this café?"
      },
      {
        "speaker": "B",
        "hanzi": "我很喜欢这里。",
        "pinyin": "Wǒ hěn xǐhuan zhèlǐ.",
        "english": "I really like it here."
      }
    ],
    "createdAt": "2026-12-07"
  },
  {
    "id": "phrase-everyday-38",
    "type": "phrase",
    "chinese": "你会说英语吗？",
    "pinyin": "Nǐ huì shuō Yīngyǔ ma?",
    "english": "Do you speak English?",
    "tags": [
      "everyday",
      "language"
    ],
    "breakdown": [
      {
        "hanzi": "你",
        "pinyin": "nǐ",
        "meaning": "you"
      },
      {
        "hanzi": "会",
        "pinyin": "huì",
        "meaning": "can, know how to"
      },
      {
        "hanzi": "说",
        "pinyin": "shuō",
        "meaning": "speak"
      },
      {
        "hanzi": "英语",
        "pinyin": "Yīngyǔ",
        "meaning": "English"
      },
      {
        "hanzi": "吗",
        "pinyin": "ma",
        "meaning": "question particle"
      }
    ],
    "usage": "A helpful question when you need to switch to English for something complicated.",
    "dialogue": [
      {
        "speaker": "A",
        "hanzi": "请问，你会说英语吗？",
        "pinyin": "Qǐngwèn, nǐ huì shuō Yīngyǔ ma?",
        "english": "Excuse me, do you speak English?"
      },
      {
        "speaker": "B",
        "hanzi": "会说一点儿。",
        "pinyin": "Huì shuō yīdiǎnr.",
        "english": "I speak a little."
      }
    ],
    "createdAt": "2026-12-07"
  },
  {
    "id": "phrase-everyday-39",
    "type": "phrase",
    "chinese": "我会说一点儿中文。",
    "pinyin": "Wǒ huì shuō yīdiǎnr Zhōngwén.",
    "english": "I can speak a little Chinese.",
    "tags": [
      "everyday",
      "language"
    ],
    "breakdown": [
      {
        "hanzi": "我",
        "pinyin": "wǒ",
        "meaning": "I"
      },
      {
        "hanzi": "会",
        "pinyin": "huì",
        "meaning": "can"
      },
      {
        "hanzi": "说",
        "pinyin": "shuō",
        "meaning": "speak"
      },
      {
        "hanzi": "一点儿",
        "pinyin": "yīdiǎnr",
        "meaning": "a little"
      },
      {
        "hanzi": "中文",
        "pinyin": "Zhōngwén",
        "meaning": "Chinese"
      }
    ],
    "usage": "A modest, friendly way to let locals know you're learning Chinese.",
    "dialogue": [
      {
        "speaker": "A",
        "hanzi": "你会说中文吗？",
        "pinyin": "Nǐ huì shuō Zhōngwén ma?",
        "english": "Do you speak Chinese?"
      },
      {
        "speaker": "B",
        "hanzi": "我会说一点儿中文。",
        "pinyin": "Wǒ huì shuō yīdiǎnr Zhōngwén.",
        "english": "I can speak a little Chinese."
      }
    ],
    "createdAt": "2026-12-07"
  },
  {
    "id": "phrase-everyday-40",
    "type": "phrase",
    "chinese": "请说慢一点。",
    "pinyin": "Qǐng shuō màn yīdiǎn.",
    "english": "Please speak a little slower.",
    "tags": [
      "everyday",
      "language"
    ],
    "breakdown": [
      {
        "hanzi": "请",
        "pinyin": "qǐng",
        "meaning": "please"
      },
      {
        "hanzi": "说",
        "pinyin": "shuō",
        "meaning": "speak"
      },
      {
        "hanzi": "慢",
        "pinyin": "màn",
        "meaning": "slow"
      },
      {
        "hanzi": "一点",
        "pinyin": "yīdiǎn",
        "meaning": "a little"
      }
    ],
    "usage": "Very useful when a native speaker is talking too fast for you to follow.",
    "dialogue": [
      {
        "speaker": "A",
        "hanzi": "不好意思，请说慢一点。",
        "pinyin": "Bù hǎoyìsi, qǐng shuō màn yīdiǎn.",
        "english": "Excuse me, please speak a little slower."
      },
      {
        "speaker": "B",
        "hanzi": "好的，没问题。",
        "pinyin": "Hǎo de, méi wèntí.",
        "english": "Sure, no problem."
      }
    ],
    "createdAt": "2026-12-07"
  },
  {
    "id": "phrase-everyday-41",
    "type": "phrase",
    "chinese": "这个用中文怎么说？",
    "pinyin": "Zhège yòng Zhōngwén zěnme shuō?",
    "english": "How do you say this in Chinese?",
    "tags": [
      "everyday",
      "language"
    ],
    "breakdown": [
      {
        "hanzi": "这个",
        "pinyin": "zhège",
        "meaning": "this"
      },
      {
        "hanzi": "用",
        "pinyin": "yòng",
        "meaning": "using, in"
      },
      {
        "hanzi": "中文",
        "pinyin": "Zhōngwén",
        "meaning": "Chinese"
      },
      {
        "hanzi": "怎么",
        "pinyin": "zěnme",
        "meaning": "how"
      },
      {
        "hanzi": "说",
        "pinyin": "shuō",
        "meaning": "say"
      }
    ],
    "usage": "Great for learning new words on the spot while pointing at an object or picture.",
    "dialogue": [
      {
        "speaker": "A",
        "hanzi": "这个用中文怎么说？",
        "pinyin": "Zhège yòng Zhōngwén zěnme shuō?",
        "english": "How do you say this in Chinese?"
      },
      {
        "speaker": "B",
        "hanzi": "这个叫“筷子”。",
        "pinyin": "Zhège jiào 'kuàizi'.",
        "english": "This is called 'kuàizi' (chopsticks)."
      }
    ],
    "createdAt": "2026-12-07"
  },
  {
    "id": "phrase-everyday-42",
    "type": "phrase",
    "chinese": "这是什么意思？",
    "pinyin": "Zhè shì shénme yìsi?",
    "english": "What does this mean?",
    "tags": [
      "everyday",
      "language"
    ],
    "breakdown": [
      {
        "hanzi": "这",
        "pinyin": "zhè",
        "meaning": "this"
      },
      {
        "hanzi": "是",
        "pinyin": "shì",
        "meaning": "is"
      },
      {
        "hanzi": "什么",
        "pinyin": "shénme",
        "meaning": "what"
      },
      {
        "hanzi": "意思",
        "pinyin": "yìsi",
        "meaning": "meaning"
      }
    ],
    "usage": "Ask this when you see an unfamiliar sign, word, or expression.",
    "dialogue": [
      {
        "speaker": "A",
        "hanzi": "请问，这是什么意思？",
        "pinyin": "Qǐngwèn, zhè shì shénme yìsi?",
        "english": "Excuse me, what does this mean?"
      },
      {
        "speaker": "B",
        "hanzi": "意思是“出口”。",
        "pinyin": "Yìsi shì 'chūkǒu'.",
        "english": "It means 'exit'."
      }
    ],
    "createdAt": "2026-12-07"
  },
  {
    "id": "phrase-everyday-43",
    "type": "phrase",
    "chinese": "你可以写下来吗？",
    "pinyin": "Nǐ kěyǐ xiě xiàlái ma?",
    "english": "Could you write it down?",
    "tags": [
      "everyday",
      "language"
    ],
    "breakdown": [
      {
        "hanzi": "你",
        "pinyin": "nǐ",
        "meaning": "you"
      },
      {
        "hanzi": "可以",
        "pinyin": "kěyǐ",
        "meaning": "can, could"
      },
      {
        "hanzi": "写",
        "pinyin": "xiě",
        "meaning": "write"
      },
      {
        "hanzi": "下来",
        "pinyin": "xiàlái",
        "meaning": "down"
      },
      {
        "hanzi": "吗",
        "pinyin": "ma",
        "meaning": "question particle"
      }
    ],
    "usage": "Handy when you want to look up an address, name, or new word on your phone.",
    "dialogue": [
      {
        "speaker": "A",
        "hanzi": "你可以写下来吗？",
        "pinyin": "Nǐ kěyǐ xiě xiàlái ma?",
        "english": "Could you write it down?"
      },
      {
        "speaker": "B",
        "hanzi": "好的，我写给你。",
        "pinyin": "Hǎo de, wǒ xiě gěi nǐ.",
        "english": "Sure, I'll write it for you."
      }
    ],
    "createdAt": "2026-12-07"
  },
  {
    "id": "phrase-everyday-44",
    "type": "phrase",
    "chinese": "请问……",
    "pinyin": "Qǐngwèn...",
    "english": "Excuse me, may I ask...",
    "tags": [
      "everyday",
      "language"
    ],
    "breakdown": [
      {
        "hanzi": "请",
        "pinyin": "qǐng",
        "meaning": "please"
      },
      {
        "hanzi": "问",
        "pinyin": "wèn",
        "meaning": "ask"
      }
    ],
    "usage": "The best polite opener before asking a stranger or staff member any question.",
    "dialogue": [
      {
        "speaker": "A",
        "hanzi": "请问，地铁站在哪里？",
        "pinyin": "Qǐngwèn, dìtiězhàn zài nǎlǐ?",
        "english": "Excuse me, where is the subway station?"
      },
      {
        "speaker": "B",
        "hanzi": "就在前面左转。",
        "pinyin": "Jiù zài qiánmiàn zuǒ zhuǎn.",
        "english": "Right ahead, turn left."
      }
    ],
    "createdAt": "2026-12-07"
  },
  {
    "id": "phrase-everyday-45",
    "type": "phrase",
    "chinese": "我明白了。",
    "pinyin": "Wǒ míngbai le.",
    "english": "I understand / Got it.",
    "tags": [
      "everyday",
      "language"
    ],
    "breakdown": [
      {
        "hanzi": "我",
        "pinyin": "wǒ",
        "meaning": "I"
      },
      {
        "hanzi": "明白",
        "pinyin": "míngbai",
        "meaning": "understand"
      },
      {
        "hanzi": "了",
        "pinyin": "le",
        "meaning": "change-of-state particle"
      }
    ],
    "usage": "Used to confirm that something just clicked or you understood an explanation.",
    "dialogue": [
      {
        "speaker": "A",
        "hanzi": "先刷卡，再按绿色按钮。",
        "pinyin": "Xiān shuākǎ, zài àn lǜsè ànniǔ.",
        "english": "Tap your card first, then press the green button."
      },
      {
        "speaker": "B",
        "hanzi": "哦，我明白了，谢谢！",
        "pinyin": "Ó, wǒ míngbai le, xièxie!",
        "english": "Oh, I got it, thank you!"
      }
    ],
    "createdAt": "2026-12-07"
  },
  {
    "id": "phrase-everyday-46",
    "type": "phrase",
    "chinese": "……在哪里？",
    "pinyin": "... zài nǎlǐ?",
    "english": "Where is...?",
    "tags": [
      "everyday",
      "directions"
    ],
    "breakdown": [
      {
        "hanzi": "在",
        "pinyin": "zài",
        "meaning": "be at, located in"
      },
      {
        "hanzi": "哪里",
        "pinyin": "nǎlǐ",
        "meaning": "where"
      }
    ],
    "usage": "Put any place or object before 在哪里？ to ask where it is (in northern China, 在哪儿 zài nǎr is also common).",
    "dialogue": [
      {
        "speaker": "A",
        "hanzi": "请问，出口在哪里？",
        "pinyin": "Qǐngwèn, chūkǒu zài nǎlǐ?",
        "english": "Excuse me, where is the exit?"
      },
      {
        "speaker": "B",
        "hanzi": "就在右手边。",
        "pinyin": "Jiù zài yòushǒubiān.",
        "english": "Right on the right-hand side."
      }
    ],
    "createdAt": "2026-12-07"
  },
  {
    "id": "phrase-everyday-47",
    "type": "phrase",
    "chinese": "洗手间在哪里？",
    "pinyin": "Xǐshǒujiān zài nǎlǐ?",
    "english": "Where is the restroom?",
    "tags": [
      "everyday",
      "directions"
    ],
    "breakdown": [
      {
        "hanzi": "洗手间",
        "pinyin": "xǐshǒujiān",
        "meaning": "restroom"
      },
      {
        "hanzi": "在",
        "pinyin": "zài",
        "meaning": "be at"
      },
      {
        "hanzi": "哪里",
        "pinyin": "nǎlǐ",
        "meaning": "where"
      }
    ],
    "usage": "The polite, standard way to ask for the restroom in restaurants, malls, and public places.",
    "dialogue": [
      {
        "speaker": "A",
        "hanzi": "请问，洗手间在哪里？",
        "pinyin": "Qǐngwèn, xǐshǒujiān zài nǎlǐ?",
        "english": "Excuse me, where is the restroom?"
      },
      {
        "speaker": "B",
        "hanzi": "一直走，在左边。",
        "pinyin": "Yīzhí zǒu, zài zuǒbiān.",
        "english": "Go straight ahead, it's on the left."
      }
    ],
    "createdAt": "2026-12-07"
  },
  {
    "id": "phrase-everyday-48",
    "type": "phrase",
    "chinese": "去……怎么走？",
    "pinyin": "Qù ... zěnme zǒu?",
    "english": "How do I get to...?",
    "tags": [
      "everyday",
      "directions"
    ],
    "breakdown": [
      {
        "hanzi": "去",
        "pinyin": "qù",
        "meaning": "go to"
      },
      {
        "hanzi": "怎么",
        "pinyin": "zěnme",
        "meaning": "how"
      },
      {
        "hanzi": "走",
        "pinyin": "zǒu",
        "meaning": "walk, go"
      }
    ],
    "usage": "Insert a destination in the middle to ask for walking or transit directions.",
    "dialogue": [
      {
        "speaker": "A",
        "hanzi": "请问，去火车站怎么走？",
        "pinyin": "Qǐngwèn, qù huǒchēzhàn zěnme zǒu?",
        "english": "Excuse me, how do I get to the train station?"
      },
      {
        "speaker": "B",
        "hanzi": "往前走十分钟就到了。",
        "pinyin": "Wǎng qián zǒu shí fēnzhōng jiù dào le.",
        "english": "Walk straight for ten minutes and you're there."
      }
    ],
    "createdAt": "2026-12-07"
  },
  {
    "id": "phrase-everyday-49",
    "type": "phrase",
    "chinese": "我想去这里。",
    "pinyin": "Wǒ xiǎng qù zhèlǐ.",
    "english": "I want to go here.",
    "tags": [
      "everyday",
      "directions"
    ],
    "breakdown": [
      {
        "hanzi": "我",
        "pinyin": "wǒ",
        "meaning": "I"
      },
      {
        "hanzi": "想",
        "pinyin": "xiǎng",
        "meaning": "want to"
      },
      {
        "hanzi": "去",
        "pinyin": "qù",
        "meaning": "go"
      },
      {
        "hanzi": "这里",
        "pinyin": "zhèlǐ",
        "meaning": "here"
      }
    ],
    "usage": "Super useful when showing a map or address on your phone to a taxi driver or passerby.",
    "dialogue": [
      {
        "speaker": "A",
        "hanzi": "师傅，我想去这里。",
        "pinyin": "Shīfu, wǒ xiǎng qù zhèlǐ.",
        "english": "Driver, I want to go here."
      },
      {
        "speaker": "B",
        "hanzi": "好的，上车吧。",
        "pinyin": "Hǎo de, shàngchē ba.",
        "english": "Okay, hop in."
      }
    ],
    "createdAt": "2026-12-07"
  },
  {
    "id": "phrase-everyday-50",
    "type": "phrase",
    "chinese": "一直走。",
    "pinyin": "Yīzhí zǒu.",
    "english": "Go straight ahead.",
    "tags": [
      "everyday",
      "directions"
    ],
    "breakdown": [
      {
        "hanzi": "一直",
        "pinyin": "yīzhí",
        "meaning": "straight, continuously"
      },
      {
        "hanzi": "走",
        "pinyin": "zǒu",
        "meaning": "walk, go"
      }
    ],
    "usage": "A core direction phrase you will hear constantly when asking for the way.",
    "dialogue": [
      {
        "speaker": "A",
        "hanzi": "请问银行怎么走？",
        "pinyin": "Qǐngwèn yínháng zěnme zǒu?",
        "english": "Excuse me, how do I get to the bank?"
      },
      {
        "speaker": "B",
        "hanzi": "一直走就看到了。",
        "pinyin": "Yīzhí zǒu jiù kàndào le.",
        "english": "Go straight ahead and you'll see it."
      }
    ],
    "createdAt": "2026-12-07"
  },
  {
    "id": "phrase-everyday-51",
    "type": "phrase",
    "chinese": "向左转 / 向右转。",
    "pinyin": "Xiàng zuǒ zhuǎn / Xiàng yòu zhuǎn.",
    "english": "Turn left / Turn right.",
    "tags": [
      "everyday",
      "directions"
    ],
    "breakdown": [
      {
        "hanzi": "向",
        "pinyin": "xiàng",
        "meaning": "toward"
      },
      {
        "hanzi": "左",
        "pinyin": "zuǒ",
        "meaning": "left"
      },
      {
        "hanzi": "右",
        "pinyin": "yòu",
        "meaning": "right"
      },
      {
        "hanzi": "转",
        "pinyin": "zhuǎn",
        "meaning": "turn"
      }
    ],
    "usage": "Standard direction phrases used by both people and GPS navigation.",
    "dialogue": [
      {
        "speaker": "A",
        "hanzi": "前面路口怎么走？",
        "pinyin": "Qiánmiàn lùkǒu zěnme zǒu?",
        "english": "Which way at the intersection ahead?"
      },
      {
        "speaker": "B",
        "hanzi": "先向左转，再向右转。",
        "pinyin": "Xiān xiàng zuǒ zhuǎn, zài xiàng yòu zhuǎn.",
        "english": "Turn left first, then turn right."
      }
    ],
    "createdAt": "2026-12-07"
  },
  {
    "id": "phrase-everyday-52",
    "type": "phrase",
    "chinese": "远吗？",
    "pinyin": "Yuǎn ma?",
    "english": "Is it far?",
    "tags": [
      "everyday",
      "directions"
    ],
    "breakdown": [
      {
        "hanzi": "远",
        "pinyin": "yuǎn",
        "meaning": "far"
      },
      {
        "hanzi": "吗",
        "pinyin": "ma",
        "meaning": "question particle"
      }
    ],
    "usage": "A quick follow-up question when deciding whether to walk or take a taxi.",
    "dialogue": [
      {
        "speaker": "A",
        "hanzi": "去博物馆远吗？",
        "pinyin": "Qù bówùguǎn yuǎn ma?",
        "english": "Is it far to the museum?"
      },
      {
        "speaker": "B",
        "hanzi": "不远，走五分钟就到。",
        "pinyin": "Bù yuǎn, zǒu wǔ fēnzhōng jiù dào.",
        "english": "Not far, a five-minute walk."
      }
    ],
    "createdAt": "2026-12-07"
  },
  {
    "id": "phrase-everyday-53",
    "type": "phrase",
    "chinese": "很近。",
    "pinyin": "Hěn jìn.",
    "english": "It's very close.",
    "tags": [
      "everyday",
      "directions"
    ],
    "breakdown": [
      {
        "hanzi": "很",
        "pinyin": "hěn",
        "meaning": "very"
      },
      {
        "hanzi": "近",
        "pinyin": "jìn",
        "meaning": "close, near"
      }
    ],
    "usage": "Used to describe a nearby place that is easy to reach.",
    "dialogue": [
      {
        "speaker": "A",
        "hanzi": "你的酒店离这里远吗？",
        "pinyin": "Nǐ de jiǔdiàn lí zhèlǐ yuǎn ma?",
        "english": "Is your hotel far from here?"
      },
      {
        "speaker": "B",
        "hanzi": "很近，就在对面。",
        "pinyin": "Hěn jìn, jiù zài duìmiàn.",
        "english": "It's very close, right across the street."
      }
    ],
    "createdAt": "2026-12-07"
  },
  {
    "id": "phrase-everyday-54",
    "type": "phrase",
    "chinese": "地铁站在哪里？",
    "pinyin": "Dìtiězhàn zài nǎlǐ?",
    "english": "Where is the subway station?",
    "tags": [
      "everyday",
      "directions"
    ],
    "breakdown": [
      {
        "hanzi": "地铁站",
        "pinyin": "dìtiězhàn",
        "meaning": "subway station"
      },
      {
        "hanzi": "在",
        "pinyin": "zài",
        "meaning": "be at"
      },
      {
        "hanzi": "哪里",
        "pinyin": "nǎlǐ",
        "meaning": "where"
      }
    ],
    "usage": "An essential transit question in any major Chinese city.",
    "dialogue": [
      {
        "speaker": "A",
        "hanzi": "请问，地铁站在哪里？",
        "pinyin": "Qǐngwèn, dìtiězhàn zài nǎlǐ?",
        "english": "Excuse me, where is the subway station?"
      },
      {
        "speaker": "B",
        "hanzi": "往前走两百米就是。",
        "pinyin": "Wǎng qián zǒu liǎngbǎi mǐ jiù shì.",
        "english": "Walk 200 meters straight ahead and it's right there."
      }
    ],
    "createdAt": "2026-12-07"
  },
  {
    "id": "phrase-everyday-55",
    "type": "phrase",
    "chinese": "到了吗？",
    "pinyin": "Dào le ma?",
    "english": "Have we arrived?",
    "tags": [
      "everyday",
      "directions"
    ],
    "breakdown": [
      {
        "hanzi": "到",
        "pinyin": "dào",
        "meaning": "arrive"
      },
      {
        "hanzi": "了",
        "pinyin": "le",
        "meaning": "completion particle"
      },
      {
        "hanzi": "吗",
        "pinyin": "ma",
        "meaning": "question particle"
      }
    ],
    "usage": "Ask a driver, friend, or guide when you think you've reached your destination.",
    "dialogue": [
      {
        "speaker": "A",
        "hanzi": "到了吗？",
        "pinyin": "Dào le ma?",
        "english": "Have we arrived?"
      },
      {
        "speaker": "B",
        "hanzi": "快到了，还有两分钟。",
        "pinyin": "Kuài dào le, hái yǒu liǎng fēnzhōng.",
        "english": "Almost there, two more minutes."
      }
    ],
    "createdAt": "2026-12-07"
  },
  {
    "id": "phrase-everyday-56",
    "type": "phrase",
    "chinese": "服务员！",
    "pinyin": "Fúwùyuán!",
    "english": "Waiter / Server!",
    "tags": [
      "everyday",
      "food"
    ],
    "breakdown": [
      {
        "hanzi": "服务员",
        "pinyin": "fúwùyuán",
        "meaning": "waiter, server, attendant"
      }
    ],
    "usage": "The completely normal, polite way to call over a server in a Chinese restaurant.",
    "dialogue": [
      {
        "speaker": "A",
        "hanzi": "服务员！我们可以点菜了。",
        "pinyin": "Fúwùyuán! Wǒmen kěyǐ diǎncài le.",
        "english": "Server! We're ready to order."
      },
      {
        "speaker": "B",
        "hanzi": "来了，马上过来！",
        "pinyin": "Lái le, mǎshàng guòlái!",
        "english": "Coming right over!"
      }
    ],
    "createdAt": "2026-12-07"
  },
  {
    "id": "phrase-everyday-57",
    "type": "phrase",
    "chinese": "请给我菜单。",
    "pinyin": "Qǐng gěi wǒ càidān.",
    "english": "Menu, please.",
    "tags": [
      "everyday",
      "food"
    ],
    "breakdown": [
      {
        "hanzi": "请",
        "pinyin": "qǐng",
        "meaning": "please"
      },
      {
        "hanzi": "给",
        "pinyin": "gěi",
        "meaning": "give"
      },
      {
        "hanzi": "我",
        "pinyin": "wǒ",
        "meaning": "me"
      },
      {
        "hanzi": "菜单",
        "pinyin": "càidān",
        "meaning": "menu"
      }
    ],
    "usage": "A polite way to ask for a paper menu when sitting down at a restaurant.",
    "dialogue": [
      {
        "speaker": "A",
        "hanzi": "你好，请给我菜单。",
        "pinyin": "Nǐ hǎo, qǐng gěi wǒ càidān.",
        "english": "Hello, menu please."
      },
      {
        "speaker": "B",
        "hanzi": "好的，请稍等。",
        "pinyin": "Hǎo de, qǐng shāoděng.",
        "english": "Sure, one moment please."
      }
    ],
    "createdAt": "2026-12-07"
  },
  {
    "id": "phrase-everyday-58",
    "type": "phrase",
    "chinese": "我要这个。",
    "pinyin": "Wǒ yào zhège.",
    "english": "I'd like this one.",
    "tags": [
      "everyday",
      "food"
    ],
    "breakdown": [
      {
        "hanzi": "我",
        "pinyin": "wǒ",
        "meaning": "I"
      },
      {
        "hanzi": "要",
        "pinyin": "yào",
        "meaning": "want"
      },
      {
        "hanzi": "这个",
        "pinyin": "zhège",
        "meaning": "this one"
      }
    ],
    "usage": "Simple and natural when ordering food or buying something while pointing at it.",
    "dialogue": [
      {
        "speaker": "A",
        "hanzi": "您想点什么？",
        "pinyin": "Nín xiǎng diǎn shénme?",
        "english": "What would you like to order?"
      },
      {
        "speaker": "B",
        "hanzi": "我要这个，谢谢。",
        "pinyin": "Wǒ yào zhège, xièxie.",
        "english": "I'd like this one, thank you."
      }
    ],
    "createdAt": "2026-12-07"
  },
  {
    "id": "phrase-everyday-59",
    "type": "phrase",
    "chinese": "请给我一杯水。",
    "pinyin": "Qǐng gěi wǒ yī bēi shuǐ.",
    "english": "Please give me a glass of water.",
    "tags": [
      "everyday",
      "food"
    ],
    "breakdown": [
      {
        "hanzi": "请",
        "pinyin": "qǐng",
        "meaning": "please"
      },
      {
        "hanzi": "给",
        "pinyin": "gěi",
        "meaning": "give"
      },
      {
        "hanzi": "我",
        "pinyin": "wǒ",
        "meaning": "me"
      },
      {
        "hanzi": "一杯",
        "pinyin": "yī bēi",
        "meaning": "a glass/cup of"
      },
      {
        "hanzi": "水",
        "pinyin": "shuǐ",
        "meaning": "water"
      }
    ],
    "usage": "A polite restaurant or café request; add 冰 (ice) or 热 (hot) before 水 if you have a preference.",
    "dialogue": [
      {
        "speaker": "A",
        "hanzi": "服务员，请给我一杯水。",
        "pinyin": "Fúwùyuán, qǐng gěi wǒ yī bēi shuǐ.",
        "english": "Server, please give me a glass of water."
      },
      {
        "speaker": "B",
        "hanzi": "好的，要温水还是冰水？",
        "pinyin": "Hǎo de, yào wēnshuǐ háishi bīngshuǐ?",
        "english": "Sure, warm water or ice water?"
      }
    ],
    "createdAt": "2026-12-07"
  },
  {
    "id": "phrase-everyday-60",
    "type": "phrase",
    "chinese": "不要辣。",
    "pinyin": "Bù yào là.",
    "english": "Not spicy, please.",
    "tags": [
      "everyday",
      "food"
    ],
    "breakdown": [
      {
        "hanzi": "不要",
        "pinyin": "bù yào",
        "meaning": "don't want"
      },
      {
        "hanzi": "辣",
        "pinyin": "là",
        "meaning": "spicy"
      }
    ],
    "usage": "Very useful when ordering food in China; say 微辣 (wēi là) if you want it mildly spicy.",
    "dialogue": [
      {
        "speaker": "A",
        "hanzi": "这碗面要辣吗？",
        "pinyin": "Zhè wǎn miàn yào là ma?",
        "english": "Would you like this bowl of noodles spicy?"
      },
      {
        "speaker": "B",
        "hanzi": "不要辣，谢谢。",
        "pinyin": "Bù yào là, xièxie.",
        "english": "Not spicy, thank you."
      }
    ],
    "createdAt": "2026-12-07"
  },
  {
    "id": "phrase-everyday-61",
    "type": "phrase",
    "chinese": "我不吃肉。",
    "pinyin": "Wǒ bù chī ròu.",
    "english": "I don't eat meat.",
    "tags": [
      "everyday",
      "food"
    ],
    "breakdown": [
      {
        "hanzi": "我",
        "pinyin": "wǒ",
        "meaning": "I"
      },
      {
        "hanzi": "不",
        "pinyin": "bù",
        "meaning": "not"
      },
      {
        "hanzi": "吃",
        "pinyin": "chī",
        "meaning": "eat"
      },
      {
        "hanzi": "肉",
        "pinyin": "ròu",
        "meaning": "meat"
      }
    ],
    "usage": "Clear way to state a dietary preference; you can also say 我吃素 (Wǒ chī sù) for 'I'm vegetarian'.",
    "dialogue": [
      {
        "speaker": "A",
        "hanzi": "这个菜里有肉吗？我不吃肉。",
        "pinyin": "Zhège cài lǐ yǒu ròu ma? Wǒ bù chī ròu.",
        "english": "Does this dish have meat? I don't eat meat."
      },
      {
        "speaker": "B",
        "hanzi": "没有，这是纯素菜。",
        "pinyin": "Méiyǒu, zhè shì chún sùcài.",
        "english": "No, it's completely vegetarian."
      }
    ],
    "createdAt": "2026-12-07"
  },
  {
    "id": "phrase-everyday-62",
    "type": "phrase",
    "chinese": "很好吃！",
    "pinyin": "Hěn hǎochī!",
    "english": "It's delicious!",
    "tags": [
      "everyday",
      "food"
    ],
    "breakdown": [
      {
        "hanzi": "很",
        "pinyin": "hěn",
        "meaning": "very"
      },
      {
        "hanzi": "好吃",
        "pinyin": "hǎochī",
        "meaning": "delicious (for food)"
      }
    ],
    "usage": "Use for food to compliment a meal or chef; for drinks, swap 吃 for 喝 (很好喝 hěn hǎohē).",
    "dialogue": [
      {
        "speaker": "A",
        "hanzi": "这个饺子怎么样？",
        "pinyin": "Zhège jiǎozi zěnmeyàng?",
        "english": "How are these dumplings?"
      },
      {
        "speaker": "B",
        "hanzi": "很好吃！",
        "pinyin": "Hěn hǎochī!",
        "english": "They're delicious!"
      }
    ],
    "createdAt": "2026-12-07"
  },
  {
    "id": "phrase-everyday-63",
    "type": "phrase",
    "chinese": "干杯！",
    "pinyin": "Gānbēi!",
    "english": "Cheers!",
    "tags": [
      "everyday",
      "food"
    ],
    "breakdown": [
      {
        "hanzi": "干",
        "pinyin": "gān",
        "meaning": "dry, empty"
      },
      {
        "hanzi": "杯",
        "pinyin": "bēi",
        "meaning": "cup, glass"
      }
    ],
    "usage": "Literally 'dry the glass' — said when clinking glasses for a toast.",
    "dialogue": [
      {
        "speaker": "A",
        "hanzi": "为了我们的友谊，干杯！",
        "pinyin": "Wèile wǒmen de yǒuyì, gānbēi!",
        "english": "To our friendship, cheers!"
      },
      {
        "speaker": "B",
        "hanzi": "干杯！",
        "pinyin": "Gānbēi!",
        "english": "Cheers!"
      }
    ],
    "createdAt": "2026-12-07"
  },
  {
    "id": "phrase-everyday-64",
    "type": "phrase",
    "chinese": "打包。",
    "pinyin": "Dǎbāo.",
    "english": "Takeaway / To go / Wrap up leftovers.",
    "tags": [
      "everyday",
      "food"
    ],
    "breakdown": [
      {
        "hanzi": "打包",
        "pinyin": "dǎbāo",
        "meaning": "pack up, takeaway"
      }
    ],
    "usage": "Say this when ordering food to go or asking to box up leftovers after a meal.",
    "dialogue": [
      {
        "speaker": "A",
        "hanzi": "在这里吃还是打包？",
        "pinyin": "Zài zhèlǐ chī háishi dǎbāo?",
        "english": "For here or to go?"
      },
      {
        "speaker": "B",
        "hanzi": "打包，谢谢。",
        "pinyin": "Dǎbāo, xièxie.",
        "english": "To go, thank you."
      }
    ],
    "createdAt": "2026-12-07"
  },
  {
    "id": "phrase-everyday-65",
    "type": "phrase",
    "chinese": "买单！",
    "pinyin": "Mǎidān!",
    "english": "Check / Bill, please!",
    "tags": [
      "everyday",
      "food"
    ],
    "breakdown": [
      {
        "hanzi": "买",
        "pinyin": "mǎi",
        "meaning": "buy, pay"
      },
      {
        "hanzi": "单",
        "pinyin": "dān",
        "meaning": "bill, check"
      }
    ],
    "usage": "The most common phrase to ask for the bill at a restaurant (结账 jiézhàng is also widely used).",
    "dialogue": [
      {
        "speaker": "A",
        "hanzi": "服务员，买单！",
        "pinyin": "Fúwùyuán, mǎidān!",
        "english": "Server, check please!"
      },
      {
        "speaker": "B",
        "hanzi": "好的，一共一百二十块。",
        "pinyin": "Hǎo de, yīgòng yībǎi èrshí kuài.",
        "english": "Sure, the total is 120 yuan."
      }
    ],
    "createdAt": "2026-12-07"
  },
  {
    "id": "phrase-everyday-66",
    "type": "phrase",
    "chinese": "一共多少钱？",
    "pinyin": "Yīgòng duōshao qián?",
    "english": "How much is it in total?",
    "tags": [
      "everyday",
      "shopping"
    ],
    "breakdown": [
      {
        "hanzi": "一共",
        "pinyin": "yīgòng",
        "meaning": "in total, altogether"
      },
      {
        "hanzi": "多少",
        "pinyin": "duōshao",
        "meaning": "how much"
      },
      {
        "hanzi": "钱",
        "pinyin": "qián",
        "meaning": "money"
      }
    ],
    "usage": "Used at checkout when buying multiple items or paying a restaurant bill.",
    "dialogue": [
      {
        "speaker": "A",
        "hanzi": "这些一共多少钱？",
        "pinyin": "Zhèxiē yīgòng duōshao qián?",
        "english": "How much are these in total?"
      },
      {
        "speaker": "B",
        "hanzi": "一共五十块。",
        "pinyin": "Yīgòng wǔshí kuài.",
        "english": "Fifty yuan in total."
      }
    ],
    "createdAt": "2026-12-07"
  },
  {
    "id": "phrase-everyday-67",
    "type": "phrase",
    "chinese": "太贵了！",
    "pinyin": "Tài guì le!",
    "english": "Too expensive!",
    "tags": [
      "everyday",
      "shopping"
    ],
    "breakdown": [
      {
        "hanzi": "太",
        "pinyin": "tài",
        "meaning": "too"
      },
      {
        "hanzi": "贵",
        "pinyin": "guì",
        "meaning": "expensive"
      },
      {
        "hanzi": "了",
        "pinyin": "le",
        "meaning": "exclamatory particle"
      }
    ],
    "usage": "Common when reacting to a high price or bargaining at a market.",
    "dialogue": [
      {
        "speaker": "A",
        "hanzi": "这件衣服五百块。",
        "pinyin": "Zhè jiàn yīfu wǔbǎi kuài.",
        "english": "This piece of clothing is 500 yuan."
      },
      {
        "speaker": "B",
        "hanzi": "太贵了！",
        "pinyin": "Tài guì le!",
        "english": "Too expensive!"
      }
    ],
    "createdAt": "2026-12-07"
  },
  {
    "id": "phrase-everyday-68",
    "type": "phrase",
    "chinese": "可以便宜一点吗？",
    "pinyin": "Kěyǐ piányi yīdiǎn ma?",
    "english": "Can it be a little cheaper?",
    "tags": [
      "everyday",
      "shopping"
    ],
    "breakdown": [
      {
        "hanzi": "可以",
        "pinyin": "kěyǐ",
        "meaning": "can"
      },
      {
        "hanzi": "便宜",
        "pinyin": "piányi",
        "meaning": "cheap, inexpensive"
      },
      {
        "hanzi": "一点",
        "pinyin": "yīdiǎn",
        "meaning": "a little"
      },
      {
        "hanzi": "吗",
        "pinyin": "ma",
        "meaning": "question particle"
      }
    ],
    "usage": "A polite bargaining phrase for markets and small shops (not used in supermarkets or chain stores).",
    "dialogue": [
      {
        "speaker": "A",
        "hanzi": "老板，可以便宜一点吗？",
        "pinyin": "Lǎobǎn, kěyǐ piányi yīdiǎn ma?",
        "english": "Boss, can it be a little cheaper?"
      },
      {
        "speaker": "B",
        "hanzi": "好吧，算你八十块。",
        "pinyin": "Hǎo ba, suàn nǐ bāshí kuài.",
        "english": "Okay, I'll give it to you for 80 yuan."
      }
    ],
    "createdAt": "2026-12-07"
  },
  {
    "id": "phrase-everyday-69",
    "type": "phrase",
    "chinese": "我随便看看。",
    "pinyin": "Wǒ suíbiàn kànkan.",
    "english": "I'm just looking around.",
    "tags": [
      "everyday",
      "shopping"
    ],
    "breakdown": [
      {
        "hanzi": "我",
        "pinyin": "wǒ",
        "meaning": "I"
      },
      {
        "hanzi": "随便",
        "pinyin": "suíbiàn",
        "meaning": "casually"
      },
      {
        "hanzi": "看看",
        "pinyin": "kànkan",
        "meaning": "take a look"
      }
    ],
    "usage": "A polite way to tell a salesperson you're just browsing.",
    "dialogue": [
      {
        "speaker": "A",
        "hanzi": "您好，想看点什么？",
        "pinyin": "Nín hǎo, xiǎng kàn diǎn shénme?",
        "english": "Hello, what are you looking for?"
      },
      {
        "speaker": "B",
        "hanzi": "谢谢，我随便看看。",
        "pinyin": "Xièxie, wǒ suíbiàn kànkan.",
        "english": "Thanks, I'm just looking around."
      }
    ],
    "createdAt": "2026-12-07"
  },
  {
    "id": "phrase-everyday-70",
    "type": "phrase",
    "chinese": "我不要了。",
    "pinyin": "Wǒ bù yào le.",
    "english": "I don't want it anymore / No thanks.",
    "tags": [
      "everyday",
      "shopping"
    ],
    "breakdown": [
      {
        "hanzi": "我",
        "pinyin": "wǒ",
        "meaning": "I"
      },
      {
        "hanzi": "不要",
        "pinyin": "bù yào",
        "meaning": "don't want"
      },
      {
        "hanzi": "了",
        "pinyin": "le",
        "meaning": "change-of-state particle"
      }
    ],
    "usage": "Used to politely decline a purchase or cancel an item you were considering.",
    "dialogue": [
      {
        "speaker": "A",
        "hanzi": "这个还要吗？",
        "pinyin": "Zhège hái yào ma?",
        "english": "Do you still want this?"
      },
      {
        "speaker": "B",
        "hanzi": "谢谢，我不要了。",
        "pinyin": "Xièxie, wǒ bù yào le.",
        "english": "No thanks, I don't want it anymore."
      }
    ],
    "createdAt": "2026-12-07"
  },
  {
    "id": "phrase-everyday-71",
    "type": "phrase",
    "chinese": "有大一点的吗？",
    "pinyin": "Yǒu dà yīdiǎn de ma?",
    "english": "Do you have a bigger one?",
    "tags": [
      "everyday",
      "shopping"
    ],
    "breakdown": [
      {
        "hanzi": "有",
        "pinyin": "yǒu",
        "meaning": "have"
      },
      {
        "hanzi": "大",
        "pinyin": "dà",
        "meaning": "big"
      },
      {
        "hanzi": "一点",
        "pinyin": "yīdiǎn",
        "meaning": "a little"
      },
      {
        "hanzi": "的",
        "pinyin": "de",
        "meaning": "one (nominalizer)"
      },
      {
        "hanzi": "吗",
        "pinyin": "ma",
        "meaning": "question particle"
      }
    ],
    "usage": "Useful when shopping for clothes or shoes; swap 大 for 小 (xiǎo) to ask for a smaller one.",
    "dialogue": [
      {
        "speaker": "A",
        "hanzi": "这双鞋有点小，有大一点的吗？",
        "pinyin": "Zhè shuāng xié yǒudiǎn xiǎo, yǒu dà yīdiǎn de ma?",
        "english": "These shoes are a bit small, do you have a bigger pair?"
      },
      {
        "speaker": "B",
        "hanzi": "有的，我帮您拿。",
        "pinyin": "Yǒu de, wǒ bāng nín ná.",
        "english": "Yes we do, let me get them for you."
      }
    ],
    "createdAt": "2026-12-07"
  },
  {
    "id": "phrase-everyday-72",
    "type": "phrase",
    "chinese": "可以刷卡吗？",
    "pinyin": "Kěyǐ shuākǎ ma?",
    "english": "Can I pay by card?",
    "tags": [
      "everyday",
      "shopping"
    ],
    "breakdown": [
      {
        "hanzi": "可以",
        "pinyin": "kěyǐ",
        "meaning": "can"
      },
      {
        "hanzi": "刷卡",
        "pinyin": "shuākǎ",
        "meaning": "swipe/pay by card"
      },
      {
        "hanzi": "吗",
        "pinyin": "ma",
        "meaning": "question particle"
      }
    ],
    "usage": "Ask before paying at shops, hotels, or restaurants to check if credit/debit cards are accepted.",
    "dialogue": [
      {
        "speaker": "A",
        "hanzi": "请问，可以刷卡吗？",
        "pinyin": "Qǐngwèn, kěyǐ shuākǎ ma?",
        "english": "Excuse me, can I pay by card?"
      },
      {
        "speaker": "B",
        "hanzi": "可以，请在这里刷。",
        "pinyin": "Kěyǐ, qǐng zài zhèlǐ shuā.",
        "english": "Yes, please tap or swipe here."
      }
    ],
    "createdAt": "2026-12-07"
  },
  {
    "id": "phrase-everyday-73",
    "type": "phrase",
    "chinese": "可以用微信/支付宝吗？",
    "pinyin": "Kěyǐ yòng Wēixìn / Zhīfùbǎo ma?",
    "english": "Can I pay with WeChat Pay / Alipay?",
    "tags": [
      "everyday",
      "shopping"
    ],
    "breakdown": [
      {
        "hanzi": "可以",
        "pinyin": "kěyǐ",
        "meaning": "can"
      },
      {
        "hanzi": "用",
        "pinyin": "yòng",
        "meaning": "use"
      },
      {
        "hanzi": "微信",
        "pinyin": "Wēixìn",
        "meaning": "WeChat"
      },
      {
        "hanzi": "支付宝",
        "pinyin": "Zhīfùbǎo",
        "meaning": "Alipay"
      },
      {
        "hanzi": "吗",
        "pinyin": "ma",
        "meaning": "question particle"
      }
    ],
    "usage": "The most common payment question in China, where mobile payments are used almost everywhere.",
    "dialogue": [
      {
        "speaker": "A",
        "hanzi": "可以用微信/支付宝吗？",
        "pinyin": "Kěyǐ yòng Wēixìn / Zhīfùbǎo ma?",
        "english": "Can I pay with WeChat Pay or Alipay?"
      },
      {
        "speaker": "B",
        "hanzi": "都可以，扫这个码就行。",
        "pinyin": "Dōu kěyǐ, sǎo zhège mǎ jiù xíng.",
        "english": "Either works, just scan this code."
      }
    ],
    "createdAt": "2026-12-07"
  },
  {
    "id": "phrase-everyday-74",
    "type": "phrase",
    "chinese": "请给我一个袋子。",
    "pinyin": "Qǐng gěi wǒ yīgè dàizi.",
    "english": "Please give me a bag.",
    "tags": [
      "everyday",
      "shopping"
    ],
    "breakdown": [
      {
        "hanzi": "请",
        "pinyin": "qǐng",
        "meaning": "please"
      },
      {
        "hanzi": "给",
        "pinyin": "gěi",
        "meaning": "give"
      },
      {
        "hanzi": "我",
        "pinyin": "wǒ",
        "meaning": "me"
      },
      {
        "hanzi": "一个",
        "pinyin": "yīgè",
        "meaning": "one"
      },
      {
        "hanzi": "袋子",
        "pinyin": "dàizi",
        "meaning": "bag"
      }
    ],
    "usage": "Used at convenience stores, supermarkets, or shops when you need a shopping bag.",
    "dialogue": [
      {
        "speaker": "A",
        "hanzi": "请给我一个袋子。",
        "pinyin": "Qǐng gěi wǒ yīgè dàizi.",
        "english": "Please give me a bag."
      },
      {
        "speaker": "B",
        "hanzi": "好的，袋子五毛钱。",
        "pinyin": "Hǎo de, dàizi wǔ máo qián.",
        "english": "Sure, the bag is 0.5 yuan."
      }
    ],
    "createdAt": "2026-12-07"
  },
  {
    "id": "phrase-everyday-75",
    "type": "phrase",
    "chinese": "现在几点？",
    "pinyin": "Xiànzài jǐ diǎn?",
    "english": "What time is it now?",
    "tags": [
      "everyday",
      "time-weather"
    ],
    "breakdown": [
      {
        "hanzi": "现在",
        "pinyin": "xiànzài",
        "meaning": "now"
      },
      {
        "hanzi": "几",
        "pinyin": "jǐ",
        "meaning": "how many, what"
      },
      {
        "hanzi": "点",
        "pinyin": "diǎn",
        "meaning": "o'clock"
      }
    ],
    "usage": "The standard everyday way to ask for the current time.",
    "dialogue": [
      {
        "speaker": "A",
        "hanzi": "请问，现在几点？",
        "pinyin": "Qǐngwèn, xiànzài jǐ diǎn?",
        "english": "Excuse me, what time is it now?"
      },
      {
        "speaker": "B",
        "hanzi": "现在三点半。",
        "pinyin": "Xiànzài sān diǎn bàn.",
        "english": "It's 3:30 now."
      }
    ],
    "createdAt": "2026-12-07"
  },
  {
    "id": "phrase-everyday-76",
    "type": "phrase",
    "chinese": "今天几号？",
    "pinyin": "Jīntiān jǐ hào?",
    "english": "What is today's date?",
    "tags": [
      "everyday",
      "time-weather"
    ],
    "breakdown": [
      {
        "hanzi": "今天",
        "pinyin": "jīntiān",
        "meaning": "today"
      },
      {
        "hanzi": "几",
        "pinyin": "jǐ",
        "meaning": "what (number)"
      },
      {
        "hanzi": "号",
        "pinyin": "hào",
        "meaning": "day of the month"
      }
    ],
    "usage": "Used in spoken Chinese to ask the calendar date.",
    "dialogue": [
      {
        "speaker": "A",
        "hanzi": "今天几号？",
        "pinyin": "Jīntiān jǐ hào?",
        "english": "What is today's date?"
      },
      {
        "speaker": "B",
        "hanzi": "今天十二月七号。",
        "pinyin": "Jīntiān shí'èr yuè qī hào.",
        "english": "Today is December 7th."
      }
    ],
    "createdAt": "2026-12-07"
  },
  {
    "id": "phrase-everyday-77",
    "type": "phrase",
    "chinese": "今天星期几？",
    "pinyin": "Jīntiān xīngqī jǐ?",
    "english": "What day of the week is today?",
    "tags": [
      "everyday",
      "time-weather"
    ],
    "breakdown": [
      {
        "hanzi": "今天",
        "pinyin": "jīntiān",
        "meaning": "today"
      },
      {
        "hanzi": "星期",
        "pinyin": "xīngqī",
        "meaning": "week"
      },
      {
        "hanzi": "几",
        "pinyin": "jǐ",
        "meaning": "which (number)"
      }
    ],
    "usage": "Ask this for the day of the week; Monday through Saturday are 星期一 to 星期六, and Sunday is 星期天.",
    "dialogue": [
      {
        "speaker": "A",
        "hanzi": "今天星期几？",
        "pinyin": "Jīntiān xīngqī jǐ?",
        "english": "What day of the week is today?"
      },
      {
        "speaker": "B",
        "hanzi": "今天星期一。",
        "pinyin": "Jīntiān xīngqī yī.",
        "english": "Today is Monday."
      }
    ],
    "createdAt": "2026-12-07"
  },
  {
    "id": "phrase-everyday-78",
    "type": "phrase",
    "chinese": "今天 / 明天 / 昨天",
    "pinyin": "Jīntiān / Míngtiān / Zuótiān",
    "english": "Today / Tomorrow / Yesterday",
    "tags": [
      "everyday",
      "time-weather"
    ],
    "breakdown": [
      {
        "hanzi": "今天",
        "pinyin": "jīntiān",
        "meaning": "today"
      },
      {
        "hanzi": "明天",
        "pinyin": "míngtiān",
        "meaning": "tomorrow"
      },
      {
        "hanzi": "昨天",
        "pinyin": "zuótiān",
        "meaning": "yesterday"
      }
    ],
    "usage": "The three essential time words placed before or right after the subject in a sentence.",
    "dialogue": [
      {
        "speaker": "A",
        "hanzi": "你昨天去哪儿了？",
        "pinyin": "Nǐ zuótiān qù nǎr le?",
        "english": "Where did you go yesterday?"
      },
      {
        "speaker": "B",
        "hanzi": "昨天在家，今天和明天要上班。",
        "pinyin": "Zuótiān zài jiā, jīntiān hé míngtiān yào shàngbān.",
        "english": "I was home yesterday; today and tomorrow I have to work."
      }
    ],
    "createdAt": "2026-12-07"
  },
  {
    "id": "phrase-everyday-79",
    "type": "phrase",
    "chinese": "什么时候？",
    "pinyin": "Shénme shíhou?",
    "english": "When?",
    "tags": [
      "everyday",
      "time-weather"
    ],
    "breakdown": [
      {
        "hanzi": "什么",
        "pinyin": "shénme",
        "meaning": "what"
      },
      {
        "hanzi": "时候",
        "pinyin": "shíhou",
        "meaning": "time, moment"
      }
    ],
    "usage": "Used alone or inside a sentence to ask when something happens.",
    "dialogue": [
      {
        "speaker": "A",
        "hanzi": "你什么时候回来？",
        "pinyin": "Nǐ shénme shíhou huílái?",
        "english": "When are you coming back?"
      },
      {
        "speaker": "B",
        "hanzi": "下个星期五。",
        "pinyin": "Xià gè xīngqī wǔ.",
        "english": "Next Friday."
      }
    ],
    "createdAt": "2026-12-07"
  },
  {
    "id": "phrase-everyday-80",
    "type": "phrase",
    "chinese": "今天天气怎么样？",
    "pinyin": "Jīntiān tiānqì zěnmeyàng?",
    "english": "How is the weather today?",
    "tags": [
      "everyday",
      "time-weather"
    ],
    "breakdown": [
      {
        "hanzi": "今天",
        "pinyin": "jīntiān",
        "meaning": "today"
      },
      {
        "hanzi": "天气",
        "pinyin": "tiānqì",
        "meaning": "weather"
      },
      {
        "hanzi": "怎么样",
        "pinyin": "zěnmeyàng",
        "meaning": "how is it"
      }
    ],
    "usage": "An easy conversation starter or practical morning question.",
    "dialogue": [
      {
        "speaker": "A",
        "hanzi": "今天天气怎么样？",
        "pinyin": "Jīntiān tiānqì zěnmeyàng?",
        "english": "How is the weather today?"
      },
      {
        "speaker": "B",
        "hanzi": "很暖和，是个晴天。",
        "pinyin": "Hěn nuǎnhuo, shì gè qíngtiān.",
        "english": "Very warm, it's a sunny day."
      }
    ],
    "createdAt": "2026-12-07"
  },
  {
    "id": "phrase-everyday-81",
    "type": "phrase",
    "chinese": "今天很热。",
    "pinyin": "Jīntiān hěn rè.",
    "english": "It's very hot today.",
    "tags": [
      "everyday",
      "time-weather"
    ],
    "breakdown": [
      {
        "hanzi": "今天",
        "pinyin": "jīntiān",
        "meaning": "today"
      },
      {
        "hanzi": "很",
        "pinyin": "hěn",
        "meaning": "very"
      },
      {
        "hanzi": "热",
        "pinyin": "rè",
        "meaning": "hot"
      }
    ],
    "usage": "Everyday small talk on a hot summer day.",
    "dialogue": [
      {
        "speaker": "A",
        "hanzi": "今天很热，我们去买冰咖啡吧。",
        "pinyin": "Jīntiān hěn rè, wǒmen qù mǎi bīng kāfēi ba.",
        "english": "It's very hot today, let's go buy iced coffee."
      },
      {
        "speaker": "B",
        "hanzi": "好主意！",
        "pinyin": "Hǎo zhǔyi!",
        "english": "Good idea!"
      }
    ],
    "createdAt": "2026-12-07"
  },
  {
    "id": "phrase-everyday-82",
    "type": "phrase",
    "chinese": "今天很冷。",
    "pinyin": "Jīntiān hěn lěng.",
    "english": "It's very cold today.",
    "tags": [
      "everyday",
      "time-weather"
    ],
    "breakdown": [
      {
        "hanzi": "今天",
        "pinyin": "jīntiān",
        "meaning": "today"
      },
      {
        "hanzi": "很",
        "pinyin": "hěn",
        "meaning": "very"
      },
      {
        "hanzi": "冷",
        "pinyin": "lěng",
        "meaning": "cold"
      }
    ],
    "usage": "Everyday comment when the weather is chilly.",
    "dialogue": [
      {
        "speaker": "A",
        "hanzi": "今天很冷，多穿点衣服。",
        "pinyin": "Jīntiān hěn lěng, duō chuān diǎn yīfu.",
        "english": "It's very cold today, wear warmer clothes."
      },
      {
        "speaker": "B",
        "hanzi": "好的，谢谢关心！",
        "pinyin": "Hǎo de, xièxie guānxīn!",
        "english": "Okay, thanks for caring!"
      }
    ],
    "createdAt": "2026-12-07"
  },
  {
    "id": "phrase-everyday-83",
    "type": "phrase",
    "chinese": "下雨了。",
    "pinyin": "Xià yǔ le.",
    "english": "It's raining.",
    "tags": [
      "everyday",
      "time-weather"
    ],
    "breakdown": [
      {
        "hanzi": "下",
        "pinyin": "xià",
        "meaning": "fall"
      },
      {
        "hanzi": "雨",
        "pinyin": "yǔ",
        "meaning": "rain"
      },
      {
        "hanzi": "了",
        "pinyin": "le",
        "meaning": "change-of-state particle"
      }
    ],
    "usage": "Said when it starts raining or you notice rain outside.",
    "dialogue": [
      {
        "speaker": "A",
        "hanzi": "你看外面，下雨了。",
        "pinyin": "Nǐ kàn wàimiàn, xià yǔ le.",
        "english": "Look outside, it's raining."
      },
      {
        "speaker": "B",
        "hanzi": "幸好我带了伞。",
        "pinyin": "Xìnghǎo wǒ dài le sǎn.",
        "english": "Good thing I brought an umbrella."
      }
    ],
    "createdAt": "2026-12-07"
  },
  {
    "id": "phrase-everyday-84",
    "type": "phrase",
    "chinese": "几点开门 / 关门？",
    "pinyin": "Jǐ diǎn kāimén / guānmén?",
    "english": "What time do you open / close?",
    "tags": [
      "everyday",
      "time-weather"
    ],
    "breakdown": [
      {
        "hanzi": "几点",
        "pinyin": "jǐ diǎn",
        "meaning": "what time"
      },
      {
        "hanzi": "开门",
        "pinyin": "kāimén",
        "meaning": "open (for business)"
      },
      {
        "hanzi": "关门",
        "pinyin": "guānmén",
        "meaning": "close (for business)"
      }
    ],
    "usage": "Ask at shops, cafés, museums, or restaurants to check business hours.",
    "dialogue": [
      {
        "speaker": "A",
        "hanzi": "请问，你们晚上几点关门？",
        "pinyin": "Qǐngwèn, nǐmen wǎnshang jǐ diǎn guānmén?",
        "english": "Excuse me, what time do you close tonight?"
      },
      {
        "speaker": "B",
        "hanzi": "我们十点关门，明天早上九点开门。",
        "pinyin": "Wǒmen shí diǎn guānmén, míngtiān zǎoshang jiǔ diǎn kāimén.",
        "english": "We close at 10, and open tomorrow morning at 9."
      }
    ],
    "createdAt": "2026-12-07"
  },
  {
    "id": "phrase-everyday-85",
    "type": "phrase",
    "chinese": "这里有Wi-Fi吗？",
    "pinyin": "Zhèlǐ yǒu Wi-Fi ma?",
    "english": "Is there Wi-Fi here?",
    "tags": [
      "everyday",
      "essentials"
    ],
    "breakdown": [
      {
        "hanzi": "这里",
        "pinyin": "zhèlǐ",
        "meaning": "here"
      },
      {
        "hanzi": "有",
        "pinyin": "yǒu",
        "meaning": "have, there is"
      },
      {
        "hanzi": "Wi-Fi",
        "pinyin": "Wi-Fi",
        "meaning": "Wi-Fi"
      },
      {
        "hanzi": "吗",
        "pinyin": "ma",
        "meaning": "question particle"
      }
    ],
    "usage": "Useful in cafés, hotels, and restaurants; Wi-Fi is pronounced just like in English.",
    "dialogue": [
      {
        "speaker": "A",
        "hanzi": "你好，这里有Wi-Fi吗？",
        "pinyin": "Nǐ hǎo, zhèlǐ yǒu Wi-Fi ma?",
        "english": "Hello, is there Wi-Fi here?"
      },
      {
        "speaker": "B",
        "hanzi": "有的，在墙上写着。",
        "pinyin": "Yǒu de, zài qiángshàng xiězhe.",
        "english": "Yes, it's written on the wall."
      }
    ],
    "createdAt": "2026-12-07"
  },
  {
    "id": "phrase-everyday-86",
    "type": "phrase",
    "chinese": "密码是什么？",
    "pinyin": "Mìmǎ shì shénme?",
    "english": "What is the password?",
    "tags": [
      "everyday",
      "essentials"
    ],
    "breakdown": [
      {
        "hanzi": "密码",
        "pinyin": "mìmǎ",
        "meaning": "password"
      },
      {
        "hanzi": "是",
        "pinyin": "shì",
        "meaning": "is"
      },
      {
        "hanzi": "什么",
        "pinyin": "shénme",
        "meaning": "what"
      }
    ],
    "usage": "Commonly asked right after asking about Wi-Fi or door access codes.",
    "dialogue": [
      {
        "speaker": "A",
        "hanzi": "请问，Wi-Fi密码是什么？",
        "pinyin": "Qǐngwèn, Wi-Fi mìmǎ shì shénme?",
        "english": "Excuse me, what is the Wi-Fi password?"
      },
      {
        "speaker": "B",
        "hanzi": "是八个八。",
        "pinyin": "Shì bā gè bā.",
        "english": "It's eight 8s."
      }
    ],
    "createdAt": "2026-12-07"
  },
  {
    "id": "phrase-everyday-87",
    "type": "phrase",
    "chinese": "可以帮我一下吗？",
    "pinyin": "Kěyǐ bāng wǒ yīxià ma?",
    "english": "Could you help me for a moment?",
    "tags": [
      "everyday",
      "essentials"
    ],
    "breakdown": [
      {
        "hanzi": "可以",
        "pinyin": "kěyǐ",
        "meaning": "can, could"
      },
      {
        "hanzi": "帮",
        "pinyin": "bāng",
        "meaning": "help"
      },
      {
        "hanzi": "我",
        "pinyin": "wǒ",
        "meaning": "me"
      },
      {
        "hanzi": "一下",
        "pinyin": "yīxià",
        "meaning": "a bit, for a moment"
      },
      {
        "hanzi": "吗",
        "pinyin": "ma",
        "meaning": "question particle"
      }
    ],
    "usage": "A polite, gentle way to ask a stranger or friend for a quick favor.",
    "dialogue": [
      {
        "speaker": "A",
        "hanzi": "不好意思，可以帮我一下吗？",
        "pinyin": "Bù hǎoyìsi, kěyǐ bāng wǒ yīxià ma?",
        "english": "Excuse me, could you help me for a moment?"
      },
      {
        "speaker": "B",
        "hanzi": "当然可以，怎么了？",
        "pinyin": "Dāngrán kěyǐ, zěnme le?",
        "english": "Of course, what's up?"
      }
    ],
    "createdAt": "2026-12-07"
  },
  {
    "id": "phrase-everyday-88",
    "type": "phrase",
    "chinese": "可以帮我拍张照吗？",
    "pinyin": "Kěyǐ bāng wǒ pāi zhāng zhào ma?",
    "english": "Could you take a photo for me?",
    "tags": [
      "everyday",
      "essentials"
    ],
    "breakdown": [
      {
        "hanzi": "可以",
        "pinyin": "kěyǐ",
        "meaning": "could"
      },
      {
        "hanzi": "帮",
        "pinyin": "bāng",
        "meaning": "help"
      },
      {
        "hanzi": "我",
        "pinyin": "wǒ",
        "meaning": "me"
      },
      {
        "hanzi": "拍",
        "pinyin": "pāi",
        "meaning": "take (a photo)"
      },
      {
        "hanzi": "张",
        "pinyin": "zhāng",
        "meaning": "measure word for photos"
      },
      {
        "hanzi": "照",
        "pinyin": "zhào",
        "meaning": "photo"
      },
      {
        "hanzi": "吗",
        "pinyin": "ma",
        "meaning": "question particle"
      }
    ],
    "usage": "Handy when sightseeing and asking someone to snap a picture of you.",
    "dialogue": [
      {
        "speaker": "A",
        "hanzi": "不好意思，可以帮我拍张照吗？",
        "pinyin": "Bù hǎoyìsi, kěyǐ bāng wǒ pāi zhāng zhào ma?",
        "english": "Excuse me, could you take a photo for me?"
      },
      {
        "speaker": "B",
        "hanzi": "好呀，准备好了吗？一、二、三！",
        "pinyin": "Hǎo ya, zhǔnbèi hǎo le ma? Yī, èr, sān!",
        "english": "Sure! Ready? One, two, three!"
      }
    ],
    "createdAt": "2026-12-07"
  },
  {
    "id": "phrase-everyday-89",
    "type": "phrase",
    "chinese": "我迷路了。",
    "pinyin": "Wǒ mílù le.",
    "english": "I'm lost.",
    "tags": [
      "everyday",
      "essentials"
    ],
    "breakdown": [
      {
        "hanzi": "我",
        "pinyin": "wǒ",
        "meaning": "I"
      },
      {
        "hanzi": "迷路",
        "pinyin": "mílù",
        "meaning": "get lost"
      },
      {
        "hanzi": "了",
        "pinyin": "le",
        "meaning": "change-of-state particle"
      }
    ],
    "usage": "Use this when asking a passerby or police officer for help finding your way.",
    "dialogue": [
      {
        "speaker": "A",
        "hanzi": "不好意思，我迷路了。",
        "pinyin": "Bù hǎoyìsi, wǒ mílù le.",
        "english": "Excuse me, I'm lost."
      },
      {
        "speaker": "B",
        "hanzi": "别着急，你想去哪里？",
        "pinyin": "Bié zháojí, nǐ xiǎng qù nǎlǐ?",
        "english": "Don't worry, where are you trying to go?"
      }
    ],
    "createdAt": "2026-12-07"
  },
  {
    "id": "phrase-everyday-90",
    "type": "phrase",
    "chinese": "我不舒服。",
    "pinyin": "Wǒ bù shūfu.",
    "english": "I don't feel well.",
    "tags": [
      "everyday",
      "essentials"
    ],
    "breakdown": [
      {
        "hanzi": "我",
        "pinyin": "wǒ",
        "meaning": "I"
      },
      {
        "hanzi": "不",
        "pinyin": "bù",
        "meaning": "not"
      },
      {
        "hanzi": "舒服",
        "pinyin": "shūfu",
        "meaning": "comfortable, well"
      }
    ],
    "usage": "A general way to say you feel sick, dizzy, or unwell.",
    "dialogue": [
      {
        "speaker": "A",
        "hanzi": "你怎么了？脸色不太好。",
        "pinyin": "Nǐ zěnme le? Liǎnsè bù tài hǎo.",
        "english": "What's wrong? You look a bit pale."
      },
      {
        "speaker": "B",
        "hanzi": "我有点不舒服，想休息一下。",
        "pinyin": "Wǒ yǒudiǎn bù shūfu, xiǎng xiūxi yīxià.",
        "english": "I don't feel well, I'd like to rest a bit."
      }
    ],
    "createdAt": "2026-12-07"
  },
  {
    "id": "phrase-everyday-91",
    "type": "phrase",
    "chinese": "这里疼。",
    "pinyin": "Zhèlǐ téng.",
    "english": "It hurts here.",
    "tags": [
      "everyday",
      "essentials"
    ],
    "breakdown": [
      {
        "hanzi": "这里",
        "pinyin": "zhèlǐ",
        "meaning": "here"
      },
      {
        "hanzi": "疼",
        "pinyin": "téng",
        "meaning": "hurt, ache"
      }
    ],
    "usage": "Say this while pointing to the spot if you need to explain pain to a doctor or pharmacist.",
    "dialogue": [
      {
        "speaker": "A",
        "hanzi": "请问哪里不舒服？",
        "pinyin": "Qǐngwèn nǎlǐ bù shūfu?",
        "english": "Where does it bother you?"
      },
      {
        "speaker": "B",
        "hanzi": "医生，这里疼。",
        "pinyin": "Yīshēng, zhèlǐ téng.",
        "english": "Doctor, it hurts here."
      }
    ],
    "createdAt": "2026-12-07"
  },
  {
    "id": "phrase-everyday-92",
    "type": "phrase",
    "chinese": "医院在哪里？",
    "pinyin": "Yīyuàn zài nǎlǐ?",
    "english": "Where is the hospital?",
    "tags": [
      "everyday",
      "essentials"
    ],
    "breakdown": [
      {
        "hanzi": "医院",
        "pinyin": "yīyuàn",
        "meaning": "hospital"
      },
      {
        "hanzi": "在",
        "pinyin": "zài",
        "meaning": "be at"
      },
      {
        "hanzi": "哪里",
        "pinyin": "nǎlǐ",
        "meaning": "where"
      }
    ],
    "usage": "An important emergency phrase to locate medical care quickly.",
    "dialogue": [
      {
        "speaker": "A",
        "hanzi": "请问，最近的医院在哪里？",
        "pinyin": "Qǐngwèn, zuìjìn de yīyuàn zài nǎlǐ?",
        "english": "Excuse me, where is the nearest hospital?"
      },
      {
        "speaker": "B",
        "hanzi": "就在前面那个路口右边。",
        "pinyin": "Jiù zài qiánmiàn nàge lùkǒu yòubiān.",
        "english": "Right on the right side of the intersection ahead."
      }
    ],
    "createdAt": "2026-12-07"
  },
  {
    "id": "phrase-everyday-93",
    "type": "phrase",
    "chinese": "我的……丢了。",
    "pinyin": "Wǒ de ... diū le.",
    "english": "I lost my...",
    "tags": [
      "everyday",
      "essentials"
    ],
    "breakdown": [
      {
        "hanzi": "我的",
        "pinyin": "wǒ de",
        "meaning": "my"
      },
      {
        "hanzi": "丢",
        "pinyin": "diū",
        "meaning": "lose"
      },
      {
        "hanzi": "了",
        "pinyin": "le",
        "meaning": "completion particle"
      }
    ],
    "usage": "Insert the missing item, such as 手机 (phone), 护照 (passport), or 钱包 (wallet).",
    "dialogue": [
      {
        "speaker": "A",
        "hanzi": "不好意思，我的钱包丢了。",
        "pinyin": "Bù hǎoyìsi, wǒ de qiánbāo diū le.",
        "english": "Excuse me, I lost my wallet."
      },
      {
        "speaker": "B",
        "hanzi": "别慌，我帮你问问服务台。",
        "pinyin": "Bié huāng, wǒ bāng nǐ wènwen fúwùtái.",
        "english": "Don't panic, I'll help you check at the service desk."
      }
    ],
    "createdAt": "2026-12-07"
  },
  {
    "id": "phrase-everyday-94",
    "type": "phrase",
    "chinese": "小心！ / 救命！",
    "pinyin": "Xiǎoxīn! / Jiùmìng!",
    "english": "Be careful! / Help! (emergency)",
    "tags": [
      "everyday",
      "essentials"
    ],
    "breakdown": [
      {
        "hanzi": "小心",
        "pinyin": "xiǎoxīn",
        "meaning": "be careful"
      },
      {
        "hanzi": "救命",
        "pinyin": "jiùmìng",
        "meaning": "help! save me!"
      }
    ],
    "usage": "Shout 小心！ to warn someone of immediate danger, and 救命！ in a true emergency.",
    "dialogue": [
      {
        "speaker": "A",
        "hanzi": "小心！后面有车！",
        "pinyin": "Xiǎoxīn! Hòumiàn yǒu chē!",
        "english": "Be careful! There's a car behind you!"
      },
      {
        "speaker": "B",
        "hanzi": "谢谢你提醒我！",
        "pinyin": "Xièxie nǐ tíxǐng wǒ!",
        "english": "Thank you for warning me!"
      }
    ],
    "createdAt": "2026-12-07"
  }
];
