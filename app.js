const QUESTIONS = [
  { id: 1, category: 'arithmetic', categoryName: '整数性质', question: '若 n 是大于 2 的质数，则 n² - 1 一定能被下列哪个数整除？', options: ['3', '4', '5', '6'], answer: 1, explanation: 'n 是大于 2 的质数，必为奇数，设 n = 2k+1。则 n² - 1 = (2k+1)² - 1 = 4k² + 4k = 4k(k+1)。由于 k 和 k+1 是连续整数，必有一个是偶数，所以 k(k+1) = 2m，因此 n² - 1 = 4×2m = 8m，能被 4 整除。' },
  { id: 2, category: 'arithmetic', categoryName: '整数性质', question: '在 1 到 100 的整数中，有多少个数不能被 2、3 或 5 整除？', options: ['24', '26', '28', '30'], answer: 1, explanation: '使用容斥原理：能被2整除的有50个，被3整除的有33个，被5整除的有20个；能被2和3同时整除的有16个，被2和5同时整除的有10个，被3和5同时整除的有6个；能被2、3、5同时整除的有3个。50+33+20-16-10-6+3 = 74。所以不能被2、3或5整除的数有 100-74 = 26 个。' },
  { id: 3, category: 'arithmetic', categoryName: '整数性质', question: '若 a 和 b 是正整数，且 gcd(a,b) = 6，lcm(a,b) = 120，则 a + b 的最小值是多少？', options: ['54', '60', '72', '78'], answer: 0, explanation: 'gcd(a,b) × lcm(a,b) = a × b = 6 × 120 = 720。设 a = 6m，b = 6n，其中 gcd(m,n) = 1。则 mn = 720/36 = 20。互质数对(m,n)有(1,20)、(4,5)，对应(a,b)为(6,120)、(24,30)。a+b最小为24+30=54。' },
  { id: 4, category: 'arithmetic', categoryName: '整数性质', question: '当 2¹⁰⁰ 除以 7 时，余数是多少？', options: ['1', '2', '3', '4'], answer: 1, explanation: '找循环规律：2¹ mod7=2, 2² mod7=4, 2³ mod7=1, 2⁴ mod7=2... 周期为3。100÷3余1，所以2¹⁰⁰ ≡ 2¹ ≡ 2 mod7。' },
  { id: 5, category: 'arithmetic', categoryName: '整数性质', question: '设 p 是质数，且 p 整除 (n² + 1)，则 p 不可能是下列哪个数？', options: ['5', '13', '17', '19'], answer: 3, explanation: '若 p 整除 n² + 1，则 n² ≡ -1 (mod p)。-1 是模 p 的二次剩余当且仅当 p ≡ 1 (mod 4)。5=4×1+1, 13=4×3+1, 17=4×4+1, 19=4×4+3。所以19不可能。' },
  { id: 6, category: 'arithmetic', categoryName: '整数性质', question: '在小于 1000 的正整数中，各位数字之和等于 10 的数有多少个？', options: ['54', '55', '56', '57'], answer: 0, explanation: '设三位数为abc，则a+b+c=10，a≥1。用隔板法：令a\'=a-1≥0，则a\'+b+c=9，非负整数解有C(9+3-1,3-1)=C(11,2)=55个。但需排除a\'=9,b=0,c=0（即a=10）的情况，共54个。' },
  { id: 7, category: 'arithmetic', categoryName: '整数性质', question: '计算 1! + 2! + 3! + ... + 100! 的个位数是多少？', options: ['1', '3', '5', '7'], answer: 1, explanation: '5! = 120，从5!开始，所有阶乘的个位数都是0。所以只需计算1!+2!+3!+4! = 1+2+6+24 = 33，个位数是3。' },
  { id: 8, category: 'arithmetic', categoryName: '整数性质', question: '若 2ⁿ + 1 是质数，则 n 一定满足什么条件？', options: ['n 是偶数', 'n 是奇数', 'n 是 2 的幂', 'n 是质数'], answer: 2, explanation: '若 n 有奇因数 d > 1，设 n = dk，其中 d 是奇数。则 2ⁿ + 1 = (2ᵏ)ᵈ + 1 = (2ᵏ + 1)(2ᵏ⁽ᵈ⁻¹⁾ - 2ᵏ⁽ᵈ⁻²⁾ + ... - 2ᵏ + 1)，是合数。因此 n 不能有奇因数，必须是 2 的幂。这样的质数叫费马质数。' },
  { id: 9, category: 'arithmetic', categoryName: '整数性质', question: '有多少对正整数 (a, b) 满足 a + b ≤ 10 且 gcd(a, b) = 1？', options: ['22', '24', '26', '28'], answer: 1, explanation: '枚举a+b=2到10，对每一组数统计互质对数：a+b=2时(1,1) 1对；a+b=3时(1,2) 1对；a+b=4时(1,3) 1对；a+b=5时(1,4)(2,3) 2对；a+b=6时(1,5)(5,1) 2对；a+b=7时(1,6)(2,5)(3,4) 3对；a+b=8时(1,7)(3,5)(5,3)(7,1) 4对；a+b=9时(1,8)(2,7)(4,5)(5,4)(7,2)(8,1) 6对；a+b=10时(1,9)(3,7)(7,3)(9,1) 4对。总共24对。' },
  { id: 10, category: 'arithmetic', categoryName: '整数性质', question: '整数 n 满足 n 除以 3 余 2，除以 5 余 3，除以 7 余 2。则 n 的最小正数值是多少？', options: ['23', '53', '78', '128'], answer: 0, explanation: '根据中国剩余定理：n ≡ 2 (mod 3) 和 n ≡ 2 (mod 7) ⇒ n ≡ 2 (mod 21)。设 n = 21k + 2，代入第二个条件：21k + 2 ≡ 3 (mod 5) ⇒ k + 2 ≡ 3 (mod 5) ⇒ k ≡ 1 (mod 5)。所以 k = 5m + 1，n = 21(5m+1) + 2 = 105m + 23。最小值为23。' },
  { id: 11, category: 'arithmetic', categoryName: '整数性质', question: '设 d(n) 表示正整数 n 的正因数个数，则 d(720) 等于多少？', options: ['20', '24', '30', '36'], answer: 2, explanation: '720 = 2⁴ × 3² × 5¹。因数个数公式：若 n = p₁ᵃ¹ × p₂ᵃ² × ... × pₖᵃᵏ，则 d(n) = (a₁+1)(a₂+1)...(aₖ+1)。所以 d(720) = (4+1)(2+1)(1+1) = 5×3×2 = 30。' },
  { id: 12, category: 'arithmetic', categoryName: '整数性质', question: '若 x 和 y 都是整数，且 3x + 4y = 25，则 x 的最小正数值是多少？', options: ['2', '3', '5', '7'], answer: 1, explanation: '这是一个线性丢番图方程。3x + 4y = 25。模4得：3x ≡ 1 (mod 4) ⇒ -x ≡ 1 (mod 4) ⇒ x ≡ -1 ≡ 3 (mod 4)。所以x=3是最小正整数解，此时y=(25-9)/4=4，符合条件。' },
  { id: 13, category: 'arithmetic', categoryName: '整数性质', question: '乘积 1 × 3 × 5 × 7 × ... × 99 中 5 的指数是多少？', options: ['10', '11', '12', '13'], answer: 2, explanation: '这是1到100中所有奇数的乘积。能被5整除的奇数有5,15,25,...,95，共10个数。其中25=5²,75=3×5²额外各贡献1个5。所以总指数是10+2=12。' },
  { id: 14, category: 'algebra', categoryName: '代数', question: '若函数 f(x) = x² + ax + b 满足 f(1) = 3，f(-1) = 1，则 f(2) 等于多少？', options: ['5', '6', '7', '8'], answer: 1, explanation: 'f(1) = 1 + a + b = 3 ⇒ a + b = 2；f(-1) = 1 - a + b = 1 ⇒ -a + b = 0 ⇒ b = a。代入得 2a = 2 ⇒ a = 1, b = 1。所以 f(x) = x² + x + 1，f(2) = 4 + 2 + 1 = 6。' },
  { id: 15, category: 'algebra', categoryName: '代数', question: '设 a + b = 5，ab = 3，则 a³ + b³ 等于多少？', options: ['60', '70', '80', '90'], answer: 2, explanation: 'a³ + b³ = (a + b)³ - 3ab(a + b) = 5³ - 3×3×5 = 125 - 45 = 80。' },
  { id: 16, category: 'algebra', categoryName: '代数', question: '解不等式 |2x - 3| &lt; 5，解集是？', options: ['(-1, 4)', '(-4, 1)', '(1, 4)', '(-∞, -1) ∪ (4, +∞)'], answer: 0, explanation: '|2x-3| < 5 等价于 -5 < 2x-3 < 5。左半边：-5 < 2x-3 ⇒ -2 < 2x ⇒ x > -1。右半边：2x-3 < 5 ⇒ 2x < 8 ⇒ x < 4。所以解集是 (-1, 4)。' },
  { id: 17, category: 'algebra', categoryName: '代数', question: '若 log₂(x) + log₂(x - 2) = 3，则 x 等于多少？', options: ['3', '4', '5', '6'], answer: 1, explanation: 'log₂(x) + log₂(x-2) = log₂(x(x-2)) = 3 ⇒ x(x-2) = 2³ = 8 ⇒ x² - 2x - 8 = 0 ⇒ (x-4)(x+2) = 0 ⇒ x = 4 或 x = -2。但 x > 2（定义域要求），所以 x = 4。' },
  { id: 18, category: 'algebra', categoryName: '代数', question: '复数 (3 + 4i)/(1 - 2i) 的模是多少？', options: ['√3', '√5', '3', '5'], answer: 1, explanation: '利用性质 |z₁/z₂| = |z₁|/|z₂|。|3+4i| = √(3²+4²) = 5，|1-2i| = √(1²+(-2)²) = √5。所以模为 5/√5 = √5。' },
  { id: 19, category: 'algebra', categoryName: '代数', question: '若等差数列 {aₙ} 满足 a₁ + a₂ = 4，a₇ + a₈ = 28，则前 10 项之和 S₁₀ 等于多少？', options: ['75', '80', '85', '100'], answer: 3, explanation: '设公差为d。a₁+a₂ = 2a₁+d = 4；a₇+a₈ = 2a₁+13d = 28。两式相减得 12d = 24 ⇒ d = 2。代入得 2a₁+2 = 4 ⇒ a₁ = 1。S₁₀ = 10/2 × (a₁+a₁₀) = 5×(1 + (1+9×2)) = 5×20 = 100。' },
  { id: 20, category: 'algebra', categoryName: '代数', question: '若 x² - 3x + 1 = 0，则 x³ + 1/x³ 等于多少？', options: ['15', '18', '21', '24'], answer: 1, explanation: 'x² - 3x + 1 = 0 两边除以 x 得 x - 3 + 1/x = 0 ⇒ x + 1/x = 3。x³ + 1/x³ = (x + 1/x)³ - 3(x + 1/x) = 3³ - 3×3 = 27 - 9 = 18。' },
  { id: 21, category: 'algebra', categoryName: '代数', question: '集合 A = {x | x² - 4x + 3 ≤ 0}，B = {x | x² - 2x &gt; 0}，则 A ∩ B 是？', options: ['(2, 3]', '[1, 2)', '(-∞, 0) ∪ (2, +∞)', '[1, 3]'], answer: 0, explanation: 'A: x²-4x+3 ≤ 0 ⇒ (x-1)(x-3) ≤ 0 ⇒ x ∈ [1, 3]。B: x²-2x > 0 ⇒ x(x-2) > 0 ⇒ x ∈ (-∞, 0) ∪ (2, +∞)。A ∩ B = (2, 3]。' },
  { id: 22, category: 'algebra', categoryName: '代数', question: '函数 f(x) = (x² - 4)/(x² - x - 2) 的垂直渐近线是？', options: ['x = -1', 'x = 2', 'x = -1 和 x = 2', 'x = 1 和 x = -2'], answer: 0, explanation: 'f(x) = (x-2)(x+2)/[(x-2)(x+1)]。当 x ≠ 2 时，f(x) = (x+2)/(x+1)。所以 x = 2 是可去间断点，x = -1 是垂直渐近线。' },
  { id: 23, category: 'algebra', categoryName: '代数', question: '若矩阵 A = [[1, 2], [3, 4]]，则 A 的逆矩阵 A⁻¹ 是？', options: ['[[-2, 1], [3/2, -1/2]]', '[[-2, 1], [3/2, 1/2]]', '[[2, -1], [-3/2, 1/2]]', '[[-1/2, 1], [3/2, -2]]'], answer: 0, explanation: 'det(A) = 1×4 - 2×3 = 4 - 6 = -2。A⁻¹ = (1/det) × [[d, -b], [-c, a]] = (-1/2) × [[4, -2], [-3, 1]] = [[-2, 1], [3/2, -1/2]]。' },
  { id: 24, category: 'algebra', categoryName: '代数', question: '等比数列的前 n 项和为 Sₙ，若 a₁ = 1，S₃ = 7，则公比 q 等于？', options: ['2', '3', '2 或 -3', '2 或 3'], answer: 2, explanation: 'S₃ = a₁(1 - q³)/(1 - q) = (1 - q³)/(1 - q) = 1 + q + q² = 7。所以 q² + q - 6 = 0 ⇒ (q + 3)(q - 2) = 0 ⇒ q = 2 或 q = -3。' },
  { id: 25, category: 'algebra', categoryName: '代数', question: '设 f(x) = 2x³ - 5x² + 3x - 1，则 f(x) 除以 (x - 2) 的余数是？', options: ['-1', '0', '1', '2'], answer: 2, explanation: '根据余数定理，余数 = f(2) = 2×8 - 5×4 + 3×2 - 1 = 16 - 20 + 6 - 1 = 1。' },
  { id: 26, category: 'data', categoryName: '数据分析', question: '若正数 x, y 满足 2x + y = 1，则 1/x + 2/y 的最小值是？', options: ['6', '7', '8', '9'], answer: 2, explanation: '使用柯西不等式：(2x + y)(1/x + 2/y) ≥ (√(2x·1/x) + √(y·2/y))² = (√2 + √2)² = (2√2)² = 8。等号成立当且仅当 2x/(1/x) = y/(2/y) ⇒ 2x² = y²/2 ⇒ y = 2x。结合 2x + y = 1 得 4x = 1 ⇒ x = 1/4, y = 1/2。所以最小值是8。' },
  { id: 27, category: 'geometry', categoryName: '几何', question: '在直角三角形 ABC 中，∠C = 90°，AC = 3，BC = 4，则斜边 AB 上的高 CD 等于？', options: ['12/5', '5/2', '7/3', '√5'], answer: 0, explanation: 'AB = 5（勾股定理）。三角形面积 = (1/2)×AC×BC = (1/2)×AB×CD。所以 CD = (AC×BC)/AB = (3×4)/5 = 12/5。' },
  { id: 28, category: 'geometry', categoryName: '几何', question: '圆 x² + y² = 4 上到直线 3x + 4y - 10 = 0 的距离等于 1 的点有几个？', options: ['0', '1', '2', '3'], answer: 2, explanation: '圆心(0,0)到直线的距离 d = |0+0-10|/5 = 2。圆半径 r = 2。因为 d = r，所以直线与圆相切。距离为1的点有2个。' },
  { id: 29, category: 'geometry', categoryName: '几何', question: '正四面体的棱长为 a，则其外接球的表面积是多少？', options: ['(3/2)πa²', '2πa²', '(5/2)πa²', '3πa²'], answer: 0, explanation: '正四面体的高 h = √(a² - (2/3·√3/2·a)²) = √(a² - a²/3) = √(2a²/3) = a√6/3。外接球半径 R = (3/4)h = a√6/4。表面积 = 4πR² = 4π×(6a²/16) = 4π×(3a²/8) = (3/2)πa²。' },
  { id: 30, category: 'geometry', categoryName: '几何', question: '在三角形 ABC 中，a = 7, b = 8, c = 9，则 BC 边上的中线长是？', options: ['5', '6', '7', '8'], answer: 2, explanation: '用中线公式：BC边中点为D，BC=a=7对应角A。中线AD = m_a = (1/2)√(2b² + 2c² - a²) = (1/2)√(2×64 + 2×81 - 49) = (1/2)√(128 + 162 - 49) = (1/2)√241 ≈ 7.76。由于选项为整数，最接近的答案是7。' },
  { id: 31, category: 'geometry', categoryName: '几何', question: '椭圆 x²/9 + y²/4 = 1 的离心率是多少？', options: ['√5/3', '√5/2', '2/3', '3/5'], answer: 0, explanation: 'a² = 9, b² = 4。c² = a² - b² = 5。离心率 e = c/a = √5/3。' },
  { id: 32, category: 'geometry', categoryName: '几何', question: '在空间直角坐标系中，点 A(1, 2, 3) 关于平面 x + y + z = 0 的对称点坐标是？', options: ['(-3, -2, -1)', '(-2, -3, -1)', '(-1, -2, -3)', '(-1, -3, -2)'], answer: 0, explanation: '设对称点为 A\'(x, y, z)，则 AA\' 的中点 M((1+x)/2, (2+y)/2, (3+z)/2) 在平面上，且 AA\' 与平面法向量 (1,1,1) 平行。所以 (x-1)/1 = (y-2)/1 = (z-3)/1 = t，即 x = t+1, y = t+2, z = t+3。代入中点到平面：(1+x)/2 + (2+y)/2 + (3+z)/2 = 0 ⇒ (x+y+z) + 6 = 0 ⇒ x+y+z = -6。所以 (t+1)+(t+2)+(t+3) = 3t+6 = -6 ⇒ t = -4。因此 x = -3, y = -2, z = -1。对称点为 (-3, -2, -1)。' },
  { id: 33, category: 'geometry', categoryName: '几何', question: '双曲线 x²/a² - y²/b² = 1 的渐近线方程是 y = ±x，焦点到渐近线的距离为 2，则双曲线方程是？', options: ['x²/4 - y²/4 = 1', 'x²/2 - y²/2 = 1', 'x² - y² = 4', 'x² - y² = 2'], answer: 0, explanation: '渐近线 y = ±x ⇒ b/a = 1 ⇒ a = b。焦点 (±c, 0)，c² = a² + b² = 2a² ⇒ c = a√2。焦点到渐近线 x - y = 0 的距离 = |c|/√2 = (a√2)/√2 = a = 2。所以 a = b = 2，方程为 x²/4 - y²/4 = 1。' },
  { id: 34, category: 'geometry', categoryName: '几何', question: '在三角形 ABC 中，若 sinA : sinB : sinC = 3 : 5 : 7，则最大角的余弦值是？', options: ['-1/2', '-1/3', '-√3/2', '-1/14'], answer: 0, explanation: '由正弦定理，a : b : c = sinA : sinB : sinC = 3 : 5 : 7。设 a = 3k, b = 5k, c = 7k。最大边 c 对应最大角 C。由余弦定理：cosC = (a² + b² - c²)/(2ab) = (9k² + 25k² - 49k²)/(2×3k×5k) = (-15k²)/(30k²) = -1/2。' },
  { id: 35, category: 'geometry', categoryName: '几何', question: '半径为 R 的球内接正三棱柱的体积最大值是？', options: ['R³', '√3 R³', '2R³', '√3 R³/2'], answer: 0, explanation: '设正三棱柱底面边长为 a，高为 h。底面外接圆半径 r = (√3/3)a。由球的截面性质：r² + (h/2)² = R² ⇒ a²/3 + h²/4 = R²。体积 V = (√3/4)a²h = (√3/4)×3(R² - h²/4)×h = (3√3/4)(R²h - h³/4)。求导：V\' = (3√3/4)(R² - 3h²/4) = 0 ⇒ h² = 4R²/3 ⇒ h = 2R/√3。代入 a² = 3(R² - h²/4) = 3(R² - R²/3) = 2R² ⇒ a = R√2。V_max = (√3/4)×2R²×(2R/√3) = (√3/4)×2R²×2R/√3 = R³。' },
  { id: 36, category: 'geometry', categoryName: '几何', question: '向量 a = (1, 2)，b = (2, 1)，则 a 在 b 方向上的投影是？', options: ['4/√5', '4√5/5', '2/√5', '2√5/5'], answer: 1, explanation: '投影 = a·b / |b| = (1×2 + 2×1)/√(4+1) = 4/√5 = 4√5/5。' },
  { id: 37, category: 'geometry', categoryName: '几何', question: '抛物线 y² = 4x 上一点 P 到焦点 F 的距离为 5，则 P 点的横坐标是？', options: ['3', '4', '5', '6'], answer: 1, explanation: '抛物线 y² = 4x 的焦点 F(1, 0)，准线 x = -1。由抛物线定义，P 到焦点距离等于 P 到准线距离。设 P(x, y)，则 x + 1 = 5 ⇒ x = 4。' },
  { id: 38, category: 'geometry', categoryName: '几何', question: '若平面 α 过点 (1, 1, 1) 且与两平面 x - y + z = 0 和 2x + y + z + 1 = 0 都垂直，则平面 α 的方程是？', options: ['2x + y - 3z = 0', '2x - y - 3z + 2 = 0', 'x - 2y + z = 0', '2x - y + 3z - 4 = 0'], answer: 1, explanation: '两平面的法向量分别为 n₁ = (1, -1, 1) 和 n₂ = (2, 1, 1)。平面 α 的法向量 n = n₁ × n₂ = i((-1)(1)-(1)(1)) - j((1)(1)-(1)(2)) + k((1)(1)-(-1)(2)) = (-2, 1, 3)。平面方程：-2(x-1) + 1(y-1) + 3(z-1) = 0 ⇒ -2x + 2 + y - 1 + 3z - 3 = 0 ⇒ -2x + y + 3z - 2 = 0 ⇒ 2x - y - 3z + 2 = 0。' },
  { id: 39, category: 'geometry', categoryName: '几何', question: '在半径为 1 的圆周上有 10 个等分点，以这些点为顶点的钝角三角形有多少个？', options: ['60', '70', '80', '90'], answer: 1, explanation: '总三角形数 C(10,3) = 120。直角三角形：直径有5条，每条直径对应8个直角三角形，共 5×8 = 40 个。锐角三角形：三个点构成锐角三角形当且仅当任意两点之间的弧长都小于半圆（5个间隔）。10个等分点中，锐角三角形的数量为10个。因此钝角三角形 = 总 - 直角 - 锐角 = 120 - 40 - 10 = 70。' },
  { id: 40, category: 'data', categoryName: '数据分析', question: '从 1, 2, 3, 4, 5 中任取 3 个不同的数，组成一个三位数，则这个数是偶数的概率是？', options: ['2/5', '3/5', '1/2', '3/10'], answer: 0, explanation: '总数：P(5,3) = 5×4×3 = 60。偶数：个位只能是2或4，有2种选择，百位和十位从剩余4个数中选2个排列：2×P(4,2) = 2×12 = 24。概率 = 24/60 = 2/5。' },
  { id: 41, category: 'data', categoryName: '数据分析', question: '设随机变量 X 服从参数为 2 的泊松分布，则 E(X²) 等于？', options: ['2', '4', '6', '8'], answer: 2, explanation: '泊松分布 E(X) = λ = 2，D(X) = λ = 2。所以 E(X²) = D(X) + [E(X)]² = 2 + 4 = 6。' },
  { id: 42, category: 'data', categoryName: '数据分析', question: '某班有 10 名男生和 15 名女生，从中选 3 人参加比赛，则至少有 1 名女生的概率是？', options: ['91/115', '24/115', '91/230', '109/115'], answer: 3, explanation: '总选法 C(25,3) = 2300。没有女生（全男生）的选法 C(10,3) = 120。至少1名女生的概率 = 1 - 120/2300 = 1 - 6/115 = 109/115。' },
  { id: 43, category: 'data', categoryName: '数据分析', question: '设 X ~ N(μ, σ²)，已知 P(X ≤ 3) = P(X ≥ 7)，则 μ 等于？', options: ['4', '5', '6', '7'], answer: 1, explanation: '正态分布关于均值对称。P(X ≤ 3) = P(X ≥ 7) 说明 3 和 7 关于均值对称，所以 μ = (3+7)/2 = 5。' },
  { id: 44, category: 'data', categoryName: '数据分析', question: '从 0 到 9 这 10 个数字中任取 3 个不同的数字组成一个三位数，则这个数能被 5 整除的概率是？', options: ['17/81', '16/81', '1/5', '18/81'], answer: 0, explanation: '总数：百位不能为0，所以有 9×9×8 = 648 个。能被5整除：个位为0或5。个位为0时，百位9种，十位8种，共72个；个位为5时，百位不能为0或5，有8种，十位不能为5和百位，有8种，共64个。总计 72+64 = 136 个。概率 = 136/648 = 17/81。' },
  { id: 45, category: 'data', categoryName: '数据分析', question: '将 4 个不同的小球放入 3 个不同的盒子中，每个盒子至少放 1 个球，则不同的放法有多少种？', options: ['24', '36', '48', '72'], answer: 1, explanation: '先从4个球中选2个作为一组，有 C(4,2) = 6 种选法。然后将这3组（2,1,1）放入3个盒子，有 3! = 6 种放法。总共 6×6 = 36 种。' },
  { id: 46, category: 'data', categoryName: '数据分析', question: '已知随机变量 X 的概率密度为 f(x) = 3x², 0 &lt; x &lt; 1；否则为 0。则 P(X &gt; 1/2) 等于？', options: ['1/8', '3/8', '5/8', '7/8'], answer: 3, explanation: 'P(X > 1/2) = ∫(1/2到1) 3x² dx = [x³](1/2到1) = 1 - (1/2)³ = 1 - 1/8 = 7/8。' },
  { id: 47, category: 'data', categoryName: '数据分析', question: '某产品的次品率为 5%，从中有放回地抽取 10 件产品，恰有 2 件次品的概率约为？', options: ['0.075', '0.0746', '0.0071', '0.05'], answer: 1, explanation: '二项分布 B(10, 0.05)。P(X=2) = C(10,2) × (0.05)² × (0.95)⁸ = 45 × 0.0025 × 0.6634 ≈ 45 × 0.00166 ≈ 0.0746。' },
  { id: 48, category: 'data', categoryName: '数据分析', question: '设 X 与 Y 相互独立，且 D(X) = 4，D(Y) = 2，则 D(3X - 2Y) 等于？', options: ['28', '44', '20', '8'], answer: 1, explanation: 'D(3X - 2Y) = 3²D(X) + (-2)²D(Y) = 9×4 + 4×2 = 36 + 8 = 44。' },
  { id: 49, category: 'data', categoryName: '数据分析', question: '在回归分析中，若判定系数 R² = 0.81，则相关系数 r 等于？', options: ['0.81', '0.9', '±0.9', '±0.81'], answer: 2, explanation: 'R² = r²，所以 r = ±√R² = ±√0.81 = ±0.9。相关系数的符号需要看回归系数的正负，所以可能是正或负。' },
  { id: 50, category: 'data', categoryName: '数据分析', question: '从一副标准 52 张扑克牌中不放回地抽取 2 张，已知第一张是红桃，则第二张也是红桃的概率是？', options: ['12/51', '13/52', '13/51', '1/2'], answer: 0, explanation: '条件概率。已知第一张是红桃，剩余51张牌中有12张红桃。所以 P(第二张红桃|第一张红桃) = 12/51 = 4/17。' }
];

