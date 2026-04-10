'use client';

import { motion } from 'framer-motion';

export default function Home() {
  return (
    <main style={{ paddingTop: '44px' }}>
      <section style={{
        height: '100vh',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        textAlign: 'center',
        background: 'var(--background)'
      }}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <p style={{
            fontSize: '24px',
            fontWeight: 600,
            marginBottom: '8px',
            color: 'var(--foreground)'
          }}>웰버</p>
          <h1 style={{
            fontSize: '80px',
            fontWeight: 600,
            letterSpacing: '-0.015em',
            lineHeight: 1.05,
            marginBottom: '20px'
          }}>
            약사가 설계한<br />
            당신만의 웰니스
          </h1>
          <div style={{ display: 'flex', gap: '20px', justifyContent: 'center' }}>
            <span style={{ color: 'var(--accent)', fontSize: '21px', fontWeight: 500, cursor: 'pointer' }}>
              브랜드 스토리 더 보기 {'>'}
            </span>
            <span style={{ color: 'var(--accent)', fontSize: '21px', fontWeight: 500, cursor: 'pointer' }}>
              제품 라인업 {'>'}
            </span>
          </div>
        </motion.div>
        
        <motion.div 
          style={{
            marginTop: '80px',
            width: '80%',
            maxWidth: '1200px',
            height: '400px',
            backgroundColor: '#f5f5f7',
            borderRadius: '28px',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center'
          }}
          initial={{ scale: 0.95, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.4, duration: 1.2, ease: "circOut" }}
        >
          {/* AI 생성 이미지가 들어갈 자리 */}
          <span style={{ color: '#86868b', fontSize: '24px' }}>Product Image Showcase</span>
        </motion.div>
      </section>

      {/* 스크롤 섹션 예시 */}
      <section style={{
        height: '100vh',
        backgroundColor: '#000',
        color: '#fff',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center'
      }}>
         <h2 style={{ fontSize: '48px', textAlign: 'center' }}>
           건강은 과학입니다.<br />
           가장 완벽한 공정으로 만듭니다.
         </h2>
      </section>
    </main>
  );
}
