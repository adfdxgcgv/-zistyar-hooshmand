
'use client';

import { useState } from 'react';

const chapters = [
  'فصل ۱: دنیای زنده',
  'فصل ۲: گوارش و جذب مواد',
  'فصل ۳: تبادلات گازی',
  'فصل ۴: گردش مواد در بدن',
  'فصل ۵: تنظیم اسمزی و دفع مواد زائد',
  'فصل ۶: از یاخته تا گیاه',
  'فصل ۷: جذب و انتقال مواد در گیاهان',
];

const questions = [
  {
    q: 'وظیفه اصلی میتوکندری چیست؟',
    options: ['ساخت پروتئین', 'تولید انرژی قابل استفاده سلول', 'ذخیره اطلاعات وراثتی', 'ساخت چربی'],
    answer: 1,
    explain: 'میتوکندری محل اصلی انجام مراحل هوازی تنفس یاخته‌ای و تولید بخش زیادی از ATP در سلول است.',
  },
  {
    q: 'بیشترین جذب مواد غذایی در کدام بخش دستگاه گوارش انجام می‌شود؟',
    options: ['معده', 'مری', 'روده باریک', 'دهان'],
    answer: 2,
    explain: 'روده باریک به دلیل داشتن سطح جذب گسترده، محل اصلی جذب مواد غذایی گوارش‌یافته است.',
  },
  {
    q: 'واحد ساختاری و عملکردی بدن جانداران چیست؟',
    options: ['بافت', 'اندام', 'یاخته', 'دستگاه'],
    answer: 2,
    explain: 'یاخته کوچک‌ترین واحد زنده‌ای است که فعالیت‌های حیاتی را انجام می‌دهد.',
  },
];

const answers = [
  {
    keys: ['میتوکندری', 'انرژی'],
    answer: 'میتوکندری یکی از اندامک‌های یاخته است. این اندامک در تنفس یاخته‌ای نقش دارد و بخش زیادی از انرژی قابل استفاده سلول را به شکل ATP فراهم می‌کند.',
  },
  {
    keys: ['ریبوزوم', 'پروتئین'],
    answer: 'ریبوزوم محل ساخت پروتئین در یاخته است. ریبوزوم‌ها می‌توانند آزاد در سیتوپلاسم یا متصل به شبکه آندوپلاسمی زبر باشند.',
  },
  {
    keys: ['هسته', 'dna'],
    answer: 'هسته در بسیاری از یاخته‌های یوکاریوتی قرار دارد و ماده وراثتی یا DNA را در خود جای می‌دهد. هسته در تنظیم فعالیت‌های یاخته نقش مهمی دارد.',
  },
  {
    keys: ['روده باریک', 'جذب'],
    answer: 'روده باریک محل اصلی جذب مواد غذایی گوارش‌یافته است. چین‌ها، پرزها و ریزپرزها سطح جذب را افزایش می‌دهند.',
  },
  {
    keys: ['گلبول قرمز', 'هموگلوبین'],
    answer: 'گلبول‌های قرمز خون دارای هموگلوبین هستند. هموگلوبین به جابه‌جایی اکسیژن در خون کمک می‌کند.',
  },
];

