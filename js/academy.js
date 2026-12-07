/* Financial Literacy Academy: beginner lessons, knowledge checks and local completion records. */
'use strict';
(function () {
  var KEY = 'mzansiwealth-academy-v3';
  var MAX_ATTEMPTS = 3;
  var progress = { completed: [], scores: {}, attempts: {} };
  try { progress = Object.assign(progress, JSON.parse(localStorage.getItem(KEY) || '{}')); } catch (e) {}
  progress.completed = Array.isArray(progress.completed) ? progress.completed : [];
  progress.scores = progress.scores || {};
  progress.attempts = progress.attempts || {};
  var topics = [
    { id:'interest', title:'Understanding interest rates', level:'Beginner', time:'5 min', intro:'Learn how interest changes the cost of borrowing and the growth of savings.', lessons:[
      ['What is interest?','Interest is the cost of borrowing money or the reward paid for keeping money in a savings account or investment. The rate is usually shown as a percentage.'],
      ['Simple and compound interest','Simple interest is calculated on the original amount. Compound interest is calculated on the original amount plus interest already added. Compounding can help savings grow, but it can also make debt grow faster.'],
      ['Compare before you sign','When borrowing, compare the annual interest rate, fees, repayment period and total amount you will repay. A lower monthly instalment can still cost more if the loan lasts longer.']
    ], quiz:[
      ['What does an interest rate describe?', ['The percentage charged or earned on money','The number of payments in a month','The price of a bank card','A person’s credit score'],0,'An interest rate is the percentage charged on borrowing or earned on savings.'],
      ['What is compound interest?', ['Interest calculated only on the original amount','Interest calculated on the amount plus previously added interest','A fee charged once by a bank','A tax on every deposit'],1,'Compound interest includes interest that has already been added to the balance.'],
      ['When comparing loans, what should you check?', ['Only the monthly instalment','Only the advertised rate','The rate, fees, term and total repayment','Only the lender’s name'],2,'The total cost depends on the rate, fees and how long you repay.']
    ]},
    { id:'credit', title:'How credit scores work', level:'Beginner', time:'6 min', intro:'Understand credit reports, repayment behaviour and how to build a healthy credit history.', lessons:[
      ['What is a credit score?','A credit score is a number calculated from information in your credit history. Lenders may use it, together with your income and affordability, when assessing a credit application.'],
      ['What can affect it?','Repaying accounts on time, how much credit you use, the length of your credit history and applications for new credit can influence a score. Different credit bureaux and scoring models may calculate scores differently.'],
      ['Check your credit report','Review your credit report for incorrect accounts or personal details. If something is wrong, contact the credit bureau and follow its dispute process. Never pay someone who promises to erase accurate negative information.']
    ], quiz:[
      ['What is a credit score mainly based on?', ['Your credit history','Your highest school grade','Your cellphone model','Your monthly grocery bill'],0,'Credit scores are calculated using information in your credit history.'],
      ['Which habit can support a healthy credit history?', ['Ignoring account statements','Making repayments by the due date','Applying for many accounts at once','Missing payments regularly'],1,'Paying accounts on time is a positive repayment behaviour.'],
      ['What should you do if your credit report has an error?', ['Ignore it forever','Pay a stranger to delete it','Dispute the incorrect information with the bureau','Take out another loan'],2,'Credit bureaux have processes for investigating disputed information.']
    ]},
    { id:'tax', title:'Understanding tax in South Africa', level:'Beginner', time:'7 min', intro:'Learn the basics of PAYE, taxable income and your responsibilities to SARS.', lessons:[
      ['What is income tax?','Income tax is money paid to government based on taxable income and the rules for the relevant tax year. The amount depends on the type and level of income and any deductions or rebates that apply.'],
      ['What is PAYE?','Pay-As-You-Earn (PAYE) is the system where an employer generally deducts employees’ estimated income tax from their pay and pays it to SARS. Your payslip should show deductions.'],
      ['Keep your records','Keep payslips, IRP5/IT3(a) certificates, eligible expense records and other tax documents. Check your SARS tax return carefully. Rules and thresholds can change each tax year.']
    ], quiz:[
      ['What does PAYE stand for?', ['Pay-As-You-Earn','Pay-All-Your-Expenses','Personal Account Year End','Payment After Your Employment'],0,'PAYE means Pay-As-You-Earn.'],
      ['Who generally receives PAYE deducted from an employee’s salary?', ['The employee’s retailer','SARS','The credit bureau','The UIF fund only'],1,'Employers generally pay PAYE deductions to SARS.'],
      ['Why should you keep tax documents?', ['They replace your ID','They guarantee a refund','They help you check and complete tax matters accurately','They increase your credit limit'],2,'Records help you verify income, deductions and information in your tax return.']
    ]},
    { id:'debt', title:'How to avoid and manage debt', level:'Beginner', time:'6 min', intro:'Build practical habits for borrowing carefully and dealing with debt early.', lessons:[
      ['Good borrowing decisions','Before borrowing, ask whether the purchase is necessary, whether repayments fit your budget and what the full cost will be. Understand the interest rate, fees, term and consequences of missed payments.'],
      ['A simple debt plan','List each debt, its balance, interest rate, minimum payment and due date. Pay at least the required amount on every account if possible, then direct extra money towards a chosen debt while keeping essential expenses covered.'],
      ['Ask for help early','If you cannot afford repayments, contact the credit provider early to discuss your options. In South Africa, use a registered debt counsellor if considering formal debt review. Avoid taking new expensive credit to pay old debt without understanding the consequences.']
    ], quiz:[
      ['Before taking a loan, what should you calculate?', ['The total repayment and whether it fits your budget','Only the amount deposited','Only the first instalment','How quickly you can apply again'],0,'Affordability and total cost are central to a responsible borrowing decision.'],
      ['If you are struggling with repayments, what is a sensible first step?', ['Ignore calls and letters','Contact the credit provider early','Take any new loan offered','Stop checking your budget'],1,'Early communication may help you understand available options.'],
      ['What information belongs in a debt list?', ['Only lender logos','Only the opening date','Balance, interest rate, minimum payment and due date','Your social media password'],2,'These details help you prioritise and plan repayments.']
    ]},
    { id:'invest', title:'Introduction to investments', level:'Beginner', time:'7 min', intro:'Discover risk, return, diversification and why time matters.', lessons:[
      ['Saving versus investing','Saving usually focuses on keeping money accessible and relatively stable for short-term needs. Investing aims to grow money over time, but the value can rise or fall and you may get back less than you invested.'],
      ['Risk and return','Investments with the possibility of higher returns often carry higher risk. Your time horizon, goals and ability to handle losses matter when choosing an investment. Past performance does not guarantee future results.'],
      ['Diversification and fees','Diversification means spreading money across different investments rather than relying on one. Compare fees because costs reduce the return you keep. Understand a product before investing and check that providers are appropriately authorised.']
    ], quiz:[
      ['What does diversification mean?', ['Putting all your money into one share','Spreading investments across different assets','Withdrawing all savings monthly','Choosing only investments with guaranteed returns'],1,'Diversification spreads exposure across different investments.'],
      ['Can an investment lose value?', ['Yes, its value can fall','No, all investments are guaranteed','Only savings accounts can fall','Only when you withdraw'],0,'Investment values can rise or fall, and losses are possible.'],
      ['What happens to the return you keep when fees increase?', ['Fees always increase returns','Fees have no effect','Higher fees reduce the return you keep, all else equal','Fees are paid only by government'],2,'Fees are a cost and reduce the net return, all else equal.']
    ]},
    { id:'twopot', title:'Understanding the Two-Pot Retirement System', level:'Beginner', time:'7 min', intro:'Learn the purpose of the savings, retirement and vested components.', lessons:[
      ['The system began in 2024','South Africa’s Two-Pot Retirement System took effect on 1 September 2024. In general, retirement fund contributions after that date are split between a savings component and a retirement component. Earlier retirement savings are generally treated as the vested component, subject to the rules.'],
      ['Savings component','A portion of new contributions goes to the savings component. Access is restricted: generally, one withdrawal may be made in a tax year, subject to a minimum withdrawal amount and applicable tax. A withdrawal reduces money available for retirement.'],
      ['Retirement component','The retirement component is preserved for retirement and is generally not available for ordinary pre-retirement withdrawals. Rules can differ by fund and circumstances. Check your fund statement and confirm current requirements with your fund or an authorised adviser.']
    ], quiz:[
      ['When did the Two-Pot Retirement System take effect?', ['1 March 2020','1 September 2024','1 January 2025','1 April 2026'],1,'The system took effect on 1 September 2024.'],
      ['What is an important consequence of withdrawing from the savings component?', ['It increases the retirement balance','It has no effect on retirement','It reduces money that can remain invested for retirement','It automatically becomes tax-free'],2,'A withdrawal removes money that could otherwise remain invested for retirement.'],
      ['Where should you confirm your own component balances?', ['A social media post','Your retirement fund statement or fund administrator','A friend’s payslip','An online advert'],1,'Your fund statement and fund administrator provide information about your own fund.']
    ]}
  ];

  var extraQuestions = {
    interest: [
      ['If you save R1,000 and earn 5% simple interest for one year, how much interest do you earn?', ['R5','R50','R500','R1,050'],1,'5% of R1,000 is R50 for one year, before any fees or tax.'],
      ['What can happen when you only pay the minimum amount on a credit account?', ['You may pay more interest over time','The debt disappears immediately','Your interest rate becomes zero','The account becomes a savings account'],0,'A small repayment may leave a balance that continues to attract interest.'],
      ['What does an annual interest rate represent?', ['A rate for one day only','A rate expressed over a year','A once-off account fee','The number of years in a loan'],1,'Annual means the rate is expressed for a one-year period.'],
      ['Why can compound growth be useful when saving for a long time?', ['Interest can earn further interest','It removes all investment risk','It guarantees a fixed return everywhere','It means you pay no fees'],0,'When returns remain invested, future returns can be earned on earlier returns.'],
      ['A loan has a low monthly payment because the repayment period is much longer. What should you check?', ['Only the colour of the advert','The total amount payable over the full term','Only the first payment','Whether the lender has a mobile app'],1,'A longer term can mean more interest and a higher total repayment.'],
      ['What is the principal amount of a loan?', ['The original amount borrowed','The monthly service fee','The final interest amount','The borrower’s credit score'],0,'The principal is the original amount borrowed, before interest and fees.'],
      ['What is a fixed interest rate?', ['A rate that changes every hour','A rate that stays the same for an agreed period','A rate that is always zero','A rate charged only on savings'],1,'A fixed rate remains unchanged for the agreed fixed-rate period.']
    ],
    credit: [
      ['What is a credit report?', ['A record of your credit accounts and repayment history','A list of your school marks','A bank statement showing groceries only','A document that guarantees a loan'],0,'A credit report contains information about credit accounts and payment behaviour.'],
      ['Does a good credit score guarantee that a lender will approve your application?', ['Yes, always','No, lenders also assess affordability and other information','Only if you have a cellphone contract','Yes, if you apply online'],1,'Lenders consider more than a score, including income, expenses and affordability.'],
      ['What may happen if you miss repayments?', ['It can negatively affect your credit history','Your debt is cancelled','Your salary automatically increases','Your credit report is deleted'],0,'Missed payments may be recorded and can harm your credit profile.'],
      ['Why should you avoid applying for many credit accounts in a short time?', ['It may make lenders view you as higher risk','It automatically improves your score','It removes old accounts','It guarantees lower interest'],0,'Frequent applications may be considered when lenders assess risk.'],
      ['What does credit utilisation generally refer to?', ['How much of your available credit you are using','How many shops you visit','Your monthly electricity use','The number of bank branches nearby'],0,'Credit utilisation compares credit used with the credit available to you.'],
      ['How can you protect your credit information?', ['Share passwords with callers','Give your PIN to a person promising a better score','Keep personal details secure and verify who is contacting you','Post your account number publicly'],2,'Protecting personal and account information helps reduce fraud and identity theft.'],
      ['How often should you review your credit report?', ['Never','Regularly, so you can spot errors or unfamiliar accounts','Only after buying a car','Only when changing your cellphone'],1,'Regular checks can help you identify mistakes or possible fraud early.']
    ],
    tax: [
      ['What is taxable income?', ['Income used to calculate tax after applicable rules and deductions','Every amount in your bank account','Only money received as a gift','The total value of your household items'],0,'Taxable income is determined under tax rules after applicable inclusions and deductions.'],
      ['What is a tax year?', ['A period used for tax reporting','A twelve-month loan','The date you receive your payslip','A bank interest rate'],0,'A tax year is the period for which income and tax information is reported.'],
      ['What should you do if information on your tax return is incorrect?', ['Submit it without checking','Correct the information using the appropriate SARS process','Delete all your payslips','Ask a stranger to use your login'],1,'Tax returns should be accurate; use SARS channels to correct errors.'],
      ['What is an IRP5/IT3(a) certificate generally used for?', ['To show employment income and tax-related details','To apply for a passport','To register a vehicle','To open a stokvel'],0,'Employers issue these certificates with relevant remuneration and tax information.'],
      ['Does everyone pay the same amount of income tax?', ['Yes, regardless of income','No, tax depends on taxable income and applicable rules','Only people with bank accounts pay tax','Only students pay tax'],1,'Tax liability depends on income and the tax rules, including rates and rebates.'],
      ['Where should you confirm current tax rates and filing dates?', ['An old social media post','SARS official information','A random online message','A friend’s previous tax return'],1,'Tax rates and deadlines can change; use current official SARS guidance.'],
      ['Why is it important to keep proof of eligible expenses and donations?', ['They may be relevant when checking deductions or tax claims','They guarantee a refund','They replace an IRP5','They increase your salary'],0,'Supporting documents help substantiate information where tax rules allow a claim.']
    ],
    debt: [
      ['What is a budget useful for when managing debt?', ['It helps compare income, expenses and repayments','It guarantees that debt disappears','It replaces a credit agreement','It increases your credit limit'],0,'A budget helps you see what you can realistically afford.'],
      ['Which expense should usually be prioritised in a tight budget?', ['Essential needs such as food, housing and basic transport','Unplanned luxury shopping','A new entertainment subscription','Buying items to impress friends'],0,'Protect essential living costs while making a realistic repayment plan.'],
      ['What is a debt repayment due date?', ['The date a payment is required','The date a loan is automatically cancelled','The date interest stops forever','The date your salary must increase'],0,'Paying by the due date can help avoid late charges and negative payment records.'],
      ['What should you do before accepting a debt consolidation offer?', ['Compare fees, interest, term and total cost','Assume it is always cheaper','Ignore the agreement','Share your banking PIN'],0,'Consolidation may help in some cases, but the full cost and terms must be checked.'],
      ['What is an emergency fund intended for?', ['Unexpected necessary costs','Regular luxury purchases','Paying for every sale','Replacing all insurance automatically'],0,'An emergency fund can reduce the need to borrow for unexpected expenses.'],
      ['Which warning may indicate a risky loan offer?', ['Clear written terms','Pressure to pay an upfront fee to release a promised loan','A registered provider you can verify','Time to read the agreement'],1,'Be cautious of upfront-fee scams and pressure tactics. Verify the provider independently.'],
      ['What is debt review in South Africa?', ['A formal process for over-indebted consumers under the National Credit Act','A way to erase every debt immediately','A savings account','A credit score app'],0,'Debt review is a formal debt-relief process; get advice from a registered debt counsellor.']
    ],
    invest: [
      ['What is an investment return?', ['The gain or loss made on an investment','The amount of tax on groceries','A monthly bank fee','The number of accounts you own'],0,'Return measures how an investment has performed, including gains or losses.'],
      ['What is an investment time horizon?', ['How long you plan to keep money invested','The time a bank opens','The age of your cellphone','The date you last shopped'],0,'Your time horizon is the period before you expect to need the invested money.'],
      ['Why might money needed next month be unsuitable for a volatile investment?', ['There may not be enough time to recover from a market fall','Volatile investments never change value','All investments pay the same amount','It guarantees a profit'],0,'Short-term money may not have time to recover if the investment falls in value.'],
      ['What is inflation risk?', ['The risk that rising prices reduce what your money can buy','The risk of losing a bank card','The risk of a password being forgotten','The risk that interest rates are always zero'],0,'Inflation reduces purchasing power when prices rise faster than your money grows.'],
      ['What is a share?', ['A unit of ownership in a company','A type of tax return','A loan repayment date','A guaranteed savings balance'],0,'A share represents an ownership interest in a company.'],
      ['What is a unit trust?', ['A pooled investment where investors own units in a fund','A personal loan','A tax certificate','A bank card'],0,'A unit trust pools investors’ money into a portfolio managed according to its mandate.'],
      ['Why should you be cautious of investments promising very high guaranteed returns?', ['They may be scams or hide significant risks','They are always approved by government','They cannot lose money','They never charge fees'],0,'Promises that sound too good to be true deserve careful independent verification.']
    ],
    twopot: [
      ['What are the three components commonly referred to in the Two-Pot system?', ['Savings, retirement and vested components','Current, cheque and credit components','Tax, salary and bonus components','Loan, bond and card components'],0,'The framework includes savings and retirement components for relevant contributions, alongside vested rights.'],
      ['Can you freely withdraw the full retirement component before retirement for ordinary expenses?', ['Yes, at any time','No, it is generally preserved for retirement','Only on weekends','Yes, without any rules'],1,'The retirement component is generally preserved until retirement, subject to specific legal exceptions.'],
      ['Why might a savings-component withdrawal have tax consequences?', ['The withdrawal is generally taxable under the applicable rules','All withdrawals are tax-free','It is treated as a bank deposit','It cancels your tax number'],0,'Savings-component withdrawals are generally included in taxable income and taxed accordingly.'],
      ['What should you consider before making a withdrawal?', ['The immediate need, tax impact and effect on retirement savings','Only how quickly the money arrives','Whether a friend has withdrawn','The colour of the fund logo'],0,'A withdrawal can reduce long-term retirement savings and may create a tax liability.'],
      ['Does the Two-Pot system mean every retirement fund has identical rules for every member?', ['Yes, all details are identical','No, fund rules and personal circumstances can matter','Only people under 18 are affected','It applies only to bank savings'],1,'The broad framework applies, but fund rules and individual circumstances should be checked.'],
      ['What is the purpose of the retirement component?', ['To preserve money for retirement','To pay monthly shopping bills','To replace medical aid','To pay school fees every year'],0,'The retirement component is intended to support income in retirement.'],
      ['Who can help explain your fund-specific Two-Pot statement?', ['Your retirement fund or fund administrator','An unknown social media account','A shop cashier','A person asking for your PIN'],0,'Your fund or administrator can explain balances, processes and fund-specific information.']
    ]
  };
  topics.forEach(function (topic) {
    topic.quiz = topic.quiz.concat(extraQuestions[topic.id] || []);
    topic.time = '10–12 min';
  });

  /* ===================== Learning experience: catalogue, paths, modules, units ===================== */
  var $ = function (id) { return document.getElementById(id); };
  var esc = function (s) { return String(s).replace(/[&<>"']/g, function (c) { return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]; }); };
  var save = function () { try { localStorage.setItem(KEY, JSON.stringify(progress)); } catch (e) {} };
  progress.units = progress.units || {};

  var UNIT_XP = 10;
  var LEVELS = [
    { id:'Beginner',     n:1, path:'Money Foundations', umin:3, quizXp:100, goal:'Start from zero. Learn the words, the habits and the basics of interest, credit, tax, debt, investing and retirement.', who:'New to managing money, or want a solid refresher.' },
    { id:'Intermediate', n:2, path:'Wealth Builder',    umin:3, quizXp:150, goal:'Put a system in place. Budget with confidence, choose retirement and investment vehicles, protect yourself and plan a home purchase.', who:'You know the basics and want to build wealth on purpose.' },
    { id:'Expert',       n:3, path:'Wealth Strategist', umin:4, quizXp:200, goal:'Think like a planner. Allocate assets, manage tax, design retirement income, plan your estate and read the economy.', who:'You already invest and want to optimise and protect what you build.' }
  ];
  var RANKS = [[0,'Newcomer'],[150,'Saver'],[500,'Planner'],[1200,'Investor'],[2200,'Strategist'],[2900,'Wealth Master']];
  var TAGS = { interest:'Saving and borrowing', credit:'Debt and credit', tax:'Tax', debt:'Debt and credit', invest:'Investing', twopot:'Retirement' };
  var levelOf = function (name) { return LEVELS.filter(function (l) { return l.id === name; })[0]; };

  var courses = topics.concat(window.ACADEMY_EXTRA || []);
  courses.forEach(function (c, ci) {
    var L = levelOf(c.level);
    c.tag = c.tag || TAGS[c.id] || 'Money skills';
    c.units = c.lessons.length;
    c.mins = c.units * L.umin + Math.round(c.quiz.length / 2);
    c.xp = c.units * UNIT_XP + L.quizXp;
    // rotate the answer options so the right answer is not always in the same position
    c.quiz = c.quiz.map(function (q, qi) {
      var n = q[1].length, k = (qi + ci) % n;
      return [q[0], q[1].slice(k).concat(q[1].slice(0, k)), (q[2] - k + n) % n, q[3]];
    });
  });
  var byId = function (id) { return courses.filter(function (c) { return c.id === id; })[0]; };

  var ui = { view:'home', level:'All', status:'all', q:'', id:null, step:0, name:'' };
  var lastResults = {};

  var hasPassed = function (id) { return progress.completed.indexOf(id) >= 0 && Number(progress.scores[id]) >= 70; };
  var unitsDone = function (c) { return (progress.units[c.id] || []).length; };
  var unitDone = function (c, i) { return (progress.units[c.id] || []).indexOf(i) >= 0; };
  var status = function (c) { return hasPassed(c.id) ? 'done' : (unitsDone(c) || progress.attempts[c.id]) ? 'progress' : 'new'; };
  var coursePct = function (c) { return hasPassed(c.id) ? 100 : Math.round(unitsDone(c) / (c.units + 1) * 100); };
  var courseXp = function (c) { return unitsDone(c) * UNIT_XP + (hasPassed(c.id) ? levelOf(c.level).quizXp : 0); };
  var totalXp = function () { return courses.reduce(function (s, c) { return s + courseXp(c); }, 0); };
  var rankOf = function (xp) { var r = RANKS[0], nx = null; RANKS.forEach(function (x, i) { if (xp >= x[0]) { r = x; nx = RANKS[i + 1] || null; } }); return { name:r[1], next:nx }; };
  var passedCount = function () { return courses.filter(function (c) { return hasPassed(c.id); }).length; };
  var lvl = function (L) {
    var cs = courses.filter(function (c) { return c.level === L.id; });
    var done = cs.filter(function (c) { return hasPassed(c.id); }).length;
    return { cs:cs, done:done, total:cs.length, complete:done === cs.length,
      mins:cs.reduce(function (s, c) { return s + c.mins; }, 0), xp:cs.reduce(function (s, c) { return s + c.xp; }, 0),
      pct:Math.round(cs.reduce(function (s, c) { return s + coursePct(c); }, 0) / cs.length) };
  };
  // Higher levels unlock only when every course in the level below has been passed.
  var prevLevelOf = function (name) { return LEVELS[LEVELS.indexOf(levelOf(name)) - 1] || null; };
  var isLocked = function (name) { var pl = prevLevelOf(name); return !!pl && !lvl(pl).complete; };
  var hrs = function (m) { return m >= 60 ? (Math.round(m / 6) / 10) + ' hr' : m + ' min'; };
  var bars = function (L) { return '<span class="lx-bars lx-l' + L.n + '" aria-hidden="true"><i></i><i></i><i></i></span>'; };
  var badge = function (name) { var L = levelOf(name); return '<span class="lx-level lx-l' + L.n + '">' + bars(L) + esc(L.id) + '</span>'; };
  // Optional video for a unit: lesson = [title, text, { youtube:'VIDEO_ID', transcript:'...' }]
  var videoHTML = function (v, title) {
    if (!v || !/^[\w-]{11}$/.test(String(v.youtube || ''))) return '';
    var id = v.youtube, watch = 'https://www.youtube.com/watch?v=' + id;
    return '<figure class="lx-video"><div class="lx-video-frame"><iframe src="https://www.youtube-nocookie.com/embed/' + id + '?rel=0" title="Video: ' + esc(title) + '" loading="lazy" referrerpolicy="strict-origin-when-cross-origin" allow="accelerometer; encrypted-media; gyroscope; picture-in-picture; fullscreen" allowfullscreen></iframe></div>' +
      '<figcaption>Videos need an internet connection. Can\'t see it? <a href="' + watch + '" target="_blank" rel="noopener noreferrer">Watch on YouTube</a> or read the written unit below.</figcaption>' +
      (v.transcript ? '<details class="lx-transcript"><summary>Read the transcript</summary><p>' + esc(v.transcript) + '</p></details>' : '') + '</figure>';
  };
  var scrollTop = function () { var a = $('academyApp'); if (a && a.scrollIntoView) a.scrollIntoView({ block:'start' }); else window.scrollTo(0, 0); };

  /* ---------- catalogue ---------- */
  var cardHTML = function (c) {
    var s = status(c), p = coursePct(c), L = levelOf(c.level);
    var cta = s === 'done' ? 'Review' : s === 'progress' ? 'Continue' : 'Start', lk = isLocked(c.level), pl = prevLevelOf(c.level);
    return '<article class="lx-card lx-l' + L.n + (lk ? ' locked' : '') + '">' +
      '<div class="lx-card-top">' + badge(c.level) + '<span class="lx-tag">' + esc(c.tag) + '</span></div>' +
      '<h3>' + esc(c.title) + '</h3><p>' + esc(c.intro) + '</p>' +
      '<ul class="lx-meta"><li>' + c.units + ' units</li><li>' + c.mins + ' min</li><li>' + c.xp + ' XP</li></ul>' +
      '<div class="lx-card-foot"><div class="lx-statusline">' + (lk ? '<b>🔒 Locked</b>' : s === 'done' ? '<b class="lx-ok">✓ Completed' + (progress.scores[c.id] != null ? ' · ' + progress.scores[c.id] + '%' : '') + '</b>' : s === 'progress' ? '<b>' + p + '% complete</b>' : '<span>Not started</span>') +
      '</div><div class="prog" aria-hidden="true"><i style="width:' + p + '%"></i></div>' +
      (lk ? '<p class="lx-lockmsg">Pass every ' + esc(pl.id) + ' course to unlock.</p><button type="button" class="btn alt" disabled>🔒 Locked</button>' : '<button type="button" class="btn ' + (s === 'new' ? '' : 'alt') + '" data-lx-open="' + c.id + '" aria-label="' + cta + ': ' + esc(c.title) + '">' + cta + '</button>') + '</div></article>';
  };
  var filtered = function () {
    var q = ui.q.trim().toLowerCase();
    return courses.filter(function (c) {
      if (ui.level !== 'All' && c.level !== ui.level) return false;
      if (ui.status !== 'all' && status(c) !== ui.status) return false;
      if (q && (c.title + ' ' + c.intro + ' ' + c.tag + ' ' + c.lessons.map(function (l) { return l[0]; }).join(' ')).toLowerCase().indexOf(q) < 0) return false;
      return true;
    });
  };
  var drawGrid = function () {
    var g = $('lxGrid'); if (!g) return;
    var list = filtered();
    g.innerHTML = list.length ? list.map(cardHTML).join('') : '<div class="lx-empty"><b>No courses match.</b><p>Try a different search or clear the filters.</p><button type="button" class="btn alt" data-lx-clear>Clear filters</button></div>';
    var n = $('lxCount'); if (n) n.textContent = list.length + (list.length === 1 ? ' course' : ' courses');
  };

  /* ---------- home ---------- */
  var homeHTML = function () {
    var xp = totalXp(), rk = rankOf(xp), done = passedCount();
    var last = progress.last && byId(progress.last.id); if (last && isLocked(last.level)) last = null;
    var resume = last && !hasPassed(last.id) ? '<div class="lx-resume"><div><small>Pick up where you left off</small><b>' + esc(last.title) + '</b><span>' + coursePct(last) + '% complete</span></div><button type="button" class="btn" data-lx-open="' + last.id + '" data-lx-step="' + Math.min(progress.last.step || 0, last.units + 1) + '">Continue</button></div>' : '';
    var nextXp = rk.next ? (rk.next[0] - xp) + ' XP to ' + rk.next[1] : 'Top rank reached';

    var hero = '<div class="lx-hero"><div class="lx-hero-copy"><nav class="lx-crumb" aria-label="Breadcrumb"><span>MzansiWealth</span><i>›</i><span aria-current="page">Learn</span></nav>' +
      '<h1>Financial Literacy Academy</h1><p>Free, self-paced learning paths that take you from your first budget to estate planning. Short units, knowledge checks, XP and certificates, built for South Africans.</p>' +
      '<div class="lx-hero-actions"><a class="btn" href="#lxPaths" data-lx-jump="lxPaths">Choose a learning path</a><a class="btn alt" href="#lxCatalogue" data-lx-jump="lxCatalogue">Browse all courses</a></div></div>' +
      '<div class="lx-stats" role="group" aria-label="Your learning progress"><div class="lx-stat"><strong>' + xp + '</strong><small>XP earned</small></div><div class="lx-stat"><strong>' + done + '<em>/' + courses.length + '</em></strong><small>Courses passed</small></div>' +
      '<div class="lx-stat wide"><small>Your rank</small><strong>' + esc(rk.name) + '</strong><small>' + esc(nextXp) + '</small></div></div></div>';

    var paths = '<section id="lxPaths" class="lx-section"><div class="lx-sh"><h2>Learning paths</h2><p>Each path is a sequence of courses that builds one level of skill. Finish a path to earn a level badge and a demo certificate.</p></div><div class="lx-paths">' +
      LEVELS.map(function (L, i) {
        var s = lvl(L), prev = i ? lvl(LEVELS[i - 1]) : null;
        var cta = s.complete ? 'Review path' : s.pct ? 'Continue path' : 'Start path';
        var lkp = isLocked(L.id);
        return '<article class="lx-path lx-l' + L.n + (lkp ? ' locked' : '') + '"><div class="lx-path-head">' + bars(L) + '<small>Level ' + L.n + '</small></div><h3>' + esc(L.id) + ': ' + esc(L.path) + '</h3><p>' + esc(L.goal) + '</p>' +
          '<p class="lx-who"><b>Best for:</b> ' + esc(L.who) + '</p>' +
          '<ul class="lx-meta"><li>' + s.total + ' courses</li><li>' + hrs(s.mins) + '</li><li>' + s.xp + ' XP</li></ul>' +
          '<div class="lx-statusline"><b>' + s.done + ' of ' + s.total + ' passed</b><span>' + s.pct + '%</span></div><div class="prog" aria-hidden="true"><i style="width:' + s.pct + '%"></i></div>' +
          (lkp ? '<p class="lx-recommend">🔒 Locked. Pass every ' + esc(LEVELS[i - 1].id) + ' course to unlock this path.</p>' : '') +
          '<button type="button" class="btn ' + (s.complete ? 'alt' : '') + '" data-lx-level="' + L.id + '">' + (lkp ? 'View courses' : cta) + '</button></article>';
      }).join('') + '</div></section>';

    var chips = ['All'].concat(LEVELS.map(function (l) { return l.id; })).map(function (n) {
      var cnt = n === 'All' ? courses.length : courses.filter(function (c) { return c.level === n; }).length;
      return '<button type="button" class="lx-chip' + (ui.level === n ? ' on' : '') + '" data-lx-level="' + n + '" aria-pressed="' + (ui.level === n) + '">' + (n === 'All' ? 'All levels' : n) + ' <em>' + cnt + '</em></button>';
    }).join('');
    var catalogue = '<section id="lxCatalogue" class="lx-section"><div class="lx-sh"><h2>Course catalogue</h2></div>' +
      '<div class="lx-filters"><div class="lx-chips" role="group" aria-label="Filter by level">' + chips + '</div>' +
      '<div class="lx-search"><label class="sr" for="lxSearch">Search courses</label><input id="lxSearch" type="search" placeholder="Search courses, e.g. tax, bond, retirement" value="' + esc(ui.q) + '" autocomplete="off"></div>' +
      '<div class="lx-sel"><label class="sr" for="lxStatus">Progress</label><select id="lxStatus"><option value="all">Any progress</option><option value="new">Not started</option><option value="progress">In progress</option><option value="done">Completed</option></select></div></div>' +
      '<p class="lx-count" id="lxCount" aria-live="polite"></p><div class="lx-grid" id="lxGrid"></div></section>';

    var bd = [
      ['First step','Pass your first course quiz', done >= 1],
      ['Money Foundations','Complete the Beginner path', lvl(LEVELS[0]).complete],
      ['Wealth Builder','Complete the Intermediate path', lvl(LEVELS[1]).complete],
      ['Wealth Strategist','Complete the Expert path', lvl(LEVELS[2]).complete],
      ['Perfect score','Score 100% on a quiz', courses.some(function (c) { return hasPassed(c.id) && progress.scores[c.id] === 100; })],
      ['Academy graduate','Pass every course', done === courses.length]
    ];
    var ach = '<section class="lx-section"><div class="lx-sh"><h2>Achievements and certificates</h2></div><div class="lx-ach">' +
      bd.map(function (b) { return '<div class="lx-badge' + (b[2] ? ' on' : '') + '"><span aria-hidden="true">' + (b[2] ? '★' : '🔒') + '</span><b>' + esc(b[0]) + '</b><small>' + esc(b[1]) + '</small><em class="sr">' + (b[2] ? 'Earned' : 'Locked') + '</em></div>'; }).join('') + '</div>' +
      '<div class="card lx-cert"><h3>Demo certificates</h3><p class="hint">Pass every course in a level to unlock its certificate. Certificates are for personal learning only and are not accredited qualifications.</p>' +
      '<div class="fld"><label for="lxCertName">Full name for certificate</label><input id="lxCertName" type="text" maxlength="80" autocomplete="name" placeholder="Enter your full name" value="' + esc(ui.name) + '"></div><div class="lx-cert-btns">' +
      LEVELS.map(function (L) { var ok = lvl(L).complete; return '<button type="button" class="btn ' + (ok ? '' : 'alt') + '" data-lx-cert="' + L.id + '" ' + (ok ? '' : 'disabled') + '>' + (ok ? 'Print ' : 'Locked: ') + esc(L.id) + ' certificate</button>'; }).join('') + '</div></div></section>';

    return resume + hero + paths + catalogue + ach;
  };

  /* ---------- course module ---------- */
  var stepsOf = function (c) { return ['Introduction'].concat(c.lessons.map(function (l) { return l[0]; })).concat(['Knowledge check', 'Summary']); };
  var nextCourse = function (c) {
    var same = courses.filter(function (x) { return x.level === c.level && !hasPassed(x.id) && x.id !== c.id; })[0];
    if (same) return same;
    var li = LEVELS.indexOf(levelOf(c.level));
    return courses.filter(function (x) { return LEVELS.indexOf(levelOf(x.level)) > li && !hasPassed(x.id); })[0] || null;
  };

  var courseHTML = function (c) {
    var n = c.units, step = Math.max(0, Math.min(ui.step, n + 2)), steps = stepsOf(c), passed = hasPassed(c.id), L = levelOf(c.level);
    if (step === n + 2 && !passed) step = n + 1;
    ui.step = step;
    var done = function (i) { return i === 0 ? (unitsDone(c) > 0 || step > 0) : i <= n ? unitDone(c, i - 1) : passed; };
    var side = steps.map(function (name, i) {
      var locked = i === n + 2 && !passed, isDone = i === n + 2 ? passed : done(i);
      return '<li><button type="button" class="lx-step' + (i === step ? ' on' : '') + (isDone ? ' done' : '') + '" ' + (locked ? 'disabled' : 'data-lx-step="' + i + '"') + (i === step ? ' aria-current="step"' : '') + '><span class="lx-dot">' + (isDone ? '✓' : locked ? '🔒' : i === n + 1 ? '?' : i) + '</span><span>' + esc(name) + (i >= 1 && i <= n && c.lessons[i - 1][2] && c.lessons[i - 1][2].youtube ? ' <small class="lx-vid" title="Includes a video">▶ video</small>' : '') + '</span></button></li>';
    }).join('');
    var pct = coursePct(c);

    var body = '', foot = '';
    var prevBtn = step > 0 ? '<button type="button" class="btn alt" data-lx-step="' + (step - 1) + '">← Previous</button>' : '<span></span>';
    if (step === 0) {
      var prevLevel = LEVELS[LEVELS.indexOf(L) - 1], gate = prevLevel && !lvl(prevLevel).complete;
      body = '<h2>Introduction</h2><p class="lead">' + esc(c.intro) + '</p>' +
        '<div class="lx-learn"><h3>In this module you will</h3><ul>' + c.lessons.map(function (l) { return '<li>' + esc(l[0]) + '</li>'; }).join('') + '<li>Check what you learned with a ' + c.quiz.length + '-question knowledge check</li></ul></div>' +
        '<dl class="lx-facts"><div><dt>Level</dt><dd>' + esc(c.level) + '</dd></div><div><dt>Time</dt><dd>' + c.mins + ' minutes</dd></div><div><dt>Units</dt><dd>' + n + ' + knowledge check</dd></div><div><dt>XP</dt><dd>' + c.xp + '</dd></div><div><dt>Pass mark</dt><dd>70%</dd></div></dl>' +
        (gate ? '<div class="lx-note"><b>Recommended first:</b> this is an ' + esc(c.level) + ' course. If the basics feel new, finish the ' + esc(prevLevel.id) + ' path first. You can still start here whenever you like.</div>' : '');
      foot = prevBtn + '<button type="button" class="btn" data-lx-next>' + (unitsDone(c) ? 'Continue' : 'Start module') + ' →</button>';
    } else if (step <= n) {
      var l = c.lessons[step - 1];
      body = '<p class="lx-kicker">Unit ' + step + ' of ' + n + ' · about ' + L.umin + ' min</p><h2>' + esc(l[0]) + '</h2>' + videoHTML(l[2], l[0]) + '<p class="lx-text">' + esc(l[1]) + '</p>' +
        '<div class="lx-keep"><b>Remember</b><p>Educational content only. Rules, limits and rates change, so confirm current figures with SARS, the FSCA, SARB or your provider before you act.</p></div>';
      foot = prevBtn + '<button type="button" class="btn" data-lx-next>' + (step < n ? 'Next unit: ' + esc(steps[step + 1]) : 'Go to knowledge check') + ' →</button>';
    } else if (step === n + 1) {
      var used = Number(progress.attempts[c.id] || 0), left = Math.max(0, MAX_ATTEMPTS - used), locked = !passed && left === 0, r = lastResults[c.id];
      body = '<h2>Knowledge check</h2><p class="lead">Answer all ' + c.quiz.length + ' questions. You need at least 70% to pass this course.</p>' +
        '<p class="academy-attempts"><b>Attempts allowed: ' + MAX_ATTEMPTS + '</b> · Attempts used: ' + used + ' · Attempts remaining: ' + left + '</p>' +
        (passed ? '<p class="academy-feedback good">You passed this course with ' + progress.scores[c.id] + '%. Well done!</p>' : '') +
        (locked ? '<p class="academy-feedback bad">You have used all attempts for this course.</p>' : '') +
        (r ? '<section class="academy-memo" id="lxMemo" tabindex="-1"><h3>Quiz memo and answer guide</h3><p><b>Your score: ' + r.score + '%.</b> ' + (r.score >= 70 ? 'Course passed!' : 'Review the memo and try again.') + '</p>' + c.quiz.map(function (q, i) { return '<article class="academy-memo-item"><b>' + (i + 1) + '. ' + esc(q[0]) + '</b><p>Correct answer: <strong>' + esc(q[1][q[2]]) + '</strong></p><p>' + esc(q[3]) + '</p></article>'; }).join('') + '</section>' : '') +
        (passed ? '' : c.quiz.map(function (q, i) { return '<fieldset class="academy-question"><legend>' + (i + 1) + '. ' + esc(q[0]) + '</legend>' + q[1].map(function (o, j) { return '<label class="academy-option"><input type="radio" name="aq-' + c.id + '-' + i + '" value="' + j + '"> ' + esc(o) + '</label>'; }).join('') + '<p class="academy-feedback" id="academy-feedback-' + i + '" aria-live="polite"></p></fieldset>'; }).join('')) +
        '<p id="academyResult" class="hint" aria-live="polite"></p>';
      foot = prevBtn + (passed ? '<button type="button" class="btn" data-lx-step="' + (n + 2) + '">View summary →</button>' : '<button class="btn" id="academySubmit" type="button" ' + (locked ? 'disabled' : '') + '>Submit quiz</button>');
    } else {
      var nx = nextCourse(c), xpGot = courseXp(c);
      body = '<div class="lx-trophy" aria-hidden="true">★</div><h2>Module complete</h2><p class="lead">You passed <b>' + esc(c.title) + '</b> with ' + progress.scores[c.id] + '%.</p>' +
        '<dl class="lx-facts"><div><dt>XP from this course</dt><dd>' + xpGot + '</dd></div><div><dt>Total XP</dt><dd>' + totalXp() + '</dd></div><div><dt>Level progress</dt><dd>' + lvl(L).done + ' of ' + lvl(L).total + ' ' + esc(L.id) + ' courses</dd></div></dl>' +
        '<div class="lx-learn"><h3>What you learned</h3><ul>' + c.lessons.map(function (l) { return '<li>' + esc(l[0]) + '</li>'; }).join('') + '</ul></div>' +
        (lvl(L).complete ? '<div class="lx-note ok"><b>' + esc(L.id) + ' path complete!</b> Your demo certificate is ready on the Academy home page.</div>' : '') +
        (nx ? '<div class="lx-nextcard"><small>Up next</small><b>' + esc(nx.title) + '</b><span>' + esc(nx.level) + ' · ' + nx.mins + ' min</span><button type="button" class="btn" data-lx-open="' + nx.id + '">Start next course</button></div>' : '<div class="lx-note ok"><b>You have passed every course.</b> Congratulations, Academy graduate!</div>');
      foot = prevBtn + '<button type="button" class="btn alt" data-lx-home>Back to catalogue</button>';
    }

    return '<nav class="lx-crumb dark" aria-label="Breadcrumb"><button type="button" data-lx-home>Learn</button><i>›</i><button type="button" data-lx-level="' + c.level + '">' + esc(c.level) + '</button><i>›</i><span aria-current="page">' + esc(c.title) + '</span></nav>' +
      '<header class="lx-mhead lx-l' + L.n + '"><div>' + badge(c.level) + '<h1>' + esc(c.title) + '</h1><ul class="lx-meta"><li>' + c.mins + ' min</li><li>' + (n + 1) + ' parts</li><li>' + c.xp + ' XP</li><li>' + esc(c.tag) + '</li></ul></div>' +
      '<div class="lx-mprog"><div class="lx-statusline"><b>' + (passed ? 'Completed' : pct + '% complete') + '</b></div><div class="prog" aria-hidden="true"><i style="width:' + pct + '%"></i></div></div></header>' +
      '<div class="lx-module"><aside class="lx-side card" aria-label="In this module"><h2>In this module</h2><ol class="lx-steps">' + side + '</ol></aside>' +
      '<div class="lx-main card" aria-live="polite">' + body + '<div class="lx-foot">' + foot + '</div></div></div>';
  };

  /* ---------- draw ---------- */
  var draw = function () {
    var app = $('academyApp'); if (!app) return;
    var c = ui.view === 'course' ? byId(ui.id) : null;
    if (ui.view === 'course' && !c) ui.view = 'home';
    app.innerHTML = ui.view === 'course' ? courseHTML(c) : homeHTML();
    if (ui.view === 'home') { var sel = $('lxStatus'); if (sel) sel.value = ui.status; drawGrid(); }
  };
  var openCourse = function (id, step) {
    var c = byId(id); if (!c || isLocked(c.level)) return;
    ui.view = 'course'; ui.id = id;
    ui.step = step != null ? Number(step) : (unitsDone(c) && !hasPassed(c.id) ? Math.min(unitsDone(c) + 1, c.units + 1) : 0);
    progress.last = { id:id, step:ui.step }; save(); draw(); scrollTop();
  };
  var goStep = function (s) {
    var c = byId(ui.id); if (!c) return;
    ui.step = s; progress.last = { id:c.id, step:s }; save(); draw(); scrollTop();
  };
  var markUnit = function (c, i) {
    var a = progress.units[c.id] = progress.units[c.id] || [];
    if (a.indexOf(i) < 0) a.push(i);
  };

  document.addEventListener('click', function (e) {
    if (!e.target.closest) return;
    var el;
    if ((el = e.target.closest('[data-lx-jump]'))) { e.preventDefault(); var t0 = $(el.getAttribute('data-lx-jump')); if (t0) t0.scrollIntoView({ behavior:'smooth', block:'start' }); return; }
    if ((el = e.target.closest('[data-lx-open]'))) { openCourse(el.getAttribute('data-lx-open'), el.getAttribute('data-lx-step')); return; }
    if (e.target.closest('[data-lx-home]')) { ui.view = 'home'; draw(); scrollTop(); return; }
    if (e.target.closest('[data-lx-clear]')) { ui.level = 'All'; ui.status = 'all'; ui.q = ''; draw(); return; }
    if ((el = e.target.closest('[data-lx-level]'))) {
      ui.level = el.getAttribute('data-lx-level');
      var wasCourse = ui.view === 'course'; ui.view = 'home'; draw();
      var cat = $('lxCatalogue'); if (cat && (wasCourse || el.classList.contains('btn'))) cat.scrollIntoView({ behavior:'smooth', block:'start' });
      return;
    }
    if ((el = e.target.closest('[data-lx-step]')) && ui.view === 'course') { if (!el.disabled) goStep(Number(el.getAttribute('data-lx-step'))); return; }
    if (e.target.closest('[data-lx-next]')) {
      var c0 = byId(ui.id); if (!c0) return;
      if (ui.step >= 1 && ui.step <= c0.units) markUnit(c0, ui.step - 1);
      goStep(ui.step + 1); return;
    }
    if ((el = e.target.closest('[data-lx-cert]'))) { printCertificate(el.getAttribute('data-lx-cert')); return; }
    if (e.target.id === 'academySubmit') submitQuiz();
  });
  document.addEventListener('input', function (e) {
    if (e.target.id === 'lxSearch') { ui.q = e.target.value; drawGrid(); }
    if (e.target.id === 'lxCertName') ui.name = e.target.value;
  });
  document.addEventListener('change', function (e) {
    if (e.target.id === 'lxStatus') { ui.status = e.target.value; drawGrid(); }
  });

  function submitQuiz() {
    var x = byId(ui.id), score = 0, unanswered = false;
    if (!x) return;
    var used = Number(progress.attempts[x.id] || 0);
    if (hasPassed(x.id)) { $('academyResult').textContent = 'You have already passed this course.'; return; }
    if (used >= MAX_ATTEMPTS) { $('academyResult').textContent = 'You have used all attempts for this course.'; draw(); return; }
    x.quiz.forEach(function (q, i) {
      var chosen = document.querySelector('input[name="aq-' + x.id + '-' + i + '"]:checked');
      var fb = $('academy-feedback-' + i);
      if (!chosen) { unanswered = true; fb.textContent = 'Please choose an answer.'; fb.className = 'academy-feedback warn'; return; }
      if (+chosen.value === q[2]) score++;
    });
    if (unanswered) { $('academyResult').textContent = 'Please answer every question before submitting.'; return; }
    progress.attempts[x.id] = used + 1;
    var pct = Math.round(score / x.quiz.length * 100); progress.scores[x.id] = pct;
    if (pct >= 70 && progress.completed.indexOf(x.id) < 0) progress.completed.push(x.id);
    if (pct < 70) progress.completed = progress.completed.filter(function (id) { return id !== x.id; });
    // a pass also counts every unit as read
    if (pct >= 70) for (var i = 0; i < x.units; i++) markUnit(x, i);
    lastResults[x.id] = { score: pct, correct: score };
    save(); draw();
    var memo = $('lxMemo'); if (memo) { memo.scrollIntoView({ block:'start' }); memo.focus({ preventScroll:true }); }
  }

  function printCertificate(levelId) {
    var L = levelOf(levelId); if (!L) return;
    var s = lvl(L);
    if (!s.complete) { alert('Pass every ' + L.id + ' course before printing this certificate.'); draw(); return; }
    var learnerName = ($('lxCertName') && $('lxCertName').value || ui.name || '').trim();
    if (!learnerName) { alert('Please enter your full name before printing the demo certificate.'); if ($('lxCertName')) $('lxCertName').focus(); return; }
    var w = window.open('', '_blank'); if (!w) { alert('Please allow pop-ups to print your certificate.'); return; }
    var date = new Date().toLocaleDateString();
    var pathName = L.id + ': ' + L.path, count = s.total;
    w.document.write(`<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>MzansiWealth ${esc(L.id)} Demo Certificate</title><style>*{box-sizing:border-box}body{margin:0;padding:34px;background-color:#f6efe4;background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='28' height='28' viewBox='0 0 28 28'%3E%3Cpath d='M14 2 26 14 14 26 2 14z' fill='none' stroke='%23e0a526' stroke-opacity='.16' stroke-width='1.5'/%3E%3Ccircle cx='14' cy='14' r='2' fill='%23c4572b' fill-opacity='.16'/%3E%3C/svg%3E");color:#2b1d15;font-family:Segoe UI,Arial,sans-serif}.cert{position:relative;overflow:hidden;max-width:900px;min-height:650px;margin:3vh auto;padding:58px 64px;text-align:center;background:#fffdf8;border:1px solid #e6d8c3;border-radius:14px;box-shadow:0 14px 38px rgba(42,26,20,.12)}.pattern{height:16px;margin:-58px -64px 38px;background:repeating-linear-gradient(90deg,#c4572b 0 14px,#e0a526 14px 22px,#2e7d4f 22px 36px,#2a1a14 36px 42px,#1f6f8b 42px 56px,#e0a526 56px 64px)}.brand{font-weight:800;letter-spacing:4px;color:#2a1a14}.mark{display:inline-grid;place-items:center;width:34px;height:34px;margin-right:8px;border-radius:7px;vertical-align:middle;color:#fff;background:conic-gradient(from 45deg,#c4572b 0 25%,#e0a526 0 50%,#2e7d4f 0 75%,#1f6f8b 0)}.eyebrow{margin-top:34px;color:#1f6f8b;font-weight:700;letter-spacing:2px;text-transform:uppercase}.line{height:3px;width:62%;margin:26px auto;background:linear-gradient(90deg,#c4572b,#e0a526,#2e7d4f,#1f6f8b)}h1{font-family:Trebuchet MS,Arial,sans-serif;font-size:clamp(32px,5vw,48px);line-height:1.1;margin:16px 0;color:#2a1a14}h2{font-size:23px;font-weight:500;color:#43271c}p{font-size:17px;line-height:1.65}.learner{display:inline-block;min-width:60%;margin:12px auto;padding:10px 22px;border-bottom:2px solid #e0a526;font:700 32px Trebuchet MS,Arial,sans-serif;color:#1f6f8b}.demo{display:inline-block;margin:24px auto 10px;padding:12px 20px;border:2px solid #c4572b;border-radius:8px;color:#8d321c;font-weight:800;letter-spacing:.6px}.note{max-width:680px;margin:12px auto 0;color:#6b5a4c;font-size:12px}.footer{margin-top:34px;color:#6b5a4c;font-size:12px}.pattern.bottom{position:absolute;bottom:0;left:0;right:0;margin:0}@media(max-width:600px){body{padding:12px}.cert{padding:38px 22px;min-height:0}.pattern{margin:-38px -22px 30px}.learner{min-width:90%;font-size:25px}}@media print{body{padding:0;background-color:#f6efe4!important;-webkit-print-color-adjust:exact;print-color-adjust:exact}.cert{max-width:none;min-height:100vh;margin:0;border-radius:0;box-shadow:none;page-break-inside:avoid}@page{size:A4 landscape;margin:10mm}}</style></head><body><main class="cert"><div class="pattern"></div><div class="brand"><span class="mark">✦</span>MZANSIWEALTH</div><div class="eyebrow">Financial Literacy Academy · ${esc(L.id)} Level</div><h1>Certificate of Completion</h1><div class="line"></div><p>This demo certificate is presented to</p><div class="learner">${esc(learnerName)}</div><p>for completing the <b>${esc(pathName)}</b> learning path (${count} courses) in the MzansiWealth Financial Literacy Academy.</p><div class="line"></div><p><b>Completed:</b> ${esc(date)}</p><div class="demo">DEMO CERTIFICATE — NOT AN OFFICIAL OR ACCREDITED QUALIFICATION</div><p class="note">This certificate is for demonstration and personal learning purposes only. It is not issued by an accredited education provider, does not represent a recognised qualification, and is not financial advice.</p><div class="footer">Smarter money. Better living.</div><div class="pattern bottom"></div></main><script>window.onload=function(){window.print();};<\/script></body></html>`);
    w.document.close();
  }

  window.RW_academyRedraw = draw;
  window.RW_academy = { courses: courses, progress: progress, ui: ui, open: openCourse };
  document.addEventListener('DOMContentLoaded', draw);
  draw();
}());
