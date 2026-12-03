$(function () {

  // 햄버거 메뉴 클릭
  $('.ham').click(function () {
    $('header').toggleClass('on');
  });


  // GNB 애니메이션
  const $gnbLi = $('.fix .gnb>ul>li');

  for (let i = 0; i < $gnbLi.length; i++) {
    $gnbLi.eq(i).css({
      'transition-delay': 0.2 * (i + 1) + 's',
    });
  }


  // 스크롤 헤더
  $(window).on('scroll', function () {

    let st = $(this).scrollTop();

    if (st >= 80) {
      $('header').addClass('sc');
    } else {
      $('header').removeClass('sc');
    }

  });


  /* =========================
     Background Video
  ========================= */

  const $videos = $('.bg-video');

  let current = 0;
  let changing = false;


  // 첫 번째 영상 재생
  $videos.eq(0).addClass('active');

  $videos.eq(0)[0].play();


  // 모든 영상 감시
  $videos.each(function (index) {

    this.addEventListener('timeupdate', function () {

      // 현재 재생 중인 영상만 체크
      if (index !== current) return;

      // 이미 전환 중이면 실행 X
      if (changing) return;

      // duration 아직 못 읽었으면 X
      if (!this.duration) return;


      // 끝나기 1.2초 전에 다음 영상 실행
      if (this.currentTime >= this.duration - 1.2) {

        changing = true;

        const next = (current + 1) % $videos.length;

        const currentVideo = $videos.eq(current)[0];
        const nextVideo = $videos.eq(next)[0];


        // 다음 영상 처음부터
        nextVideo.currentTime = 0;

        nextVideo.play();


        // 다음 영상 등장
        $videos.eq(next).addClass('active');

        // 현재 영상 사라짐
        $videos.eq(current).removeClass('active');


        // 전환 완료 후
        setTimeout(function () {

          currentVideo.pause();
          currentVideo.currentTime = 0;

          current = next;

          changing = false;

        }, 1200);

      }

    });

  });

});