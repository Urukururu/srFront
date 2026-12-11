$(function () {
    const THEME_KEY = 'labs_portal_theme';

    const LAB_META = {
        lab7: { title: 'Лабораторна №7 — Магічна куля', img: './pic/lab7.png', url: 'https://urukururu.github.io/lab7/' },
        lab8: { title: 'Лабораторна №8 — Битва чисел', img: './pic/lab8.png', url: 'https://urukururu.github.io/lab8/' },
        lab9: { title: 'Лабораторна №9 — Карткова дуель', img: './pic/lab9.png', url: 'https://urukururu.github.io/lab9/' },
        lab10: { title: 'Лабораторна №10 — Однорукий бандит', img: './pic/lab10.png', url: 'https://urukururu.github.io/lab10/' },
        lab11: { title: 'Лабораторна №11 — Language Learning', img: './pic/lab11.png', url: 'https://urukururu.github.io/lab11/' },
        lab12: { title: 'Лабораторна №12 — Language Learning (Auto)', img: './pic/lab12.png', url: 'https://urukururu.github.io/lab12/', hasTabs: true }
    };

    let activeCategory = 'all';

    if (localStorage.getItem(THEME_KEY) === 'dark') {
        $('body').addClass('dark');
    }

    $('#themeBtn').on('click', function () {
        $('body').toggleClass('dark');
        localStorage.setItem(THEME_KEY, $('body').hasClass('dark') ? 'dark' : 'light');
    });

    function applyFilters() {
        const rawQuery = $('#searchInput').val().trim();
        const invalidPattern = /[<>{}[\]]/;

        if (invalidPattern.test(rawQuery)) {
            $('#searchInput').addClass('is-invalid-custom');
            $('#searchValidation').text('Заборонені символи: < > { } [ ]');
            return;
        }

        $('#searchInput').removeClass('is-invalid-custom');
        $('#searchValidation').text('');

        const query = rawQuery.toLowerCase();
        let visibleCount = 0;

        $('.app-col').each(function () {
            const $col = $(this);
            const category = $col.data('category');
            const searchable = String($col.data('search')).toLowerCase();

            const matchCategory = activeCategory === 'all' || category === activeCategory;
            const matchQuery = !query || searchable.includes(query);

            if (matchCategory && matchQuery) {
                $col.show();
                visibleCount++;
            } else {
                $col.hide();
            }
        });

        $('#emptyState').toggle(visibleCount === 0);
    }

    $('.filter-group .filter-btn').on('click', function () {
        $('.filter-group .filter-btn').removeClass('active');
        $(this).addClass('active');
        activeCategory = $(this).data('category');
        applyFilters();
    });

    $('#searchInput').on('input', applyFilters);

    $('#resetFilterBtn').on('click', function () {
        activeCategory = 'all';
        $('.filter-group .filter-btn').removeClass('active').first().addClass('active');
        $('#searchInput').val('');
        applyFilters();
    });

    const previewModal = new bootstrap.Modal(document.getElementById('previewModal'));

    function openPreview(labKey) {
        const meta = LAB_META[labKey];
        if (!meta) return;

        $('#previewModalTitle').text(meta.title);
        $('#previewModalImg').attr('src', meta.img).attr('alt', meta.title);
        $('#previewModalLink').attr('href', meta.url);

        if (meta.hasTabs) {
            $('#previewTabs').show();
            $('#previewTabs .filter-btn').removeClass('active').first().addClass('active');
        } else {
            $('#previewTabs').hide();
        }

        previewModal.show();
    }

    $('.card-preview').on('click', function () {
        openPreview($(this).data('lab'));
    }).on('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            openPreview($(this).data('lab'));
        }
    });

    $('#previewTabs .filter-btn').on('click', function () {
        $('#previewTabs .filter-btn').removeClass('active');
        $(this).addClass('active');
        $('#previewModalImg').attr('src', $(this).data('src'));
    });
    const feedbackModal = new bootstrap.Modal(document.getElementById('feedbackModal'));

    $('#openFeedbackBtn').on('click', function () {
        $('#formSuccess').text('');
        feedbackModal.show();
    });

    function validateField($input, $error, checkFn, msg) {
        const value = $input.val().trim();
        if (!checkFn(value)) {
            $input.addClass('is-invalid-custom');
            $error.text(msg);
            return false;
        }
        $input.removeClass('is-invalid-custom');
        $error.text('');
        return true;
    }

    $('#feedbackForm').on('submit', function (e) {
        e.preventDefault();
        $('#formSuccess').text('');

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        const isNameValid = validateField($('#userName'), $('#nameError'), (v) => v.length >= 2, 'Введіть ім\'я (мінімум 2 символи).');
        const isEmailValid = validateField($('#userEmail'), $('#emailError'), (v) => emailRegex.test(v), 'Введіть коректну email-адресу.');
        const isMsgValid = validateField($('#userMessage'), $('#messageError'), (v) => v.length >= 10, 'Повідомлення має містити мінімум 10 символів.');

        if (isNameValid && isEmailValid && isMsgValid) {
            $('#formSuccess').text('Дякуємо! Повідомлення успішно перевірено та надіслано.');
            this.reset();
        }
    });
});
