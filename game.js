'use strict';
const $ = id => document.getElementById(id);
const state = { prediction: '', tested: new Set(), score: 0 };
const model = window.IrthPhysics;
function scene(step, title, story, choices, feedback='') {
  $('bar').style.width = (step * 20) + '%';
  $('chapter').textContent = 'الفصل الأول · ' + step + ' / 5';
  $('title').textContent = title;
  $('story').textContent = story;
  $('feedback').textContent = feedback;
  $('visual').hidden = true;
  $('evidence').replaceChildren();
  $('choices').replaceChildren();
  choices.forEach(([label, action]) => {
    const b = document.createElement('button');
    b.textContent = label; b.addEventListener('click', action);
    $('choices').append(b);
  });
}
function reset() {
  state.prediction = ''; state.tested.clear(); state.score = 0;
  scene(1,'قبل وصول المطر','عليك نقل القمح عبر النهر. عند الورشة، ترى سفينة من الفولاذ تطفو فوق الماء، بينما قطعة من المعدن تغرق. ماذا تفعل؟',[
    ['أسأل الصانعة: لماذا لا تغرق السفينة؟', predict],
    ['أواصل تسليم الشحنة', () => scene(1,'تم تسليم الشحنة','أتممت عملك. لكن السؤال عن السفينة بقي دون إجابة. يمكنك العودة إلى الورشة عندما تريد.', [['أعود لأستكشف', predict]])]
  ]);
}
function predict() {
  scene(2,'ضع فرضيتك','تعطيك الصانعة قطعتين لهما نفس كتلة الفولاذ: 2 كغ. الأولى صفيحة مصمتة، والثانية على شكل قارب مجوف. أيهما سيطفو؟', [
    ['القارب وحده', () => choose('hull')],
    ['كلاهما', () => choose('both')],
    ['كلاهما يغرق', () => choose('neither')]
  ]);
}
function choose(p) { state.prediction = p; state.tested.clear(); experiment(); }
function card(text) { const item = document.createElement('div'); item.className='evidence'; item.textContent=text; $('evidence').append(item); }
function show(shape, cargo=0) {
  const result = model.evaluate(shape,cargo);
  $('visual').hidden=false;
  $('object').className= (shape==='hull'?'hull ':'')+(result.floats?'':'sunk');
  $('result-label').textContent = result.floats?'يطفو':'يغرق أو يغمره الماء';
}
function experiment(last) {
  const options = [
    ['اختبر الصفيحة', () => { state.tested.add('plate'); experiment('plate'); }],
    ['اختبر القارب المجوف', () => { state.tested.add('hull'); experiment('hull'); }]
  ];
  if(state.tested.size===2) options.push(['قارن الأدلة', explain]);
  scene(3,'اختبر الفرضية','الكتلة ثابتة. غيّر الشكل وحده، وسجّل ما يحدث لكل قطعة. اختبر القطعتين قبل الانتقال.',options);
  if(last) show(last);
  for(const shape of state.tested) {
    const r=model.evaluate(shape);
    card((shape==='plate'?'الصفيحة':'القارب')+' · الكتلة '+r.mass+' كغ · أقصى إزاحة '+r.capacity.toFixed(2)+' لتر · '+(r.floats?'يطفو':'يغرق'));
  }
}
function explain() {
  scene(4,'ماذا تقول الأدلة؟','القارب يطفو رغم أن كتلة الفولاذ متساوية. ما التفسير الأقرب إلى نتائج التجربة؟', [
    ['الشكل المجوف يسمح بإزاحة كمية أكبر من الماء.', () => { state.score=1; transfer(true); }],
    ['الفولاذ في القارب أخف من فولاذ الصفيحة.', () => transfer(false)],
    ['وجود الماء وحده يجعل كل الأجسام تطفو.', () => transfer(false)]
  ],state.prediction==='hull'?'توافقت فرضيتك مع الملاحظة. الآن فسّر السبب.':'خالف الدليل توقعك الأول. تعديل الفرضية جزء من التفكير العلمي.');
}
function transfer(correct) {
  scene(5,'مهمة جديدة: نقل القمح','القارب كتلته 2 كغ، وأقصى كمية ماء يمكنه إزاحتها قبل أن يُغمر هي 6 لترات. في نموذجنا المبسط، أي حمولة تصلح؟',[
    ['3 كغ', () => finish(3)],['4 كغ', () => finish(4)],['5 كغ', () => finish(5)]
  ],correct?'أحسنت. استخدم الدليل في موقف جديد.':'الكتلة لم تتغير؛ الشكل هو الذي زاد أقصى إزاحة للماء.');
}
function finish(cargo) {
  const r=model.evaluate('hull',cargo);
  scene(5,r.floats?'وصل القمح!':'راجع اختيارك','الكتلة الكلية '+r.mass+' كغ، والحد الأقصى في هذه المحاكاة '+r.maxSupportedMass+' كغ. يجب أن تكون الكتلة أقل من هذا الحد حتى تبقى حافة القارب فوق الماء.',[
    [r.floats?'أعد المغامرة':'جرّب حمولة أخرى',r.floats?reset:()=>transfer(state.score===1)]
  ],r.floats?'استخدمت الدليل لحل مشكلة جديدة.':'تعرّفت على حد النموذج: لا يكفي أن تطفو السفينة فارغة.');
  show('hull',cargo);
}
$('restart').addEventListener('click',reset);
reset();
