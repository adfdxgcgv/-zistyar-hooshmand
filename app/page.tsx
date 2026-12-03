
'use client';

import { useState } from 'react';

export default function Home() {
  const [question, setQuestion] = useState('');

  return (
    <main style={{
      minHeight: '100vh',
      background: '#f0fdf4',
      direction: 'rtl',
      fontFamily: 'Tahoma, sans-serif',
      padding: '25px',
      color: '#164e32'
    }}>
      <header style={{
        background: '#166534',
        color: 'white',
        padding: '25px',
        borderRadius: '18px',
        textAlign: 'center'
      }}>
        <h1>🧬 زیست‌یار هوشمند</h1>
        <p>دستیار هوشمند یادگیری زیست‌شناسی</p>
      </header>

      <section style={{
        textAlign: 'center',
        padding: '35px 10px'
      }}>
        <h2>به زیست‌یار خوش آمدی!</h2>
        <p>
          زیست‌شناسی را ساده‌تر، عمیق‌تر و هوشمندانه‌تر یاد بگیر.
        </p>
      </section>

      <section style={{
        background: 'white',
        padding: '22px',
        borderRadius: '16px',
        marginBottom: '20px'
      }}>
        <h2>🔬 دستیار پرسش و پاسخ زیست‌شناسی</h2>
        <p>سؤال زیست‌شناسی خود را وارد کن:</p>

        <textarea
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          placeholder="مثلاً وظیفه میتوکندری چیست؟"
          style={{
            width: '100%',
            minHeight: '110px',
            padding: '12px',
            borderRadius: '10px',
            border: '1px solid #86a98f',
            boxSizing: 'border-box',
            fontSize: '16px',
            direction: 'rtl'
          }}
        />

        <button
          onClick={() => alert('بخش هوش مصنوعی در مرحله بعد فعال می‌شود.')}
          style={{
            background: '#15803d',
            color: 'white',
            border: 'none',
            padding: '13px 25px',
            borderRadius: '10px',
            marginTop: '15px',
            fontSize: '16px'
          }}
        >
          ارسال سؤال
        </button>
      </section>

      <section style={{
        background: 'white',
        padding: '22px',
        borderRadius: '16px'
      }}>
        <h2>📚 امکانات زیست‌یار</h2>
        <p>🧫 آموزش فصل‌های زیست‌شناسی دهم</p>
        <p>📝 نمونه سؤالات چهارگزینه‌ای</p>
        <p>📖 پاسخ تشریحی سؤالات</p>
        <p>🧠 آزمون و مرور مطالب</p>
        <p>🔍 تحلیل نکات مهم کتاب درسی</p>
      </section>

      <footer style={{
        textAlign: 'center',
        marginTop: '30px',
        color: '#52745d'
      }}>
        زیست‌یار هوشمند | همراه یادگیری زیست‌شناسی
      </footer>
    </main>
  );
}
