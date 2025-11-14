// Test script to verify functionality
console.log('🚀 Testing dag0 website functionality...');

// Test 1: Navigation
document.addEventListener('DOMContentLoaded', function() {
  console.log('📱 DOM loaded, testing navigation...');
  
  const nav = document.querySelector('nav');
  if (nav) {
    console.log('✅ Navigation found');
  } else {
    console.log('❌ Navigation not found');
  }
  
  // Test 2: Back to top button
  const backToTop = document.querySelector('button[aria-label="Back to top"]');
  if (backToTop) {
    console.log('✅ Back to top button found');
  } else {
    console.log('❌ Back to top button not found');
  }
  
  // Test 3: Starry background
  const canvas = document.querySelector('canvas');
  if (canvas) {
    console.log('✅ Starry background canvas found');
  } else {
    console.log('❌ Starry background canvas not found');
  }
  
  // Test 4: Scroll animations
  const scrollElements = document.querySelectorAll('.scroll-animate');
  console.log(`📊 Found ${scrollElements.length} elements with scroll animations`);
  
  // Test 5: Section IDs
  const sections = ['#home', '#why-bridge', '#course-dag', '#student-works', '#testimonials', '#cta'];
  sections.forEach(id => {
    const element = document.querySelector(id);
    if (element) {
      console.log(`✅ Section ${id} found`);
    } else {
      console.log(`❌ Section ${id} not found`);
    }
  });
  
  // Test 6: Language switcher
  const langButtons = document.querySelectorAll('button');
  const langSwitcher = Array.from(langButtons).find(btn => 
    btn.textContent?.includes('🇺🇸') || btn.textContent?.includes('🇨🇳')
  );
  if (langSwitcher) {
    console.log('✅ Language switcher found');
  } else {
    console.log('❌ Language switcher not found');
  }
  
  // Test 7: Login button
  const loginButton = Array.from(langButtons).find(btn => 
    btn.textContent?.includes('Login') || btn.textContent?.includes('登录')
  );
  if (loginButton) {
    console.log('✅ Login button found');
  } else {
    console.log('❌ Login button not found');
  }
  
  console.log('🎉 Functionality test complete!');
});