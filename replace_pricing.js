const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, 'src/app/proposal/page.tsx');
let content = fs.readFileSync(filePath, 'utf8');

const newPricingSlide = `      {/* Slide 8: Unified Pricing */}
      <section className="slide" ref={(el) => { slideRefs.current[7] = el; }}>
        <div className="slide-content dark-pricing">
          <h2 className="slide-title animate-up" style={{ marginBottom: '20px' }}>
            Pricing<br/>
            상품 및 가격<br/>
          </h2>
          
          <div className="pricing-detailed-wrapper animate-up delay-100">
            <div className="pricing-detailed-table">
              <div className="pt-header-grid">
                <div className="pt-header-cell pt-empty"></div>
                <div className="pt-header-cell">
                  <div className="pt-type-title" style={{ fontSize: '1.2rem', marginBottom: '8px' }}>올인원_셀프촬영</div>
                  <div className="pt-type-desc" style={{ fontSize: '0.85rem' }}>기획+촬영+모델섭외+편집+제작 올인원 서비스<br/>모델이 TPO에 맞춰 셀프촬영</div>
                </div>
                <div className="pt-header-cell">
                  <div className="pt-type-title" style={{ fontSize: '1.2rem', marginBottom: '8px' }}>올인원_스튜디오촬영</div>
                  <div className="pt-type-desc" style={{ fontSize: '0.85rem' }}>기획+촬영+모델섭외+편집+제작 올인원 서비스<br/>스튜디오+촬영팀이 추가 섭외됩니다.</div>
                </div>
                <div className="pt-header-cell">
                  <div className="pt-type-title" style={{ fontSize: '1.2rem', marginBottom: '8px' }}>기획+편집</div>
                  <div className="pt-type-desc" style={{ fontSize: '0.85rem' }}>광고주가 보유하고 있는 이미지, 영상, 시딩 소스를<br/>당사에서 기획+편집하여 퍼포먼스 소재로 제작.</div>
                </div>
              </div>

              <div className="pt-row-grid" style={{ background: '#fff', borderRadius: '40px', padding: '15px 0', margin: '20px 0', border: 'none' }}>
                <div className="pt-cell pt-label" style={{ color: '#00bcd4', fontWeight: 700, border: 'none' }}>활용 매체</div>
                <div style={{ gridColumn: '2 / -1', display: 'flex', justifyContent: 'space-around', alignItems: 'center', border: 'none', padding: 0 }}>
                  <span style={{ display: 'flex', alignItems: 'center', gap: '6px', color: '#0064e0', fontWeight: 'bold', fontSize: '1.1rem' }}>
                    <svg width="24" height="24" fill="#0064e0" role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M6.915 4.03c-1.968 0-3.683 1.28-4.871 3.113C.704 9.208 0 11.883 0 14.449c0 .706.07 1.369.21 1.973a6.624 6.624 0 0 0 .265.86 5.297 5.297 0 0 0 .371.761c.696 1.159 1.818 1.927 3.593 1.927 1.497 0 2.633-.671 3.965-2.444.76-1.012 1.144-1.626 2.663-4.32l.756-1.339.186-.325c.061.1.121.196.183.3l2.152 3.595c.724 1.21 1.665 2.556 2.47 3.314 1.046.987 1.992 1.22 3.06 1.22 1.075 0 1.876-.355 2.455-.843a3.743 3.743 0 0 0 .81-.973c.542-.939.861-2.127.861-3.745 0-2.72-.681-5.357-2.084-7.45-1.282-1.912-2.957-2.93-4.716-2.93-1.047 0-2.088.467-3.053 1.308-.652.57-1.257 1.29-1.82 2.05-.69-.875-1.335-1.547-1.958-2.056-1.182-.966-2.315-1.303-3.454-1.303zm10.16 2.053c1.147 0 2.188.758 2.992 1.999 1.132 1.748 1.647 4.195 1.647 6.4 0 1.548-.368 2.9-1.839 2.9-.58 0-1.027-.23-1.664-1.004-.496-.601-1.343-1.878-2.832-4.358l-.617-1.028a44.908 44.908 0 0 0-1.255-1.98c.07-.109.141-.224.211-.327 1.12-1.667 2.118-2.602 3.358-2.602zm-10.201.553c1.265 0 2.058.791 2.675 1.446.307.327.737.871 1.234 1.579l-1.02 1.566c-.757 1.163-1.882 3.017-2.837 4.338-1.191 1.649-1.81 1.817-2.486 1.817-.524 0-1.038-.237-1.383-.794-.263-.426-.464-1.13-.464-2.046 0-2.221.63-4.535 1.66-6.088.454-.687.964-1.226 1.533-1.533a2.264 2.264 0 0 1 1.088-.285z"/></svg>
                    Meta
                  </span>
                  <span style={{ display: 'flex', alignItems: 'center', gap: '6px', color: '#000000', fontWeight: 'bold', fontSize: '1.1rem' }}>
                    <svg width="24" height="24" fill="#000000" role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z"/></svg>
                    TikTok
                  </span>
                  <span style={{ display: 'flex', alignItems: 'center', gap: '6px', color: '#FF0000', fontWeight: 'bold', fontSize: '1.1rem' }}>
                    <svg width="24" height="24" fill="#FF0000" role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="m18.931 9.99-1.441-.601 1.717-.913a4.48 4.48 0 0 0 1.874-6.078 4.506 4.506 0 0 0-6.09-1.874L4.792 5.929a4.504 4.504 0 0 0-2.402 4.193 4.521 4.521 0 0 0 2.666 3.904c.036.012 1.442.6 1.442.6l-1.706.901a4.51 4.51 0 0 0-2.369 3.967A4.528 4.528 0 0 0 6.93 24c.725 0 1.437-.174 2.08-.508l10.21-5.406a4.494 4.494 0 0 0 2.39-4.192 4.525 4.525 0 0 0-2.678-3.904ZM9.597 15.19V8.824l6.007 3.184z"/></svg>
                    Shorts
                  </span>
                  <span style={{ display: 'flex', alignItems: 'center', gap: '6px', color: '#8a2be2', fontWeight: 'bold', fontSize: '1.1rem' }}>
                    <svg width="24" height="24" fill="#8a2be2" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><circle cx="12" cy="12" r="10" stroke="#8a2be2" strokeWidth="2" fill="none"/><path d="M10 8l6 4-6 4z" fill="#8a2be2"/></svg>
                    Clip
                  </span>
                </div>
              </div>

              <div className="pt-row-grid">
                <div className="pt-cell pt-label">제공 영상 개수</div>
                <div className="pt-cell">3</div>
                <div className="pt-cell">3</div>
                <div className="pt-cell">3</div>
              </div>

              <div className="pt-row-grid">
                <div className="pt-cell pt-label">모델섭외</div>
                <div className="pt-cell">1명</div>
                <div className="pt-cell">1명</div>
                <div className="pt-cell" style={{ color: '#FF0055', fontWeight: 'bold' }}>X</div>
              </div>

              <div className="pt-row-grid">
                <div className="pt-cell pt-label">영상 길이</div>
                <div className="pt-cell">40초 이내</div>
                <div className="pt-cell">40초 이내</div>
                <div className="pt-cell">40초 이내</div>
              </div>

              <div className="pt-row-grid">
                <div className="pt-cell pt-label">영상 크기</div>
                <div className="pt-cell">9:16, 4:5, 1:1 택 1</div>
                <div className="pt-cell">9:16, 4:5, 1:1 택 1</div>
                <div className="pt-cell">9:16, 4:5, 1:1 택 1</div>
              </div>

              <div className="pt-row-grid">
                <div className="pt-cell pt-label">수정 횟수</div>
                <div className="pt-cell">영상당 1회</div>
                <div className="pt-cell">영상당 1회</div>
                <div className="pt-cell">영상당 1회</div>
              </div>

              <div className="pt-row-grid">
                <div className="pt-cell pt-label">라이선스</div>
                <div className="pt-cell">통상 12개월</div>
                <div className="pt-cell">통상 12개월</div>
                <div className="pt-cell">통상 12개월</div>
              </div>

              <div className="pt-row-grid bg-dark-highlight">
                <div className="pt-cell pt-label text-cyan">비용</div>
                <div className="pt-cell text-cyan">120만원</div>
                <div className="pt-cell text-cyan">160만원</div>
                <div className="pt-cell text-cyan">66만원</div>
              </div>

              <div className="pt-row-grid bg-dark-highlight">
                <div className="pt-cell pt-label text-cyan">1개 영상당 비용</div>
                <div className="pt-cell text-cyan">400,000원</div>
                <div className="pt-cell text-cyan">530,000원</div>
                <div className="pt-cell text-cyan">220,000원</div>
              </div>
            </div>

            <p style={{ textAlign: 'right', fontSize: '0.8rem', color: 'rgba(255,255,255,0.5)', marginTop: '8px', lineHeight: '1.6' }}>
              * 건수별 가격 상의<br/>
              * 모든 비용은 VAT 별도
            </p>
          </div>
        </div>
      </section>`;

// Finding the start and end of the two slides to replace
const startMarker = "{/* Slide 8: Pricing 1 (A, B, 단일건) */}";
const endMarker = "{/* Slide 10: Contact */}";

const startIndex = content.indexOf(startMarker);
const endIndex = content.indexOf(endMarker);

if (startIndex !== -1 && endIndex !== -1) {
  const newContent = content.substring(0, startIndex) + newPricingSlide + "\n\n      " + content.substring(endIndex);
  fs.writeFileSync(filePath, newContent, 'utf8');
  console.log("Successfully replaced slides 8 and 9 with the unified pricing slide.");
} else {
  console.log("Error: Could not find start or end markers.", startIndex, endIndex);
}