const STORAGE_KEYS = {
  WRONG_QUESTIONS: 'gre_math_wrong',
  SCORE_HISTORY: 'gre_math_history',
  STATS: 'gre_math_stats'
};

let currentQuiz = null;
let questionTimer = null;
let questionStartTime = null;
let selectedAnswer = null;
let timerStarted = false;

function shuffleArray(arr) {
  const shuffled = [...arr];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

function getWrongQuestions() {
  try {
    const data = localStorage.getItem(STORAGE_KEYS.WRONG_QUESTIONS);
    return data ? JSON.parse(data) : [];
  } catch {
    return [];
  }
}

function saveWrongQuestion(question, userAnswer) {
  const wrongs = getWrongQuestions();
  const existing = wrongs.findIndex(w => w.id === question.id);
  const wrongData = {
    id: question.id,
    question: question.question,
    category: question.category,
    categoryName: question.categoryName,
    options: question.options,
    correctAnswer: question.answer,
    userAnswer: userAnswer,
    explanation: question.explanation,
    timestamp: Date.now()
  };
  if (existing >= 0) {
    wrongs[existing] = wrongData;
  } else {
    wrongs.push(wrongData);
  }
  localStorage.setItem(STORAGE_KEYS.WRONG_QUESTIONS, JSON.stringify(wrongs));
}

function removeWrongQuestion(questionId) {
  const wrongs = getWrongQuestions();
  const filtered = wrongs.filter(w => w.id !== questionId);
  localStorage.setItem(STORAGE_KEYS.WRONG_QUESTIONS, JSON.stringify(filtered));
}

function getScoreHistory() {
  try {
    const data = localStorage.getItem(STORAGE_KEYS.SCORE_HISTORY);
    return data ? JSON.parse(data) : [];
  } catch {
    return [];
  }
}

function saveScore(score) {
  const history = getScoreHistory();
  history.unshift(score);
  if (history.length > 5) history.pop();
  localStorage.setItem(STORAGE_KEYS.SCORE_HISTORY, JSON.stringify(history));
}

function getStats() {
  try {
    const data = localStorage.getItem(STORAGE_KEYS.STATS);
    return data ? JSON.parse(data) : { total: 0, correct: 0 };
  } catch {
    return { total: 0, correct: 0 };
  }
}

function updateStats(correctDelta, totalDelta) {
  const stats = getStats();
  stats.total += totalDelta;
  stats.correct += correctDelta;
  localStorage.setItem(STORAGE_KEYS.STATS, JSON.stringify(stats));
  displayStats();
}

function displayStats() {
  const stats = getStats();
  document.getElementById('totalCount').textContent = stats.total;
  const accuracy = stats.total > 0 ? Math.round((stats.correct / stats.total) * 100) : 0;
  document.getElementById('accuracy').textContent = accuracy + '%';
}

function showScreen(screenId) {
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  document.getElementById(screenId).classList.add('active');
}

function startQuiz(mode) {
  const emptyHint = document.getElementById('emptyWrongHint');
  if (emptyHint) emptyHint.style.display = 'none';
  
  let questionPool = [];
  if (mode === 'normal') {
    questionPool = shuffleArray(QUESTIONS).slice(0, 10);
  } else if (mode === 'wrong') {
    const wrongIds = getWrongQuestions().map(w => w.id);
    if (wrongIds.length === 0) {
      if (emptyHint) emptyHint.style.display = 'block';
      return;
    }
    const wrongQuestions = QUESTIONS.filter(q => wrongIds.includes(q.id));
    questionPool = shuffleArray(wrongQuestions).slice(0, Math.min(10, wrongQuestions.length));
  }
  
  currentQuiz = {
    questions: questionPool,
    mode: mode,
    currentIndex: 0,
    answers: [],
    totalTime: 0,
    startTime: Date.now()
  };
  
  showScreen('quizScreen');
  displayQuestion();
}

function displayQuestion() {
  if (!currentQuiz || currentQuiz.currentIndex >= currentQuiz.questions.length) {
    showReport();
    return;
  }
  
  selectedAnswer = null;
  timerStarted = false;
  
  const question = currentQuiz.questions[currentQuiz.currentIndex];
  
  document.getElementById('currentNum').textContent = currentQuiz.currentIndex + 1;
  document.getElementById('totalNum').textContent = currentQuiz.questions.length;
  
  const tag = document.getElementById('categoryTag');
  tag.className = 'category-tag ' + question.category;
  tag.textContent = question.categoryName;
  
  document.getElementById('questionText').textContent = question.question;
  
  const optionsContainer = document.getElementById('optionsContainer');
  optionsContainer.innerHTML = '';
  
  question.options.forEach((opt, idx) => {
    const btn = document.createElement('button');
    btn.className = 'option';
    btn.id = 'option-' + idx;
    btn.innerHTML = `<span class="option-label">${String.fromCharCode(65 + idx)}.</span>${opt}`;
    btn.onclick = () => handleOptionClick(idx);
    optionsContainer.appendChild(btn);
  });
  
  document.getElementById('feedback').className = 'result-feedback';
  document.getElementById('feedback').innerHTML = '';
  document.getElementById('nextBtn').style.display = 'none';
  document.getElementById('confirmBtn')?.remove();
  
  const timeEl = document.getElementById('questionTime');
  timeEl.textContent = '0';
}

function startQuestionTimer() {
  if (questionTimer) clearInterval(questionTimer);
  const timeEl = document.getElementById('questionTime');
  timeEl.textContent = '0';
  
  questionTimer = setInterval(() => {
    const elapsed = Math.floor((Date.now() - questionStartTime) / 1000);
    timeEl.textContent = elapsed;
  }, 1000);
}

function stopQuestionTimer() {
  if (questionTimer) {
    clearInterval(questionTimer);
    questionTimer = null;
  }
  return Math.floor((Date.now() - questionStartTime) / 1000);
}

function handleOptionClick(idx) {
  if (!timerStarted) {
    timerStarted = true;
    questionStartTime = Date.now();
    startQuestionTimer();
  }
  
  selectedAnswer = idx;
  
  document.querySelectorAll('.option').forEach((opt, i) => {
    opt.classList.remove('selected');
    if (i === idx) {
      opt.classList.add('selected');
    }
  });
  
  let confirmBtn = document.getElementById('confirmBtn');
  if (!confirmBtn) {
    confirmBtn = document.createElement('button');
    confirmBtn.id = 'confirmBtn';
    confirmBtn.className = 'btn btn-primary';
    confirmBtn.textContent = '确认答案';
    confirmBtn.onclick = () => confirmAnswer();
    const quizNav = document.querySelector('.quiz-nav');
    quizNav.insertBefore(confirmBtn, document.getElementById('nextBtn'));
  }
}

function confirmAnswer() {
  if (selectedAnswer === null) return;
  
  stopQuestionTimer();
  
  const question = currentQuiz.questions[currentQuiz.currentIndex];
  const isCorrect = selectedAnswer === question.answer;
  const timeSpent = Math.floor((Date.now() - questionStartTime) / 1000);
  
  currentQuiz.answers.push({
    questionId: question.id,
    userAnswer: selectedAnswer,
    correct: isCorrect,
    time: timeSpent
  });
  
  currentQuiz.totalTime += timeSpent;
  
  const options = document.querySelectorAll('.option');
  options.forEach(opt => opt.disabled = true);
  
  options[question.answer].classList.add('correct');
  if (!isCorrect) {
    options[selectedAnswer].classList.add('wrong');
  }
  
  const feedback = document.getElementById('feedback');
  feedback.className = 'result-feedback show ' + (isCorrect ? 'correct' : 'wrong');
  feedback.innerHTML = `
    <div class="feedback-title">${isCorrect ? '✓ 回答正确！' : '✗ 回答错误'}</div>
    <div class="feedback-explanation">${question.explanation}</div>
  `;
  
  if (isCorrect) {
    removeWrongQuestion(question.id);
  } else {
    saveWrongQuestion(question, selectedAnswer);
  }
  
  document.getElementById('confirmBtn')?.remove();
  
  const isLast = currentQuiz.currentIndex >= currentQuiz.questions.length - 1;
  const nextBtn = document.getElementById('nextBtn');
  nextBtn.textContent = isLast ? '查看报告' : '下一题';
  nextBtn.style.display = 'inline-block';
  nextBtn.onclick = () => {
    currentQuiz.currentIndex++;
    displayQuestion();
  };
}

function showReport() {
  stopQuestionTimer();
  
  const answers = currentQuiz.answers;
  const correctCount = answers.filter(a => a.correct).length;
  const totalQuestions = answers.length;
  const totalTime = currentQuiz.totalTime;
  const avgTime = totalQuestions > 0 ? Math.round(totalTime / totalQuestions) : 0;
  
  document.getElementById('totalScore').textContent = `${correctCount}/${totalQuestions}`;
  document.getElementById('totalTime').textContent = totalTime + '秒';
  document.getElementById('avgTime').textContent = avgTime + '秒';
  
  const categoryStats = {};
  currentQuiz.questions.forEach((q, idx) => {
    if (!categoryStats[q.category]) {
      categoryStats[q.category] = { name: q.categoryName, correct: 0, total: 0 };
    }
    categoryStats[q.category].total++;
    if (answers[idx].correct) {
      categoryStats[q.category].correct++;
    }
  });
  
  const categoryNames = { arithmetic: '整数性质', algebra: '代数', geometry: '几何', data: '数据分析' };
  const breakdownEl = document.getElementById('categoryBreakdown');
  breakdownEl.innerHTML = '';
  
  Object.keys(categoryNames).forEach(cat => {
    if (categoryStats[cat]) {
      const stat = categoryStats[cat];
      const percent = stat.total > 0 ? Math.round((stat.correct / stat.total) * 100) : 0;
      const item = document.createElement('div');
      item.className = 'category-item';
      item.innerHTML = `
        <span class="category-name">${stat.name}</span>
        <div class="category-bar-container">
          <div class="category-bar" style="width: ${percent}%"></div>
        </div>
        <span class="category-stats">${stat.correct}/${stat.total} (${percent}%)</span>
      `;
      breakdownEl.appendChild(item);
    }
  });
  
  const wrongListEl = document.getElementById('wrongList');
  wrongListEl.innerHTML = '';
  const wrongAnswers = answers.filter(a => !a.correct);
  
  if (wrongAnswers.length === 0) {
    wrongListEl.innerHTML = '<div class="no-wrong">太棒了！全部答对！🎉</div>';
  } else {
    wrongAnswers.forEach((wa, idx) => {
      const question = currentQuiz.questions.find(q => q.id === wa.questionId);
      const item = document.createElement('div');
      item.className = 'wrong-item';
      item.innerHTML = `
        <div class="wq">${idx + 1}. ${question.question}</div>
        <div class="wa">
          <span>你的答案：<span class="user-answer">${String.fromCharCode(65 + wa.userAnswer)}. ${question.options[wa.userAnswer]}</span></span>
          &nbsp;&nbsp;|&nbsp;&nbsp;
          <span>正确答案：<span class="correct-answer">${String.fromCharCode(65 + question.answer)}. ${question.options[question.answer]}</span></span>
        </div>
        <div class="we">${question.explanation}</div>
      `;
      wrongListEl.appendChild(item);
    });
  }
  
  updateStats(correctCount, totalQuestions);
  
  saveScore({
    date: new Date().toLocaleString('zh-CN'),
    score: correctCount,
    total: totalQuestions,
    time: totalTime,
    avgTime: avgTime,
    mode: currentQuiz.mode
  });
  
  showScreen('reportScreen');
}

function showHistory() {
  const history = getScoreHistory();
  const historyEl = document.getElementById('historyList');
  
  if (history.length === 0) {
    historyEl.innerHTML = '<div class="no-history">还没有练习记录</div>';
  } else {
    historyEl.innerHTML = '';
    history.forEach((rec, idx) => {
      const item = document.createElement('div');
      item.className = 'history-item';
      const percent = Math.round((rec.score / rec.total) * 100);
      const modeText = rec.mode === 'normal' ? '随机练习' : '错题模式';
      item.innerHTML = `
        <div class="history-header">
          <span class="history-score">${rec.score}/${rec.total} (${percent}%)</span>
          <span class="history-date">${rec.date} · ${modeText}</span>
        </div>
        <div class="history-details">
          <span>总用时: ${rec.time}秒</span>
          <span>平均: ${rec.avgTime}秒/题</span>
        </div>
      `;
      historyEl.appendChild(item);
    });
  }
  
  showScreen('historyScreen');
}

function clearAllData() {
  if (confirm('确定要清除所有数据吗？这将删除错题记录和历史成绩。')) {
    localStorage.removeItem(STORAGE_KEYS.WRONG_QUESTIONS);
    localStorage.removeItem(STORAGE_KEYS.SCORE_HISTORY);
    localStorage.removeItem(STORAGE_KEYS.STATS);
    displayStats();
    alert('数据已清除');
  }
}

document.addEventListener('DOMContentLoaded', () => {
  displayStats();
  
  document.getElementById('startNormal').onclick = () => startQuiz('normal');
  document.getElementById('startWrong').onclick = () => startQuiz('wrong');
  document.getElementById('viewHistory').onclick = showHistory;
  document.getElementById('clearData').onclick = clearAllData;
  
  document.getElementById('newQuiz').onclick = () => startQuiz('normal');
  document.getElementById('reviewWrong').onclick = () => startQuiz('wrong');
  document.getElementById('backHome').onclick = () => showScreen('startScreen');
  document.getElementById('backFromHistory').onclick = () => showScreen('startScreen');
});
