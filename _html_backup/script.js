/**
 * 音響教育委員会 リニューアル Javascript
 * 9. UI改善（ハンバーガーメニューの挙動等）
 */

document.addEventListener('DOMContentLoaded', () => {
    // 現在の年をフッターに自動表示
    const yearSpan = document.getElementById('current-year');
    if (yearSpan) {
        yearSpan.textContent = new Date().getFullYear();
    }

    // モバイル用ハンバーガーメニューのトグル
    const menuToggle = document.querySelector('.menu-toggle');
    const mainNav = document.getElementById('main-nav');
    
    if (menuToggle && mainNav) {
        menuToggle.addEventListener('click', () => {
            const isExpanded = menuToggle.getAttribute('aria-expanded') === 'true';
            
            // アクセシビリティの更新
            menuToggle.setAttribute('aria-expanded', !isExpanded);
            
            // クラスの切り替えによるメニュー表示・非表示
            mainNav.classList.toggle('is-open');
            
            // ハンバーガーアイコンのアニメーション用処理（必要に応じて）
            if (!isExpanded) {
                menuToggle.innerHTML = '<span style="color:white;font-weight:bold;font-size:1.5rem;">×</span>';
            } else {
                menuToggle.innerHTML = '<span class="hamburger"></span>';
            }
        });
    }
});
