// 화면 요소 불러오기
const cover = document.getElementById('cover');
const mapView = document.getElementById('mapView');
const toast = document.getElementById('toast');

// 표지에서 안내책자 화면으로 이동
document.getElementById('enterBtn').addEventListener('click', () => {
  cover.classList.remove('active');
  mapView.classList.add('active');

  window.scrollTo(0, 0);
});

// 시설 버튼 기능
document.querySelectorAll('.facility-btn').forEach(btn => {
  btn.addEventListener('click', () => {

    // 기존 활성화 버튼 해제
    document.querySelectorAll('.facility-btn').forEach(b => {
      b.classList.remove('active');
    });

    // 클릭한 버튼 활성화
    btn.classList.add('active');

    // 시설명 변경
    document.getElementById('facilityTitle').textContent =
      btn.dataset.facility;

    // 임시 안내 메시지
    showToast(btn.dataset.facility + ' 지도 영역은 추후 연결됩니다.');
  });
});

// 패스워드 확인 버튼
document.getElementById('submitPassword').addEventListener('click', () => {
  showToast('방별 암호 기능은 지도 및 구역 설정 후 연결됩니다.');
});

// 패스워드 입력 후 Enter
document.getElementById('passwordInput').addEventListener('keydown', e => {
  if (e.key === 'Enter') {
    document.getElementById('submitPassword').click();
  }
});

// 알림 메시지 기능
let toastTimer;

function showToast(msg) {
  toast.textContent = msg;
  toast.classList.add('show');

  clearTimeout(toastTimer);

  toastTimer = setTimeout(() => {
    toast.classList.remove('show');
  }, 2400);
}
