// Interactive 3D perspective controller for Aditya Kumar Portfolio

$(document).ready(function () {
  var canScroll = true,
      scrollController = null;

  $(this).on('mousewheel DOMMouseScroll', function (e) {
    if (!$('.outer-nav').hasClass('is-vis') && $('#credentialModal').prop('hidden')) {
      e.preventDefault();
      var delta = e.originalEvent.wheelDelta
        ? -e.originalEvent.wheelDelta
        : e.originalEvent.detail * 20;

      if (delta > 50 && canScroll) {
        canScroll = false;
        clearTimeout(scrollController);
        scrollController = setTimeout(function () { canScroll = true; }, 800);
        updateHelper(1);
      } else if (delta < -50 && canScroll) {
        canScroll = false;
        clearTimeout(scrollController);
        scrollController = setTimeout(function () { canScroll = true; }, 800);
        updateHelper(-1);
      }
    }
  });

  function jumpToSection(nextPos) {
    var $nav = $('.side-nav'),
        curActive = $nav.find('.is-active'),
        curPos = $nav.children().index(curActive),
        lastItem = $nav.children().length - 1;

    if (nextPos === curPos || nextPos < 0 || nextPos > lastItem) return;
    updateNavs(nextPos);
    updateContent(curPos, nextPos, lastItem);
  }

  $('.side-nav li, .outer-nav li').click(function () {
    if (!$(this).hasClass('is-active')) {
      var nextPos = $(this).parent().children().index($(this));
      jumpToSection(nextPos);
    }
  });

  $('.intro--options a[data-jump-section]').click(function (e) {
    e.preventDefault();
    var targetIndex = parseInt($(this).attr('data-jump-section'), 10);
    jumpToSection(targetIndex);
  });

  $('.cta').click(function () {
    var lastItem = $('.side-nav').children().length - 1;
    jumpToSection(lastItem);
  });

  // Touch swipe navigation
  var targetElement = document.getElementById('viewport');
  if (targetElement && typeof Hammer === 'function') {
    var mc = new Hammer(targetElement);
    mc.get('swipe').set({ direction: Hammer.DIRECTION_VERTICAL });
    mc.on('swipeup swipedown', function (e) {
      updateHelper(e);
    });
  }

  // Keyboard navigation — safely skip inputs & modals
  $(document).keyup(function (e) {
    var tag = e.target && e.target.tagName ? e.target.tagName.toUpperCase() : '';
    if (tag === 'INPUT' || tag === 'TEXTAREA') return;

    if (e.keyCode === 27 && !$('#credentialModal').prop('hidden')) {
      closeCredentialModal();
      return;
    }

    if (!$('.outer-nav').hasClass('is-vis') && $('#credentialModal').prop('hidden')) {
      if (e.keyCode === 38 || e.keyCode === 40) {
        e.preventDefault();
        updateHelper(e);
      } else if (e.keyCode === 37 && $('.main-content').children().eq(1).hasClass('section--is-active')) {
        $('.slider--prev').click();
      } else if (e.keyCode === 39 && $('.main-content').children().eq(1).hasClass('section--is-active')) {
        $('.slider--next').click();
      }
    }
  });

  function updateHelper(param) {
    var curActive = $('.side-nav').find('.is-active'),
        curPos = $('.side-nav').children().index(curActive),
        lastItem = $('.side-nav').children().length - 1,
        nextPos = 0;

    if (param.type === 'swipeup' || param.keyCode === 40 || param > 0) {
      nextPos = curPos !== lastItem ? curPos + 1 : 0;
      updateNavs(nextPos);
      updateContent(curPos, nextPos, lastItem);
    } else if (param.type === 'swipedown' || param.keyCode === 38 || param < 0) {
      nextPos = curPos !== 0 ? curPos - 1 : lastItem;
      updateNavs(nextPos);
      updateContent(curPos, nextPos, lastItem);
    }
  }

  function updateNavs(nextPos) {
    $('.side-nav, .outer-nav').children().removeClass('is-active');
    $('.side-nav').children().eq(nextPos).addClass('is-active');
    $('.outer-nav').children().eq(nextPos).addClass('is-active');
  }

  function updateContent(curPos, nextPos, lastItem) {
    $('.main-content').children().removeClass('section--is-active');
    $('.main-content').children().eq(nextPos).addClass('section--is-active');
    $('.main-content .section').children().removeClass('section--next section--prev');

    if ((curPos === lastItem && nextPos === 0) || (curPos === 0 && nextPos === lastItem)) {
      $('.main-content .section').children().removeClass('section--next section--prev');
    } else if (curPos < nextPos) {
      $('.main-content').children().eq(curPos).children().addClass('section--next');
    } else {
      $('.main-content').children().eq(curPos).children().addClass('section--prev');
    }

    if (nextPos !== 0 && nextPos !== lastItem) {
      $('.header--cta').addClass('is-active');
    } else {
      $('.header--cta').removeClass('is-active');
    }
  }

  function outerNav() {
    $('.header--nav-toggle').click(function () {
      $('.perspective').addClass('perspective--modalview');
      setTimeout(function () {
        $('.perspective').addClass('effect-rotate-left--animate');
      }, 25);
      $('.outer-nav, .outer-nav li, .outer-nav--return').addClass('is-vis');
    });

    $('.outer-nav--return, .outer-nav li').click(function () {
      $('.perspective').removeClass('effect-rotate-left--animate');
      setTimeout(function () {
        $('.perspective').removeClass('perspective--modalview');
      }, 400);
      $('.outer-nav, .outer-nav li, .outer-nav--return').removeClass('is-vis');
    });
  }

  function workSlider() {
    $('.slider--prev, .slider--next').click(function () {
      var $this = $(this),
          curLeft = $('.slider').find('.slider--item-left'),
          curLeftPos = $('.slider').children().index(curLeft),
          curCenter = $('.slider').find('.slider--item-center'),
          curCenterPos = $('.slider').children().index(curCenter),
          curRight = $('.slider').find('.slider--item-right'),
          curRightPos = $('.slider').children().index(curRight),
          totalWorks = $('.slider').children().length,
          $left = $('.slider--item-left'),
          $center = $('.slider--item-center'),
          $right = $('.slider--item-right'),
          $item = $('.slider--item');

      $('.slider').animate({ opacity: 0 }, 300);

      setTimeout(function () {
        if ($this.hasClass('slider--next')) {
          if (curLeftPos < totalWorks - 1 && curCenterPos < totalWorks - 1 && curRightPos < totalWorks - 1) {
            $left.removeClass('slider--item-left').next().addClass('slider--item-left');
            $center.removeClass('slider--item-center').next().addClass('slider--item-center');
            $right.removeClass('slider--item-right').next().addClass('slider--item-right');
          } else if (curLeftPos === totalWorks - 1) {
            $item.removeClass('slider--item-left').first().addClass('slider--item-left');
            $center.removeClass('slider--item-center').next().addClass('slider--item-center');
            $right.removeClass('slider--item-right').next().addClass('slider--item-right');
          } else if (curCenterPos === totalWorks - 1) {
            $left.removeClass('slider--item-left').next().addClass('slider--item-left');
            $item.removeClass('slider--item-center').first().addClass('slider--item-center');
            $right.removeClass('slider--item-right').next().addClass('slider--item-right');
          } else {
            $left.removeClass('slider--item-left').next().addClass('slider--item-left');
            $center.removeClass('slider--item-center').next().addClass('slider--item-center');
            $item.removeClass('slider--item-right').first().addClass('slider--item-right');
          }
        } else {
          if (curLeftPos !== 0 && curCenterPos !== 0 && curRightPos !== 0) {
            $left.removeClass('slider--item-left').prev().addClass('slider--item-left');
            $center.removeClass('slider--item-center').prev().addClass('slider--item-center');
            $right.removeClass('slider--item-right').prev().addClass('slider--item-right');
          } else if (curLeftPos === 0) {
            $item.removeClass('slider--item-left').last().addClass('slider--item-left');
            $center.removeClass('slider--item-center').prev().addClass('slider--item-center');
            $right.removeClass('slider--item-right').prev().addClass('slider--item-right');
          } else if (curCenterPos === 0) {
            $left.removeClass('slider--item-left').prev().addClass('slider--item-left');
            $item.removeClass('slider--item-center').last().addClass('slider--item-center');
            $right.removeClass('slider--item-right').prev().addClass('slider--item-right');
          } else {
            $left.removeClass('slider--item-left').prev().addClass('slider--item-left');
            $center.removeClass('slider--item-center').prev().addClass('slider--item-center');
            $item.removeClass('slider--item-right').last().addClass('slider--item-right');
          }
        }
      }, 300);

      $('.slider').animate({ opacity: 1 }, 300);
    });
  }

  function transitionLabels() {
    $('.work-request--information input').on('focusout input', function () {
      var textVal = $(this).val();
      if (textVal === '') {
        $(this).removeClass('has-value');
      } else {
        $(this).addClass('has-value');
      }
      window.scrollTo(0, 0);
    });
  }

  var CREDENTIALS = {
    education: {
      title: 'Education & Industry Experience',
      html: '<ul>' +
        '<li><strong>B.Tech — Artificial Intelligence (AI) &amp; Data Science</strong><br>Galgotias College of Engineering &amp; Technology (AKTU), Greater Noida · <em>2023 – 2026 (CGPA: 7.0)</em></li>' +
        '<li><strong>Diploma in Mechanical Engineering (Production)</strong><br>Ambition Institute of Technology, Varanasi · <em>2017 – 2020 (73.35%)</em></li>' +
        '<li><strong>CBSE Class X</strong><br>D.L.W. Inter College, Varanasi · <em>2017 (CGPA: 7.2)</em></li>' +
        '<li><strong>IT Intern — BasketHunt Private Limited</strong> <em>(Aug 2026 – Oct 2026 · LoR Ref: BH10320095266)</em><br>Contributed to full-stack company software applications and operational workflows, earning a formal Letter of Recommendation.</li>' +
        '<li><strong>Data Analytics &amp; Software Systems Intern — Banaras Locomotive Works (BLW), Indian Railways</strong> <em>(Jul 2025 – Aug 2025)</em><br>Built an inter-departmental RBAC web portal, analyzed KPIs in Google Data Studio, performed EDA on locomotive datasets &amp; configured MITRAC CC software.</li>' +
        '</ul>'
    },
    certifications: {
      title: '16 Verified Credentials & Simulations',
      html: '<ul>' +
        '<li><strong>Microsoft Learn (3x):</strong> <a href="https://learn.microsoft.com/en-in/users/adityakumar-8885/achievements/print/7d7kuxqz" target="_blank" rel="noopener noreferrer">Power BI Report UX</a> · <a href="https://learn.microsoft.com/en-in/users/adityakumar-8885/achievements/print/h2h7tpl8" target="_blank" rel="noopener noreferrer">Perform Analytics in Power BI</a> (Nov 2026) · <a href="https://learn.microsoft.com/en-in/users/adityakumar-8885/achievements/print/8vph8yhw" target="_blank" rel="noopener noreferrer">SQL Database Objects</a> (Jul 2026)</li>' +
        '<li><strong>AI Skills Passport</strong> — EY &amp; Microsoft <em>(2026)</em></li>' +
        '<li><strong>BasketHunt Pvt. Ltd.</strong> — Formal Letter of Recommendation <em>(Ref: BH10320095266)</em></li>' +
        '<li><strong>Walmart Global Tech</strong> — Adv. Software Engineering Simulation via Forage <em>(Jul 2026)</em></li>' +
        '<li><strong>Wells Fargo &amp; Commonwealth Bank</strong> — Data Modeling &amp; SWE Simulations via Forage <em>(2026)</em></li>' +
        '<li><strong>TATA, Deloitte, EY &amp; Mastercard</strong> — GenAI Data Analytics, Tech Risk &amp; Cybersecurity Simulations (11 Forage credentials)</li>' +
        '</ul>'
    },
    stack: {
      title: 'Core Technical Stack',
      html: '<div class="aditya-modal--tags">' +
        '<span>Python</span><span>Java 21</span><span>TypeScript / JS</span><span>Dart</span><span>SQL</span><span>PHP 8</span>' +
        '<span>LangGraph &amp; RAG</span><span>PyTorch</span><span>TensorFlow Lite</span><span>MediaPipe</span><span>Scikit-learn</span>' +
        '<span>React 19 / Next.js 15</span><span>Node.js / Express</span><span>Spring Boot 3</span><span>Apache Kafka</span><span>FastAPI / Starlette</span><span>Laravel</span>' +
        '<span>Android SDK</span><span>Flutter</span><span>Power BI (DAX)</span><span>Streamlit</span><span>SQLite / MySQL</span><span>MongoDB</span><span>Firebase</span><span>Docker</span><span>Playwright</span><span>Git</span>' +
        '</div>'
    }
  };

  function closeCredentialModal() {
    $('#credentialModal').prop('hidden', true);
  }

  function setupCredentialModal() {
    $('.about--options a[data-credential]').click(function (e) {
      e.preventDefault();
      var key = $(this).attr('data-credential');
      var entry = CREDENTIALS[key];
      if (!entry) return;
      $('#credentialModalTitle').text(entry.title);
      $('#credentialModalBody').html(entry.html);
      $('#credentialModal').prop('hidden', false);
    });

    $('#credentialModalClose').click(closeCredentialModal);
    $('#credentialModal').click(function (e) {
      if (e.target === this) closeCredentialModal();
    });
  }

  function setupHireForm() {
    $('#workRequestForm').on('submit', function (e) {
      e.preventDefault();
      var $feedback = $('#formFeedback');
      var name = ($('#name').val() || '').trim();
      var email = ($('#email').val() || '').trim();
      var selected = [];

      $('.work-request--options input[type="checkbox"]:checked').each(function () {
        selected.push($(this).val());
      });

      if (!name || !email || email.indexOf('@') === -1) {
        $feedback.addClass('is-error').text('Please enter your name and a valid email address.');
        return;
      }

      var scope = selected.length ? selected.join(', ') : 'General Engineering Collaboration';
      var subject = encodeURIComponent('Portfolio Collaboration from ' + name);
      var body = encodeURIComponent(
        'Name: ' + name + '\nEmail: ' + email + '\nInterests: ' + scope + '\n\nSent from Aditya Kumar 3D Portfolio'
      );

      $feedback.removeClass('is-error').text('Opening your email draft for ' + scope + '...');
      window.location.href = 'mailto:singh.adityakumar8318@gmail.com?subject=' + subject + '&body=' + body;
    });
  }

  outerNav();
  workSlider();
  transitionLabels();
  setupCredentialModal();
  setupHireForm();
});
