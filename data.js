window.QUESTION_BANK = [
  {
    "id": "ch1-q1",
    "chapter": 1,
    "topic": "数字电路基础知识",
    "num": 1,
    "kind": "单选题",
    "type": "choice",
    "stem": "一位十六进制数可以用（ ）位二进制数来表示。",
    "options": [
      {
        "key": "A",
        "text": "1"
      },
      {
        "key": "B",
        "text": "2"
      },
      {
        "key": "C",
        "text": "4"
      },
      {
        "key": "D",
        "text": "16"
      }
    ],
    "answer": "C",
    "explanation": "十六进制一位有16种取值，2⁴=16。",
    "wrongExplanation": "记住十六进制看4位，八进制看3位。"
  },
  {
    "id": "ch1-q2",
    "chapter": 1,
    "topic": "数字电路基础知识",
    "num": 2,
    "kind": "单选题",
    "type": "choice",
    "stem": "十进制数25用8421BCD码表示为（ ）。",
    "options": [
      {
        "key": "A",
        "text": "10 101"
      },
      {
        "key": "B",
        "text": "0010 0101"
      },
      {
        "key": "C",
        "text": "100101"
      },
      {
        "key": "D",
        "text": "10101"
      }
    ],
    "answer": "B",
    "explanation": "把2和5分别写成0010、0101再拼接。",
    "wrongExplanation": "BCD是逐个十进制数字编码，不是把25整体转二进制。"
  },
  {
    "id": "ch1-q3",
    "chapter": 1,
    "topic": "数字电路基础知识",
    "num": 3,
    "kind": "多选题",
    "type": "choice",
    "stem": "以下代码中为无权码的为（ ）。",
    "options": [
      {
        "key": "A",
        "text": "8421BCD码"
      },
      {
        "key": "B",
        "text": "5421BCD码"
      },
      {
        "key": "C",
        "text": "余三码"
      },
      {
        "key": "D",
        "text": "格雷码"
      }
    ],
    "multiple": true,
    "answer": "CD",
    "explanation": "余三码逐位加3后编码；格雷码按相邻位翻转排列，都不能按固定权值还原。",
    "wrongExplanation": "看到8421、5421，数字本身就提示了位权。"
  },
  {
    "id": "ch1-q4",
    "chapter": 1,
    "topic": "数字电路基础知识",
    "num": 4,
    "kind": "多选题",
    "type": "choice",
    "stem": "以下代码中为恒权码的为（ ）。",
    "options": [
      {
        "key": "A",
        "text": "8421BCD码"
      },
      {
        "key": "B",
        "text": "5421BCD码"
      },
      {
        "key": "C",
        "text": "余三码"
      },
      {
        "key": "D",
        "text": "格雷码"
      }
    ],
    "multiple": true,
    "answer": "AB",
    "explanation": "8421和5421的每一位都有固定权值。",
    "wrongExplanation": "别把“固定位置有权”误当成“每组1的数量固定”。"
  },
  {
    "id": "ch1-q5",
    "chapter": 1,
    "topic": "数字电路基础知识",
    "num": 5,
    "kind": "多选题",
    "type": "choice",
    "stem": "在一个8位的存储单元中，能够存储的最大无符号整数是（ ）。",
    "options": [
      {
        "key": "A",
        "text": "(256)₁₀"
      },
      {
        "key": "B",
        "text": "(127)₁₀"
      },
      {
        "key": "C",
        "text": "(FF)₁₆"
      },
      {
        "key": "D",
        "text": "(255)₁₀"
      }
    ],
    "multiple": true,
    "answer": "CD",
    "explanation": "8位全1即11111111₂，等于FF₁₆和255₁₀。",
    "wrongExplanation": "256是状态数，不是最大值；127是8位有符号补码的最大正数。"
  },
  {
    "id": "ch1-q6",
    "chapter": 1,
    "topic": "数字电路基础知识",
    "num": 6,
    "kind": "多选题",
    "type": "choice",
    "stem": "与十进制数(53.5)₁₀等值的数或代码为（ ）。",
    "options": [
      {
        "key": "A",
        "text": "(0101 0011.0101)₈₄₂₁BCD"
      },
      {
        "key": "B",
        "text": "(35.8)₁₆"
      },
      {
        "key": "C",
        "text": "(110101.1)₂"
      },
      {
        "key": "D",
        "text": "(65.4)₈"
      }
    ],
    "multiple": true,
    "answer": "ABCD",
    "explanation": "整数53和小数0.5分别转换，四种写法都能还原为53.5。",
    "wrongExplanation": "BCD按十进制数字分组，其余进制按位权验算。"
  },
  {
    "id": "ch1-q7",
    "chapter": 1,
    "topic": "数字电路基础知识",
    "num": 7,
    "kind": "多选题",
    "type": "choice",
    "stem": "矩形脉冲信号的参数有（ ）。",
    "options": [
      {
        "key": "A",
        "text": "周期"
      },
      {
        "key": "B",
        "text": "占空比"
      },
      {
        "key": "C",
        "text": "脉宽"
      },
      {
        "key": "D",
        "text": "扫描期"
      }
    ],
    "multiple": true,
    "answer": "ABC",
    "explanation": "周期看一整轮，脉宽看高电平持续多久，占空比看高电平占多少。",
    "wrongExplanation": "三个量的关系是占空比＝脉宽÷周期。"
  },
  {
    "id": "ch1-q8",
    "chapter": 1,
    "topic": "数字电路基础知识",
    "num": 8,
    "kind": "多选题",
    "type": "choice",
    "stem": "与八进制数(47.3)₈等值的数为（ ）。",
    "options": [
      {
        "key": "A",
        "text": "(100111.011)₂"
      },
      {
        "key": "B",
        "text": "(27.6)₁₆"
      },
      {
        "key": "C",
        "text": "(27.3)₁₆"
      },
      {
        "key": "D",
        "text": "(100111.11)₂"
      }
    ],
    "multiple": true,
    "answer": "AB",
    "explanation": "八进制逐位拆成3位二进制，再每4位一组转十六进制。",
    "wrongExplanation": "小数点右侧从左往右分组，在末尾补0。"
  },
  {
    "id": "ch1-q9",
    "chapter": 1,
    "topic": "数字电路基础知识",
    "num": 9,
    "kind": "多选题",
    "type": "choice",
    "stem": "常用的BCD码有（ ）。",
    "options": [
      {
        "key": "A",
        "text": "奇偶校验码"
      },
      {
        "key": "B",
        "text": "格雷码"
      },
      {
        "key": "C",
        "text": "8421码"
      },
      {
        "key": "D",
        "text": "余三码"
      }
    ],
    "multiple": true,
    "answer": "CD",
    "explanation": "BCD编码十进制数字，8421和余三码都是逐位处理0到9。",
    "wrongExplanation": "格雷码重在相邻只变一位，校验码重在检错。"
  },
  {
    "id": "ch1-q10",
    "chapter": 1,
    "topic": "数字电路基础知识",
    "num": 10,
    "kind": "多选题",
    "type": "choice",
    "stem": "与模拟电路相比，数字电路主要的优点有（ ）。",
    "options": [
      {
        "key": "A",
        "text": "容易设计"
      },
      {
        "key": "B",
        "text": "通用性强"
      },
      {
        "key": "C",
        "text": "保密性好"
      },
      {
        "key": "D",
        "text": "抗干扰能力强"
      }
    ],
    "multiple": true,
    "answer": "BCD",
    "explanation": "按原文选通用性、保密性与抗干扰能力。",
    "wrongExplanation": "不能把所有数字电路都比模拟电路容易设计当作普遍结论。"
  },
  {
    "id": "ch1-q11",
    "chapter": 1,
    "topic": "数字电路基础知识",
    "num": 11,
    "kind": "填空题",
    "type": "fill",
    "stem": "描述脉冲波形的主要参数有____、____、____、____、____、____。",
    "options": [],
    "answer": "周期、频率、脉宽、占空比、上升时间、下降时间",
    "blanks": 6,
    "explanation": "先记周期和频率，再记脉宽和占空比，最后记两个边沿时间。",
    "wrongExplanation": "频率是周期的倒数；上升和下降时间不是脉宽。"
  },
  {
    "id": "ch1-q12",
    "chapter": 1,
    "topic": "数字电路基础知识",
    "num": 12,
    "kind": "填空题",
    "type": "fill",
    "stem": "数字信号的特点是在____上和____上都是断续变化的，其高电平和低电平常用____和____来表示。",
    "options": [],
    "answer": "时间、幅度；1、0",
    "blanks": 4,
    "explanation": "按题库口径：时间和幅度离散，正逻辑下高1、低0。",
    "wrongExplanation": "此处是正逻辑约定；别把高、低电平顺序写反。"
  },
  {
    "id": "ch1-q13",
    "chapter": 1,
    "topic": "数字电路基础知识",
    "num": 13,
    "kind": "填空题",
    "type": "fill",
    "stem": "分析数字电路的主要工具是____，数字电路又称作____。",
    "options": [],
    "answer": "逻辑代数；逻辑代数（逻辑电路）",
    "blanks": 2,
    "explanation": "分析工具是逻辑代数，电路本身叫逻辑电路。",
    "wrongExplanation": "“代数”是工具，“电路”是对象。",
    "caution": "原答案第二空写有“逻辑代数（逻辑电路）”；题意下通常填“逻辑电路”。"
  },
  {
    "id": "ch1-q14",
    "chapter": 1,
    "topic": "数字电路基础知识",
    "num": 14,
    "kind": "填空题",
    "type": "fill",
    "stem": "在数字电路中，常用的计数制除十进制外，还有____、____、____。",
    "options": [],
    "answer": "二进制、八进制、十六进制",
    "blanks": 3,
    "explanation": "二、八、十六进制便于互转，八进制一位对应3位二进制，十六进制对应4位。",
    "wrongExplanation": "题干已经给出十进制，不必重复写。"
  },
  {
    "id": "ch1-q15",
    "chapter": 1,
    "topic": "数字电路基础知识",
    "num": 15,
    "kind": "填空题",
    "type": "fill",
    "stem": "常用的BCD码有____、____、____、____等。常用的可靠性代码有____、____等。",
    "options": [],
    "answer": "8421码、5421码、余3码、2421码；奇偶校验码、格雷码",
    "blanks": 6,
    "explanation": "前四个是逐位编码的BCD；后两个分别用于检错和减少相邻跳变。",
    "wrongExplanation": "分清“表示一个数字”与“提高编码可靠性”。"
  },
  {
    "id": "ch1-q16",
    "chapter": 1,
    "topic": "数字电路基础知识",
    "num": 16,
    "kind": "填空题",
    "type": "fill",
    "stem": "(10110010.1011)₂=____₈=____₁₆。",
    "options": [],
    "answer": "262.54；B2.B",
    "blanks": 2,
    "explanation": "从小数点向两边分组：八进制每3位，十六进制每4位。",
    "wrongExplanation": "整数在左补0，小数在右补0。"
  },
  {
    "id": "ch1-q17",
    "chapter": 1,
    "topic": "数字电路基础知识",
    "num": 17,
    "kind": "填空题",
    "type": "fill",
    "stem": "(35.4)₈=____₂=____₁₀=____₁₆=____8421BCD。",
    "options": [],
    "answer": "11101.1；29.5；1D.8；0010 1001.0101",
    "blanks": 4,
    "explanation": "35₈的整数是29，小数.4₈是0.5；最后对2、9、5逐位写BCD。",
    "wrongExplanation": "先核十进制中间值，避免把八进制原数字直接编BCD。"
  },
  {
    "id": "ch1-q18",
    "chapter": 1,
    "topic": "数字电路基础知识",
    "num": 18,
    "kind": "填空题",
    "type": "fill",
    "stem": "(39.75)₁₀=____₂=____₈=____₁₆。",
    "options": [],
    "answer": "100111.11；47.6；27.C",
    "blanks": 3,
    "explanation": "39=32+4+2+1，0.75=0.5+0.25，再按3位或4位分组。",
    "wrongExplanation": "0.75不是二进制的.75，而是.11。"
  },
  {
    "id": "ch1-q19",
    "chapter": 1,
    "topic": "数字电路基础知识",
    "num": 19,
    "kind": "填空题",
    "type": "fill",
    "stem": "(5E.C)₁₆=____₂=____₈=____₁₀=____8421BCD。",
    "options": [],
    "answer": "101110.11；136.6；94.75；1001 0100.0111 0101",
    "blanks": 4,
    "explanation": "5E₁₆=94，.C₁₆=12/16；BCD对9、4、7、5分别编码。",
    "wrongExplanation": "十六进制字母只在该进制占一位，转BCD要先得到十进制数。"
  },
  {
    "id": "ch1-q20",
    "chapter": 1,
    "topic": "数字电路基础知识",
    "num": 20,
    "kind": "填空题",
    "type": "fill",
    "stem": "(0111 1000)₈₄₂₁BCD=____₂=____₈=____₁₀=____₁₆。",
    "options": [],
    "answer": "1111000；170；120；78",
    "blanks": 4,
    "explanation": "先把0111和1000解码为十进制数字7和8，再做位权转换。",
    "wrongExplanation": "不要把8421BCD整串直接当作普通二进制。",
    "caution": "原答案前三空把位串当作二进制120。按题干的BCD标注，四空应为1001110；116；78；4E。"
  },
  {
    "id": "ch1-q21",
    "chapter": 1,
    "topic": "数字电路基础知识",
    "num": 21,
    "kind": "填空题",
    "type": "fill",
    "stem": "(48)₁₀=____₁₆=____₂。",
    "options": [],
    "answer": "30；110000",
    "blanks": 2,
    "explanation": "48=3×16，也等于32+16。",
    "wrongExplanation": "十六进制30不是十进制30。"
  },
  {
    "id": "ch1-q22",
    "chapter": 1,
    "topic": "数字电路基础知识",
    "num": 22,
    "kind": "填空题",
    "type": "fill",
    "stem": "X=(-32)₁₀，其一字节长的[X]反=____；[X]补=____。",
    "options": [],
    "answer": "11011111；11100000",
    "blanks": 2,
    "explanation": "先写-32的反码，末位加1得到补码。",
    "wrongExplanation": "反码到补码只多一步“加1”，要保持8位。"
  },
  {
    "id": "ch1-q23",
    "chapter": 1,
    "topic": "数字电路基础知识",
    "num": 23,
    "kind": "填空题",
    "type": "fill",
    "stem": "将(127)₁₀编成____8421BCD，____余3码。",
    "options": [],
    "answer": "0001 0010 0111；0100 0101 1010",
    "blanks": 2,
    "explanation": "1、2、7各用4位表示；余三码把每一位先加3，得到4、5、10。",
    "wrongExplanation": "不能把127整体加3，也不能省略每组前导0。"
  },
  {
    "id": "ch1-q24",
    "chapter": 1,
    "topic": "数字电路基础知识",
    "num": 24,
    "kind": "判断题",
    "type": "judge",
    "stem": "方波的占空比为0.5。（ ）",
    "options": [
      {
        "key": "对",
        "text": "对"
      },
      {
        "key": "错",
        "text": "错"
      }
    ],
    "answer": "对",
    "explanation": "方波高、低各半个周期，占空比50%。",
    "wrongExplanation": "矩形波不一定对称，方波才按半周期记。"
  },
  {
    "id": "ch1-q25",
    "chapter": 1,
    "topic": "数字电路基础知识",
    "num": 25,
    "kind": "判断题",
    "type": "judge",
    "stem": "8421码1001比0001大。（ ）",
    "options": [
      {
        "key": "对",
        "text": "对"
      },
      {
        "key": "错",
        "text": "错"
      }
    ],
    "answer": "错",
    "explanation": "先看比较的是编码还是编码表示的数。",
    "wrongExplanation": "状态标签与十进制解码后的数值不是同一个层次。",
    "caution": "原文判“错”；如果比较8421码所代表的十进制数，则1001表示9，0001表示1，9大于1。"
  },
  {
    "id": "ch1-q26",
    "chapter": 1,
    "topic": "数字电路基础知识",
    "num": 26,
    "kind": "判断题",
    "type": "judge",
    "stem": "数字电路中用“1”和“0”分别表示两种状态，二者无大小之分。（ ）",
    "options": [
      {
        "key": "对",
        "text": "对"
      },
      {
        "key": "错",
        "text": "错"
      }
    ],
    "answer": "对",
    "explanation": "逻辑0和1用来区分状态，不是在做算术比较。",
    "wrongExplanation": "别把电平的实际电压大小与逻辑符号混为一谈。"
  },
  {
    "id": "ch1-q27",
    "chapter": 1,
    "topic": "数字电路基础知识",
    "num": 27,
    "kind": "判断题",
    "type": "judge",
    "stem": "格雷码具有任何相邻码只有一位码元不同的特性。（ ）",
    "options": [
      {
        "key": "对",
        "text": "对"
      },
      {
        "key": "错",
        "text": "错"
      }
    ],
    "answer": "对",
    "explanation": "格雷码相邻两个码字只翻转一位。",
    "wrongExplanation": "不是整个码字只有一个1。"
  },
  {
    "id": "ch1-q28",
    "chapter": 1,
    "topic": "数字电路基础知识",
    "num": 28,
    "kind": "判断题",
    "type": "judge",
    "stem": "八进制数(18)₈比十进制数(18)₁₀小。（ ）",
    "options": [
      {
        "key": "对",
        "text": "对"
      },
      {
        "key": "错",
        "text": "错"
      }
    ],
    "answer": "对",
    "explanation": "先检查每一位是否合法，再做进制大小比较。",
    "wrongExplanation": "八进制只允许0至7。",
    "caution": "原文判“对”，但(18)₈含非法数字8，按标准记数法不能比较。"
  },
  {
    "id": "ch1-q29",
    "chapter": 1,
    "topic": "数字电路基础知识",
    "num": 29,
    "kind": "判断题",
    "type": "judge",
    "stem": "当传送十进制数5时，在8421奇校验码的校验位上值应为1。（ ）",
    "options": [
      {
        "key": "对",
        "text": "对"
      },
      {
        "key": "错",
        "text": "错"
      }
    ],
    "answer": "对",
    "explanation": "5的8421码0101有两个1，补一个1变奇数。",
    "wrongExplanation": "奇校验看包含校验位在内的总个数。"
  },
  {
    "id": "ch1-q30",
    "chapter": 1,
    "topic": "数字电路基础知识",
    "num": 30,
    "kind": "判断题",
    "type": "judge",
    "stem": "在时间和幅度上都断续变化的信号是数字信号，语音信号不是数字信号。（ ）",
    "options": [
      {
        "key": "对",
        "text": "对"
      },
      {
        "key": "错",
        "text": "错"
      }
    ],
    "answer": "对",
    "explanation": "按题库区分采样、量化后的数字信号和原始模拟语音。",
    "wrongExplanation": "语音可以数字化，但原始语音并不是数字代码。"
  },
  {
    "id": "ch1-q31",
    "chapter": 1,
    "topic": "数字电路基础知识",
    "num": 31,
    "kind": "判断题",
    "type": "judge",
    "stem": "占空比的公式为：q=t_w/T，则周期T越大，占空比q越小。（ ）",
    "options": [
      {
        "key": "对",
        "text": "对"
      },
      {
        "key": "错",
        "text": "错"
      }
    ],
    "answer": "错",
    "explanation": "q=t_w/T，分子固定时才可说T增大、q减小。",
    "wrongExplanation": "题干没有说脉宽固定。"
  },
  {
    "id": "ch1-q32",
    "chapter": 1,
    "topic": "数字电路基础知识",
    "num": 32,
    "kind": "判断题",
    "type": "judge",
    "stem": "十进制数(9)₁₀比十六进制数(9)₁₆小。（ ）",
    "options": [
      {
        "key": "对",
        "text": "对"
      },
      {
        "key": "错",
        "text": "错"
      }
    ],
    "answer": "对",
    "explanation": "单个数码的位权是底数的零次方。",
    "wrongExplanation": "换进制不一定改变这个写法代表的值。",
    "caution": "原文判“对”；按位权计算，两者都等于9。"
  },
  {
    "id": "ch1-q33",
    "chapter": 1,
    "topic": "数字电路基础知识",
    "num": 33,
    "kind": "判断题",
    "type": "judge",
    "stem": "当8421奇校验码在传送十进制数(8)₁₀时，在校验位上出现了1时，表明在传送过程中出现了错误。（ ）",
    "options": [
      {
        "key": "对",
        "text": "对"
      },
      {
        "key": "错",
        "text": "错"
      }
    ],
    "answer": "对",
    "explanation": "8的8421码1000已有一个1，奇校验位本应为0。",
    "wrongExplanation": "再加一个1会把总数变成偶数。"
  },
  {
    "id": "ch1-q34",
    "chapter": 1,
    "topic": "数字电路基础知识",
    "num": 34,
    "kind": "简答题",
    "type": "short",
    "stem": "在数字系统中为什么要采用二进制？",
    "options": [],
    "answer": "二进制只有0、1两种状态，便于用高低电平表示；运算规则简单，便于逻辑电路实现和存储。",
    "explanation": "0和1适合用两种物理状态表示，存储和运算规则都简单。",
    "wrongExplanation": "答题可按物理实现、运算、存储三个角度展开。"
  },
  {
    "id": "ch1-q35",
    "chapter": 1,
    "topic": "数字电路基础知识",
    "num": 35,
    "kind": "简答题",
    "type": "short",
    "stem": "格雷码的特点是什么？为什么说它是可靠性代码？",
    "options": [],
    "answer": "相邻代码只有一位不同，且首尾代码也只相差一位。可减少误码，提高可靠性，常用于编码器、数模转换等。",
    "explanation": "相邻只变一位，循环首尾也只变一位，可减少过渡时误读。",
    "wrongExplanation": "格雷码减少过渡误码，不代表能自动纠错。"
  },
  {
    "id": "ch1-q36",
    "chapter": 1,
    "topic": "数字电路基础知识",
    "num": 36,
    "kind": "简答题",
    "type": "short",
    "stem": "奇偶校验码的特点是什么？为什么说它是可靠性代码？",
    "options": [],
    "answer": "在信息位后增加一位校验位，使整个代码中1的个数为奇数或偶数。可发现一位错码，但不能纠错。",
    "explanation": "加一位使1的总数为奇数或偶数；一位出错会翻转奇偶性。",
    "wrongExplanation": "只能发现出错，不能定位并改正。"
  },
  {
    "id": "ch2-q1",
    "chapter": 2,
    "topic": "逻辑门",
    "num": 1,
    "kind": "单选题",
    "type": "choice",
    "stem": "三态门输出高阻状态时，____是不正确的说法。",
    "options": [
      {
        "key": "A",
        "text": "用电压表测量指针不动"
      },
      {
        "key": "B",
        "text": "相当于悬空"
      },
      {
        "key": "C",
        "text": "电压不高不低"
      },
      {
        "key": "D",
        "text": "测量电阻指针不动"
      }
    ],
    "answer": "C",
    "explanation": "高阻相当于断开，不主动驱动任何电平。",
    "wrongExplanation": "不是介于高和低之间的第三个电压值。"
  },
  {
    "id": "ch2-q2",
    "chapter": 2,
    "topic": "逻辑门",
    "num": 2,
    "kind": "单选题",
    "type": "choice",
    "stem": "以下电路中常用于总线应用的有____。",
    "options": [
      {
        "key": "A",
        "text": "TSL门"
      },
      {
        "key": "B",
        "text": "OC门"
      },
      {
        "key": "C",
        "text": "漏极开路门"
      },
      {
        "key": "D",
        "text": "CMOS与非门"
      }
    ],
    "answer": "A",
    "explanation": "三态门不用总线时切到高阻，让其他器件发数据。",
    "wrongExplanation": "多路输出共享总线时，避免同时驱动。"
  },
  {
    "id": "ch2-q3",
    "chapter": 2,
    "topic": "逻辑门",
    "num": 3,
    "kind": "单选题",
    "type": "choice",
    "stem": "TTL电路在正逻辑系统中，以下各种输入中，相当于输入逻辑“0”的是____。",
    "options": [
      {
        "key": "A",
        "text": "悬空"
      },
      {
        "key": "B",
        "text": "通过电阻2.7kΩ接电源"
      },
      {
        "key": "C",
        "text": "通过电阻2.7kΩ接地"
      },
      {
        "key": "D",
        "text": "通过电阻510Ω接地"
      }
    ],
    "answer": "C",
    "explanation": "正逻辑低电压对应0；经电阻接地是否为低，要看该门的输入特性。",
    "wrongExplanation": "不能仅凭“接地”或某个电阻值而忽略阈值。",
    "caution": "原文选C（2.7kΩ接地）；常见TTL与非门教材例题通常把510Ω接地视作逻辑0，具体需核对器件输入阈值。"
  },
  {
    "id": "ch2-q4",
    "chapter": 2,
    "topic": "逻辑门",
    "num": 4,
    "kind": "单选题",
    "type": "choice",
    "stem": "对于TTL与非门闲置输入端的处理，不可以____。",
    "options": [
      {
        "key": "A",
        "text": "接电源"
      },
      {
        "key": "B",
        "text": "通过电阻3kΩ接电源"
      },
      {
        "key": "C",
        "text": "接地"
      },
      {
        "key": "D",
        "text": "与有用输入端并联"
      }
    ],
    "answer": "C",
    "explanation": "与非门的多余输入接高电平，相当于与运算中乘1。",
    "wrongExplanation": "多余输入接地会把输出一直锁成1。"
  },
  {
    "id": "ch2-q5",
    "chapter": 2,
    "topic": "逻辑门",
    "num": 5,
    "kind": "单选题",
    "type": "choice",
    "stem": "要使TTL与非门工作在转折区，可使输入端对地外接电阻Rᵢ。",
    "options": [
      {
        "key": "A",
        "text": ">R_ON"
      },
      {
        "key": "B",
        "text": "OFF"
      },
      {
        "key": "C",
        "text": "R_OFF<Rᵢ<R_ON"
      },
      {
        "key": "D",
        "text": ">R_OFF"
      }
    ],
    "answer": "C",
    "explanation": "“转折”对应两个阈值之间：R_OFF＜Rᵢ＜R_ON。",
    "wrongExplanation": "只记大于一端或小于一端，不能保证落在中间区。"
  },
  {
    "id": "ch2-q6",
    "chapter": 2,
    "topic": "逻辑门",
    "num": 6,
    "kind": "单选题",
    "type": "choice",
    "stem": "与CT4000系列相对应的国际通用标准型号为____。",
    "options": [
      {
        "key": "A",
        "text": "CT74S肖特基系列"
      },
      {
        "key": "B",
        "text": "CT74LS低功耗肖特基系列"
      },
      {
        "key": "C",
        "text": "CT74L低功耗系列"
      },
      {
        "key": "D",
        "text": "CT74H高速系列"
      }
    ],
    "answer": "B",
    "explanation": "LS是低功耗肖特基标记，按答案文件记本题CT74LS。",
    "wrongExplanation": "区别S、LS、L、H等系列后缀。",
    "caution": "题干的CT4000与常见CMOS 4000系列命名容易混淆，原题或答案可能有转录问题。"
  },
  {
    "id": "ch2-q7",
    "chapter": 2,
    "topic": "逻辑门",
    "num": 7,
    "kind": "多选题",
    "type": "choice",
    "stem": "以下电路中可以实现“线与”功能的有____。",
    "options": [
      {
        "key": "A",
        "text": "与非门"
      },
      {
        "key": "B",
        "text": "三态输出门"
      },
      {
        "key": "C",
        "text": "集电极开路门"
      },
      {
        "key": "D",
        "text": "漏极开路门"
      }
    ],
    "multiple": true,
    "answer": "CD",
    "explanation": "OC和OD释放输出后由上拉拉高，任一端拉低就为低。",
    "wrongExplanation": "普通推挽输出不能这样并联。"
  },
  {
    "id": "ch2-q8",
    "chapter": 2,
    "topic": "逻辑门",
    "num": 8,
    "kind": "多选题",
    "type": "choice",
    "stem": "逻辑表达式Y=AB可用____实现。",
    "options": [
      {
        "key": "A",
        "text": "正或门"
      },
      {
        "key": "B",
        "text": "正非门"
      },
      {
        "key": "C",
        "text": "正与门"
      },
      {
        "key": "D",
        "text": "负或门"
      }
    ],
    "multiple": true,
    "answer": "CD",
    "explanation": "正逻辑的与在交换电平语义后对应负逻辑的或。",
    "wrongExplanation": "先确认正、负逻辑约定。"
  },
  {
    "id": "ch2-q9",
    "chapter": 2,
    "topic": "逻辑门",
    "num": 9,
    "kind": "多选题",
    "type": "choice",
    "stem": "三极管作为开关使用时，要提高开关速度，可____。",
    "options": [
      {
        "key": "A",
        "text": "降低饱和深度"
      },
      {
        "key": "B",
        "text": "增加饱和深度"
      },
      {
        "key": "C",
        "text": "采用有源泄放回路"
      },
      {
        "key": "D",
        "text": "采用抗饱和三极管"
      }
    ],
    "multiple": true,
    "answer": "ACD",
    "explanation": "减小饱和深度、加快电荷泄放，都能缩短关断时间。",
    "wrongExplanation": "深度饱和会积存更多电荷，通常拖慢关断。"
  },
  {
    "id": "ch2-q10",
    "chapter": 2,
    "topic": "逻辑门",
    "num": 10,
    "kind": "多选题",
    "type": "choice",
    "stem": "CMOS数字集成电路与TTL数字集成电路相比突出的优点是____。",
    "options": [
      {
        "key": "A",
        "text": "微功耗"
      },
      {
        "key": "B",
        "text": "高速度"
      },
      {
        "key": "C",
        "text": "高抗干扰能力"
      },
      {
        "key": "D",
        "text": "电源范围宽"
      }
    ],
    "multiple": true,
    "answer": "ACD",
    "explanation": "按教材比较记：低功耗、抗干扰能力强、电源范围宽。",
    "wrongExplanation": "速度要看具体工艺和系列，不能脱离条件比较。"
  },
  {
    "id": "ch2-q11",
    "chapter": 2,
    "topic": "逻辑门",
    "num": 11,
    "kind": "填空题",
    "type": "fill",
    "stem": "三态门电路的输出有____、____和____3种状态。",
    "options": [],
    "answer": "高电平、低电平、高阻态",
    "blanks": 3,
    "explanation": "高、低是主动输出，高阻相当于脱离总线。",
    "wrongExplanation": "高阻不是中间电平。"
  },
  {
    "id": "ch2-q12",
    "chapter": 2,
    "topic": "逻辑门",
    "num": 12,
    "kind": "填空题",
    "type": "fill",
    "stem": "集电极开路门的英文缩写为____门，工作时必须外加____和____。",
    "options": [],
    "answer": "OC；上拉电阻；电源",
    "blanks": 3,
    "explanation": "OC是集电极开路，外接电源和上拉电阻提供高电平。",
    "wrongExplanation": "没接上拉，就没有可靠的高电平。"
  },
  {
    "id": "ch2-q13",
    "chapter": 2,
    "topic": "逻辑门",
    "num": 13,
    "kind": "填空题",
    "type": "fill",
    "stem": "OC门称为____门，多个OC门输出端并联到一起可实现____功能。",
    "options": [],
    "answer": "集电极开路；线与",
    "blanks": 2,
    "explanation": "只要一个OC输出拉低，共用节点就为低；都释放才高。",
    "wrongExplanation": "“并联”仅限可共享节点的开路输出等结构。"
  },
  {
    "id": "ch2-q14",
    "chapter": 2,
    "topic": "逻辑门",
    "num": 14,
    "kind": "填空题",
    "type": "fill",
    "stem": "TTL与非门电压传输特性曲线分为____区、____区、____区、____区。",
    "options": [],
    "answer": "截止、线性、饱和、转折",
    "blanks": 4,
    "explanation": "按文件记录四个原词，区分工作区与传输曲线分段。",
    "wrongExplanation": "转折指输入微变使输出急变的区间。",
    "caution": "原文顺序为“截止、线性、饱和、转折”，曲线分段名称和顺序应以课程图为准。"
  },
  {
    "id": "ch2-q15",
    "chapter": 2,
    "topic": "逻辑门",
    "num": 15,
    "kind": "判断题",
    "type": "judge",
    "stem": "TTL与非门的多余输入端可以接固定高电平。（ ）",
    "options": [
      {
        "key": "对",
        "text": "对"
      },
      {
        "key": "错",
        "text": "错"
      }
    ],
    "answer": "对",
    "explanation": "与运算多一个固定1，结果不变。",
    "wrongExplanation": "固定0会迫使与非门输出1。"
  },
  {
    "id": "ch2-q16",
    "chapter": 2,
    "topic": "逻辑门",
    "num": 16,
    "kind": "判断题",
    "type": "judge",
    "stem": "当TTL与非门的输入端悬空时相当于输入为逻辑1。（ ）",
    "options": [
      {
        "key": "对",
        "text": "对"
      },
      {
        "key": "错",
        "text": "错"
      }
    ],
    "answer": "对",
    "explanation": "传统TTL输入悬空通常等效于高电平。",
    "wrongExplanation": "“可等效判断”不等于推荐实际悬空，尤其别套到CMOS。"
  },
  {
    "id": "ch2-q17",
    "chapter": 2,
    "topic": "逻辑门",
    "num": 17,
    "kind": "判断题",
    "type": "judge",
    "stem": "普通的逻辑门电路的输出端不可以并联在一起，否则可能会损坏器件。（ ）",
    "options": [
      {
        "key": "对",
        "text": "对"
      },
      {
        "key": "错",
        "text": "错"
      }
    ],
    "answer": "对",
    "explanation": "推挽输出一高一低会争夺同一节点。",
    "wrongExplanation": "区分普通输出与OC、OD等开路输出。"
  },
  {
    "id": "ch2-q18",
    "chapter": 2,
    "topic": "逻辑门",
    "num": 18,
    "kind": "判断题",
    "type": "judge",
    "stem": "两输入端四与非门器件74LS00与7400的逻辑功能完全相同。（ ）",
    "options": [
      {
        "key": "对",
        "text": "对"
      },
      {
        "key": "错",
        "text": "错"
      }
    ],
    "answer": "对",
    "explanation": "74LS00和7400都含四组二输入与非门。",
    "wrongExplanation": "功能相同不代表速度、功耗、电流参数相同。"
  },
  {
    "id": "ch2-q19",
    "chapter": 2,
    "topic": "逻辑门",
    "num": 19,
    "kind": "判断题",
    "type": "judge",
    "stem": "CMOS或非门与TTL或非门的逻辑功能完全相同。（ ）",
    "options": [
      {
        "key": "对",
        "text": "对"
      },
      {
        "key": "错",
        "text": "错"
      }
    ],
    "answer": "对",
    "explanation": "同为或非门，真值表相同。",
    "wrongExplanation": "器件工艺的区别不改变门的逻辑定义。"
  },
  {
    "id": "ch2-q20",
    "chapter": 2,
    "topic": "逻辑门",
    "num": 20,
    "kind": "判断题",
    "type": "judge",
    "stem": "三态门的三种状态分别为：高电平、低电平、不高不低的电压。（ ）",
    "options": [
      {
        "key": "对",
        "text": "对"
      },
      {
        "key": "错",
        "text": "错"
      }
    ],
    "answer": "错",
    "explanation": "第三态是高阻，记作Z。",
    "wrongExplanation": "Z不是第三个电压值。"
  },
  {
    "id": "ch2-q21",
    "chapter": 2,
    "topic": "逻辑门",
    "num": 21,
    "kind": "判断题",
    "type": "judge",
    "stem": "TTL集电极开路门输出为1时由外接电源和电阻提供输出电流。（ ）",
    "options": [
      {
        "key": "对",
        "text": "对"
      },
      {
        "key": "错",
        "text": "错"
      }
    ],
    "answer": "对",
    "explanation": "输出管关断时，由外接电源经上拉电阻供电。",
    "wrongExplanation": "不是内部输出管主动把电压拉高。"
  },
  {
    "id": "ch2-q22",
    "chapter": 2,
    "topic": "逻辑门",
    "num": 22,
    "kind": "判断题",
    "type": "judge",
    "stem": "一般TTL门电路的输出端可以直接相连，实现线与。（ ）",
    "options": [
      {
        "key": "对",
        "text": "对"
      },
      {
        "key": "错",
        "text": "错"
      }
    ],
    "answer": "错",
    "explanation": "普通TTL的推挽输出不能直接并联做线与。",
    "wrongExplanation": "不能把OC的用法套给一般门。"
  },
  {
    "id": "ch2-q23",
    "chapter": 2,
    "topic": "逻辑门",
    "num": 23,
    "kind": "判断题",
    "type": "judge",
    "stem": "CMOS OD门（漏极开路门）的输出端可以直接相连，实现线与。（ ）",
    "options": [
      {
        "key": "对",
        "text": "对"
      },
      {
        "key": "错",
        "text": "错"
      }
    ],
    "answer": "对",
    "explanation": "OD输出只主动拉低，配合公用上拉可做线与。",
    "wrongExplanation": "别忘共同的上拉。"
  },
  {
    "id": "ch2-q24",
    "chapter": 2,
    "topic": "逻辑门",
    "num": 24,
    "kind": "判断题",
    "type": "judge",
    "stem": "TTL OC门（集电极开路门）的输出端可以直接相连，实现线与。（ ）",
    "options": [
      {
        "key": "对",
        "text": "对"
      },
      {
        "key": "错",
        "text": "错"
      }
    ],
    "answer": "对",
    "explanation": "OC并联后任一路拉低就为低，公用上拉负责高。",
    "wrongExplanation": "普通TTL输出与OC输出的并联规则不一样。"
  },
  {
    "id": "ch3-q1",
    "chapter": 3,
    "topic": "逻辑函数",
    "num": 1,
    "kind": "单选题",
    "type": "choice",
    "stem": "以下表达式中符合逻辑运算法则的是____。",
    "options": [
      {
        "key": "A",
        "text": "C·C=C²"
      },
      {
        "key": "B",
        "text": "1+1=10"
      },
      {
        "key": "C",
        "text": "0<1"
      },
      {
        "key": "D",
        "text": "A+1=1"
      }
    ],
    "answer": "D",
    "explanation": "逻辑或中，只要有1，结果就是1。",
    "wrongExplanation": "这里的“+”不是算术加法。"
  },
  {
    "id": "ch3-q2",
    "chapter": 3,
    "topic": "逻辑函数",
    "num": 2,
    "kind": "单选题",
    "type": "choice",
    "stem": "当逻辑函数有n个变量时，共有____个变量取值组合？",
    "options": [
      {
        "key": "A",
        "text": "N"
      },
      {
        "key": "B",
        "text": "2n"
      },
      {
        "key": "C",
        "text": "n²"
      },
      {
        "key": "D",
        "text": "2ⁿ"
      }
    ],
    "answer": "D",
    "explanation": "每个变量有两种取值，n个变量有2ⁿ种组合。",
    "wrongExplanation": "2n是乘法，不是排列数。"
  },
  {
    "id": "ch3-q3",
    "chapter": 3,
    "topic": "逻辑函数",
    "num": 3,
    "kind": "单选题",
    "type": "choice",
    "stem": "A+BC=____。",
    "options": [
      {
        "key": "A",
        "text": "A+B"
      },
      {
        "key": "B",
        "text": "A+C"
      },
      {
        "key": "C",
        "text": "(A+B)(A+C)"
      },
      {
        "key": "D",
        "text": "B+C"
      }
    ],
    "answer": "C",
    "explanation": "布尔代数还可用“或对与”的分配律。",
    "wrongExplanation": "同时保留A+B和A+C，不能只留一个括号。"
  },
  {
    "id": "ch3-q4",
    "chapter": 3,
    "topic": "逻辑函数",
    "num": 4,
    "kind": "单选题",
    "type": "choice",
    "stem": "在何种输入情况下，“与非”运算的结果是逻辑0？",
    "options": [
      {
        "key": "A",
        "text": "全部输入是0"
      },
      {
        "key": "B",
        "text": "任一输入是0"
      },
      {
        "key": "C",
        "text": "仅一输入是0"
      },
      {
        "key": "D",
        "text": "全部输入是1"
      }
    ],
    "answer": "D",
    "explanation": "与非结果为0，意味着前面的与结果必须为1。",
    "wrongExplanation": "任有0都会让与结果为0、与非结果为1。"
  },
  {
    "id": "ch3-q5",
    "chapter": 3,
    "topic": "逻辑函数",
    "num": 5,
    "kind": "单选题",
    "type": "choice",
    "stem": "逻辑函数F=A⊕(A⊕B)=____。",
    "options": [
      {
        "key": "A",
        "text": "B"
      },
      {
        "key": "B",
        "text": "A"
      },
      {
        "key": "C",
        "text": "A⊕B"
      },
      {
        "key": "D",
        "text": "A⊕B的非"
      }
    ],
    "answer": "A",
    "explanation": "异或可重新结合；A⊕A=0，0⊕B=B。",
    "wrongExplanation": "先抵消两份相同变量。"
  },
  {
    "id": "ch3-q6",
    "chapter": 3,
    "topic": "逻辑函数",
    "num": 6,
    "kind": "多选题",
    "type": "choice",
    "stem": "逻辑变量的取值1和0可以表示：____。",
    "options": [
      {
        "key": "A",
        "text": "开关的闭合、断开"
      },
      {
        "key": "B",
        "text": "电位的高、低"
      },
      {
        "key": "C",
        "text": "真与假"
      },
      {
        "key": "D",
        "text": "电流的有、无"
      }
    ],
    "multiple": true,
    "answer": "ABCD",
    "explanation": "0/1是一对互斥状态的标签，四项都能编码。",
    "wrongExplanation": "不要只认高电平、低电平这一个例子。"
  },
  {
    "id": "ch3-q7",
    "chapter": 3,
    "topic": "逻辑函数",
    "num": 7,
    "kind": "多选题",
    "type": "choice",
    "stem": "求一个逻辑函数F的对偶式，可将F中的____。",
    "options": [
      {
        "key": "A",
        "text": "“·”换成“+”，“+”换成“·”"
      },
      {
        "key": "B",
        "text": "原变量换成反变量，反变量换成原变量"
      },
      {
        "key": "C",
        "text": "变量不变"
      },
      {
        "key": "D",
        "text": "常数中“0”换成“1”，“1”换成“0”"
      },
      {
        "key": "E",
        "text": "常数不变"
      }
    ],
    "multiple": true,
    "answer": "ACD",
    "explanation": "求对偶：交换与、或及0、1；原变量和反变量均不变。",
    "wrongExplanation": "反演需要翻变量，对偶不需要。"
  },
  {
    "id": "ch3-q8",
    "chapter": 3,
    "topic": "逻辑函数",
    "num": 8,
    "kind": "多选题",
    "type": "choice",
    "stem": "在何种输入情况下，“或非”运算的结果是逻辑0？",
    "options": [
      {
        "key": "A",
        "text": "全部输入是0"
      },
      {
        "key": "B",
        "text": "全部输入是1"
      },
      {
        "key": "C",
        "text": "任一输入为0，其他输入为1"
      },
      {
        "key": "D",
        "text": "任一输入为1"
      }
    ],
    "multiple": true,
    "answer": "BD",
    "explanation": "或非为0的充要条件是至少有一个输入1；全1是特例。",
    "wrongExplanation": "按原文选BD，注意选项描述有包含关系。",
    "caution": "C描述的情况在至少有两个输入时也满足D，原文未选C。"
  },
  {
    "id": "ch3-q9",
    "chapter": 3,
    "topic": "逻辑函数",
    "num": 9,
    "kind": "多选题",
    "type": "choice",
    "stem": "逻辑函数的表示方法中具有唯一性的是____。",
    "options": [
      {
        "key": "A",
        "text": "真值表"
      },
      {
        "key": "B",
        "text": "表达式"
      },
      {
        "key": "C",
        "text": "逻辑图"
      },
      {
        "key": "D",
        "text": "卡诺图"
      }
    ],
    "multiple": true,
    "answer": "AD",
    "explanation": "给定变量顺序，真值表和按约定排列的卡诺图唯一。",
    "wrongExplanation": "表达式、逻辑图可有多个等价版本。"
  },
  {
    "id": "ch3-q10",
    "chapter": 3,
    "topic": "逻辑函数",
    "num": 10,
    "kind": "多选题",
    "type": "choice",
    "stem": "F=A B̄+BD+CDE+ĀD=____。",
    "options": [
      {
        "key": "A",
        "text": "A B̄+D"
      },
      {
        "key": "B",
        "text": "(A+B̄)D"
      },
      {
        "key": "C",
        "text": "(A+D)(B̄+D)"
      },
      {
        "key": "D",
        "text": "(A+D)(B+D̄)"
      }
    ],
    "multiple": true,
    "answer": "AC",
    "explanation": "提取D得D(B+Ā+CE)；D=1时缺的A=1且B=0由A B̄补足，所以等价于A B̄+D。",
    "wrongExplanation": "BD+ĀD单独并不等于D，化简时不能丢掉前面的A B̄。"
  },
  {
    "id": "ch3-q11",
    "chapter": 3,
    "topic": "逻辑函数",
    "num": 11,
    "kind": "填空题",
    "type": "fill",
    "stem": "逻辑代数又称为____代数。最基本的逻辑关系有____、____、____三种。常用的几种导出的逻辑运算为____、____、____、____。",
    "options": [],
    "answer": "布尔；与、或、非；与非、或非、异或、同或",
    "blanks": 8,
    "explanation": "布尔代数的基础是与或非，四种衍生运算是与非、或非、异或、同或。",
    "wrongExplanation": "“或非”与“同或”不是一回事。"
  },
  {
    "id": "ch3-q12",
    "chapter": 3,
    "topic": "逻辑函数",
    "num": 12,
    "kind": "填空题",
    "type": "fill",
    "stem": "逻辑代数中与普通代数相似的定律有____、____、____。摩根定律又称为____。",
    "options": [],
    "answer": "交换律、结合律、分配律；反演律（德·摩根定律）",
    "blanks": 4,
    "explanation": "前三条与普通代数同名；摩根律把整体取反变成交换与、或后逐项取反。",
    "wrongExplanation": "别只取反变量而不换运算。"
  },
  {
    "id": "ch3-q13",
    "chapter": 3,
    "topic": "逻辑函数",
    "num": 13,
    "kind": "填空题",
    "type": "fill",
    "stem": "逻辑代数的三个重要规则是____、____、____。",
    "options": [],
    "answer": "代入规则、反演规则、对偶规则",
    "blanks": 3,
    "explanation": "记住三种操作：统一替换、求反、求对偶。",
    "wrongExplanation": "求反与求对偶的区别是变量是否取反。"
  },
  {
    "id": "ch3-q14",
    "chapter": 3,
    "topic": "逻辑函数",
    "num": 14,
    "kind": "填空题",
    "type": "fill",
    "stem": "逻辑函数的常用表示方法有____、____、____。",
    "options": [],
    "answer": "真值表、逻辑表达式、逻辑图（卡诺图也可）",
    "blanks": 3,
    "explanation": "表格列出取值，表达式写出运算，逻辑图画出门。",
    "wrongExplanation": "题库还接受卡诺图作为一种表示方法。"
  },
  {
    "id": "ch3-q15",
    "chapter": 3,
    "topic": "逻辑函数",
    "num": 15,
    "kind": "填空题",
    "type": "fill",
    "stem": "异或门如果当作非门使用，应当让其中一个输入端固定接____。",
    "options": [],
    "answer": "0（或1）",
    "blanks": 1,
    "explanation": "异或口诀：与0保持，与1取反。",
    "wrongExplanation": "要当非门，固定端应让另一输入翻转。",
    "caution": "原文写“0（或1）”；标准异或门要固定接1。"
  },
  {
    "id": "ch3-q16",
    "chapter": 3,
    "topic": "逻辑函数",
    "num": 16,
    "kind": "填空题",
    "type": "fill",
    "stem": "2004个1进行异或运算的结果为____。",
    "options": [],
    "answer": "0",
    "blanks": 1,
    "explanation": "相同的两个1异或为0，2004个1正好两两抵消。",
    "wrongExplanation": "先看奇偶，不必逐个计算。"
  },
  {
    "id": "ch3-q17",
    "chapter": 3,
    "topic": "逻辑函数",
    "num": 17,
    "kind": "填空题",
    "type": "fill",
    "stem": "在函数F=AB+CD的真值表中，F=1的状态有____个。",
    "options": [],
    "answer": "8",
    "blanks": 1,
    "explanation": "用容斥：AB=1有4组，CD=1有4组，两者重叠1组。",
    "wrongExplanation": "把重复的1111扣除，不能简单相加。",
    "caution": "原文给8，按题干AB+CD逐项计数为7。"
  },
  {
    "id": "ch3-q18",
    "chapter": 3,
    "topic": "逻辑函数",
    "num": 18,
    "kind": "填空题",
    "type": "fill",
    "stem": "函数F=Ā+AB̄+A(C+D)，其反函数F̄=____，对偶函数F*=____。",
    "options": [],
    "answer": "F̄=A(B̄+C̄+D)；F*=Ā+AB̄+A(C+D)",
    "blanks": 2,
    "explanation": "先加括号再做变换；反演换与或并翻变量，对偶不翻变量。",
    "wrongExplanation": "不要把原式照抄当对偶式。",
    "caution": "按题干化简，F=Ā+B̄+C+D，反函数为AB C̄ D̄；对偶为ĀB̄CD。本站保留原文。"
  },
  {
    "id": "ch3-q19",
    "chapter": 3,
    "topic": "逻辑函数",
    "num": 19,
    "kind": "填空题",
    "type": "fill",
    "stem": "逻辑函数F=Ā+B+C̄D的反函数F̄=____。",
    "options": [],
    "answer": "A B̄(C+D)",
    "blanks": 1,
    "explanation": "对每个或项分别取反再相与；C̄D取反给出C+D̄。",
    "wrongExplanation": "别漏掉D上的反号。",
    "caution": "原文写A B̄(C+D)，按题干D应取反。"
  },
  {
    "id": "ch3-q20",
    "chapter": 3,
    "topic": "逻辑函数",
    "num": 20,
    "kind": "填空题",
    "type": "fill",
    "stem": "添加项公式AB+ĀC+BC=AB+ĀC的对偶式为____。",
    "options": [],
    "answer": "(A+B)(Ā+C)(B+C)=A B̄+ĀC",
    "blanks": 1,
    "explanation": "作对偶时每个加号与乘号互换，左右两边括号要完整。",
    "wrongExplanation": "等式两边都必须变换。",
    "caution": "标准对偶式右边应为(A+B)(Ā+C)，原文右边疑似转录错误。"
  },
  {
    "id": "ch3-q21",
    "chapter": 3,
    "topic": "逻辑函数",
    "num": 21,
    "kind": "填空题",
    "type": "fill",
    "stem": "已知函数的对偶式为ĀB̄+C̄D+BC，则它的原函数为____。",
    "options": [],
    "answer": "A B̄+C̄D+BC",
    "blanks": 1,
    "explanation": "求对偶两次还原；因此对给出的对偶式再作一次对偶。",
    "wrongExplanation": "只交换运算符和常量，不改字母上的反号。",
    "caution": "按题干原函数为(Ā+B̄)(C̄+D)(B+C)；原文不等同此式。"
  },
  {
    "id": "ch3-q22",
    "chapter": 3,
    "topic": "逻辑函数",
    "num": 22,
    "kind": "填空题",
    "type": "fill",
    "stem": "逻辑函数F=A(B+C)·1的对偶函数是____。",
    "options": [],
    "answer": "A+B C̄",
    "blanks": 1,
    "explanation": "先记1在对偶时换成0，再将与或互换。",
    "wrongExplanation": "对偶不会给C新增反号。",
    "caution": "按题干，对偶为A+BC，原文写A+B C̄。"
  },
  {
    "id": "ch3-q23",
    "chapter": 3,
    "topic": "逻辑函数",
    "num": 23,
    "kind": "填空题",
    "type": "fill",
    "stem": "逻辑函数F=ĀB̄C̄D̄+A+B+C+D=____。",
    "options": [],
    "answer": "1",
    "blanks": 1,
    "explanation": "全0时第一项为1；只要有一个1，后面相或的部分为1。",
    "wrongExplanation": "用“全0”和“至少一位1”两种情况覆盖所有输入。"
  },
  {
    "id": "ch3-q24",
    "chapter": 3,
    "topic": "逻辑函数",
    "num": 24,
    "kind": "填空题",
    "type": "fill",
    "stem": "逻辑函数F=A B̄+ĀB+A B̄+AB=____。",
    "options": [],
    "answer": "1",
    "blanks": 1,
    "explanation": "查是否覆盖00、01、10、11四个最小项，重复项只算一次。",
    "wrongExplanation": "重复同一项并不能补齐缺的最小项。",
    "caution": "按文档显示的题干化简为A+B，非恒1；原文填1。"
  },
  {
    "id": "ch3-q25",
    "chapter": 3,
    "topic": "逻辑函数",
    "num": 25,
    "kind": "判断题",
    "type": "judge",
    "stem": "逻辑变量的取值，1比0大。（ ）",
    "options": [
      {
        "key": "对",
        "text": "对"
      },
      {
        "key": "错",
        "text": "错"
      }
    ],
    "answer": "错",
    "explanation": "逻辑0、1表示状态，不作数值比较。",
    "wrongExplanation": "这里问的是逻辑变量，不是自然数。"
  },
  {
    "id": "ch3-q26",
    "chapter": 3,
    "topic": "逻辑函数",
    "num": 26,
    "kind": "判断题",
    "type": "judge",
    "stem": "异或函数与同或函数在逻辑上互为反函数。（ ）",
    "options": [
      {
        "key": "对",
        "text": "对"
      },
      {
        "key": "错",
        "text": "错"
      }
    ],
    "answer": "对",
    "explanation": "异或是不同为1，同或是相同为1。",
    "wrongExplanation": "每种输入下恰好一个为1。"
  },
  {
    "id": "ch3-q27",
    "chapter": 3,
    "topic": "逻辑函数",
    "num": 27,
    "kind": "判断题",
    "type": "judge",
    "stem": "若两个函数具有相同的真值表，则两个逻辑函数必然相等。（ ）",
    "options": [
      {
        "key": "对",
        "text": "对"
      },
      {
        "key": "错",
        "text": "错"
      }
    ],
    "answer": "对",
    "explanation": "比较同一组输入对应的每个输出即可判断等价。",
    "wrongExplanation": "不要求两式外观一样。"
  },
  {
    "id": "ch3-q28",
    "chapter": 3,
    "topic": "逻辑函数",
    "num": 28,
    "kind": "判断题",
    "type": "judge",
    "stem": "因为逻辑表达式A+B+AB=A+B成立，所以AB=0成立。（ ）",
    "options": [
      {
        "key": "对",
        "text": "对"
      },
      {
        "key": "错",
        "text": "错"
      }
    ],
    "answer": "错",
    "explanation": "A+B已经包含AB为1的情况，吸收不代表AB恒为0。",
    "wrongExplanation": "取A=B=1，就能立刻反证。"
  },
  {
    "id": "ch3-q29",
    "chapter": 3,
    "topic": "逻辑函数",
    "num": 29,
    "kind": "判断题",
    "type": "judge",
    "stem": "逻辑函数两次求反则还原，逻辑函数的对偶式再作对偶变换也还原为它本身。（ ）",
    "options": [
      {
        "key": "对",
        "text": "对"
      },
      {
        "key": "错",
        "text": "错"
      }
    ],
    "answer": "对",
    "explanation": "反演两次抵消，对偶两次也抵消。",
    "wrongExplanation": "不要把第一次对偶误当成取反。"
  },
  {
    "id": "ch3-q30",
    "chapter": 3,
    "topic": "逻辑函数",
    "num": 30,
    "kind": "判断题",
    "type": "judge",
    "stem": "若两个函数具有不同的真值表，则两个逻辑函数必然不相等。（ ）",
    "options": [
      {
        "key": "对",
        "text": "对"
      },
      {
        "key": "错",
        "text": "错"
      }
    ],
    "answer": "对",
    "explanation": "只要有一组相同输入的输出不一致，就不是同一逻辑函数。",
    "wrongExplanation": "比较真值表前变量顺序必须对齐。"
  },
  {
    "id": "ch3-q31",
    "chapter": 3,
    "topic": "逻辑函数",
    "num": 31,
    "kind": "判断题",
    "type": "judge",
    "stem": "若两个函数具有不同的逻辑函数式，则两个逻辑函数必然不相等。（ ）",
    "options": [
      {
        "key": "对",
        "text": "对"
      },
      {
        "key": "错",
        "text": "错"
      }
    ],
    "answer": "错",
    "explanation": "同一真值函数可有不同等式写法。",
    "wrongExplanation": "用真值表判等，不靠表达式长相。"
  },
  {
    "id": "ch3-q32",
    "chapter": 3,
    "topic": "逻辑函数",
    "num": 32,
    "kind": "判断题",
    "type": "judge",
    "stem": "逻辑函数Y=A B̄+ĀB+B̄C+B C̄已是最简与或表达式。（ ）",
    "options": [
      {
        "key": "对",
        "text": "对"
      },
      {
        "key": "错",
        "text": "错"
      }
    ],
    "answer": "错",
    "explanation": "试用卡诺图找还能合并的相邻1。",
    "wrongExplanation": "写得短不等于最简，要检查项数和变量数。"
  },
  {
    "id": "ch3-q33",
    "chapter": 3,
    "topic": "逻辑函数",
    "num": 33,
    "kind": "判断题",
    "type": "judge",
    "stem": "因为逻辑表达式A B̄+ĀB+AB=A+B+AB成立，所以A B̄+ĀB=A+B成立。（ ）",
    "options": [
      {
        "key": "对",
        "text": "对"
      },
      {
        "key": "错",
        "text": "错"
      }
    ],
    "answer": "错",
    "explanation": "普通代数的移项消去不能照搬到逻辑或。",
    "wrongExplanation": "代A=B=1，两边待证式的值不同。"
  },
  {
    "id": "ch3-q34",
    "chapter": 3,
    "topic": "逻辑函数",
    "num": 34,
    "kind": "判断题",
    "type": "judge",
    "stem": "对逻辑函数Y=A B̄+ĀB+B̄C+B C̄利用代入规则，令A=BC代入，得Y=BC B̄+B̄C+B C̄+B C̄=B̄C+B C̄成立。（ ）",
    "options": [
      {
        "key": "对",
        "text": "对"
      },
      {
        "key": "错",
        "text": "错"
      }
    ],
    "answer": "错",
    "explanation": "代入必须把A和Ā成对处理，Ā要代成整个BC的反。",
    "wrongExplanation": "反变量不能直接用原变量的代入式代替。",
    "caution": "按题干，(BC)̄B确实可化为B C̄，最后等式成立；原文判“错”。"
  },
  {
    "id": "ch3-q35",
    "chapter": 3,
    "topic": "逻辑函数",
    "num": 35,
    "kind": "简答题",
    "type": "short",
    "stem": "逻辑代数与普通代数有何异同？",
    "options": [],
    "answer": "相同点：都用字母表示变量，都有交换、结合、分配等定律。不同点：逻辑代数变量只有0、1，不表示数值大小；逻辑运算没有算术进位，也没有普通代数中的减法、除法等运算。",
    "explanation": "共同点记交换、结合、分配；区别记只有两值、无进位和普通减除。",
    "wrongExplanation": "“有加号”不等于算术加法。"
  },
  {
    "id": "ch3-q36",
    "chapter": 3,
    "topic": "逻辑函数",
    "num": 36,
    "kind": "简答题",
    "type": "short",
    "stem": "化简逻辑函数Y(A,B,C,D)=Σm(0,2,4,6,10,14)。",
    "options": [],
    "answer": "F=A B̄C̄D̄+A B̄D+A C̄D̄（或等价最简式）。",
    "explanation": "把给出的最小项放上卡诺图，先找四格组再覆盖余项。",
    "wrongExplanation": "每项必须对应题目点亮的格子。",
    "caution": "按题干一种最简式为ĀD̄+CD̄；原文给出的式子不等价。"
  },
  {
    "id": "ch3-q37",
    "chapter": 3,
    "topic": "逻辑函数",
    "num": 37,
    "kind": "简答题",
    "type": "short",
    "stem": "化简逻辑函数F=ĀC̄+ĀB̄+BC+ĀC̄D̄。",
    "options": [],
    "answer": "F=ĀC̄+B C̄+ĀB̄",
    "explanation": "ĀC̄吸收ĀC̄D̄，然后检查剩余项。",
    "wrongExplanation": "母项已经覆盖带额外变量的积项。",
    "caution": "按题干可写ĀC̄+ĀB̄+BC，原文把BC写成了B C̄。"
  },
  {
    "id": "ch3-q38",
    "chapter": 3,
    "topic": "逻辑函数",
    "num": 38,
    "kind": "简答题",
    "type": "short",
    "stem": "化简逻辑函数F=ĀB+AD̄+BD+BCE。",
    "options": [],
    "answer": "F=ĀB+AD̄+BD+CE",
    "explanation": "先看BD能否被ĀB和AD̄的取值覆盖，再核对BCE中的B能否省略。",
    "wrongExplanation": "不能凭化简随意删去因子。",
    "caution": "按题干，BCE去掉B会改变函数；原文照录。"
  },
  {
    "id": "ch4-q1",
    "chapter": 4,
    "topic": "组合逻辑电路",
    "num": 1,
    "kind": "单选题",
    "type": "choice",
    "stem": "在下列逻辑电路中，不是组合逻辑电路的有____。",
    "options": [
      {
        "key": "A",
        "text": "译码器"
      },
      {
        "key": "B",
        "text": "编码器"
      },
      {
        "key": "C",
        "text": "全加器"
      },
      {
        "key": "D",
        "text": "寄存器"
      }
    ],
    "answer": "D",
    "explanation": "寄存器存储以前写入的数据，有记忆功能。",
    "wrongExplanation": "译码、编码和加法都是输入一给定，输出随即确定。"
  },
  {
    "id": "ch4-q2",
    "chapter": 4,
    "topic": "组合逻辑电路",
    "num": 2,
    "kind": "单选题",
    "type": "choice",
    "stem": "101键盘的编码器输出____位二进制代码。",
    "options": [
      {
        "key": "A",
        "text": "2"
      },
      {
        "key": "B",
        "text": "6"
      },
      {
        "key": "C",
        "text": "7"
      },
      {
        "key": "D",
        "text": "8"
      }
    ],
    "answer": "C",
    "explanation": "6位最多编码64种，7位最多128种，才能容纳101键。",
    "wrongExplanation": "找2ⁿ首次不小于对象数的n。"
  },
  {
    "id": "ch4-q3",
    "chapter": 4,
    "topic": "组合逻辑电路",
    "num": 3,
    "kind": "单选题",
    "type": "choice",
    "stem": "若在编码器中有50个编码对象，则要求输出二进制代码位数为____位。",
    "options": [
      {
        "key": "A",
        "text": "5"
      },
      {
        "key": "B",
        "text": "6"
      },
      {
        "key": "C",
        "text": "10"
      },
      {
        "key": "D",
        "text": "50"
      }
    ],
    "answer": "B",
    "explanation": "5位只有32种，6位有64种，足以区分50个对象。",
    "wrongExplanation": "编码对象数不是输出线数。"
  },
  {
    "id": "ch4-q4",
    "chapter": 4,
    "topic": "组合逻辑电路",
    "num": 4,
    "kind": "单选题",
    "type": "choice",
    "stem": "八路数据分配器，其地址输入端有____个。",
    "options": [
      {
        "key": "A",
        "text": "1"
      },
      {
        "key": "B",
        "text": "2"
      },
      {
        "key": "C",
        "text": "3"
      },
      {
        "key": "D",
        "text": "4"
      },
      {
        "key": "E",
        "text": "8"
      }
    ],
    "answer": "C",
    "explanation": "3位地址恰好有8种取值，可选8个出口。",
    "wrongExplanation": "别把8路输出当作8条地址线。"
  },
  {
    "id": "ch4-q5",
    "chapter": 4,
    "topic": "组合逻辑电路",
    "num": 5,
    "kind": "单选题",
    "type": "choice",
    "stem": "四选一数据选择器的数据输出Y与数据输入Xᵢ和地址码Aᵢ之间的逻辑表达式为Y=____。",
    "options": [
      {
        "key": "A",
        "text": "Ā₁Ā₀X₀+Ā₁A₀X₁+A₁Ā₀X₂+A₁A₀X₃"
      },
      {
        "key": "B",
        "text": "Ā₁Ā₀X₀"
      },
      {
        "key": "C",
        "text": "Ā₁A₀X₁"
      },
      {
        "key": "D",
        "text": "A₁A₀X₃"
      }
    ],
    "answer": "A",
    "explanation": "地址的四个最小项分别乘X₀至X₃，再用或门汇总。",
    "wrongExplanation": "每组地址只允许一个数据项通过。"
  },
  {
    "id": "ch4-q6",
    "chapter": 4,
    "topic": "组合逻辑电路",
    "num": 6,
    "kind": "单选题",
    "type": "choice",
    "stem": "用四选一数据选择器实现函数Y=A₁A₀+Ā₁A₀，应使____。",
    "options": [
      {
        "key": "A",
        "text": "D₀=D₂=0，D₁=D₃=1"
      },
      {
        "key": "B",
        "text": "D₀=D₂=1，D₁=D₃=0"
      },
      {
        "key": "C",
        "text": "D₀=D₁=0，D₂=D₃=1"
      },
      {
        "key": "D",
        "text": "D₀=D₁=1，D₂=D₃=0"
      }
    ],
    "answer": "A",
    "explanation": "Y=A₀，地址00与10输出0，01与11输出1。",
    "wrongExplanation": "注意A₀是低位，交替顺序是0、1、0、1。"
  },
  {
    "id": "ch4-q7",
    "chapter": 4,
    "topic": "组合逻辑电路",
    "num": 7,
    "kind": "单选题",
    "type": "choice",
    "stem": "一个8选1数据选择器的数据输入端有____个。",
    "options": [
      {
        "key": "A",
        "text": "1"
      },
      {
        "key": "B",
        "text": "2"
      },
      {
        "key": "C",
        "text": "3"
      },
      {
        "key": "D",
        "text": "4"
      },
      {
        "key": "E",
        "text": "8"
      }
    ],
    "answer": "E",
    "explanation": "“8选1”是8路数据输入选出1路数据。",
    "wrongExplanation": "3条是地址线，不是数据线。"
  },
  {
    "id": "ch4-q8",
    "chapter": 4,
    "topic": "组合逻辑电路",
    "num": 8,
    "kind": "单选题",
    "type": "choice",
    "stem": "一个16选1的数据选择器，其地址输入端（选择控制输入端）有____个。",
    "options": [
      {
        "key": "A",
        "text": "1"
      },
      {
        "key": "B",
        "text": "2"
      },
      {
        "key": "C",
        "text": "4"
      },
      {
        "key": "D",
        "text": "16"
      }
    ],
    "answer": "C",
    "explanation": "16=2⁴，所以用4条选择线。",
    "wrongExplanation": "数据输入有16路，地址线有4条。"
  },
  {
    "id": "ch4-q9",
    "chapter": 4,
    "topic": "组合逻辑电路",
    "num": 9,
    "kind": "单选题",
    "type": "choice",
    "stem": "下列各函数等式中无冒险现象的函数式有____。",
    "options": [
      {
        "key": "A",
        "text": "F=B̄C+AC+A B̄"
      },
      {
        "key": "B",
        "text": "F=A C̄+BC+AB"
      },
      {
        "key": "C",
        "text": "F=A C̄+BC+A B̄+AB"
      },
      {
        "key": "D",
        "text": "F=B̄C+AC+A B̄+BC+A B̄+A C̄"
      },
      {
        "key": "E",
        "text": "F=B̄C+AC+A B̄+AB"
      }
    ],
    "answer": "D",
    "explanation": "判断静态冒险时，检查相邻同值状态是否被共同的项覆盖。",
    "wrongExplanation": "别只比较最终布尔函数是否等价；门延迟与覆盖结构也重要。",
    "caution": "按原文选D。若按题中转录的公式独立判定，需用原始门电路或核对公式横线。"
  },
  {
    "id": "ch4-q10",
    "chapter": 4,
    "topic": "组合逻辑电路",
    "num": 10,
    "kind": "多选题",
    "type": "choice",
    "stem": "用三线-八线译码器74LS138实现原码输出的8路数据分配器，应____。",
    "options": [
      {
        "key": "A",
        "text": "ST_A=1，ST_B̄=D，ST_C̄=0"
      },
      {
        "key": "B",
        "text": "ST_A=1，ST_B̄=D，ST_C̄=D"
      },
      {
        "key": "C",
        "text": "ST_A=1，ST_B̄=0，ST_C̄=D"
      },
      {
        "key": "D",
        "text": "ST_A=D，ST_B̄=0，ST_C̄=0"
      }
    ],
    "multiple": true,
    "answer": "BCD",
    "explanation": "74LS138有一端高有效、两端低有效，未接数据信号的使能端置有效电平。",
    "wrongExplanation": "器件的选中输出是低电平，要分清使能极性与输出极性。",
    "caution": "原文选BCD；A与C在两个低有效使能端上对称，按转录文字无法说明为何只纳入其中一个。"
  },
  {
    "id": "ch4-q11",
    "chapter": 4,
    "topic": "组合逻辑电路",
    "num": 11,
    "kind": "多选题",
    "type": "choice",
    "stem": "以下电路中，加以适当辅助门电路，适于实现单输出组合逻辑电路的有____。",
    "options": [
      {
        "key": "A",
        "text": "二进制译码器"
      },
      {
        "key": "B",
        "text": "数据选择器"
      },
      {
        "key": "C",
        "text": "数值比较器"
      },
      {
        "key": "D",
        "text": "七段显示译码器"
      }
    ],
    "multiple": true,
    "answer": "AB",
    "explanation": "译码器产生最小项，选择器按地址选出预置的函数值。",
    "wrongExplanation": "数值比较器和七段译码器通常实现特定功能，并非通用最小项发生器。"
  },
  {
    "id": "ch4-q12",
    "chapter": 4,
    "topic": "组合逻辑电路",
    "num": 12,
    "kind": "多选题",
    "type": "choice",
    "stem": "用三线-八线译码器74LS138和辅助门电路实现逻辑函数Y=A₂+Ā₂A₁，应____。",
    "options": [
      {
        "key": "A",
        "text": "用与非门，Y=Y₀̄Y₁̄Y₄̄Y₅̄Y₆̄Y₇̄"
      },
      {
        "key": "B",
        "text": "用与门，Y=Y₂̄Y₃̄"
      },
      {
        "key": "C",
        "text": "用或门，Y=Y₂+Y₃"
      },
      {
        "key": "D",
        "text": "用或门，Y=Y₀+Y₁+Y₄+Y₅+Y₆+Y₇"
      }
    ],
    "multiple": true,
    "answer": "AD",
    "explanation": "低有效译码输出先看是否要取反；选中的最小项可经与非汇总。",
    "wrongExplanation": "先列真值表，再把输出为1的行换成最小项。",
    "caution": "按题干Y=A₂+A₁，最小项应是2、3、4、5、6、7；与原答案选项列的编号不一致。"
  },
  {
    "id": "ch4-q13",
    "chapter": 4,
    "topic": "组合逻辑电路",
    "num": 13,
    "kind": "多选题",
    "type": "choice",
    "stem": "函数F=A C̄+AB+B C̄，当变量的取值为____时，将出现冒险现象。",
    "options": [
      {
        "key": "A",
        "text": "B=C=1"
      },
      {
        "key": "B",
        "text": "B=C=0"
      },
      {
        "key": "C",
        "text": "A=1，C=0"
      },
      {
        "key": "D",
        "text": "A=0，B=0"
      }
    ],
    "multiple": true,
    "answer": "AC",
    "explanation": "竞争冒险要看同一变量到输出的多条路径及其延迟。",
    "wrongExplanation": "发现互补变量时，用卡诺图和实际连线检查相邻覆盖。",
    "caution": "原文选AC；转录的式子中各变量只以同一极性出现，标准两级与或结构下不能据此推出所列静态冒险。"
  },
  {
    "id": "ch4-q14",
    "chapter": 4,
    "topic": "组合逻辑电路",
    "num": 14,
    "kind": "多选题",
    "type": "choice",
    "stem": "组合逻辑电路消除竞争冒险的方法有____。",
    "options": [
      {
        "key": "A",
        "text": "修改逻辑设计"
      },
      {
        "key": "B",
        "text": "在输出端接入滤波电容"
      },
      {
        "key": "C",
        "text": "后级加缓冲电路"
      },
      {
        "key": "D",
        "text": "屏蔽输入信号的尖峰干扰"
      }
    ],
    "multiple": true,
    "answer": "ABD",
    "explanation": "逻辑重设计可加入覆盖项；滤波可压掉尖峰；题库也选屏蔽输入干扰。",
    "wrongExplanation": "只加普通缓冲不等于消除错误脉冲。"
  },
  {
    "id": "ch4-q15",
    "chapter": 4,
    "topic": "组合逻辑电路",
    "num": 15,
    "kind": "填空题",
    "type": "fill",
    "stem": "优先编码器74LS148输入为Ī₀～Ī₇，输出为Ȳ₂、Ȳ₁、Ȳ₀。当使能输入S̄=0，Ī₁=Ī₃=Ī₆=0时，输出Ȳ₂Ȳ₁Ȳ₀应为____、____、____。",
    "options": [],
    "answer": "110",
    "blanks": 3,
    "explanation": "找有效输入中编号最大的那一位，再看输出是否低有效。",
    "wrongExplanation": "6的正常二进制为110，低有效端应按位取反。",
    "caution": "原文给110；按题干低有效Ȳ₂Ȳ₁Ȳ₀应为001。"
  },
  {
    "id": "ch4-q16",
    "chapter": 4,
    "topic": "组合逻辑电路",
    "num": 16,
    "kind": "填空题",
    "type": "fill",
    "stem": "半导体数码显示器的内部接法有两种形式：共____接法和共____接法。",
    "options": [],
    "answer": "阳极；阴极",
    "blanks": 2,
    "explanation": "共阳共用正端，共阴共用负端。",
    "wrongExplanation": "“共”指所有段共用的那一端。"
  },
  {
    "id": "ch4-q17",
    "chapter": 4,
    "topic": "组合逻辑电路",
    "num": 17,
    "kind": "填空题",
    "type": "fill",
    "stem": "对于共阳接法的发光二极管数码显示器，应采用____电平驱动的七段显示译码器。",
    "options": [],
    "answer": "低",
    "blanks": 1,
    "explanation": "公共阳极接正端，段的阴极拉低才点亮。",
    "wrongExplanation": "共阴刚好相反，需要高电平点亮。"
  },
  {
    "id": "ch4-q18",
    "chapter": 4,
    "topic": "组合逻辑电路",
    "num": 18,
    "kind": "填空题",
    "type": "fill",
    "stem": "74LS138是3线-8线译码器，译码为输出低电平有效，若输入为A₂A₁A₀=110时，输出Ȳ₇Ȳ₆Ȳ₅Ȳ₄Ȳ₃Ȳ₂Ȳ₁Ȳ₀应为____。",
    "options": [],
    "answer": "11111011",
    "blanks": 1,
    "explanation": "译码地址110对应6号线，低有效表示那一条为0。",
    "wrongExplanation": "按题干顺序先写Ȳ₇，再写到Ȳ₀。",
    "caution": "原文写11111011，这串低电平在Ȳ₂；按题干Ȳ₆应为0，即10111111。"
  },
  {
    "id": "ch4-q19",
    "chapter": 4,
    "topic": "组合逻辑电路",
    "num": 19,
    "kind": "判断题",
    "type": "judge",
    "stem": "优先编码器的编码信号是相互排斥的，不允许多个编码信号同时有效。（ ）",
    "options": [
      {
        "key": "对",
        "text": "对"
      },
      {
        "key": "错",
        "text": "错"
      }
    ],
    "answer": "错",
    "explanation": "优先编码器允许多个请求，按优先级只编码一个。",
    "wrongExplanation": "不要套用普通编码器要求单个有效输入的条件。"
  },
  {
    "id": "ch4-q20",
    "chapter": 4,
    "topic": "组合逻辑电路",
    "num": 20,
    "kind": "判断题",
    "type": "judge",
    "stem": "编码与译码是互逆的过程。（ ）",
    "options": [
      {
        "key": "对",
        "text": "对"
      },
      {
        "key": "错",
        "text": "错"
      }
    ],
    "answer": "对",
    "explanation": "编码把对象转成代码，译码按代码识别对应对象。",
    "wrongExplanation": "这里指对应的编码和译码过程。"
  },
  {
    "id": "ch4-q21",
    "chapter": 4,
    "topic": "组合逻辑电路",
    "num": 21,
    "kind": "判断题",
    "type": "judge",
    "stem": "二进制译码器相当于是一个最小项发生器，便于实现组合逻辑电路。（ ）",
    "options": [
      {
        "key": "对",
        "text": "对"
      },
      {
        "key": "错",
        "text": "错"
      }
    ],
    "answer": "对",
    "explanation": "译码器对每种输入组合激活一路，相当于生成一个最小项。",
    "wrongExplanation": "低有效型号给出的是最小项的反。"
  },
  {
    "id": "ch4-q22",
    "chapter": 4,
    "topic": "组合逻辑电路",
    "num": 22,
    "kind": "判断题",
    "type": "judge",
    "stem": "液晶显示器的优点是功耗极小、工作电压低。（ ）",
    "options": [
      {
        "key": "对",
        "text": "对"
      },
      {
        "key": "错",
        "text": "错"
      }
    ],
    "answer": "对",
    "explanation": "液晶靠电场改变光学状态，因此工作电压低、功耗小。",
    "wrongExplanation": "不要把背光的功耗算作液晶单元本身的功耗。"
  },
  {
    "id": "ch4-q23",
    "chapter": 4,
    "topic": "组合逻辑电路",
    "num": 23,
    "kind": "判断题",
    "type": "judge",
    "stem": "液晶显示器可以在完全黑暗的工作环境中使用。（ ）",
    "options": [
      {
        "key": "对",
        "text": "对"
      },
      {
        "key": "错",
        "text": "错"
      }
    ],
    "answer": "错",
    "explanation": "液晶本身不发光，需环境光或背光才能看到。",
    "wrongExplanation": "带背光的液晶可在暗处使用，题库按器件自身判定。"
  },
  {
    "id": "ch4-q24",
    "chapter": 4,
    "topic": "组合逻辑电路",
    "num": 24,
    "kind": "判断题",
    "type": "judge",
    "stem": "半导体数码显示器的工作电流大，约10mA左右，因此，需要考虑电流驱动能力问题。（ ）",
    "options": [
      {
        "key": "对",
        "text": "对"
      },
      {
        "key": "错",
        "text": "错"
      }
    ],
    "answer": "对",
    "explanation": "LED段需要驱动电流，驱动电路要能提供或吸收相应电流。",
    "wrongExplanation": "别把LED数码管当作几乎只需电压的液晶器件。"
  },
  {
    "id": "ch4-q25",
    "chapter": 4,
    "topic": "组合逻辑电路",
    "num": 25,
    "kind": "判断题",
    "type": "judge",
    "stem": "共阴接法发光二极管数码显示器需选用有效输出为高电平的七段显示译码器来驱动。（ ）",
    "options": [
      {
        "key": "对",
        "text": "对"
      },
      {
        "key": "错",
        "text": "错"
      }
    ],
    "answer": "对",
    "explanation": "共阴接地，段阳极置高才有正向电流。",
    "wrongExplanation": "共阳输出低点亮，共阴输出高点亮。"
  },
  {
    "id": "ch4-q26",
    "chapter": 4,
    "topic": "组合逻辑电路",
    "num": 26,
    "kind": "判断题",
    "type": "judge",
    "stem": "数据选择器和数据分配器的功能正好相反，互为逆过程。（ ）",
    "options": [
      {
        "key": "对",
        "text": "对"
      },
      {
        "key": "错",
        "text": "错"
      }
    ],
    "answer": "对",
    "explanation": "选择器多路进一路出，分配器一路进多路出。",
    "wrongExplanation": "这里是功能方向相反，不保证把并行数据全部无损恢复。"
  },
  {
    "id": "ch4-q27",
    "chapter": 4,
    "topic": "组合逻辑电路",
    "num": 27,
    "kind": "判断题",
    "type": "judge",
    "stem": "用数据选择器可实现时序逻辑电路。（ ）",
    "options": [
      {
        "key": "对",
        "text": "对"
      },
      {
        "key": "错",
        "text": "错"
      }
    ],
    "answer": "错",
    "explanation": "数据选择器本身不保存状态，只按当前地址选择当前数据。",
    "wrongExplanation": "有时序功能还需要触发器等记忆元件。"
  },
  {
    "id": "ch4-q28",
    "chapter": 4,
    "topic": "组合逻辑电路",
    "num": 28,
    "kind": "判断题",
    "type": "judge",
    "stem": "组合逻辑电路中产生竞争冒险的主要原因是输入信号受到尖峰干扰。（ ）",
    "options": [
      {
        "key": "对",
        "text": "对"
      },
      {
        "key": "错",
        "text": "错"
      }
    ],
    "answer": "错",
    "explanation": "同一信号沿不同路径传播，到达时间不一致，才是竞争冒险的典型成因。",
    "wrongExplanation": "尖峰常是竞争冒险的表现，不是这道题问的根因。"
  },
  {
    "id": "ch5-q1",
    "chapter": 5,
    "topic": "触发器",
    "num": 1,
    "kind": "单选题",
    "type": "choice",
    "stem": "N个触发器可以构成能寄存____位二进制数码的寄存器。",
    "options": [
      {
        "key": "A",
        "text": "N-1"
      },
      {
        "key": "B",
        "text": "N"
      },
      {
        "key": "C",
        "text": "N+1"
      },
      {
        "key": "D",
        "text": "2ᴺ"
      }
    ],
    "answer": "B",
    "explanation": "每个触发器保存1位，N个就保存N位。",
    "wrongExplanation": "2ᴺ是组合状态数，不是寄存位数。"
  },
  {
    "id": "ch5-q2",
    "chapter": 5,
    "topic": "触发器",
    "num": 2,
    "kind": "单选题",
    "type": "choice",
    "stem": "一个触发器可记录一位二进制代码，它有____个稳态。",
    "options": [
      {
        "key": "A",
        "text": "0"
      },
      {
        "key": "B",
        "text": "1"
      },
      {
        "key": "C",
        "text": "2"
      },
      {
        "key": "D",
        "text": "3"
      },
      {
        "key": "E",
        "text": "4"
      }
    ],
    "answer": "C",
    "explanation": "双稳态对应可保持的0态和1态。",
    "wrongExplanation": "两个稳态只能存一位，不是两位。"
  },
  {
    "id": "ch5-q3",
    "chapter": 5,
    "topic": "触发器",
    "num": 3,
    "kind": "单选题",
    "type": "choice",
    "stem": "存储8位二进制信息要____个触发器。",
    "options": [
      {
        "key": "A",
        "text": "2"
      },
      {
        "key": "B",
        "text": "3"
      },
      {
        "key": "C",
        "text": "4"
      },
      {
        "key": "D",
        "text": "8"
      }
    ],
    "answer": "D",
    "explanation": "每位至少一个触发器，8位用8个。",
    "wrongExplanation": "3个触发器有8种状态，只能寄存3位。"
  },
  {
    "id": "ch5-q4",
    "chapter": 5,
    "topic": "触发器",
    "num": 4,
    "kind": "单选题",
    "type": "choice",
    "stem": "在下列触发器中，有约束条件的是____。",
    "options": [
      {
        "key": "A",
        "text": "主从JK触发器"
      },
      {
        "key": "B",
        "text": "主从D触发器"
      },
      {
        "key": "C",
        "text": "同步RS触发器"
      },
      {
        "key": "D",
        "text": "边沿D触发器"
      }
    ],
    "answer": "C",
    "explanation": "RS的置位、复位存在禁止组合；JK和D没有这种禁用组合。",
    "wrongExplanation": "看功能类型，而不是只看同步、主从或边沿。"
  },
  {
    "id": "ch5-q5",
    "chapter": 5,
    "topic": "触发器",
    "num": 5,
    "kind": "单选题",
    "type": "choice",
    "stem": "下列触发器中，没有约束条件的是____。",
    "options": [
      {
        "key": "A",
        "text": "基本RS触发器"
      },
      {
        "key": "B",
        "text": "主从RS触发器"
      },
      {
        "key": "C",
        "text": "同步RS触发器"
      },
      {
        "key": "D",
        "text": "主从JK触发器"
      }
    ],
    "answer": "D",
    "explanation": "JK把两个有效输入同时出现定义为翻转。",
    "wrongExplanation": "不要把RS的禁止组合套到JK。"
  },
  {
    "id": "ch5-q7",
    "chapter": 5,
    "topic": "触发器",
    "num": 7,
    "kind": "单选题",
    "type": "choice",
    "stem": "对于JK触发器，若J=K，则可完成触发器的逻辑功能。",
    "options": [
      {
        "key": "A",
        "text": "RS"
      },
      {
        "key": "B",
        "text": "D"
      },
      {
        "key": "C",
        "text": "T"
      },
      {
        "key": "D",
        "text": "T′"
      }
    ],
    "answer": "C",
    "explanation": "J=K=0保持；J=K=1翻转，正是T触发器。",
    "wrongExplanation": "若把J和K都固定为1才是每拍都翻转。"
  },
  {
    "id": "ch5-q8",
    "chapter": 5,
    "topic": "触发器",
    "num": 8,
    "kind": "单选题",
    "type": "choice",
    "stem": "为实现将JK触发器转换为D触发器，应使____。",
    "options": [
      {
        "key": "A",
        "text": "J=D，K=D̄"
      },
      {
        "key": "B",
        "text": "K=D，J=D̄"
      },
      {
        "key": "C",
        "text": "J=K=D"
      },
      {
        "key": "D",
        "text": "J=K=D̄"
      }
    ],
    "answer": "A",
    "explanation": "J=D，K=D̄；D为1时置位，为0时复位。",
    "wrongExplanation": "把J、K反接会得到D̄。"
  },
  {
    "id": "ch5-q9",
    "chapter": 5,
    "topic": "触发器",
    "num": 9,
    "kind": "单选题",
    "type": "choice",
    "stem": "对于D触发器，欲使Qⁿ⁺¹=Qⁿ，应使输入D=____。",
    "options": [
      {
        "key": "A",
        "text": "0"
      },
      {
        "key": "B",
        "text": "1"
      },
      {
        "key": "C",
        "text": "Q"
      },
      {
        "key": "D",
        "text": "Q̄"
      }
    ],
    "answer": "C",
    "explanation": "D触发器下一状态等于D，将现态Q反馈到D即保持。",
    "wrongExplanation": "把Q̄反馈回去得到的是翻转。"
  },
  {
    "id": "ch5-q10",
    "chapter": 5,
    "topic": "触发器",
    "num": 10,
    "kind": "单选题",
    "type": "choice",
    "stem": "欲使D触发器按Qⁿ⁺¹=Q̄ⁿ工作，应使输入D=____。",
    "options": [
      {
        "key": "A",
        "text": "0"
      },
      {
        "key": "B",
        "text": "1"
      },
      {
        "key": "C",
        "text": "Q"
      },
      {
        "key": "D",
        "text": "Q̄"
      }
    ],
    "answer": "D",
    "explanation": "下一状态等于D，要翻转就将Q̄接回D。",
    "wrongExplanation": "Q接回D只会保持。"
  },
  {
    "id": "ch5-q11",
    "chapter": 5,
    "topic": "触发器",
    "num": 11,
    "kind": "单选题",
    "type": "choice",
    "stem": "边沿式D触发器是一种____稳态电路。",
    "options": [
      {
        "key": "A",
        "text": "无"
      },
      {
        "key": "B",
        "text": "单"
      },
      {
        "key": "C",
        "text": "双"
      },
      {
        "key": "D",
        "text": "多"
      }
    ],
    "answer": "C",
    "explanation": "D触发器有两个可稳定保持的状态，边沿只决定何时更新。",
    "wrongExplanation": "“只在边沿动作”不等于只有一个稳态。"
  },
  {
    "id": "ch5-q12",
    "chapter": 5,
    "topic": "触发器",
    "num": 12,
    "kind": "多选题",
    "type": "choice",
    "stem": "描述触发器的逻辑功能的方法有____。",
    "options": [
      {
        "key": "A",
        "text": "状态转换真值表"
      },
      {
        "key": "B",
        "text": "特性方程"
      },
      {
        "key": "C",
        "text": "状态转换图"
      },
      {
        "key": "D",
        "text": "状态转换卡诺图"
      }
    ],
    "multiple": true,
    "answer": "ABCD",
    "explanation": "状态表、特性方程、状态图和状态卡诺图能互相转换。",
    "wrongExplanation": "它们表达的是现态和输入如何决定下一态。"
  },
  {
    "id": "ch5-q13",
    "chapter": 5,
    "topic": "触发器",
    "num": 13,
    "kind": "多选题",
    "type": "choice",
    "stem": "欲使JK触发器按Qⁿ⁺¹=Qⁿ工作，可使JK触发器的输入端____。",
    "options": [
      {
        "key": "A",
        "text": "J=K=0"
      },
      {
        "key": "B",
        "text": "J=Q，K=Q̄"
      },
      {
        "key": "C",
        "text": "J=Q̄，K=Q"
      },
      {
        "key": "D",
        "text": "J=Q，K=0"
      },
      {
        "key": "E",
        "text": "J=0，K=Q̄"
      }
    ],
    "multiple": true,
    "answer": "ABDE",
    "explanation": "分别检查Q=0时J是否为0、Q=1时K是否为0。",
    "wrongExplanation": "保持条件只约束当前状态下会起作用的输入。"
  },
  {
    "id": "ch5-q14",
    "chapter": 5,
    "topic": "触发器",
    "num": 14,
    "kind": "多选题",
    "type": "choice",
    "stem": "欲使JK触发器按Qⁿ⁺¹=Q̄ⁿ工作，可使JK触发器的输入端____。",
    "options": [
      {
        "key": "A",
        "text": "J=K=1"
      },
      {
        "key": "B",
        "text": "J=Q，K=Q̄"
      },
      {
        "key": "C",
        "text": "J=Q̄，K=Q"
      },
      {
        "key": "D",
        "text": "J=Q，K=1"
      },
      {
        "key": "E",
        "text": "J=1，K=Q"
      }
    ],
    "multiple": true,
    "answer": "ABDE",
    "explanation": "翻转要求Q=0时J=1，Q=1时K=1。",
    "wrongExplanation": "用这两行判断含Q的反馈接法。",
    "caution": "按标准JK方程符合的是A、C、E；原文选ABDE。"
  },
  {
    "id": "ch5-q15",
    "chapter": 5,
    "topic": "触发器",
    "num": 15,
    "kind": "多选题",
    "type": "choice",
    "stem": "欲使JK触发器按Qⁿ⁺¹=1工作，可使JK触发器的输入端____。",
    "options": [
      {
        "key": "A",
        "text": "J=K=1"
      },
      {
        "key": "B",
        "text": "J=1，K=0"
      },
      {
        "key": "C",
        "text": "J=K=Q̄"
      },
      {
        "key": "D",
        "text": "J=K=0"
      },
      {
        "key": "E",
        "text": "J=Q̄，K=0"
      }
    ],
    "multiple": true,
    "answer": "ABE",
    "explanation": "置1要求Q=0时J=1，Q=1时K=0。",
    "wrongExplanation": "J=K=1是翻转，不是无条件置1。",
    "caution": "标准JK方程下B、E满足，原文还选A。"
  },
  {
    "id": "ch5-q16",
    "chapter": 5,
    "topic": "触发器",
    "num": 16,
    "kind": "多选题",
    "type": "choice",
    "stem": "对于T触发器，若原态Qⁿ=0，欲使新态Qⁿ⁺¹=1，应使输入T=____。",
    "options": [
      {
        "key": "A",
        "text": "0"
      },
      {
        "key": "B",
        "text": "1"
      },
      {
        "key": "C",
        "text": "Q"
      },
      {
        "key": "D",
        "text": "Q̄"
      }
    ],
    "multiple": true,
    "answer": "BD",
    "explanation": "0变1需要翻转；在Q=0时，1和Q̄都给出T=1。",
    "wrongExplanation": "判断反馈选项前先用题设现态替换Q。"
  },
  {
    "id": "ch5-q17",
    "chapter": 5,
    "topic": "触发器",
    "num": 17,
    "kind": "多选题",
    "type": "choice",
    "stem": "对于T触发器，若原态Qⁿ=1，欲使新态Qⁿ⁺¹=1，应使输入T=____。",
    "options": [
      {
        "key": "A",
        "text": "0"
      },
      {
        "key": "B",
        "text": "1"
      },
      {
        "key": "C",
        "text": "Q"
      },
      {
        "key": "D",
        "text": "Q̄"
      }
    ],
    "multiple": true,
    "answer": "AC",
    "explanation": "1保持1要求T=0；在Q=1时，反相反馈Q̄等于0。",
    "wrongExplanation": "保持看T=0，不是看输出是否为1。",
    "caution": "按转录选项应选A、D；原文选AC。"
  },
  {
    "id": "ch5-q18",
    "chapter": 5,
    "topic": "触发器",
    "num": 18,
    "kind": "填空题",
    "type": "fill",
    "stem": "触发器有____个稳态，存储8位二进制信息要____个触发器。",
    "options": [],
    "answer": "2；8",
    "blanks": 2,
    "explanation": "双稳态记作0与1，8位用8个存储单元。",
    "wrongExplanation": "稳态数和触发器数量分别计算。"
  },
  {
    "id": "ch5-q19",
    "chapter": 5,
    "topic": "触发器",
    "num": 19,
    "kind": "填空题",
    "type": "fill",
    "stem": "一个基本RS触发器在正常工作时，它的约束条件是R̄+S̄=1，则它不允许输入S̄=____且R̄=____的信号。",
    "options": [],
    "answer": "1；1",
    "blanks": 2,
    "explanation": "低有效RS的两个有效输入不能同时拉低。",
    "wrongExplanation": "上横线表示低有效，不要按高有效记。",
    "caution": "依照题干R̄+S̄=1，禁止组合是0、0；原文给1、1。"
  },
  {
    "id": "ch5-q20",
    "chapter": 5,
    "topic": "触发器",
    "num": 20,
    "kind": "填空题",
    "type": "fill",
    "stem": "触发器有两个互补的输出端Q、Q̄，定义触发器的1状态为____，0状态为____，可见触发器的状态指的是____端的状态。",
    "options": [],
    "answer": "Q=1、Q̄=0；Q=0、Q̄=1；Q",
    "blanks": 3,
    "explanation": "触发器状态读Q，Q̄给出互补电平。",
    "wrongExplanation": "不要把互补输出当成两位独立的信息。"
  },
  {
    "id": "ch5-q21",
    "chapter": 5,
    "topic": "触发器",
    "num": 21,
    "kind": "填空题",
    "type": "fill",
    "stem": "一个基本RS触发器在正常工作时，不允许输入R=S=1的信号，因此它的约束条件是____。",
    "options": [],
    "answer": "RS=0（或R+S=1）",
    "blanks": 1,
    "explanation": "RS=0表示R与S的乘积为0，因此不能同时为1。",
    "wrongExplanation": "R+S=1不是等价限制，它还会排除允许的00保持。"
  },
  {
    "id": "ch5-q22",
    "chapter": 5,
    "topic": "触发器",
    "num": 22,
    "kind": "填空题",
    "type": "fill",
    "stem": "在一个CP脉冲作用下，引起触发器两次或多次翻转的现象称为触发器的____，触发方式为____式或____式的触发器不会出现这种现象。",
    "options": [],
    "answer": "空翻；同步；边沿（或主从）",
    "blanks": 3,
    "explanation": "一个有效脉冲里反复翻转叫空翻；边沿或主从结构可限制同拍反复翻转。",
    "wrongExplanation": "要区分电平敏感的同步结构与边沿触发。",
    "caution": "原文列出“同步；边沿（或主从）”，但本章第27题也指出同步触发器可有空翻。"
  },
  {
    "id": "ch5-q23",
    "chapter": 5,
    "topic": "触发器",
    "num": 23,
    "kind": "填空题",
    "type": "fill",
    "stem": "置位信号用来将触发器置位成____，复位信号将触发器复位成____。",
    "options": [],
    "answer": "1；0",
    "blanks": 2,
    "explanation": "置位是写1，复位是清0。",
    "wrongExplanation": "置位和复位名称看写入的Q，不看信号有效电平。"
  },
  {
    "id": "ch5-q24",
    "chapter": 5,
    "topic": "触发器",
    "num": 24,
    "kind": "填空题",
    "type": "fill",
    "stem": "对于JK触发器，若J=K，则可完成____触发器的逻辑功能；若J=K̄，则可完成____触发器的逻辑功能。",
    "options": [],
    "answer": "T；D",
    "blanks": 2,
    "explanation": "J=K时由共同输入决定保持或翻转；J与K互补时决定置1或置0。",
    "wrongExplanation": "相同做T，互补做D。"
  },
  {
    "id": "ch5-q25",
    "chapter": 5,
    "topic": "触发器",
    "num": 25,
    "kind": "判断题",
    "type": "judge",
    "stem": "D触发器的特性方程为Qⁿ⁺¹=D，与Qⁿ无关，所以它没有记忆功能。（ ）",
    "options": [
      {
        "key": "对",
        "text": "对"
      },
      {
        "key": "错",
        "text": "错"
      }
    ],
    "answer": "错",
    "explanation": "D只决定采样时刻的下一态，触发后Q能保持这个值。",
    "wrongExplanation": "区分状态方程和输入在两次触发之间的变化。"
  },
  {
    "id": "ch5-q26",
    "chapter": 5,
    "topic": "触发器",
    "num": 26,
    "kind": "判断题",
    "type": "judge",
    "stem": "RS触发器的约束条件RS=0表示不允许出现R=S=1的输入。（ ）",
    "options": [
      {
        "key": "对",
        "text": "对"
      },
      {
        "key": "错",
        "text": "错"
      }
    ],
    "answer": "对",
    "explanation": "乘积为0只排除11。",
    "wrongExplanation": "00仍允许且表示保持。"
  },
  {
    "id": "ch5-q27",
    "chapter": 5,
    "topic": "触发器",
    "num": 27,
    "kind": "判断题",
    "type": "judge",
    "stem": "同步触发器存在空翻现象，而边沿触发器和主从触发器克服了空翻。（ ）",
    "options": [
      {
        "key": "对",
        "text": "对"
      },
      {
        "key": "错",
        "text": "错"
      }
    ],
    "answer": "对",
    "explanation": "电平敏感结构在有效期间可能重复翻转，边沿和主从结构能抑制空翻。",
    "wrongExplanation": "别把“都用时钟”当成更新时机一样。"
  },
  {
    "id": "ch5-q28",
    "chapter": 5,
    "topic": "触发器",
    "num": 28,
    "kind": "判断题",
    "type": "judge",
    "stem": "主从JK触发器、边沿JK触发器和同步JK触发器的逻辑功能完全相同。（ ）",
    "options": [
      {
        "key": "对",
        "text": "对"
      },
      {
        "key": "错",
        "text": "错"
      }
    ],
    "answer": "对",
    "explanation": "三种JK的状态转换规则一致，触发时序不同。",
    "wrongExplanation": "题目只问逻辑功能，不问响应时刻。"
  },
  {
    "id": "ch5-q29",
    "chapter": 5,
    "topic": "触发器",
    "num": 29,
    "kind": "判断题",
    "type": "judge",
    "stem": "若要实现一个可暂停的一位二进制计数器，控制信号A=0计数，A=1保持，可选用T触发器，且令T=A。（ ）",
    "options": [
      {
        "key": "对",
        "text": "对"
      },
      {
        "key": "错",
        "text": "错"
      }
    ],
    "answer": "错",
    "explanation": "A=0时要翻转，因此T须为1，即T=Ā。",
    "wrongExplanation": "T=0保持，不能把暂停控制直接接成T=A。"
  },
  {
    "id": "ch5-q30",
    "chapter": 5,
    "topic": "触发器",
    "num": 30,
    "kind": "判断题",
    "type": "judge",
    "stem": "由两个TTL或非门构成的基本RS触发器，当R=S=0时，触发器的状态为不定。（ ）",
    "options": [
      {
        "key": "对",
        "text": "对"
      },
      {
        "key": "错",
        "text": "错"
      }
    ],
    "answer": "错",
    "explanation": "NOR型RS使用高有效输入，R=S=0时保持。",
    "wrongExplanation": "NOR型的禁止组合是11；别与NAND型混淆。"
  },
  {
    "id": "ch5-q31",
    "chapter": 5,
    "topic": "触发器",
    "num": 31,
    "kind": "判断题",
    "type": "judge",
    "stem": "对边沿JK触发器，在CP为高电平期间，当J=K=1时，状态会翻转一次。（ ）",
    "options": [
      {
        "key": "对",
        "text": "对"
      },
      {
        "key": "错",
        "text": "错"
      }
    ],
    "answer": "错",
    "explanation": "边沿JK只在有效边沿采样，而非整个高电平期间。",
    "wrongExplanation": "J=K=1在有效边沿到来时才翻转。"
  },
  {
    "id": "ch6-q1",
    "chapter": 6,
    "topic": "时序逻辑电路",
    "num": 1,
    "kind": "单选题",
    "type": "choice",
    "stem": "同步计数器和异步计数器比较，同步计数器的显著优点是____。",
    "options": [
      {
        "key": "A",
        "text": "工作速度高"
      },
      {
        "key": "B",
        "text": "触发器利用率高"
      },
      {
        "key": "C",
        "text": "电路简单"
      },
      {
        "key": "D",
        "text": "不受时钟CP控制"
      }
    ],
    "answer": "A",
    "explanation": "同步计数器各位一起由统一时钟触发，避免逐级等待。",
    "wrongExplanation": "同步结构通常并非更简单，但速度更高。"
  },
  {
    "id": "ch6-q2",
    "chapter": 6,
    "topic": "时序逻辑电路",
    "num": 2,
    "kind": "单选题",
    "type": "choice",
    "stem": "把一个五进制计数器与一个四进制计数器串联可得到____进制计数器。",
    "options": [
      {
        "key": "A",
        "text": "4"
      },
      {
        "key": "B",
        "text": "5"
      },
      {
        "key": "C",
        "text": "9"
      },
      {
        "key": "D",
        "text": "20"
      }
    ],
    "answer": "D",
    "explanation": "级联正确时总模数相乘，5×4=20。",
    "wrongExplanation": "串接计数器不把两个模数相加。"
  },
  {
    "id": "ch6-q3",
    "chapter": 6,
    "topic": "时序逻辑电路",
    "num": 3,
    "kind": "单选题",
    "type": "choice",
    "stem": "下列逻辑电路中为时序逻辑电路的是____。",
    "options": [
      {
        "key": "A",
        "text": "变量译码器"
      },
      {
        "key": "B",
        "text": "加法器"
      },
      {
        "key": "C",
        "text": "数码寄存器"
      },
      {
        "key": "D",
        "text": "数据选择器"
      }
    ],
    "answer": "C",
    "explanation": "数码寄存器要保留先前存入的数据，因此是时序电路。",
    "wrongExplanation": "译码、加法和数据选择本身没有存储。"
  },
  {
    "id": "ch6-q4",
    "chapter": 6,
    "topic": "时序逻辑电路",
    "num": 4,
    "kind": "单选题",
    "type": "choice",
    "stem": "N个触发器可以构成最大计数长度（进制数）为____的计数器。",
    "options": [
      {
        "key": "A",
        "text": "N"
      },
      {
        "key": "B",
        "text": "2N"
      },
      {
        "key": "C",
        "text": "N²"
      },
      {
        "key": "D",
        "text": "2ᴺ"
      }
    ],
    "answer": "D",
    "explanation": "N位共有2ᴺ个状态，可构成最大模2ᴺ的计数器。",
    "wrongExplanation": "N是位数，不是最大模。"
  },
  {
    "id": "ch6-q5",
    "chapter": 6,
    "topic": "时序逻辑电路",
    "num": 5,
    "kind": "单选题",
    "type": "choice",
    "stem": "N个触发器可以构成能寄存____位二进制数码的寄存器。",
    "options": [
      {
        "key": "A",
        "text": "N-1"
      },
      {
        "key": "B",
        "text": "N"
      },
      {
        "key": "C",
        "text": "N+1"
      },
      {
        "key": "D",
        "text": "2N"
      }
    ],
    "answer": "B",
    "explanation": "每个触发器寄存一位，N个共N位。",
    "wrongExplanation": "能表示2ᴺ种状态，但不是能存2ᴺ位。"
  },
  {
    "id": "ch6-q6",
    "chapter": 6,
    "topic": "时序逻辑电路",
    "num": 6,
    "kind": "单选题",
    "type": "choice",
    "stem": "五个D触发器构成环形计数器，其计数长度为____。",
    "options": [
      {
        "key": "A",
        "text": "5"
      },
      {
        "key": "B",
        "text": "10"
      },
      {
        "key": "C",
        "text": "25"
      },
      {
        "key": "D",
        "text": "32"
      }
    ],
    "answer": "A",
    "explanation": "单独的1在五级环中移动一圈回到原位，共5个状态。",
    "wrongExplanation": "普通环形是N态，扭环形常见2N态。"
  },
  {
    "id": "ch6-q7",
    "chapter": 6,
    "topic": "时序逻辑电路",
    "num": 7,
    "kind": "单选题",
    "type": "choice",
    "stem": "同步时序电路和异步时序电路比较，其差异在于后者____。",
    "options": [
      {
        "key": "A",
        "text": "没有触发器"
      },
      {
        "key": "B",
        "text": "没有统一的时钟脉冲控制"
      },
      {
        "key": "C",
        "text": "没有稳定状态"
      },
      {
        "key": "D",
        "text": "输出只与内部状态有关"
      }
    ],
    "answer": "B",
    "explanation": "异步的要点是各级不共享统一时钟。",
    "wrongExplanation": "不意味着不包含触发器或没有时钟信号。"
  },
  {
    "id": "ch6-q8",
    "chapter": 6,
    "topic": "时序逻辑电路",
    "num": 8,
    "kind": "单选题",
    "type": "choice",
    "stem": "一位8421BCD码计数器至少需要____个触发器。",
    "options": [
      {
        "key": "A",
        "text": "3"
      },
      {
        "key": "B",
        "text": "4"
      },
      {
        "key": "C",
        "text": "5"
      },
      {
        "key": "D",
        "text": "10"
      }
    ],
    "answer": "B",
    "explanation": "十进制一位有10种状态；2³=8不足，2⁴=16够用。",
    "wrongExplanation": "“一位BCD”是一个十进制数字，对应4个二进制位。"
  },
  {
    "id": "ch6-q9",
    "chapter": 6,
    "topic": "时序逻辑电路",
    "num": 9,
    "kind": "单选题",
    "type": "choice",
    "stem": "欲设计0,1,2,3,4,5,6,7这几个数的计数器，如果设计合理，采用同步二进制计数器，最少应使用____级触发器。",
    "options": [
      {
        "key": "A",
        "text": "2"
      },
      {
        "key": "B",
        "text": "3"
      },
      {
        "key": "C",
        "text": "4"
      },
      {
        "key": "D",
        "text": "8"
      }
    ],
    "answer": "B",
    "explanation": "从0到7共8态，正好用3位表示。",
    "wrongExplanation": "算状态数时别漏掉0。"
  },
  {
    "id": "ch6-q10",
    "chapter": 6,
    "topic": "时序逻辑电路",
    "num": 10,
    "kind": "单选题",
    "type": "choice",
    "stem": "8位移位寄存器，串行输入时经____个脉冲后，8位数码全部移入寄存器中。",
    "options": [
      {
        "key": "A",
        "text": "1"
      },
      {
        "key": "B",
        "text": "2"
      },
      {
        "key": "C",
        "text": "4"
      },
      {
        "key": "D",
        "text": "8"
      }
    ],
    "answer": "D",
    "explanation": "串行每拍移入一位；8位需要8拍。",
    "wrongExplanation": "并行装入才可能一拍完成。"
  },
  {
    "id": "ch6-q11",
    "chapter": 6,
    "topic": "时序逻辑电路",
    "num": 11,
    "kind": "单选题",
    "type": "choice",
    "stem": "用二进制异步计数器从0做加法，计到十进制数178，则最少需要____个触发器。",
    "options": [
      {
        "key": "A",
        "text": "2"
      },
      {
        "key": "B",
        "text": "6"
      },
      {
        "key": "C",
        "text": "7"
      },
      {
        "key": "D",
        "text": "8"
      },
      {
        "key": "E",
        "text": "10"
      }
    ],
    "answer": "D",
    "explanation": "计到178需要覆盖0至178；7位最多到127，8位够用。",
    "wrongExplanation": "比的是最大可表示数或状态数，不是十进制位数。"
  },
  {
    "id": "ch6-q12",
    "chapter": 6,
    "topic": "时序逻辑电路",
    "num": 12,
    "kind": "单选题",
    "type": "choice",
    "stem": "某电视机水平-垂直扫描发生器需要一个分频器将31500Hz的脉冲转换为60Hz的脉冲，欲构成此分频器至少需要____个触发器。",
    "options": [
      {
        "key": "A",
        "text": "10"
      },
      {
        "key": "B",
        "text": "60"
      },
      {
        "key": "C",
        "text": "525"
      },
      {
        "key": "D",
        "text": "31500"
      }
    ],
    "answer": "A",
    "explanation": "分频比为31500÷60=525，2⁹=512不足，2¹⁰=1024足够。",
    "wrongExplanation": "525是分频模数，不是触发器数量。"
  },
  {
    "id": "ch6-q13",
    "chapter": 6,
    "topic": "时序逻辑电路",
    "num": 13,
    "kind": "单选题",
    "type": "choice",
    "stem": "某移位寄存器的时钟脉冲频率为100kHz，欲将存放在该寄存器中的数左移8位，完成该操作需要____时间。",
    "options": [
      {
        "key": "A",
        "text": "10μs"
      },
      {
        "key": "B",
        "text": "80μs"
      },
      {
        "key": "C",
        "text": "100μs"
      },
      {
        "key": "D",
        "text": "800ms"
      }
    ],
    "answer": "B",
    "explanation": "100kHz每拍10μs，移动8位要8拍，合计80μs。",
    "wrongExplanation": "先用频率倒数求周期，再乘移动位数。"
  },
  {
    "id": "ch6-q14",
    "chapter": 6,
    "topic": "时序逻辑电路",
    "num": 14,
    "kind": "单选题",
    "type": "choice",
    "stem": "若要产生10个顺序脉冲，若用四位双向移位寄存器CT74LS194来实现，需要____片。",
    "options": [
      {
        "key": "A",
        "text": "3"
      },
      {
        "key": "B",
        "text": "4"
      },
      {
        "key": "C",
        "text": "5"
      },
      {
        "key": "D",
        "text": "10"
      }
    ],
    "answer": "B",
    "explanation": "LS194每片有4位；按题库原文作答选B。",
    "wrongExplanation": "实际需要几片取决于发生器结构，不能省略电路条件。",
    "caution": "若只按10个移位位置每片4位估算，最少为3片；原文给B（4片）。"
  },
  {
    "id": "ch6-q15",
    "chapter": 6,
    "topic": "时序逻辑电路",
    "num": 15,
    "kind": "单选题",
    "type": "choice",
    "stem": "若要设计一个脉冲序列为1101001110的序列脉冲发生器，应选用____个触发器。",
    "options": [
      {
        "key": "A",
        "text": "2"
      },
      {
        "key": "B",
        "text": "3"
      },
      {
        "key": "C",
        "text": "4"
      },
      {
        "key": "D",
        "text": "10"
      }
    ],
    "answer": "C",
    "explanation": "按10个序列位置编码，至少4位才有足够状态。",
    "wrongExplanation": "记住2³=8不足，2⁴=16足够；输出可以用组合逻辑译出。"
  },
  {
    "id": "ch6-q16",
    "chapter": 6,
    "topic": "时序逻辑电路",
    "num": 16,
    "kind": "多选题",
    "type": "choice",
    "stem": "若用JK触发器来实现特性方程为Qⁿ⁺¹=ĀQⁿ+AB，则JK端的方程为____。",
    "options": [
      {
        "key": "A",
        "text": "J=AB，K=Ā+B̄"
      },
      {
        "key": "B",
        "text": "J=AB，K=A B̄"
      },
      {
        "key": "C",
        "text": "J=Ā+B̄，K=AB"
      },
      {
        "key": "D",
        "text": "J=A B̄，K=AB"
      }
    ],
    "multiple": true,
    "answer": "AB",
    "explanation": "把Q=0时的次态写给J，把Q=1时的次态取反写给K。",
    "wrongExplanation": "JK激励可用无关项简化，关键是两种现态都满足。",
    "caution": "按标准JK特性方程，B满足；A在A=B=0且Q=1时不满足，但原文选AB。"
  },
  {
    "id": "ch6-q17",
    "chapter": 6,
    "topic": "时序逻辑电路",
    "num": 17,
    "kind": "填空题",
    "type": "fill",
    "stem": "寄存器按照功能不同可分为两类：____寄存器和____寄存器。",
    "options": [],
    "answer": "数码；移位",
    "blanks": 2,
    "explanation": "一类负责保存数码，另一类还能按时钟把各位移位。",
    "wrongExplanation": "移位寄存器也能存数据，这里按用途分类。"
  },
  {
    "id": "ch6-q18",
    "chapter": 6,
    "topic": "时序逻辑电路",
    "num": 18,
    "kind": "填空题",
    "type": "fill",
    "stem": "数字电路按照是否有记忆功能通常可分为两类：____、____。",
    "options": [],
    "answer": "组合逻辑电路；时序逻辑电路",
    "blanks": 2,
    "explanation": "不记历史是组合，依赖所存状态是时序。",
    "wrongExplanation": "不要用门电路是否复杂来区分。"
  },
  {
    "id": "ch6-q19",
    "chapter": 6,
    "topic": "时序逻辑电路",
    "num": 19,
    "kind": "填空题",
    "type": "fill",
    "stem": "由四位移位寄存器构成的顺序脉冲发生器可产生____个顺序脉冲。",
    "options": [],
    "answer": "4",
    "blanks": 1,
    "explanation": "单个有效位走过4级，依次得到4个顺序脉冲。",
    "wrongExplanation": "普通环形结构计时位置数是级数，不是2ᴺ。"
  },
  {
    "id": "ch6-q20",
    "chapter": 6,
    "topic": "时序逻辑电路",
    "num": 20,
    "kind": "填空题",
    "type": "fill",
    "stem": "时序逻辑电路按照其触发器是否有统一的时钟控制分为____时序电路和____时序电路。",
    "options": [],
    "answer": "同步；异步",
    "blanks": 2,
    "explanation": "是否由统一时钟控制，是同步与异步的分类依据。",
    "wrongExplanation": "同步不等于所有触发器的输入相同。"
  },
  {
    "id": "ch6-q21",
    "chapter": 6,
    "topic": "时序逻辑电路",
    "num": 21,
    "kind": "填空题",
    "type": "fill",
    "stem": "构造一个十进制的加法计数器，需要多少____个触发器。",
    "options": [],
    "answer": "4",
    "blanks": 1,
    "explanation": "十进制计数器需要10个状态，4个触发器有16个可用编码。",
    "wrongExplanation": "3个仅能表示8个状态。"
  },
  {
    "id": "ch6-q22",
    "chapter": 6,
    "topic": "时序逻辑电路",
    "num": 22,
    "kind": "判断题",
    "type": "judge",
    "stem": "同步时序电路由组合电路和存储器两部分组成。（ ）",
    "options": [
      {
        "key": "对",
        "text": "对"
      },
      {
        "key": "错",
        "text": "错"
      }
    ],
    "answer": "对",
    "explanation": "组合部分算下一态，存储部分在时钟控制下保存状态。",
    "wrongExplanation": "只有反馈连线没有存储状态，不足以概括同步时序电路。"
  },
  {
    "id": "ch6-q23",
    "chapter": 6,
    "topic": "时序逻辑电路",
    "num": 23,
    "kind": "判断题",
    "type": "judge",
    "stem": "组合电路不含有记忆功能的器件。（ ）",
    "options": [
      {
        "key": "对",
        "text": "对"
      },
      {
        "key": "错",
        "text": "错"
      }
    ],
    "answer": "对",
    "explanation": "组合输出由当前输入决定，不依赖已存状态。",
    "wrongExplanation": "暂态传播延迟不是记忆功能。"
  },
  {
    "id": "ch6-q24",
    "chapter": 6,
    "topic": "时序逻辑电路",
    "num": 24,
    "kind": "判断题",
    "type": "judge",
    "stem": "时序电路不含有记忆功能的器件。（ ）",
    "options": [
      {
        "key": "对",
        "text": "对"
      },
      {
        "key": "错",
        "text": "错"
      }
    ],
    "answer": "错",
    "explanation": "时序电路必须保存现态，触发器是常见存储元件。",
    "wrongExplanation": "是否有状态依赖才是区分关键。"
  },
  {
    "id": "ch6-q25",
    "chapter": 6,
    "topic": "时序逻辑电路",
    "num": 25,
    "kind": "判断题",
    "type": "judge",
    "stem": "同步时序电路具有统一的时钟CP控制。（ ）",
    "options": [
      {
        "key": "对",
        "text": "对"
      },
      {
        "key": "错",
        "text": "错"
      }
    ],
    "answer": "对",
    "explanation": "同步时序电路的各存储单元共用时钟基准。",
    "wrongExplanation": "统一时钟不代表所有输出同时翻转。"
  },
  {
    "id": "ch6-q26",
    "chapter": 6,
    "topic": "时序逻辑电路",
    "num": 26,
    "kind": "判断题",
    "type": "judge",
    "stem": "异步时序电路的各级触发器类型不同。（ ）",
    "options": [
      {
        "key": "对",
        "text": "对"
      },
      {
        "key": "错",
        "text": "错"
      }
    ],
    "answer": "错",
    "explanation": "异步是时钟控制方式，不是触发器型号不同。",
    "wrongExplanation": "同型号触发器同样能构成异步计数器。"
  },
  {
    "id": "ch6-q27",
    "chapter": 6,
    "topic": "时序逻辑电路",
    "num": 27,
    "kind": "判断题",
    "type": "judge",
    "stem": "环形计数器在每个时钟脉冲CP作用时，仅有一位触发器发生状态更新。（ ）",
    "options": [
      {
        "key": "对",
        "text": "对"
      },
      {
        "key": "错",
        "text": "错"
      }
    ],
    "answer": "错",
    "explanation": "一个有效位移一格时，旧位置1变0，新位置0变1。",
    "wrongExplanation": "“只有一个1”不等于“只有一位改变”。"
  },
  {
    "id": "ch6-q28",
    "chapter": 6,
    "topic": "时序逻辑电路",
    "num": 28,
    "kind": "判断题",
    "type": "judge",
    "stem": "环形计数器如果不作自启动修改，则总有孤立状态存在。（ ）",
    "options": [
      {
        "key": "对",
        "text": "对"
      },
      {
        "key": "错",
        "text": "错"
      }
    ],
    "answer": "对",
    "explanation": "普通未修正的环形计数器会卡在全0等非工作状态。",
    "wrongExplanation": "没有自启动逻辑时，通常要预置正确状态。"
  },
  {
    "id": "ch6-q29",
    "chapter": 6,
    "topic": "时序逻辑电路",
    "num": 29,
    "kind": "判断题",
    "type": "judge",
    "stem": "计数器的模是指构成计数器的触发器的个数。（ ）",
    "options": [
      {
        "key": "对",
        "text": "对"
      },
      {
        "key": "错",
        "text": "错"
      }
    ],
    "answer": "错",
    "explanation": "模数是完整计数循环中的状态数。",
    "wrongExplanation": "N个触发器不必构成模N。"
  },
  {
    "id": "ch6-q30",
    "chapter": 6,
    "topic": "时序逻辑电路",
    "num": 30,
    "kind": "判断题",
    "type": "judge",
    "stem": "计数器的模是指对输入的计数脉冲的个数。（ ）",
    "options": [
      {
        "key": "对",
        "text": "对"
      },
      {
        "key": "错",
        "text": "错"
      }
    ],
    "answer": "错",
    "explanation": "模数是每轮计数所含状态数，而非已经输入多少个脉冲。",
    "wrongExplanation": "进入下一轮后，累计脉冲数可以远大于模数。"
  },
  {
    "id": "ch6-q31",
    "chapter": 6,
    "topic": "时序逻辑电路",
    "num": 31,
    "kind": "判断题",
    "type": "judge",
    "stem": "D触发器的特征方程Qⁿ⁺¹=D，而与Qⁿ无关，所以D触发器不是时序电路。（ ）",
    "options": [
      {
        "key": "对",
        "text": "对"
      },
      {
        "key": "错",
        "text": "错"
      }
    ],
    "answer": "错",
    "explanation": "D决定下次采样的Q，但当前Q由上次采样保留。",
    "wrongExplanation": "特性方程没写Qⁿ，也不代表没有记忆。"
  },
  {
    "id": "ch6-q32",
    "chapter": 6,
    "topic": "时序逻辑电路",
    "num": 32,
    "kind": "判断题",
    "type": "judge",
    "stem": "在同步时序电路的设计中，若最简状态表中的状态数为2ᴺ，而又是用N级触发器来实现其电路，则不需检查电路的自启动性。（ ）",
    "options": [
      {
        "key": "对",
        "text": "对"
      },
      {
        "key": "错",
        "text": "错"
      }
    ],
    "answer": "对",
    "explanation": "N位共有2ᴺ个编码；若全被有效状态用完，就没有剩余的孤立编码。",
    "wrongExplanation": "只有有效状态少于编码数时才要额外检查无效态去向。"
  },
  {
    "id": "ch6-q33",
    "chapter": 6,
    "topic": "时序逻辑电路",
    "num": 33,
    "kind": "判断题",
    "type": "judge",
    "stem": "把一个5进制计数器与一个10进制计数器串联可得到15进制计数器。（ ）",
    "options": [
      {
        "key": "对",
        "text": "对"
      },
      {
        "key": "错",
        "text": "错"
      }
    ],
    "answer": "错",
    "explanation": "5进制与10进制级联，正确连接时总模数为50。",
    "wrongExplanation": "级联模数相乘，不相加。"
  },
  {
    "id": "ch6-q34",
    "chapter": 6,
    "topic": "时序逻辑电路",
    "num": 34,
    "kind": "判断题",
    "type": "judge",
    "stem": "同步二进制计数器的电路比异步二进制计数器复杂，所以实际应用中较少使用同步二进制计数器。（ ）",
    "options": [
      {
        "key": "对",
        "text": "对"
      },
      {
        "key": "错",
        "text": "错"
      }
    ],
    "answer": "错",
    "explanation": "同步电路可能多用门，却常因速度更高而使用。",
    "wrongExplanation": "不能从结构复杂推出应用少。"
  },
  {
    "id": "ch6-q35",
    "chapter": 6,
    "topic": "时序逻辑电路",
    "num": 35,
    "kind": "判断题",
    "type": "judge",
    "stem": "利用反馈归零法获得N进制计数器时，若为异步置零方式，则状态S_N只是短暂的过渡状态，不能稳定而是立刻变为0状态。（ ）",
    "options": [
      {
        "key": "对",
        "text": "对"
      },
      {
        "key": "错",
        "text": "错"
      }
    ],
    "answer": "对",
    "explanation": "达到S_N立刻触发异步清零，无须等下一拍。",
    "wrongExplanation": "同步清零则要等有效时钟边沿。"
  },
  {
    "id": "ch7-q1",
    "chapter": 7,
    "topic": "脉冲电路与555定时器",
    "num": 1,
    "kind": "单选题",
    "type": "choice",
    "stem": "多谐振荡器可产生____。",
    "options": [
      {
        "key": "A",
        "text": "正弦波"
      },
      {
        "key": "B",
        "text": "矩形脉冲"
      },
      {
        "key": "C",
        "text": "三角波"
      },
      {
        "key": "D",
        "text": "锯齿波"
      }
    ],
    "answer": "B",
    "explanation": "多谐振荡器持续在两个暂稳状态间切换，输出矩形脉冲。",
    "wrongExplanation": "不需要每次用外来触发脉冲启动。"
  },
  {
    "id": "ch7-q2",
    "chapter": 7,
    "topic": "脉冲电路与555定时器",
    "num": 2,
    "kind": "单选题",
    "type": "choice",
    "stem": "石英晶体多谐振荡器的突出优点是____。",
    "options": [
      {
        "key": "A",
        "text": "速度高"
      },
      {
        "key": "B",
        "text": "电路简单"
      },
      {
        "key": "C",
        "text": "振荡频率稳定"
      },
      {
        "key": "D",
        "text": "输出波形边沿陡峭"
      }
    ],
    "answer": "C",
    "explanation": "晶体谐振的频率较稳定。",
    "wrongExplanation": "突出优势是频率稳定，不是输出边沿形状。"
  },
  {
    "id": "ch7-q3",
    "chapter": 7,
    "topic": "脉冲电路与555定时器",
    "num": 3,
    "kind": "单选题",
    "type": "choice",
    "stem": "TTL单定时器型号的最后几位数字为____。",
    "options": [
      {
        "key": "A",
        "text": "555"
      },
      {
        "key": "B",
        "text": "556"
      },
      {
        "key": "C",
        "text": "7555"
      },
      {
        "key": "D",
        "text": "7556"
      }
    ],
    "answer": "C",
    "explanation": "把双极型555与CMOS 7555、单定时器与双定时器556分开记。",
    "wrongExplanation": "本题按给定原答案判分，概念上应避免背反。",
    "caution": "原文选C（7555），但本章第8题写明555为TTL口径、7555为CMOS；按该口径应选A。"
  },
  {
    "id": "ch7-q4",
    "chapter": 7,
    "topic": "脉冲电路与555定时器",
    "num": 4,
    "kind": "单选题",
    "type": "choice",
    "stem": "用555定时器组成施密特触发器，当输入控制端CO外接10V电压时，回差电压为____。",
    "options": [
      {
        "key": "A",
        "text": "3.33V"
      },
      {
        "key": "B",
        "text": "5V"
      },
      {
        "key": "C",
        "text": "6.66V"
      },
      {
        "key": "D",
        "text": "10V"
      }
    ],
    "answer": "B",
    "explanation": "控制端设10V时，上阈值为10V，下阈值为其一半5V。",
    "wrongExplanation": "回差是上、下阈值相减，不是上阈值本身。"
  },
  {
    "id": "ch7-q5",
    "chapter": 7,
    "topic": "脉冲电路与555定时器",
    "num": 5,
    "kind": "单选题",
    "type": "choice",
    "stem": "以下各电路中，____可以产生脉冲定时。",
    "options": [
      {
        "key": "A",
        "text": "多谐振荡器"
      },
      {
        "key": "B",
        "text": "单稳态触发器"
      },
      {
        "key": "C",
        "text": "施密特触发器"
      },
      {
        "key": "D",
        "text": "石英晶体多谐振荡器"
      }
    ],
    "answer": "B",
    "explanation": "单稳态收到触发后输出持续一定时间的脉冲，可用于定时。",
    "wrongExplanation": "多谐振荡器重在连续振荡，施密特触发器重在阈值转换。"
  },
  {
    "id": "ch7-q6",
    "chapter": 7,
    "topic": "脉冲电路与555定时器",
    "num": 6,
    "kind": "多选题",
    "type": "choice",
    "stem": "脉冲整形电路有____。",
    "options": [
      {
        "key": "A",
        "text": "多谐振荡器"
      },
      {
        "key": "B",
        "text": "单稳态触发器"
      },
      {
        "key": "C",
        "text": "施密特触发器"
      },
      {
        "key": "D",
        "text": "555定时器"
      }
    ],
    "multiple": true,
    "answer": "BC",
    "explanation": "单稳态可统一脉宽，施密特可把缓慢或有噪声的边沿整形。",
    "wrongExplanation": "555是器件，须看接成哪种具体电路。"
  },
  {
    "id": "ch7-q7",
    "chapter": 7,
    "topic": "脉冲电路与555定时器",
    "num": 7,
    "kind": "多选题",
    "type": "choice",
    "stem": "555定时器可以组成____。",
    "options": [
      {
        "key": "A",
        "text": "多谐振荡器"
      },
      {
        "key": "B",
        "text": "单稳态触发器"
      },
      {
        "key": "C",
        "text": "施密特触发器"
      },
      {
        "key": "D",
        "text": "JK触发器"
      }
    ],
    "multiple": true,
    "answer": "ABC",
    "explanation": "555常见三种接法：无稳、多谐振荡；单稳；施密特。",
    "wrongExplanation": "它本身不是JK触发器。"
  },
  {
    "id": "ch7-q8",
    "chapter": 7,
    "topic": "脉冲电路与555定时器",
    "num": 8,
    "kind": "填空题",
    "type": "fill",
    "stem": "555定时器的最后数码为555的是____产品，为7555的是____产品。",
    "options": [],
    "answer": "TTL；CMOS",
    "blanks": 2,
    "explanation": "按课程口径，555为双极型，7555为CMOS。",
    "wrongExplanation": "不要和本章第3题的原文选项混记。"
  },
  {
    "id": "ch7-q9",
    "chapter": 7,
    "topic": "脉冲电路与555定时器",
    "num": 9,
    "kind": "填空题",
    "type": "fill",
    "stem": "施密特触发器具有____现象，又称____特性；单稳触发器最重要的参数为____。",
    "options": [],
    "answer": "回差（迟滞）；施密特；脉宽（暂稳态时间）",
    "blanks": 3,
    "explanation": "施密特有双阈值回差；单稳的关键是暂稳时间，也就是输出脉宽。",
    "wrongExplanation": "回差用电压衡量，单稳脉宽用时间衡量。"
  },
  {
    "id": "ch7-q10",
    "chapter": 7,
    "topic": "脉冲电路与555定时器",
    "num": 10,
    "kind": "填空题",
    "type": "fill",
    "stem": "常见的脉冲产生电路有____，常见的脉冲整形电路有____、____。",
    "options": [],
    "answer": "多谐振荡器；施密特触发器；单稳态触发器",
    "blanks": 3,
    "explanation": "多谐负责产生脉冲，施密特和单稳多用于整形。",
    "wrongExplanation": "把“发生”和“整形”两组分开。"
  },
  {
    "id": "ch7-q11",
    "chapter": 7,
    "topic": "脉冲电路与555定时器",
    "num": 11,
    "kind": "填空题",
    "type": "fill",
    "stem": "为了实现高的频率稳定度，常采用____振荡器；单稳态触发器受到外触发时进入____态。",
    "options": [],
    "answer": "石英晶体；暂稳",
    "blanks": 2,
    "explanation": "石英晶体提供稳定频率，单稳被触发后暂时离开稳态。",
    "wrongExplanation": "暂稳时间到了，单稳会自动回到稳态。"
  },
  {
    "id": "ch7-q12",
    "chapter": 7,
    "topic": "脉冲电路与555定时器",
    "num": 12,
    "kind": "判断题",
    "type": "judge",
    "stem": "施密特触发器可用于将三角波变换成正弦波。（ ）",
    "options": [
      {
        "key": "对",
        "text": "对"
      },
      {
        "key": "错",
        "text": "错"
      }
    ],
    "answer": "错",
    "explanation": "施密特用阈值把缓慢输入转为高低跳变，输出近似矩形。",
    "wrongExplanation": "不是正弦波变换器。"
  },
  {
    "id": "ch7-q13",
    "chapter": 7,
    "topic": "脉冲电路与555定时器",
    "num": 13,
    "kind": "判断题",
    "type": "judge",
    "stem": "施密特触发器有两个稳态。（ ）",
    "options": [
      {
        "key": "对",
        "text": "对"
      },
      {
        "key": "错",
        "text": "错"
      }
    ],
    "answer": "对",
    "explanation": "施密特在回差区可以保留先前的高或低状态。",
    "wrongExplanation": "有两个稳态，不同于单稳的一稳一暂稳。"
  },
  {
    "id": "ch7-q14",
    "chapter": 7,
    "topic": "脉冲电路与555定时器",
    "num": 14,
    "kind": "判断题",
    "type": "judge",
    "stem": "多谐振荡器的输出信号的周期与阻容元件的参数成正比。（ ）",
    "options": [
      {
        "key": "对",
        "text": "对"
      },
      {
        "key": "错",
        "text": "错"
      }
    ],
    "answer": "对",
    "explanation": "典型RC多谐振荡器的周期大小随RC增大。",
    "wrongExplanation": "周期与频率互为倒数。"
  },
  {
    "id": "ch7-q15",
    "chapter": 7,
    "topic": "脉冲电路与555定时器",
    "num": 15,
    "kind": "判断题",
    "type": "judge",
    "stem": "石英晶体多谐振荡器的振荡频率与电路中的R、C成正比。（ ）",
    "options": [
      {
        "key": "对",
        "text": "对"
      },
      {
        "key": "错",
        "text": "错"
      }
    ],
    "answer": "错",
    "explanation": "晶体型振荡器的基准频率主要由晶体的谐振特性决定。",
    "wrongExplanation": "不能照搬RC振荡器公式。"
  },
  {
    "id": "ch7-q16",
    "chapter": 7,
    "topic": "脉冲电路与555定时器",
    "num": 16,
    "kind": "判断题",
    "type": "judge",
    "stem": "单稳态触发器的暂稳态时间与输入触发脉冲宽度成正比。（ ）",
    "options": [
      {
        "key": "对",
        "text": "对"
      },
      {
        "key": "错",
        "text": "错"
      }
    ],
    "answer": "错",
    "explanation": "单稳常用RC定时，触发脉冲作用是启动定时。",
    "wrongExplanation": "不是触发脉冲越宽，暂稳态就等比例变长。"
  },
  {
    "id": "ch7-q17",
    "chapter": 7,
    "topic": "脉冲电路与555定时器",
    "num": 17,
    "kind": "判断题",
    "type": "judge",
    "stem": "单稳态触发器的暂稳态维持时间用t_W表示，与电路中RC成正比。（ ）",
    "options": [
      {
        "key": "对",
        "text": "对"
      },
      {
        "key": "错",
        "text": "错"
      }
    ],
    "answer": "对",
    "explanation": "典型RC单稳定时，t_W随R和C的乘积增加。",
    "wrongExplanation": "t_W不是输入触发脉冲宽度。"
  },
  {
    "id": "ch7-q18",
    "chapter": 7,
    "topic": "脉冲电路与555定时器",
    "num": 18,
    "kind": "判断题",
    "type": "judge",
    "stem": "采用不可重触发单稳态触发器时，若在触发器进入暂稳态期间再次受到触发，输出脉宽可在此前暂稳态时间的基础上再展宽t_W。（ ）",
    "options": [
      {
        "key": "对",
        "text": "对"
      },
      {
        "key": "错",
        "text": "错"
      }
    ],
    "answer": "错",
    "explanation": "不可重触发型在暂稳期间不重新开始定时。",
    "wrongExplanation": "可以展宽的是可重触发型。"
  },
  {
    "id": "ch7-q19",
    "chapter": 7,
    "topic": "脉冲电路与555定时器",
    "num": 19,
    "kind": "判断题",
    "type": "judge",
    "stem": "施密特触发器的正向阈值电压一定大于负向阈值电压。（ ）",
    "options": [
      {
        "key": "对",
        "text": "对"
      },
      {
        "key": "错",
        "text": "错"
      }
    ],
    "answer": "对",
    "explanation": "上升过程越过较高阈值，下降过程越过较低阈值。",
    "wrongExplanation": "正向减负向就是回差电压。"
  }
];
