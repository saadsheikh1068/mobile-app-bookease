// BookEase web preview interactions.
// Mirrors the React Native state flow: filter services, pick a day/slot,
// confirm -> booking appears in My Bookings; cancel -> it is removed.
(function () {
  'use strict';

  // Screenshot mode: ?shot=1 or ?shot=2 shows one clean section.
  var params = new URLSearchParams(window.location.search);
  var shot = params.get('shot');
  if (shot) {
    document.body.classList.add('shot');
    var section = document.getElementById('shot-' + shot);
    if (section) section.classList.add('active');
  }

  // Category filter on the Services phone.
  var chips = document.querySelectorAll('#category-chips .chip');
  var cards = document.querySelectorAll('#service-list .svc');
  chips.forEach(function (chip) {
    chip.addEventListener('click', function () {
      chips.forEach(function (c) { c.classList.remove('on'); });
      chip.classList.add('on');
      var filter = chip.getAttribute('data-filter');
      cards.forEach(function (card) {
        card.style.display =
          filter === 'All' || card.getAttribute('data-cat') === filter ? '' : 'none';
      });
    });
  });

  // Day + time-slot pickers on the Booking phone.
  var selectedDay = 'Sat, Dec 27';
  var selectedSlot = '10:30 AM';
  var summary = document.getElementById('summary-when');

  function updateSummary() {
    if (summary) summary.textContent = selectedDay + ' · ' + selectedSlot;
  }

  document.querySelectorAll('#day-picker .day').forEach(function (day) {
    day.addEventListener('click', function () {
      document.querySelectorAll('#day-picker .day').forEach(function (d) {
        d.classList.remove('on');
      });
      day.classList.add('on');
      selectedDay = day.getAttribute('data-day');
      updateSummary();
    });
  });

  document.querySelectorAll('#slot-picker .slot').forEach(function (slot) {
    slot.addEventListener('click', function () {
      document.querySelectorAll('#slot-picker .slot').forEach(function (s) {
        s.classList.remove('on');
      });
      slot.classList.add('on');
      selectedSlot = slot.getAttribute('data-slot');
      updateSummary();
    });
  });

  // Bookings list (My Bookings phone) + tab badges stay in sync.
  var bookingsList = document.getElementById('bookings-list');
  var subtitle = document.getElementById('bookings-subtitle');

  function refreshBookingChrome() {
    var count = bookingsList ? bookingsList.children.length : 0;
    if (subtitle) {
      subtitle.textContent =
        count === 0
          ? 'Nothing booked yet.'
          : count + ' upcoming booking' + (count === 1 ? '' : 's');
    }
    document.querySelectorAll('.booking-badge').forEach(function (badge) {
      badge.textContent = String(count);
      badge.style.display = count > 0 ? '' : 'none';
    });
  }

  function wireCancel(article) {
    var button = article.querySelector('.cancel');
    if (!button) return;
    button.addEventListener('click', function () {
      article.remove();
      refreshBookingChrome();
    });
  }

  if (bookingsList) {
    Array.prototype.forEach.call(bookingsList.children, wireCancel);
  }

  // Confirm booking -> prepend to My Bookings + toast on the Booking phone.
  var confirmButton = document.getElementById('confirm-booking');
  var toast = document.getElementById('booking-toast');
  if (confirmButton && bookingsList) {
    confirmButton.addEventListener('click', function () {
      var article = document.createElement('article');
      article.className = 'booking';
      article.innerHTML =
        '<div class="top"><span class="name">Deep Home Cleaning</span>' +
        '<span class="status">Confirmed</span></div>' +
        '<div class="prov">Sparkle Crew (demo)</div>' +
        '<div class="when"></div>' +
        '<div class="bottom"><b>$49</b>' +
        '<button class="cancel">Cancel booking</button></div>';
      article.querySelector('.when').textContent =
        selectedDay + ' · ' + selectedSlot;
      bookingsList.prepend(article);
      wireCancel(article);
      refreshBookingChrome();

      if (toast) {
        toast.innerHTML =
          '<b>Booking confirmed (demo)</b><br>Deep Home Cleaning · ' +
          selectedDay + ' at ' + selectedSlot +
          '. Added to My Bookings →';
        toast.classList.add('show');
        window.setTimeout(function () { toast.classList.remove('show'); }, 3600);
      }
    });
  }

  // Bottom tabs are visual in the preview; clicking moves the highlight
  // within that phone only.
  document.querySelectorAll('.tabbar').forEach(function (bar) {
    bar.querySelectorAll('.tab').forEach(function (tab) {
      tab.addEventListener('click', function () {
        bar.querySelectorAll('.tab').forEach(function (t) {
          t.classList.remove('on');
        });
        tab.classList.add('on');
      });
    });
  });

  refreshBookingChrome();
})();
