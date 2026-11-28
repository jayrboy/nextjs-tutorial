# บทเรียน Next.js App Router

โปรเจกต์ตัวอย่างสำหรับเรียน Next.js 16.4.6, React 19.3.1, TypeScript และ Tailwind CSS 4.3.5 ตั้งแต่การสร้างหน้าไปจนถึงการรับข้อมูลและเขียน Server Actions ตัวอย่างในแต่ละบทแสดงโค้ด ณ ขั้นนั้น จึงเหมาะสำหรับทำตามทีละบท

## เวอร์ชัน Node.js

แนะนำ Node.js 26 LTS พร้อม npm ตรวจสอบเวอร์ชันด้วย `node -v` และ `npm -v` ข้อกำหนดขั้นต่ำของ Next.js 16 คือ Node.js 20.9.0 [รุ่น Node.js ที่รองรับ](https://nodejs.org/en/about/previous-releases) · [ข้อกำหนดของ Next.js 16](https://nextjs.org/docs/app/guides/upgrading/version-16#nodejs-runtime-and-browser-support)

## เริ่มใช้งานโปรเจกต์นี้

ในโฟลเดอร์โปรเจกต์ ให้ติดตั้งตาม `package-lock.json` แล้วเปิดเซิร์ฟเวอร์สำหรับพัฒนา

```sh
npm ci
npm run dev
```

เปิด [http://localhost:3000](http://localhost:3000) ลองใช้หน้า `/counter` และ `/actions` ส่วน `/about`, `/tours` และเส้นทางย่อยถูกเปลี่ยนเส้นทางกลับหน้าแรกตามตัวอย่างในบท Proxy

หน้า `/actions` และ API `/api/users` ใช้ไฟล์ `users.json` ในโปรเจกต์ ข้อมูลทัวร์มาจาก `www.course-api.com` และขั้นตอน build ดาวน์โหลดฟอนต์ผ่าน `next/font/google` จึงต้องเข้าถึงบริการเหล่านี้เมื่อดึงข้อมูลหรือ build

## สร้างโปรเจกต์ใหม่ด้วย Create Next App

ใช้คำสั่งนี้เมื่อเริ่มทำบทเรียนในโปรเจกต์ใหม่ เมื่อโปรแกรมถามเรื่องค่าเริ่มต้น ให้เลือก `No, customize settings` แล้วเปิด App Router, TypeScript และ Tailwind CSS เลือก ESLint และคง alias `@/*` ไว้ ตอบ `No` สำหรับ React Compiler, โฟลเดอร์ `src/` และ Cache Components เพื่อให้โครงสร้างไฟล์และตัวอย่างการแคชตรงกับบทเรียน [ตัวเลือก Create Next App](https://nextjs.org/docs/app/api-reference/cli/create-next-app#with-the-default-template)

```sh
npx create-next-app@16.4.6 my-app --use-npm
```

## โครงสร้างโฟลเดอร์

- `app/` เก็บหน้า เส้นทาง Layout หน้าระหว่างโหลด และ Route Handler
- `components/` เก็บคอมโพเนนต์ที่เรียกใช้จากหน้า เช่น Navbar, Counter และ Form
- `public/` เก็บไฟล์สาธารณะที่เข้าถึงได้จาก URL ส่วน `images/` เก็บภาพที่นำเข้าจากโค้ด
- `utils/actions.ts` เก็บ Server Actions และฟังก์ชันอ่านหรือเขียนข้อมูลใน `users.json`
- `package.json` กำหนด dependencies และสคริปต์ ส่วน `node_modules/` จะถูกสร้างเมื่อติดตั้ง dependencies
- `.gitignore` ระบุไฟล์ที่ Git จะข้าม เช่น `node_modules/` และผลลัพธ์จาก Next.js

## หน้าแรก

ไฟล์ `app/page.tsx` ตรงกับเส้นทาง `/` ชื่อไฟล์ `page` เป็นข้อกำหนดของ App Router ให้ส่งออกคอมโพเนนต์ของหน้าเป็น `default` หน้าเป็น Server Component โดยปริยาย คลาสในตัวอย่างมาจาก Tailwind CSS

```tsx
const HomePage = () => {
  return (
    <div>
      <h1 className="text-7xl">HomePage</h1>
    </div>
  );
};
export default HomePage;
```

## สร้างหน้าใน Next.js

สร้างโฟลเดอร์ใต้ `app/` แล้วใส่ไฟล์ `page` เช่น `app/about/page.tsx` สำหรับ `/about` หรือ `app/contact/page.tsx` สำหรับ `/contact` บทเรียนนี้ใช้ `.tsx` และ Next.js ยังรองรับ `.js` หรือ `.jsx` ในโปรเจกต์ JavaScript

```tsx
const AboutPage = () => {
  return (
    <div>
      <h1 className="text-7xl">AboutPage</h1>
    </div>
  );
};
export default AboutPage;
```

## คอมโพเนนต์ Link

ใช้ `Link` จาก `next/link` เพื่อนำทางภายในแอป ตัวอย่างนี้เพิ่มลิงก์ไป `/about` ที่หน้าแรก

```tsx
import Link from 'next/link';

const HomePage = () => {
  return (
    <div>
      <h1 className="text-7xl">HomePage</h1>
      <Link href="/about" className="text-xl text-blue-500 inline-block mt-8">
        about page
      </Link>
    </div>
  );
};
export default HomePage;
```

## เส้นทางซ้อนกัน

โฟลเดอร์ซ้อนกันกลายเป็นส่วนของ URL ลองสร้าง `app/info/contact/page.tsx` เพื่อเปิด `/info/contact` ถ้าไม่มี `app/info/page.tsx` การเปิด `/info` โดยตรงจะได้ 404 ส่วน `/info/contact` ยังเปิดได้

```tsx
function ContactPage() {
  return <h1 className="text-7xl">ContactPage</h1>;
}
export default ContactPage;
```

## CSS และ Tailwind

เขียน CSS ที่ใช้ร่วมกันใน `app/globals.css` แล้วนำเข้าไฟล์นี้จาก Root Layout Tailwind CSS 4 ใช้ `@import "tailwindcss";` ใน CSS และใช้แพ็กเกจ `@tailwindcss/postcss` เป็นปลั๊กอินใน `postcss.config.mjs` Tailwind ค้นหาไฟล์ต้นฉบับให้อัตโนมัติ ตัวอย่างใช้ `shadow-sm` และ `rounded-sm` เพื่อให้ได้ขนาดเงาและมุมเดิมของ `shadow` และ `rounded` ใน Tailwind 3 [คู่มือ Tailwind CSS 4](https://tailwindcss.com/docs/upgrade-guide)

```css
@import "tailwindcss";
```

## Layout และ Template

- `layout.tsx` ใช้แชร์ UI ระหว่างหน้าภายในส่วนเดียวกัน เมื่อเปลี่ยนหน้าภายในส่วนที่ใช้ Layout เดิม สถานะของ Layout จะคงอยู่
- `template.tsx` ครอบหน้าได้เหมือน Layout และจะสร้างอินสแตนซ์ใหม่เมื่อเปลี่ยนส่วนของเส้นทางที่ Template ครอบอยู่
- Root Layout ใน `app/layout.tsx` ครอบทุกหน้าและต้องมี `<html>` กับ `<body>` แต่ละส่วนของเส้นทางสร้าง Layout ของตัวเองได้ โดย Layout ชั้นนอกจะรับ Layout ชั้นในหรือหน้าผ่าน `children`
- Layout ดึงข้อมูลได้ หากหน้าลูกต้องใช้ข้อมูลชุดเดียวกัน ให้เรียกฟังก์ชันดึงข้อมูลจากทั้งสองจุด Next.js สามารถรวมคำขอ `GET` ที่มี URL และตัวเลือกเดียวกันระหว่างการเรนเดอร์รอบเดียวได้

```tsx
import './globals.css';

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <nav>hello there</nav>
        {children}
      </body>
    </html>
  );
}
```

## แบบฝึกหัดสร้าง Navbar

สร้าง `components/Navbar.tsx` แล้วเรียกใช้จาก `app/layout.tsx` เพื่อให้เมนูอยู่บนทุกหน้าที่ใช้ Root Layout

```tsx
import Link from 'next/link';

function Navbar() {
  return (
    <nav className="max-w-3xl mx-auto py-4 flex gap-x-4 border-b-2">
      <Link href="/">Home</Link>
      <Link href="/counter">Counter</Link>
      <Link href="/tours">Tours</Link>
      <Link href="/actions">Actions</Link>
    </nav>
  );
}
export default Navbar;
```

เพิ่ม `import Navbar from '@/components/Navbar';` ใน Root Layout แล้วปรับส่วนที่คืนค่าดังนี้

```tsx
return (
  <html lang="en">
    <body>
      <Navbar />
      <main className="max-w-3xl mx-auto py-10">{children}</main>
    </body>
  </html>
);
```

## ฟอนต์จาก Google Fonts

`next/font/google` ดาวน์โหลดฟอนต์ตอนพัฒนาและตอน build แล้วรวมไฟล์ไว้ในผลลัพธ์เพื่อให้เสิร์ฟจากโดเมนของแอป เบราว์เซอร์จึงรับไฟล์ฟอนต์จากแอปโดยตรง

```tsx
import './globals.css';
import { Inter } from 'next/font/google';

const inter = Inter({ subsets: ['latin'] });

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <nav>hello there</nav>
        {children}
      </body>
    </html>
  );
}
```

## Metadata

Metadata API กำหนดชื่อ คำอธิบาย และแท็กอื่น ๆ ใน `<head>` เพื่อช่วยเครื่องมือค้นหาและการแสดงตัวอย่างเมื่อแชร์ลิงก์ กำหนดค่าคงที่โดยส่งออกออบเจ็กต์ `metadata` จาก `layout.tsx` หรือ `page.tsx` ที่เป็น Server Component

```tsx
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Next.js Project',
  description: 'A Next.js project with TypeScript and Tailwind CSS.',
  keywords: 'Next.js, TypeScript, Tailwind CSS',
};
```

## Server Components และ Client Components

App Router ใช้ Server Components สำหรับหน้าและ Layout โดยปริยาย เพิ่ม `'use client'` ไว้ต้นไฟล์ที่ต้องเป็นจุดเริ่มของ Client Component [คู่มือ Server และ Client Components](https://nextjs.org/docs/app/getting-started/server-and-client-components)

### Server Components

- ดึงข้อมูลใกล้แหล่งข้อมูล เช่น API หรือฐานข้อมูล และลดจำนวนคำขอที่เบราว์เซอร์ต้องส่ง
- เก็บข้อมูลสำคัญ เช่น API keys ไว้ในโค้ดฝั่งเซิร์ฟเวอร์
- เลือกใช้แคชเพื่อใช้ผลลัพธ์ซ้ำและลดการดึงข้อมูลหรือการเรนเดอร์
- เก็บ dependencies ที่ใช้เฉพาะฝั่งเซิร์ฟเวอร์ไว้นอกชุด JavaScript ที่ส่งไปยังเบราว์เซอร์
- สร้าง HTML สำหรับการเปิดหน้าแรกเพื่อให้เริ่มแสดงเนื้อหาได้เร็ว และให้บริการค้นหาหรือแชร์ลิงก์อ่านเนื้อหาได้
- ใช้ Streaming ส่งเนื้อหาทีละส่วนเมื่อพร้อม

### Client Components

- ใช้ state, effects และ event handlers เพื่อโต้ตอบกับผู้ใช้
- ใช้ Browser APIs เช่น `localStorage` หรือ Geolocation

### แบบฝึกหัดสร้างตัวนับ

สร้างหน้า `app/counter/page.tsx` แล้วลองเพิ่มค่าด้วย `useState` และ `onClick`

```tsx
'use client';

import { useState } from 'react';

function Counter() {
  const [count, setCount] = useState(0);
  return (
    <div className="flex flex-col items-center w-[100px]">
      <p className="text-5xl font-bold">{count}</p>
      <button
        onClick={() => setCount(count + 1)}
        className="bg-blue-500 rounded-md text-white px-4 py-2 mt-4"
      >
        Increment
      </button>
    </div>
  );
}
export default Counter;
```

## แบบฝึกหัดแยก Counter ออกจากหน้า

ย้ายตัวนับไป `components/Counter.tsx` ให้ไฟล์นั้นเก็บ `'use client'` ไว้ จากนั้นนำตัวนับมาใช้จาก `app/counter/page.tsx` เพื่อให้หน้ากลับมาเป็น Server Component

```tsx
import Counter from '@/components/Counter';

function CounterPage() {
  return (
    <section>
      <h1 className="text-6xl mb-16">Page Content</h1>
      <Counter />
    </section>
  );
}
export default CounterPage;
```

## ดึงข้อมูลใน Server Component

สร้าง `app/tours/page.tsx` แล้วประกาศคอมโพเนนต์เป็น `async` เพื่อใช้ `await` กับ API หรือฐานข้อมูล Next.js ขยาย Web `fetch()` ให้เลือกนโยบายแคชฝั่งเซิร์ฟเวอร์ในแต่ละคำขอได้

```tsx
const url = 'https://www.course-api.com/react-tours-project';

type Tour = {
  id: string;
  name: string;
  info: string;
  image: string;
  price: string;
};

async function ToursPage() {
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error('Failed to fetch tours');
  }
  const data: Tour[] = await response.json();

  return (
    <section>
      <h1 className="text-3xl mb-4">Tours</h1>
      {data.map((tour) => <h2 key={tour.id}>{tour.name}</h2>)}
    </section>
  );
}
export default ToursPage;
```

## แยกฟังก์ชันดึงข้อมูลและจำลองความล่าช้า

แยกการเรียก API เป็น `fetchTours` แล้วแทนที่ฟังก์ชัน `ToursPage` โดยเก็บ `url`, ชนิด `Tour` และ `export default ToursPage` จากตัวอย่างก่อนหน้า ลองเปลี่ยนมาจากหน้าอื่นผ่าน `Link` เพื่อดูสถานะโหลด หากทำจากโปรเจกต์นี้ ให้เอา `/tours/:path*` ออกจาก `matcher` ใน `proxy.ts` ชั่วคราวเพื่อเปิดหน้าทัวร์ระหว่างทำแบบฝึกหัด

```tsx
const fetchTours = async () => {
  await new Promise((resolve) => setTimeout(resolve, 3000));
  const response = await fetch(url, { cache: 'no-store' });
  if (!response.ok) {
    throw new Error('Failed to fetch tours');
  }
  const data: Tour[] = await response.json();
  return data;
};

async function ToursPage() {
  const data = await fetchTours();
  return <ul>{data.map((tour) => <li key={tour.id}>{tour.name}</li>)}</ul>;
}
```

## คอมโพเนนต์ระหว่างโหลด

`app/tours/loading.tsx` กำหนด UI ด้วย React Suspense ให้แสดงระหว่างรอเนื้อหาของหน้า เมื่อเนื้อหาพร้อม Next.js จะแสดงหน้าแทนข้อความโหลด

```tsx
export default function Loading() {
  return <span className="text-xl capitalize">loading tours...</span>;
}
```

## คอมโพเนนต์เมื่อเกิดข้อผิดพลาด

`app/tours/error.tsx` กำหนด UI ที่แสดงเมื่อเกิดข้อผิดพลาดระหว่างรันในหน้าของส่วนนี้หรือส่วนย่อย Error Boundary ต้องเป็น Client Component จึงประกาศ `'use client'`

```tsx
'use client';

export default function Error() {
  return <div>there was an error...</div>;
}
```

## Layout ซ้อนกัน

สร้าง `app/tours/layout.tsx` เพื่อให้หน้า `/tours` และหน้าทัวร์ย่อยใช้ส่วนหัวร่วมกัน `children` คือหน้าที่ Next.js ส่งเข้ามาใน Layout

```tsx
function ToursLayout({ children }: { children: React.ReactNode }) {
  return (
    <div>
      <header className="py-2 w-1/2 bg-slate-500 rounded-sm mb-4">
        <h1 className="text-3xl text-white text-center">Nested Layout</h1>
      </header>
      {children}
    </div>
  );
}
export default ToursLayout;
```

## เส้นทางแบบไดนามิก

`app/tours/[id]/page.tsx` รับค่า `id` จาก URL เช่น `/tours/42` ใน Next.js 16 ค่า `params` เป็น Promise ให้ใช้ `await` ก่อนอ่านค่า

```tsx
export default async function TourPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  return (
    <div>
      <h1 className="text-4xl">ID : {id}</h1>
    </div>
  );
}
```

## แบบฝึกหัดเชื่อมลิงก์หน้าทัวร์

นำเข้า `Link` จาก `next/link` ใน `app/tours/page.tsx` แล้วใช้ `tour.id` เพื่อสร้างลิงก์ไปยังหน้ารายละเอียด

```tsx
return (
  <section>
    <h1 className="text-3xl mb-4">Tours</h1>
    {data.map((tour) => (
      <Link
        key={tour.id}
        href={`/tours/${tour.id}`}
        className="hover:text-blue-500"
      >
        <h2>{tour.name}</h2>
      </Link>
    ))}
  </section>
);
```

## คอมโพเนนต์ Image ของ Next.js

`Image` จาก `next/image` ต่อยอดจาก `<img>` โดยเลือกขนาดและรูปแบบไฟล์ให้เหมาะกับอุปกรณ์ ระบุขนาดเดิมเพื่อจองพื้นที่ระหว่างโหลด และใช้ lazy loading กับภาพทั่วไปได้ ทั้งภาพในโปรเจกต์และภาพจากเซิร์ฟเวอร์ภายนอกสามารถปรับขนาดตามที่เบราว์เซอร์ขอได้ [คู่มือ Image](https://nextjs.org/docs/app/api-reference/components/image)

ตัวอย่างนี้นำเข้าภาพใน `images/maps.jpg` หากเริ่มโปรเจกต์ใหม่ สามารถใช้ [ภาพแผนที่ตัวอย่าง](https://www.pexels.com/photo/assorted-map-pieces-2859169/) ในแบบฝึกหัดได้

```tsx
import mapsImg from '@/images/maps.jpg';
import Image from 'next/image';

export default async function TourPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  return (
    <div>
      <h1 className="text-4xl">ID : {id}</h1>
      <section className="flex gap-x-4 mt-4">
        <div>
          <Image
            src={mapsImg}
            alt="maps"
            width={192}
            height={192}
            className="w-48 h-48 object-cover rounded-sm"
          />
          <h2>local image</h2>
        </div>
      </section>
    </div>
  );
}
```

## ภาพจาก URL ภายนอก

ส่ง URL เป็นสตริงให้ `src` แล้วระบุ `width` และ `height` เพื่อให้เบราว์เซอร์คำนวณสัดส่วนและจองพื้นที่ ใช้ CSS กำหนดขนาดที่แสดงจริงได้ หากต้องการแสดงภาพเบลอระหว่างโหลด ให้ใช้ `placeholder="blur"` คู่กับ `blurDataURL` ที่กำหนดเองสำหรับ URL ภายนอก

ใน Next.js 16 ใช้ `preload` แทน `priority` เมื่อทราบว่าภาพหลักภาพใดควรเริ่มดาวน์โหลดทันที เช่น ภาพที่คาดว่าจะเป็น Largest Contentful Paint (LCP) ของหน้า ปล่อยให้ภาพอื่นโหลดตามค่าเริ่มต้น [ตัวเลือกการโหลดภาพ](https://nextjs.org/docs/app/api-reference/components/image#preload)

```tsx
import mapsImg from '@/images/maps.jpg';
import Image from 'next/image';

const url = 'https://www.course-api.com/images/tours/tour-1.jpeg';

export default async function TourPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  return (
    <div>
      <h1 className="text-4xl">ID : {id}</h1>
      <section className="flex gap-x-4 mt-4">
        <div>
          <Image
            src={mapsImg}
            alt="maps"
            width={192}
            height={192}
            className="w-48 h-48 object-cover rounded-sm"
          />
          <h2>local image</h2>
        </div>
        <div>
          <Image
            src={url}
            alt="tour"
            width={192}
            height={192}
            preload
            className="w-48 h-48 object-cover rounded-sm"
          />
          <h2>remote image</h2>
        </div>
      </section>
    </div>
  );
}
```

ตั้ง `images.remotePatterns` ใน `next.config.mjs` ให้ตรงกับโปรโตคอล โดเมน และพาธที่ต้องการให้ Next.js ปรับขนาดรูป จากนั้นเริ่มเซิร์ฟเวอร์พัฒนาใหม่

```mjs
/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'www.course-api.com',
        port: '',
        pathname: '/images/**',
      },
    ],
  },
};

export default nextConfig;
```

## ภาพที่ปรับตามขนาดหน้าจอ

ใน `app/tours/page.tsx` ใช้ `fill` ให้ภาพเต็มกล่องแม่ ซึ่งต้องกำหนดตำแหน่ง เช่น `relative` และมีความสูง กำหนด `sizes` ให้สัมพันธ์กับความกว้างของภาพตามขนาดหน้าจอ เบราว์เซอร์จะใช้ค่านี้เลือกไฟล์จาก `srcset` ที่ Next.js สร้างขึ้น หากใช้ `fill` โดยไม่ระบุ `sizes` เบราว์เซอร์จะถือว่าภาพกว้าง `100vw` ซึ่งอาจโหลดไฟล์ใหญ่เกินจำเป็น

```tsx
return (
  <div className="grid md:grid-cols-2 gap-8">
    {data.map((tour) => (
      <Link
        key={tour.id}
        href={`/tours/${tour.id}`}
        className="hover:text-blue-500"
      >
        <div className="relative h-48 mb-2">
          <Image
            src={tour.image}
            alt={tour.name}
            fill
            sizes="(min-width: 48rem) 23rem, 100vw"
            className="object-cover rounded-sm"
          />
        </div>
        <h2>{tour.name}</h2>
      </Link>
    ))}
  </div>
);
```

## รูปแบบเส้นทางเพิ่มเติม

- โฟลเดอร์ที่ขึ้นต้นด้วย `_` เช่น `app/_css` เป็น Private Folder และไม่นำมาสร้างเส้นทาง
- โฟลเดอร์ในวงเล็บ เช่น `(dashboard)` เป็น Route Group สำหรับจัดกลุ่มหน้า โดยชื่อกลุ่มไม่ปรากฏใน URL
- `[sign-in]` รับหนึ่งส่วนของเส้นทาง เช่น `/auth/sign-in`
- `[...sign-in]` เป็น Catch-all รับหนึ่งส่วนขึ้นไปและคืนค่าเป็นอาร์เรย์
- `[[...sign-in]]` เป็น Optional Catch-all จึงเปิด `/auth` โดยไม่มีส่วนต่อท้ายได้

ลองสร้าง `app/(dashboard)/auth/[sign-in]/page.tsx` เพื่อรับพารามิเตอร์หนึ่งค่า

```tsx
export default async function SignInPage({
  params,
}: {
  params: Promise<{ 'sign-in': string }>;
}) {
  const { 'sign-in': segment } = await params;
  return <div>SignInPage :{segment}</div>;
}
```

จากนั้นลองเปลี่ยนชื่อโฟลเดอร์เป็น `[...sign-in]` แล้วเปลี่ยนเป็น `[[...sign-in]]` ตามลำดับ ตัวอย่างสุดท้ายอ่านส่วนที่สองด้วย `?.[1]` เพื่อรองรับกรณีที่ไม่มีส่วนต่อท้าย

```tsx
export default async function SignInPage({
  params,
}: {
  params: Promise<{ 'sign-in'?: string[] }>;
}) {
  const { 'sign-in': segments } = await params;
  return <div>SignInPage :{segments?.[1]}</div>;
}
```

## Server Actions

Server Actions คือฟังก์ชัน `async` ที่ทำงานบนเซิร์ฟเวอร์และใช้เป็น `action` ของฟอร์มได้ เช่น บันทึก แก้ไข หรือลบข้อมูล เมื่อส่งฟอร์ม Next.js จะเรียกฟังก์ชันบนเซิร์ฟเวอร์และอัปเดต UI ได้ในคำขอเดียว

ประกาศ `'use server'` ในฟังก์ชันที่อยู่ใน Server Component ดังตัวอย่าง

```tsx
export default function ServerComponent() {
  async function myAction(formData: FormData) {
    'use server';
    const name = formData.get('name');
    // บันทึกข้อมูลและทำให้แคชของหน้าที่เกี่ยวข้องหมดอายุ
    console.log(name);
  }

  return (
    <form action={myAction}>
      <input name="name" />
      <button type="submit">Save</button>
    </form>
  );
}
```

หากต้องการเรียก Action เดียวกันจาก Server Component หรือ Client Component ให้ส่งออกจากไฟล์ `utils/actions.ts` ที่มี `'use server'` อยู่บรรทัดแรก

```ts
'use server';

export async function myAction() {
  // บันทึกข้อมูลบนเซิร์ฟเวอร์
}
```

```tsx
'use client';

import { myAction } from '@/utils/actions';

export default function ClientComponent() {
  return (
    <form action={myAction}>
      <button type="submit">Add to Cart</button>
    </form>
  );
}
```

## สร้างหน้า Actions

สร้าง `components/Form.tsx` และ `components/UserList.tsx` ให้แต่ละไฟล์ส่งออกคอมโพเนนต์เป็น `default` เช่น `export default function Form() { return null; }` และใช้ชื่อ `UserList` ในอีกไฟล์ จากนั้นนำเข้าทั้งสองคอมโพเนนต์ใน `app/actions/page.tsx`

```tsx
import Form from '@/components/Form';
import UserList from '@/components/UserList';

function ActionsPage() {
  return (
    <>
      <Form />
      <UserList />
    </>
  );
}
export default ActionsPage;
```

## สร้างฟอร์ม

แทนที่เนื้อหาใน `components/Form.tsx` ด้วยตัวอย่างนี้ เมื่อส่งฟอร์ม Action จะพิมพ์ข้อความในเทอร์มินัลฝั่งเซิร์ฟเวอร์

```tsx
const createUser = async () => {
  'use server';
  console.log('creating user....');
};

function Form() {
  return (
    <form action={createUser} className={formStyle}>
      <h2 className="text-2xl capitalize mb-4">create user</h2>
      <label htmlFor="firstName">First Name:</label>
      <input
        type="text"
        name="firstName"
        id="firstName"
        required
        className={inputStyle}
        defaultValue="peter"
      />
      <label htmlFor="lastName">Last Name:</label>
      <input
        type="text"
        name="lastName"
        id="lastName"
        required
        className={inputStyle}
        defaultValue="smith"
      />
      <button type="submit" className={btnStyle}>
        submit
      </button>
    </form>
  );
}
export default Form;

const formStyle = 'max-w-lg flex flex-col gap-y-4 shadow-sm rounded-sm p-8';
const inputStyle = 'border shadow-sm rounded-sm py-2 px-3 text-gray-700';
const btnStyle =
  'bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-sm capitalize';
```

## แยกไฟล์ Actions

ย้าย `createUser` ไปไว้ที่ `utils/actions.ts` เพิ่ม `'use client'` ใน `components/Form.tsx` แล้วนำเข้า Action จากไฟล์เดิม เพื่อเตรียมใช้ Hooks สำหรับฟอร์มในบทถัดไป

```ts
'use server';

export const createUser = async () => {
  console.log('creating user....');
};
```

```tsx
'use client';

import { createUser } from '@/utils/actions';
```

## อ่านข้อมูลด้วย FormData

เมื่อส่งฟอร์ม React ส่ง `FormData` เข้า Action ใช้ `get()` เพื่ออ่านค่าจากชื่อฟิลด์ หรือ `Object.fromEntries()` เพื่อดูข้อมูลทั้งหมด สำหรับตัวอย่างนี้ ให้ใช้ชื่อตรงกับ `name` ในฟอร์ม

```ts
export const createUser = async (formData: FormData) => {
  const firstName = formData.get('firstName');
  const lastName = formData.get('lastName');
  const rawData = Object.fromEntries(formData);
  console.log(rawData);
  console.log({ firstName, lastName });
};
```

## บันทึกผู้ใช้

สร้าง `users.json` ที่โฟลเดอร์รากโดยเริ่มจาก `[]` เมื่อทำจากโปรเจกต์ใหม่ ตัวอย่างนี้ใช้ระบบไฟล์ในเครื่องเพื่อให้ลองอ่านและเขียนข้อมูลโดยไม่ต้องติดตั้งฐานข้อมูล เมื่อนำไป deploy บนแพลตฟอร์มแบบ serverless ให้ใช้ที่เก็บข้อมูลที่เขียนและเก็บไว้ข้ามคำขอได้

```ts
'use server';

import { readFile, writeFile } from 'node:fs/promises';

type User = {
  id: string;
  firstName: string;
  lastName: string;
};

export const createUser = async (formData: FormData) => {
  const firstName = formData.get('firstName') as string;
  const lastName = formData.get('lastName') as string;
  const newUser: User = { firstName, lastName, id: Date.now().toString() };
  await saveUser(newUser);
};

export const fetchUsers = async (): Promise<User[]> => {
  const result = await readFile('users.json', { encoding: 'utf8' });
  return result ? JSON.parse(result) : [];
};

export const saveUser = async (user: User) => {
  const users = await fetchUsers();
  users.push(user);
  await writeFile('users.json', JSON.stringify(users));
};
```

## แสดงรายการผู้ใช้

ให้ `components/UserList.tsx` เป็น Server Component แบบ `async` แล้วเรียก `fetchUsers()` เพื่ออ่านข้อมูลจากไฟล์

```tsx
import { fetchUsers } from '@/utils/actions';

async function UsersList() {
  const users = await fetchUsers();

  return (
    <div className="mt-4">
      {users.length ? (
        <div>
          {users.map((user) => (
            <h4 key={user.id} className="capitalize text-lg">
              {user.firstName} {user.lastName}
            </h4>
          ))}
        </div>
      ) : (
        <p>No users found...</p>
      )}
    </div>
  );
}
export default UsersList;
```

## อัปเดตหน้าด้วย revalidatePath

หลังบันทึกสำเร็จ ให้เรียก `revalidatePath('/actions')` จาก Server Action เพื่อให้ Next.js แสดงข้อมูลล่าสุดเมื่อเรนเดอร์หน้าที่เกี่ยวข้อง [คู่มือ revalidatePath](https://nextjs.org/docs/app/api-reference/functions/revalidatePath)

```ts
import { revalidatePath } from 'next/cache';

export const createUser = async (formData: FormData) => {
  const firstName = formData.get('firstName') as string;
  const lastName = formData.get('lastName') as string;
  await saveUser({ firstName, lastName, id: Date.now().toString() });
  revalidatePath('/actions');
};
```

หากต้องการพาผู้ใช้ไปอีกหน้าหลังบันทึก ให้เรียก `redirect()` จาก `next/navigation` หลังออกจาก `try/catch` เพราะฟังก์ชันนี้ส่งสัญญาณให้ Next.js หยุดทำงานในเส้นทางเดิมเพื่อเปลี่ยนเส้นทาง

```ts
import { redirect } from 'next/navigation';

// ส่วนท้ายของ createUser เมื่อสร้าง newUser แล้ว
try {
  await saveUser(newUser);
} catch (error) {
  console.error(error);
  return;
}

redirect('/');
```

## สถานะระหว่างส่งฟอร์ม

คง `revalidatePath('/actions')` ไว้ใน `createUser` แล้วใช้ `useFormStatus()` จาก `react-dom` ใน Client Component ที่อยู่ภายใน `<form>` Hook นี้อ่านสถานะของฟอร์มแม่ เมื่อ `pending` เป็นจริง ให้แสดงข้อความระหว่างส่งและปิดปุ่มชั่วคราว [คู่มือ useFormStatus](https://react.dev/reference/react-dom/hooks/useFormStatus)

```tsx
import { useFormStatus } from 'react-dom';

const SubmitButton = () => {
  const { pending } = useFormStatus();
  return (
    <button type="submit" className={btnStyle} disabled={pending}>
      {pending ? 'submitting...' : 'submit'}
    </button>
  );
};
```

## แสดงผลลัพธ์จาก Action

React 19 ใช้ `useActionState` จาก `react` เพื่อเก็บผลลัพธ์ที่ Action คืนมา ส่งฟังก์ชันที่ Hook คืนให้ไปที่ `action` ของฟอร์ม Action จะรับสถานะก่อนหน้าเป็นอาร์กิวเมนต์แรก และ `FormData` เป็นอาร์กิวเมนต์ถัดไป [คู่มือ useActionState](https://react.dev/reference/react/useActionState)

```tsx
import { useActionState } from 'react';

const [message, formAction] = useActionState(createUser, null);
return (
  <form action={formAction} className={formStyle}>
    {message && <p>{message}</p>}
    {/* ใส่ฟิลด์ชื่อและนามสกุลจากตัวอย่างก่อนหน้า */}
    <SubmitButton />
  </form>
);
```

```ts
export const createUser = async (
  _previousState: string | null,
  formData: FormData,
): Promise<string> => {
  const firstName = formData.get('firstName') as string;
  const lastName = formData.get('lastName') as string;
  const newUser: User = { firstName, lastName, id: Date.now().toString() };

  try {
    await saveUser(newUser);
    revalidatePath('/actions');
    return 'user created successfully...';
  } catch (error) {
    console.error(error);
    return 'failed to create user...';
  }
};
```

## เพิ่มปุ่มลบผู้ใช้

สร้าง `components/DeleteButton.tsx` ก่อน แล้วเพิ่มปุ่มในรายการผู้ใช้แต่ละคน ในขั้นนี้ฟอร์มปุ่มลบยังรอเชื่อมกับ Action ในบทถัดไป

```tsx
function DeleteButton({ id }: { id: string }) {
  return (
    <form>
      <input type="hidden" name="id" value={id} />
      <button type="submit" className="bg-red-500 text-white text-xs rounded-sm p-2">
        delete
      </button>
    </form>
  );
}
export default DeleteButton;
```

```tsx
import { fetchUsers } from '@/utils/actions';
import DeleteButton from './DeleteButton';

async function UsersList() {
  const users = await fetchUsers();
  return (
    <div className="mt-4">
      {users.length ? (
        <div className="max-w-lg">
          {users.map((user) => (
            <h4
              key={user.id}
              className="capitalize text-lg flex justify-between items-center mb-2"
            >
              {user.firstName} {user.lastName}
              <DeleteButton id={user.id} />
            </h4>
          ))}
        </div>
      ) : (
        <p>No users found...</p>
      )}
    </div>
  );
}
export default UsersList;
```

## สร้าง Action สำหรับลบ

เพิ่ม `deleteUser` ใน `utils/actions.ts` อ่าน `id` จากฟอร์ม กรองผู้ใช้รายนั้นออก เขียนข้อมูลกลับลงไฟล์ แล้วอัปเดตหน้า `/actions`

```ts
export const deleteUser = async (formData: FormData) => {
  const id = formData.get('id');
  const users = await fetchUsers();
  const updatedUsers = users.filter((user) => user.id !== id);
  await writeFile('users.json', JSON.stringify(updatedUsers));
  revalidatePath('/actions');
};
```

```tsx
import { deleteUser } from '@/utils/actions';

function DeleteButton({ id }: { id: string }) {
  return (
    <form action={deleteUser}>
      <input type="hidden" name="id" value={id} />
      <button type="submit" className="bg-red-500 text-white text-xs rounded-sm p-2">
        delete
      </button>
    </form>
  );
}
export default DeleteButton;
```

## ส่งอาร์กิวเมนต์ด้วย bind

ใช้ `.bind()` ผูก `id` เป็นอาร์กิวเมนต์แรกของ `removeUser` ได้โดยไม่ต้องใส่ `id` ใน hidden input React จะส่ง `FormData` ตามมาเมื่อส่งฟอร์ม วิธีนี้ใช้ได้กับ Server Components และ Client Components และรองรับการส่งฟอร์มแบบ progressive enhancement

```tsx
import { removeUser } from '@/utils/actions';

function DeleteButton({ id }: { id: string }) {
  const removeUserWithId = removeUser.bind(null, id);
  return (
    <form action={removeUserWithId}>
      <input type="hidden" name="name" value="shakeAndBake" />
      <button type="submit" className="bg-red-500 text-white text-xs rounded-sm p-2">
        delete
      </button>
    </form>
  );
}
export default DeleteButton;
```

```ts
export const removeUser = async (id: string, formData: FormData) => {
  const name = formData.get('name');
  console.log(name);

  const users = await fetchUsers();
  const updatedUsers = users.filter((user) => user.id !== id);
  await writeFile('users.json', JSON.stringify(updatedUsers));
  revalidatePath('/actions');
};
```

## Route Handlers

สร้าง `app/api/users/route.ts` เพื่อกำหนดการตอบคำขอที่ `/api/users` Route Handler ใช้ Web APIs อย่าง `Request` และ `Response` หรือใช้ `NextRequest` และ `NextResponse` เพื่อเข้าถึงตัวช่วยของ Next.js

Next.js รองรับ `GET`, `POST`, `PUT`, `PATCH`, `DELETE`, `HEAD` และ `OPTIONS` ถ้าเรียกเมธอดที่เส้นทางไม่รองรับ จะได้ `405 Method Not Allowed` ตัวอย่างกำหนด `GET` สำหรับอ่านผู้ใช้และ `POST` สำหรับเพิ่มผู้ใช้ ทดสอบด้วยเบราว์เซอร์สำหรับ `GET` และใช้ HTTP client สำหรับ `POST` โดยส่ง JSON ที่มี `firstName` และ `lastName`

```ts
import { fetchUsers, saveUser } from '@/utils/actions';

export const GET = async () => {
  const users = await fetchUsers();
  return Response.json({ users });
};

export const POST = async (request: Request) => {
  const user = await request.json();
  const newUser = { ...user, id: Date.now().toString() };
  await saveUser(newUser);
  return Response.json({ msg: 'user created' });
};
```

หากต้องการอ่าน query string เช่น `/api/users?id=123` ให้ใช้ `new URL(request.url)`

```ts
import { fetchUsers } from '@/utils/actions';

export const GET = async (request: Request) => {
  const { searchParams } = new URL(request.url);
  console.log(searchParams.get('id'));

  const users = await fetchUsers();
  return Response.json({ users });
};
```

เมื่อใช้ `NextRequest` อ่าน query ผ่าน `request.nextUrl.searchParams` ได้ ตัวอย่างในโปรเจกต์พิมพ์ค่า `id` ที่ได้รับและคืนรายการผู้ใช้ทั้งหมด

```ts
import type { NextRequest } from 'next/server';
import { fetchUsers } from '@/utils/actions';

export const GET = async (request: NextRequest) => {
  console.log(request.url);
  console.log(request.nextUrl.searchParams.get('id'));

  const users = await fetchUsers();
  return Response.json({ users });
};
```

หากต้องการทดลองเปลี่ยนเส้นทางจาก Handler ให้คืน `NextResponse.redirect(new URL('/', request.url))` โดยนำเข้า `NextResponse` จาก `next/server` ตัวสร้าง `URL` ใช้ `request.url` เป็นฐานในการแปลงพาธ `/` เช่น จาก `https://example.com/api/users` เป็น `https://example.com/`

## Proxy

Next.js 16 เรียก Middleware ว่า Proxy และใช้ไฟล์ `proxy.ts` ที่โฟลเดอร์ราก Proxy ทำงานก่อนที่คำขอจะถึงหน้า และสามารถตอบกลับหรือเปลี่ยนเส้นทางได้ `matcher` กำหนดว่าเส้นทางใดจะเรียกใช้ Proxy [คู่มือ Proxy](https://nextjs.org/docs/app/getting-started/proxy)

ลองกำหนดให้ `/about` ตอบ JSON เพื่อดูจังหวะที่ Proxy ทำงาน

```ts
export function proxy() {
  return Response.json({ msg: 'hello there' });
}

export const config = {
  matcher: '/about',
};
```

โปรเจกต์ใช้ตัวอย่างด้านล่างเพื่อเปลี่ยนเส้นทางจาก `/about`, `/tours` และเส้นทางย่อยกลับไป `/` หากกำลังทำแบบฝึกหัดที่ต้องเปิดสองหน้านี้ ให้ปรับ `matcher` ชั่วคราว

```ts
import { NextResponse, type NextRequest } from 'next/server';

export function proxy(request: NextRequest) {
  return NextResponse.redirect(new URL('/', request.url));
}

export const config = {
  matcher: ['/about/:path*', '/tours/:path*'],
};
```

## ตรวจโค้ดและรัน Build ในเครื่อง

ใช้ `npm run lint` เพื่อตรวจด้วย ESLint จากนั้นสร้างและเปิดแอปแบบ production เมื่อ build เสร็จ

```sh
npm run lint
npm run build
npm start
```

ทดสอบใน [http://localhost:3000](http://localhost:3000) หากเซิร์ฟเวอร์พัฒนายังใช้พอร์ต 3000 ให้หยุดเซิร์ฟเวอร์นั้นก่อนเริ่ม production

## การแคช

เมื่อใช้การแคชแบบปกติของ Next.js 16 `fetch(url)` ใช้โหมด `auto no cache` หน้าที่สร้างล่วงหน้าอาจดึงข้อมูลระหว่าง build ส่วนหน้าที่เรนเดอร์ตามคำขอสามารถดึงข้อมูลเมื่อมีคำขอ เลือกโหมดให้เหมาะกับข้อมูลแต่ละชุด [คู่มือแคชและการอัปเดตข้อมูล](https://nextjs.org/docs/app/guides/caching-without-cache-components) · [คู่มือ fetch](https://nextjs.org/docs/app/api-reference/functions/fetch)

- `fetch(url, { cache: 'no-store' })` ดึงข้อมูลจากต้นทางเมื่อเรนเดอร์ตามคำขอ เหมาะกับการทดลองสถานะโหลดของหน้าทัวร์
- `fetch(url, { cache: 'force-cache' })` ใช้ข้อมูลจาก Data Cache เมื่อมีข้อมูลอยู่ โปรเจกต์นี้ใช้ตัวเลือกนี้ในการดึงข้อมูลทัวร์
- `fetch(url, { next: { revalidate: 60 } })` ให้ Next.js เริ่มอัปเดตข้อมูลใน Data Cache เมื่อมีคำขอหลังครบ 60 วินาที
- `revalidatePath('/actions')` ทำให้หน้าดังกล่าวอัปเดตได้หลัง Server Action เปลี่ยนข้อมูล

[วิดีโอเรื่องแคชของ Vercel](https://www.youtube.com/watch?v=VBlSe8tvg4U) อธิบายหลักการของ Next.js รุ่นก่อนหน้า ให้ใช้เอกสาร `fetch` ด้านบนสำหรับค่าเริ่มต้นใน Next.js 16