export default function Home() {
  const [question, setQuestion] = useState('');
  const [response, setResponse] = useState('');
  const [chapter, setChapter] = useState(chapters[0]);
  const [current, setCurrent] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);
  const [section, setSection] = useState('خانه');

  const askQuestion = () => {
    if (!question.trim()) {
      setResponse('لطفاً ابتدا سؤال خود را بنویس.');
      return;
    }

    const q = question.toLowerCase();
    const found = answers.find(item =>
      item.keys.some(key => q.includes(key))
    );

    setResponse(
      found
        ? found.answer
        : 'برای این سؤال هنوز پاسخ آماده‌ای در بانک آموزشی سایت ثبت نشده است. در نسخه‌های بعدی بانک پرسش‌ها را گسترش می‌دهیم.'
    );
  };

  const nextQuestion = () => {
    if (selected === null) return;

    if (selected === questions[current].answer) {
      setScore(score + 1);
    }

    if (current === questions.length - 1) {
      setFinished(true);
    } else {
      setCurrent(current + 1);
      setSelected(null);
    }
  };

  const restartQuiz = () => {
    setCurrent(0);
    setSelected(null);
    setScore(0);
    setFinished(false);
  };

  const card = {
    background: 'white',
    padding: '20px',
    borderRadius: '16px',
    marginBottom: '18px',
    boxShadow: '0 3px 12px #0000000c',
  };

  const btn = {
    background: '#15803d',
    color: 'white',
    border: 'none',
    padding: '12px 20px',
    borderRadius: '10px',
    fontSize: '15px',
    cursor: 'pointer',
  };

  return (
    <main style={{
      minHeight: '100vh',
      background: '#f0fdf4',
      direction: 'rtl',
      fontFamily: 'Tahoma, sans-serif',
      padding: '18px',
      color: '#164e32',
      maxWidth: '850px',
      margin: 'auto',
    }}>
      <header style={{
        background: '#166534',
        color: 'white',
        padding: '25px 15px',
        borderRadius: '18px',
        textAlign: 'center',
      }}>
        <h1>🧬 زیست‌یار هوشمند</h1>
        <p>همراه یادگیری زیست‌شناسی دهم تجربی</p>
      </header>

      <nav style={{
        display: 'flex',
        flexWrap: 'wrap',
        gap: '8px',
        margin: '18px 0',
      }}>
        {['خانه', 'پرسش و پاسخ', 'فصل‌ها', 'آزمون'].map(item => (
          <button
            key={item}
            onClick={() => setSection(item)}
            style={{
              ...btn,
              background: section === item ? '#166534' : '#86a98f',
            }}
          >
            {item}
          </button>
        ))}
      </nav>

      {section === 'خانه' && (
        <>
          <section style={{ ...card, textAlign: 'center' }}>
            <h2>به زیست‌یار خوش آمدی!</h2>
            <p>زیست‌شناسی را ساده‌تر، عمیق‌تر و هوشمندانه‌تر یاد بگیر.</p>
            <p>📚 آموزش | 🔬 پرسش و پاسخ | 📝 آزمون</p>
          </section>

          <section style={card}>
            <h3>امکانات سایت</h3>
            <p>🔬 پرسش و پاسخ آموزشی</p>
            <p>📖 آشنایی با فصل‌های کتاب</p>
            <p>📝 آزمون چهارگزینه‌ای</p>
            <p>💡 پاسخ تشریحی و آموزشی</p>
          </section>
        </>
      )}

      {section === 'پرسش و پاسخ' && (
        <section style={card}>
          <h2>🔬 دستیار پرسش و پاسخ</h2>
          <p>سؤال زیست‌شناسی خود را وارد کن:</p>
          <textarea
            value={question}
            onChange={e => setQuestion(e.target.value)}
            placeholder="مثلاً وظیفه میتوکندری چیست؟"
            style={{
              width: '100%',
              minHeight: '110px',
              padding: '12px',
              borderRadius: '10px',
              border: '1px solid #86a98f',
              boxSizing: 'border-box',
              fontSize: '16px',
              direction: 'rtl',
            }}
          />
          <button style={{ ...btn, marginTop: '12px' }} onClick={askQuestion}>
            ارسال سؤال
          </button>
          {response && (
            <div style={{
              background: '#f0fdf4',
              padding: '15px',
              borderRadius: '10px',
              marginTop: '18px',
              lineHeight: '2',
            }}>
              <strong>پاسخ آموزشی:</strong>
              <p>{response}</p>
            </div>
          )}
        </section>
      )}

      {section === 'فصل‌ها' && (
        <section style={card}>
          <h2>📚 فصل‌های زیست‌شناسی دهم</h2>
          <select
            value={chapter}
            onChange={e => setChapter(e.target.value)}
            style={{
              width: '100%',
              padding: '13px',
              borderRadius: '10px',
              fontSize: '16px',
              marginTop: '10px',
            }}
          >
            {chapters.map(item => (
              <option key={item}>{item}</option>
            ))}
          </select>
          <div style={{
            background: '#f0fdf4',
            padding: '15px',
            borderRadius: '10px',
            marginTop: '18px',
          }}>
            <h3>{chapter}</h3>
            <p>محتوای آموزشی این فصل در مرحله بعد به سایت اضافه خواهد شد.</p>
          </div>
        </section>
      )}

      {section === 'آزمون' && (
        <section style={card}>
          <h2>📝 آزمون زیست‌شناسی</h2>
          {!finished ? (
            <>
              <p>سؤال {current + 1} از {questions.length}</p>
              <h3>{questions[current].q}</h3>
              {questions[current].options.map((option, index) => (
                <button
                  key={index}
                  onClick={() => setSelected(index)}
                  style={{
                    display: 'block',
                    width: '100%',
                    textAlign: 'right',
                    padding: '13px',
                    margin: '9px 0',
                    borderRadius: '10px',
                    border: selected === index
                      ? '2px solid #15803d'
                      : '1px solid #ccc',
                    background: selected === index ? '#dcfce7' : 'white',
                    color: '#164e32',
                    fontSize: '15px',
                    cursor: 'pointer',
                  }}
                >
                  {index + 1}. {option}
                </button>
              ))}
              <button
                style={{ ...btn, marginTop: '12px' }}
                disabled={selected === null}
                onClick={nextQuestion}
              >
                {current === questions.length - 1 ? 'پایان آزمون' : 'سؤال بعدی'}
              </button>
              {selected !== null && (
                <p style={{ lineHeight: '2' }}>
                  پاسخ تشریحی: {questions[current].explain}
                </p>
              )}
            </>
          ) : (
            <>
              <h3>آزمون به پایان رسید!</h3>
              <p>تعداد پاسخ‌های صحیح: {score} از {questions.length}</p>
              <p>درصد پاسخ صحیح: {Math.round(score / questions.length * 100)}٪</p>
              <button style={btn} onClick={restartQuiz}>
                شروع دوباره
              </button>
            </>
          )}
        </section>
      )}

      <footer style={{
        textAlign: 'center',
        marginTop: '30px',
        padding: '15px',
        color: '#52745d',
      }}>
        زیست‌یار هوشمند | همراه یادگیری زیست‌شناسی 🌱
      </footer>
    </main>
  );
          }
                      
